import type { ReactNode } from 'react';
import { cookies } from 'next/headers';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import '@connectlene/ui-tokens/tokens.css';
import '../app/globals.css';
import { fraunces, manrope } from '@/lib/fonts';
import { CONSENT_COOKIE, parseConsent } from '@/lib/consent';
import { CookieBanner } from './CookieBanner';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

/**
 * Seuls les libellés des composants client sont envoyés au navigateur : le reste est
 * rendu côté serveur. Ajouter ici un espace de noms quand un composant client en a besoin.
 */
const CLIENT_NAMESPACES = ['brand', 'a11y', 'nav', 'auth', 'language', 'common', 'cookies', 'footer'] as const;

/** Document du site public : `<html lang>`, en-tête, contenu, pied de page, bandeau cookies. */
export async function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = await getTranslations({ locale, namespace: 'a11y' });
  const consent = parseConsent((await cookies()).get(CONSENT_COOKIE)?.value);
  const all = await getMessages({ locale });
  const clientMessages = {
    ...Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, all[ns]])),
    settings: { language: all.settings.language },
  };

  return (
    <html lang={locale} className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <a className="skip-link" href="#contenu">
            {t('skipToContent')}
          </a>
          <SiteHeader />
          <main id="contenu" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          <CookieBanner initialOpen={consent === null} initialAudience={consent?.audience ?? false} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
