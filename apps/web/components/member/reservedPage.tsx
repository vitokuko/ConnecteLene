import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { reserved, type ReservedKind } from '@/lib/reserved';
import { AccessGate } from './AccessGate';
import { ComingSoon } from './ComingSoon';

type Props = { params: Promise<{ locale: string }> };

/** Titre générique, hors des moteurs de recherche : l'adresse ne révèle rien du contenu. */
export function reservedMetadata(kind: ReservedKind) {
  return async (): Promise<Metadata> => ({
    title: (await getTranslations())(reserved[kind].title),
    robots: { index: false },
  });
}

/** Page réservée en attente de son epic. */
export function reservedPage(kind: ReservedKind) {
  return async function ReservedPage({ params }: Props) {
    setRequestLocale((await params).locale as Locale);
    const t = await getTranslations();
    return <AccessGate kind={kind}>{() => <ComingSoon title={t(reserved[kind].title)} />}</AccessGate>;
  };
}
