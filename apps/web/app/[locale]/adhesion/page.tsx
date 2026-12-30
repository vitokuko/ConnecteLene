import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { ButtonLink } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { AuthLayout } from '@/components/auth/AuthLayout';
import styles from '@/components/auth/Auth.module.css';
import { SignupPanel } from '@/components/auth/SignupPanel';
import { Link, redirect } from '@/i18n/navigation';
import { destination, readNext, withNext } from '@/lib/access';
import { getSessionMember } from '@/lib/server/member';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('auth'))('join') };
}

/** Adhésion W04 (E01-REQ-17 à 19, 30). Un membre connecté va droit dans l'espace membre. */
export default async function SignupPage({ params, searchParams }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const query = await searchParams;
  const next = readNext(query);
  const member = await getSessionMember();
  if (member) redirect({ href: destination(member.onboardingStep, next), locale });

  const t = await getTranslations('auth');
  return (
    <AuthLayout>
      <h1 className={styles.title}>{t('signupTitle')}</h1>
      <p className={styles.lead}>{t('signupLead')}</p>
      <SignupPanel next={next} providerFailed={query.error === 'provider'} />
      <ul className={styles.perks}>
        {(['linkedinPrefill', 'perks.circles', 'perks.free'] as const).map((key) => (
          <li key={key}>
            <Icon name="verifie" />
            {t(key)}
          </li>
        ))}
      </ul>
      <p className={styles.small}>
        {t.rich('terms', {
          charter: (chunks) => <Link href={routes.charter}>{chunks}</Link>,
          terms: (chunks) => <Link href={routes.terms}>{chunks}</Link>,
        })}
      </p>
      <ButtonLink href={withNext(routes.login, next)} variant="text" icon="fleche-droite" fullWidth>
        {t('haveAccount')}
      </ButtonLink>
    </AuthLayout>
  );
}
