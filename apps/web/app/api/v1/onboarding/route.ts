import { nextOnboardingStep, onboardingInputSchema, type OnboardingInput, type OnboardingResponse } from '@connectlene/core';
import { fail, ok, readJson, withMember } from '@/lib/server/api';
import { recordSignupQuietly } from '@/lib/server/member';
import { serviceClient } from '@/lib/server/supabase';

function columns(input: Exclude<OnboardingInput, { step: 4 }>) {
  switch (input.step) {
    case 1:
      return { full_name: input.values.fullName, profession: input.values.profession };
    case 2:
      return { country: input.values.country, city: input.values.city };
    case 3:
      return { looking_for: [...new Set(input.values.lookingFor)] };
  }
}

/** Enregistre une étape d'accueil. Une étape déjà passée se corrige sans faire reculer le membre. */
export const POST = withMember(async ({ request, member }) => {
  const parsed = onboardingInputSchema.safeParse(await readJson(request));
  if (!parsed.success) return fail('invalid_input');
  const input = parsed.data;

  await recordSignupQuietly(member);

  const current = member.onboardingStep;
  // Accueil déjà terminé : un second envoi (réseau lent) ne change rien.
  if (current === null) return ok<OnboardingResponse>({ onboardingStep: null });
  if (input.step > current) return fail('onboarding_step_locked');

  const db = serviceClient();
  if (input.step === 4) {
    const { error } = await db.rpc('save_onboarding_circles', { p_member: member.id, p_slugs: input.values.circles });
    if (error?.message === 'unknown_circle') return fail('unknown_circle');
    if (error) throw new Error(`Enregistrement des cercles impossible (${error.code})`);
    return ok<OnboardingResponse>({ onboardingStep: null });
  }

  const onboardingStep = input.step === current ? nextOnboardingStep(input.step) : current;
  const { error } = await db
    .from('member')
    .update({ ...columns(input), onboarding_step: onboardingStep, updated_at: new Date().toISOString() })
    .eq('id', member.id);
  if (error) throw new Error(`Enregistrement de l'étape impossible (${error.code})`);
  return ok<OnboardingResponse>({ onboardingStep });
});
