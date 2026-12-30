import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { ResetFlow } from '@/components/auth/ResetFlow';
import { readNext } from '@/lib/access';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('auth'))('forgot') };
}

/** Mot de passe oublié (E01-REQ-24, 25). Reste ouverte avec une session : le code en ouvre une. */
export default async function ForgotPage({ params, searchParams }: Props) {
  setRequestLocale((await params).locale as Locale);
  return (
    <AuthLayout>
      <ResetFlow next={readNext(await searchParams)} />
    </AuthLayout>
  );
}
