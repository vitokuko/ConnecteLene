import type { NextRequest } from 'next/server';
import { hasLocale } from 'next-intl';
import { nextPath } from '@connectlene/core';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { destination, withNext } from '@/lib/access';
import { readMember, recordSignupQuietly } from '@/lib/server/member';
import { sessionClient } from '@/lib/server/supabase';
import { routes } from '@/lib/site';

/**
 * Retour de LinkedIn ou Google (E01-REQ-17, 22) : échange le code PKCE contre une session,
 * mesure l'inscription, puis ouvre l'étape d'accueil en cours ou la page demandée.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const next = nextPath(params.get('next'));
  const lang = params.get('lang');
  const locale = hasLocale(routing.locales, lang) ? lang : routing.defaultLocale;
  // Adresse relative : la redirection reste sur ce site, quel que soit l'hôte annoncé.
  const go = (path: string) =>
    new Response(null, {
      status: 303,
      headers: { Location: getPathname({ href: path, locale }), 'Cache-Control': 'private, no-store' },
    });

  const code = params.get('code');
  if (code) {
    try {
      const client = await sessionClient();
      const { error } = await client.auth.exchangeCodeForSession(code);
      const member = error ? null : await readMember(client);
      if (member) {
        await recordSignupQuietly(member);
        return go(destination(member.onboardingStep, next));
      }
    } catch (error) {
      console.error('auth_callback_failed', error instanceof Error ? error.message : 'unknown');
    }
  }
  const back = params.get('from') === 'login' ? routes.login : routes.join;
  return go(`${withNext(back, next)}&error=provider`);
}
