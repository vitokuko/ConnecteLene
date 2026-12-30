import { defineRouting } from 'next-intl/routing';
import { defaultLocale, locales } from '@connectlene/i18n';

/** Nom et durée du cookie de langue (strictement nécessaire). */
export const LOCALE_COOKIE = 'NEXT_LOCALE';
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Français sans préfixe (`/a-propos`), anglais sous `/en/...`.
  localePrefix: 'as-needed',
  // Pas de détection par `Accept-Language` (E01-REQ-10) : seul le cookie de langue compte,
  // et c'est `proxy.ts` qui le lit. Le cookie n'est écrit que lorsque la personne choisit
  // une langue (LanguageSwitch), jamais à son insu.
  localeDetection: false,
  localeCookie: false,
});
