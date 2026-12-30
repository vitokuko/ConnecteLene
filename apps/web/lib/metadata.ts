import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';

type PageKey = 'home' | 'about' | 'how' | 'charter' | 'privacy' | 'terms';

/** Titre et description d'une page publique, depuis `meta.<page>` ; liens hreflang FR/EN. */
export async function pageMetadata(params: Promise<{ locale: string }>, page: PageKey, path: string): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: `meta.${page}` });
  const suffix = path === '/' ? '' : path;
  return {
    title: page === 'home' ? { absolute: t('title') } : t('title'),
    description: t('description'),
    alternates: {
      canonical: locale === routing.defaultLocale ? path : `/${locale}${suffix}`,
      languages: { fr: path, en: `/en${suffix}` },
    },
  };
}
