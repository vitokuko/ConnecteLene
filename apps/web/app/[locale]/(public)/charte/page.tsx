import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { LegalLayout } from '@/components/LegalLayout';
import { pageMetadata } from '@/lib/metadata';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, 'charter', routes.charter);

const RULES = ['kindness', 'sincerity', 'noSpam', 'circle', 'profile', 'report'] as const;

/** Charte de la communauté W12. */
export default async function CharterPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations('charter');
  const items = (id: 'sincerity' | 'report') => [t(`rules.${id}.item1`), t(`rules.${id}.item2`), t(`rules.${id}.item3`)];

  return (
    <LegalLayout
      eyebrow={t('eyebrow')}
      title={t('title')}
      lead={t('lead')}
      question={t('question')}
      sections={RULES.map((id, index) => ({
        id,
        title: `${index + 1}. ${t(`rules.${id}.title`)}`,
        body: t(`rules.${id}.body`),
        items: id === 'sincerity' || id === 'report' ? items(id) : undefined,
      }))}
    />
  );
}
