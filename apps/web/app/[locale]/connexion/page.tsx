import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { ButtonLink } from '@/components/Button';
import { AuthLayout } from '@/components/auth/AuthLayout';
import styles from '@/components/auth/Auth.module.css';
import { LoginForm } from '@/components/auth/LoginForm';
import { ProviderButtons } from '@/components/auth/ProviderButtons';
import { redirect } from '@/i18n/navigation';
import { destination, readNext, withNext } from '@/lib/access';
import { getSessionMember } from '@/lib/server/member';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('auth'))('login') };
}

/** Connexion (E01-REQ-23). Un membre connecté va droit dans l'espace membre. */
export default async function LoginPage({ params, searchParams }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const query = await searchParams;
  const next = readNext(query);
  const member = await getSessionMember();
  if (member) redirect({ href: destination(member.onboardingStep, next), locale });

  const t = await getTranslations('auth');
  return (
    <AuthLayout>
      <h1 className={styles.title}>{t('loginTitle')}</h1>
      <LoginForm next={next} providerFailed={query.error === 'provider'} />
      <p className={styles.or}>{t('or')}</p>
      <ProviderButtons next={next} from="login" />
      <ButtonLink href={withNext(routes.join, next)} variant="text" icon="fleche-droite" fullWidth>
        {t('notMemberJoin')}
      </ButtonLink>
    </AuthLayout>
  );
}
