import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { DocumentShell } from '@/components/DocumentShell';
import { NotFoundContent } from '@/components/NotFoundContent';
import { PublicChrome } from '@/components/PublicChrome';

async function currentLocale() {
  const locale = await getLocale();
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: await currentLocale(), namespace: 'meta.notFound' });
  return { title: t('title') };
}

/**
 * Page 404 W14 pour toute adresse inconnue (E01-REQ-11), dans la langue de l'adresse
 * (`/en/...` en anglais), avec le statut 404. La langue vient de l'en-tête posé par next-intl.
 */
export default async function GlobalNotFound() {
  return (
    <DocumentShell locale={await currentLocale()}>
      <PublicChrome>
        <NotFoundContent />
      </PublicChrome>
    </DocumentShell>
  );
}
