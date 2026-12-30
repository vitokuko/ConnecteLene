import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { LOCALE_COOKIE, routing } from './i18n/routing';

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
export default function proxy(request: NextRequest) {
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

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
