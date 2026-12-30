import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { AccessGate } from '@/components/member/AccessGate';
import { MemberHome } from '@/components/member/MemberHome';
import { reservedMetadata } from '@/components/member/reservedPage';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = reservedMetadata('feed');

/** Accueil membre (écran 51, E01-REQ-26). Le fil lui-même arrive avec E02. */
export default async function FeedPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  return <AccessGate kind="feed">{(member) => <MemberHome fullName={member.fullName} circles={member.circles.length} />}</AccessGate>;
}
