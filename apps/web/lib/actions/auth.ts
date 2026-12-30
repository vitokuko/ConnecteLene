'use server';

import { headers } from 'next/headers';
import { redirect as externalRedirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import {
  checkCode,
  checkForgot,
  checkLogin,
  checkNewPassword,
  checkSignup,
  isOAuthProvider,
  loginFailure,
  nextPath,
  savePasswordFailure,
  sendCodeFailure,
  signupFailure,
  verifyCodeFailure,
  type AuthFailure,
  type AuthState,
} from '@connectlene/core';
import { redirect } from '@/i18n/navigation';
import { destination, withNext } from '../access';
import { readMember, recordSignupQuietly } from '../server/member';
import { sessionClient } from '../server/supabase';
import { routes } from '../site';

/** Garde une trace des pannes (code seul, jamais d'e-mail) avant de répondre. */
function answer(state: AuthState, error: AuthFailure): AuthState {
  if (state.error === 'generic') console.error('auth_error', error.code ?? error.status ?? 'unknown');
  return state;
}

const values = (form: FormData) => Object.fromEntries(form) as Record<string, unknown>;

/** Session ouverte : mesure l'inscription si elle est nouvelle, puis va à l'accueil ou à la page demandée. */
async function enter(client: Awaited<ReturnType<typeof sessionClient>>, next: unknown): Promise<AuthState> {
  const member = await readMember(client);
  if (!member) return { error: 'generic' };
  await recordSignupQuietly(member);
  return redirect({ href: destination(member.onboardingStep, nextPath(next)), locale: await getLocale() });
}

/** E01-REQ-17 / 19 — inscription par e-mail, sans confirmation. */
export async function signUp(_: AuthState, form: FormData): Promise<AuthState> {
  const { data, state } = checkSignup(values(form));
  if (state) return state;
  const client = await sessionClient();
  const { error } = await client.auth.signUp(data);
  if (error) return answer(signupFailure(error), error);
  return enter(client, form.get('next'));
}

/** E01-REQ-23 — connexion. */
export async function logIn(_: AuthState, form: FormData): Promise<AuthState> {
  const { data, state } = checkLogin(values(form));
  if (state) return state;
  const client = await sessionClient();
  const { error } = await client.auth.signInWithPassword(data);
  if (error) return answer(loginFailure(error), error);
  return enter(client, form.get('next'));
}

/** E01-REQ-17 / 23 — départ vers LinkedIn ou Google ; la page demandée voyage dans l'adresse de retour. */
export async function continueWithProvider(form: FormData): Promise<void> {
  const locale = await getLocale();
  const provider = form.get('provider');
  const from = form.get('from') === 'login' ? 'login' : 'join';
  const next = nextPath(form.get('next'));
  if (isOAuthProvider(provider)) {
    const origin = (await headers()).get('origin');
    const client = await sessionClient();
    const { data, error } = await client.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${origin}/auth/callback?${new URLSearchParams({ next, from, lang: locale })}` },
    });
    if (!error && data.url) externalRedirect(data.url);
  }
  redirect({ href: `${withNext(from === 'login' ? routes.login : routes.join, next)}&error=provider`, locale });
}

/** E01-REQ-24 — envoie le code. La réponse est la même quand aucun compte n'a cet e-mail. */
export async function sendCode(_: AuthState, form: FormData): Promise<AuthState> {
  const { data, state } = checkForgot(values(form));
  if (state) return state;
  const { error } = await (await sessionClient()).auth.resetPasswordForEmail(data.email);
  return error ? answer(sendCodeFailure(error), error) : { ok: true };
}

/** E01-REQ-25 — vérifie le code ; il ouvre une session, qui permet de changer le mot de passe. */
export async function verifyCode(_: AuthState, form: FormData): Promise<AuthState> {
  const { data, state } = checkCode(values(form));
  if (state) return state;
  const { error } = await (await sessionClient()).auth.verifyOtp({ email: data.email, token: data.code, type: 'recovery' });
  return error ? answer(verifyCodeFailure(error), error) : { ok: true };
}

/** Nouveau mot de passe (écran 57). */
export async function savePassword(_: AuthState, form: FormData): Promise<AuthState> {
  const { data, state } = checkNewPassword({
    password: String(form.get('password') ?? ''),
    confirm: String(form.get('confirm') ?? ''),
  });
  if (state) return state;
  const { error } = await (await sessionClient()).auth.updateUser({ password: data.password });
  return error ? answer(savePasswordFailure(error), error) : { ok: true };
}

export async function logOut(): Promise<void> {
  await (await sessionClient()).auth.signOut({ scope: 'local' });
  redirect({ href: routes.home, locale: await getLocale() });
}
