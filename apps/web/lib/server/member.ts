import 'server-only';
import { cache } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { isAuthOutage, isOnboardingStep, signupMethodFromProvider, type MeResponse, type SignupMethod } from '@connectlene/core';
import { serviceClient, sessionClient } from './supabase';

export type SessionMember = MeResponse['member'] & {
  /** Méthode du premier compte (`app_metadata.provider`), pour la mesure des inscriptions. */
  signupMethod: SignupMethod | null;
};

type MemberRow = {
  id: string;
  full_name: string | null;
  profession: string | null;
  country: string | null;
  city: string | null;
  looking_for: string[];
  onboarding_step: number | null;
  member_circle: { circle: { slug: string } }[];
};

/** Membre de la session portée par `client`, ou `null` pour un visiteur. */
export async function readMember(client: SupabaseClient, token?: string): Promise<SessionMember | null> {
  const { data: auth, error: authError } = await client.auth.getClaims(token);
  // Une panne n'est pas une session absente : l'app effacerait la sienne.
  if (authError && isAuthOutage(authError)) throw new Error(`Authentification indisponible (${authError.status ?? 'réseau'})`);
  const claims = auth?.claims;
  if (!claims?.sub) return null;

  const { data, error } = await client
    .from('member')
    .select('id, full_name, profession, country, city, looking_for, onboarding_step, member_circle(circle(slug))')
    .eq('id', claims.sub)
    .maybeSingle()
    .overrideTypes<MemberRow, { merge: false }>();
  if (error) throw new Error(`Lecture du membre impossible (${error.code})`);
  if (!data) return null;

  return {
    id: data.id,
    fullName: data.full_name,
    profession: data.profession,
    country: data.country,
    city: data.city,
    lookingFor: data.looking_for,
    circles: data.member_circle.map((row) => row.circle.slug),
    onboardingStep: isOnboardingStep(data.onboarding_step) ? data.onboarding_step : null,
    signupMethod: signupMethodFromProvider(claims.app_metadata?.provider),
  };
}

/** Membre connecté sur le web, lu une seule fois par requête. */
export const getSessionMember = cache(async () => readMember(await sessionClient()));

/**
 * E01-REQ-28 — mesure l'inscription. La base garantit une seule ligne par membre : une
 * reconnexion renvoie `false` et n'écrit rien.
 */
export async function recordSignup(memberId: string, method: SignupMethod): Promise<boolean> {
  const { data, error } = await serviceClient().rpc('record_signup_event', { p_member: memberId, p_method: method });
  if (error) throw new Error(`Mesure de l'inscription impossible (${error.code})`);
  return data === true;
}

/**
 * Mesure sans bloquer l'accès : en cas d'échec, l'inscription est mesurée au prochain appel
 * de `POST /api/v1/onboarding`.
 */
export async function recordSignupQuietly(member: Pick<SessionMember, 'id' | 'signupMethod'>): Promise<void> {
  if (!member.signupMethod) return;
  try {
    await recordSignup(member.id, member.signupMethod);
  } catch (error) {
    console.error('signup_event_failed', error instanceof Error ? error.message : 'unknown');
  }
}
