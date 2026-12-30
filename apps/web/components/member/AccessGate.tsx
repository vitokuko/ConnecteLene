import type { ReactNode } from 'react';
import { headers } from 'next/headers';
import { getLocale } from 'next-intl/server';
import { nextPath } from '@connectlene/core';
import { redirect } from '@/i18n/navigation';
import { destination, PATH_HEADER } from '@/lib/access';
import type { ReservedKind } from '@/lib/reserved';
import { getSessionMember, type SessionMember } from '@/lib/server/member';
import { PublicChrome } from '../PublicChrome';
import { AccessPage } from './AccessPage';
import { MemberChrome } from './MemberChrome';

/**
 * Garde des pages réservées (INV-2). Sans session : la page d'accès, qui retient l'adresse
 * demandée. Accueil inachevé : l'étape en cours. Sinon : le contenu, construit seulement là,
 * pour qu'aucune donnée ne soit lue avant d'avoir une session.
 */
export async function AccessGate({ kind, children }: { kind: ReservedKind; children: (member: SessionMember) => ReactNode }) {
  const next = nextPath((await headers()).get(PATH_HEADER));
  const member = await getSessionMember();
  if (!member) {
    return (
      <PublicChrome next={next}>
        <AccessPage kind={kind} next={next} />
      </PublicChrome>
    );
  }
  if (member.onboardingStep !== null) {
    return redirect({ href: destination(member.onboardingStep, next), locale: await getLocale() });
  }
  return <MemberChrome>{children(member)}</MemberChrome>;
}
