import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { ComingSoon } from '@/components/member/ComingSoon';
import { MemberChrome } from '@/components/member/MemberChrome';
import { redirect } from '@/i18n/navigation';
import { destination } from '@/lib/access';
import { getSessionMember } from '@/lib/server/member';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('nav'))('events'), robots: { index: false } };
}

/** Événements est une page publique (E06), pas une page réservée : 404 pour un visiteur d'ici là. */
export default async function EventsPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const member = await getSessionMember();
  if (!member) notFound();
  if (member.onboardingStep !== null) redirect({ href: destination(member.onboardingStep, routes.events), locale });
  const t = await getTranslations('nav');
  return (
    <MemberChrome>
      <ComingSoon title={t('events')} />
    </MemberChrome>
  );
}
