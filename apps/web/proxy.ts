import { createServerClient } from '@supabase/ssr';
import { stripLocale } from '@connectlene/core';
import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { LOCALE_COOKIE, routing } from './i18n/routing';
import { PATH_HEADER } from './lib/access';

const intl = createMiddleware(routing);

function hasLocalePrefix(pathname: string): boolean {
  return routing.locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
}

/**
 * Langue : français par défaut ; une personne qui a choisi une autre langue (cookie
 * `NEXT_LOCALE`) est renvoyée vers `/<langue>/...` depuis une adresse sans préfixe
 * (E01-REQ-09). L'en-tête `Accept-Language` est ignoré (E01-REQ-10).
 * Les adresses inconnues aboutissent à `app/global-not-found.tsx` (E01-REQ-11).
 */
function localize(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  const preferred = request.cookies.get(LOCALE_COOKIE)?.value;

  if (
    !hasLocalePrefix(pathname) &&
    preferred &&
    preferred !== routing.defaultLocale &&
    routing.locales.some((l) => l === preferred)
  ) {
    const target = request.nextUrl.clone();
    target.pathname = `/${preferred}${pathname === '/' ? '' : pathname}`;
    return NextResponse.redirect(target, 307);
  }

  return intl(request);
}

/**
 * Session : renouvelle un jeton expiré avant le rendu, car un composant serveur ne peut pas
 * écrire de cookie. Un visiteur sans cookie Supabase ne déclenche aucun appel.
 */
export default async function proxy(request: NextRequest) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const apply: ((response: NextResponse) => void)[] = [];

  if (url && key && request.cookies.getAll().some(({ name }) => name.startsWith('sb-'))) {
    const client = createServerClient(url, key, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(items, headers) {
          // La page rendue dans cette requête lit déjà la nouvelle session…
          for (const { name, value } of items) request.cookies.set(name, value);
          // … et le navigateur la reçoit, sans qu'un cache partagé la garde.
          apply.push((response) => {
            for (const { name, value, options } of items) response.cookies.set(name, value, options);
            for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
          });
        },
      },
    });
    // Une panne de Supabase ne doit pas fermer le site public : la page réservée décidera.
    await client.auth.getClaims().catch(() => undefined);
  }

  // Toujours réécrit ici : une valeur envoyée par le navigateur est ignorée.
  request.headers.set(PATH_HEADER, `${stripLocale(request.nextUrl.pathname)}${request.nextUrl.search}`);

  const response = localize(request);
  for (const fn of apply) fn(response);
  return response;
}

export const config = {
  matcher: ['/((?!api|auth/|_next|_vercel|.*\\..*).*)'],
};
