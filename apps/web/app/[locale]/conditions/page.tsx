import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { LegalLayout } from '@/components/LegalLayout';
import { pageMetadata } from '@/lib/metadata';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, 'terms', routes.terms);

const SECTIONS = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'] as const;

/** Conditions d’utilisation W13b (texte à faire relire par un juriste, question n° 21). */
export default async function TermsPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations('terms');
  return (
    <LegalLayout
      current="terms"
      title={t('title')}
      lead={t('lead')}
      sections={SECTIONS.map((id) => ({ id, title: t(`sections.${id}.title`), body: t(`sections.${id}.body`) }))}
    />
  );
}
