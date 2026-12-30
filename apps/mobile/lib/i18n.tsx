import type { ReactNode } from 'react';
import { getLocales } from 'expo-localization';
import { IntlProvider } from 'use-intl';
import { defaultLocale, isLocale, messages, type Locale, type Messages } from '@connectlene/i18n';

declare module 'use-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: Messages;
  }
}

/** Langue du téléphone si elle est proposée, sinon le français. Le choix dans l'app arrive avec E11. */
export function deviceLocale(): Locale {
  const code = getLocales()[0]?.languageCode;
  return isLocale(code) ? code : defaultLocale;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = deviceLocale();
  return (
    <IntlProvider locale={locale} messages={messages[locale]} timeZone="UTC">
      {children}
    </IntlProvider>
  );
}
