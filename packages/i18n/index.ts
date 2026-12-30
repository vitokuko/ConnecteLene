import fr from './messages/fr.json';
import en from './messages/en.json';

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

/** Le français est la référence : l'anglais doit avoir exactement les mêmes clés (contrôlé par `check`). */
export type Messages = typeof fr;

export const messages: Record<Locale, Messages> = { fr, en };

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
