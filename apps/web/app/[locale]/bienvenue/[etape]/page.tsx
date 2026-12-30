import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ONBOARDING_STEPS, parseOnboardingStep } from '@connectlene/core';
import type { Locale } from '@connectlene/i18n';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { OnboardingForm } from '@/components/auth/OnboardingForm';
import { redirect } from '@/i18n/navigation';
import { destination, readNext, withNext } from '@/lib/access';
import { listCircles } from '@/lib/server/circles';
import { getSessionMember } from '@/lib/server/member';
import { sessionClient } from '@/lib/server/supabase';
import { routes } from '@/lib/site';

type Props = {
  params: Promise<{ locale: string; etape: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const step = parseOnboardingStep((await params).etape);
  if (!step) return {};
  const t = await getTranslations('onboarding');
  return { title: `${t('stepOf', { step, total: ONBOARDING_STEPS.length })} · ${t(`step${step}.title`)}` };
}

/** Étapes d'accueil 1 à 4 (écrans 04 à 07, E01-REQ-20). Le membre reprend à l'étape où il s'est arrêté. */
export default async function OnboardingPage({ params, searchParams }: Props) {
  const { locale: rawLocale, etape } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const step = parseOnboardingStep(etape);
  if (!step) return notFound();

  const next = readNext(await searchParams);
  const member = await getSessionMember();
  if (!member) return redirect({ href: withNext(routes.login, next), locale });
  if (member.onboardingStep === null || step > member.onboardingStep) {
    return redirect({ href: destination(member.onboardingStep, next), locale });
  }

  const circles = step === 4 ? await listCircles(await sessionClient()) : [];
  return (
    <AuthLayout>
      <OnboardingForm
        key={step}
        step={step}
        next={next}
        initial={{
          fullName: member.fullName ?? '',
          profession: member.profession ?? '',
          country: member.country ?? '',
          city: member.city ?? '',
          lookingFor: member.lookingFor,
          circles: member.circles,
        }}
        circles={circles.map((circle) => ({ slug: circle.slug, name: circle.name[locale] }))}
      />
    </AuthLayout>
  );
}
