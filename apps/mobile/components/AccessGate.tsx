import type { ReactNode } from 'react';
import { StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { Redirect, usePathname, useRouter, useSegments, type Href } from 'expo-router';
import { useTranslations } from 'use-intl';
import { destination, nextPath, withNext } from '@connectlene/core';
import { colors, space } from '@connectlene/ui-tokens';
import { reserved, type ReservedKind } from '@/lib/reserved';
import { useSession, type Member } from '@/lib/session';
import { BackButton } from './AuthParts';
import { TAB_BAR_SPACE } from './TabBar';
import { Body, Button, EmptyState, ErrorText, Lead, Loading, Medallion, Screen, Title } from './ui';

/** Aperçu flouté : une image fixe, comme sur le web (E01-REQ-16, INV-1). */
const PREVIEW = require('../assets/access-preview.jpg') as ImageSourcePropType;

/** Garde des écrans réservés (INV-2, INV-3) : même règle que le web. */
export function AccessGate({ kind, children }: { kind: ReservedKind; children: (member: Member) => ReactNode }) {
  const t = useTranslations();
  const router = useRouter();
  const session = useSession();
  const next = nextPath(usePathname());

  if (session.status === 'loading') return <Loading />;
  if (session.status === 'error') return <Retry />;
  if (session.status === 'visitor') {
    const { access, body } = reserved[kind];
    return (
      <Screen background={PREVIEW} header={<BackButton />} centered>
        <View style={styles.card}>
          <Medallion icon="profil" tone="gold" />
          <Title center>{t(`access.${access}`)}</Title>
          <Lead center>{t(`access.${body}`)}</Lead>
          <View style={styles.actions}>
            <Button label={t('auth.join')} icon="fleche-droite" onPress={() => router.push(withNext('/adhesion', next) as Href)} />
            <Button label={t('auth.login')} variant="secondary" onPress={() => router.push(withNext('/connexion', next) as Href)} />
          </View>
          <View>
            <Body tone="strong" center>
              {t('access.haveReferral')}
            </Body>
            <Body tone="soft" center>
              {t('access.referralBody')}
            </Body>
          </View>
        </View>
      </Screen>
    );
  }
  if (session.member.onboardingStep !== null) {
    return <Redirect href={destination(session.member.onboardingStep, next) as Href} />;
  }
  return <>{children(session.member)}</>;
}

/** Réseau coupé à l'ouverture : la session est gardée, la personne réessaie. */
export function Retry() {
  const t = useTranslations();
  const { refresh } = useSession();
  return (
    <Screen centered>
      <ErrorText>{t('errors.generic')}</ErrorText>
      <Button label={t('common.retry')} onPress={() => void refresh().catch(() => undefined)} />
    </Screen>
  );
}

/** Écran membre en attente de son epic. */
export function ReservedScreen({ kind, children }: { kind: ReservedKind; children?: ReactNode }) {
  const t = useTranslations();
  const inTabs = useSegments()[0] === '(tabs)';
  return (
    <AccessGate kind={kind}>
      {() => (
        <Screen header={inTabs ? undefined : <BackButton />} bottomSpace={inTabs ? TAB_BAR_SPACE : 0}>
          <Title>{t(reserved[kind].title)}</Title>
          <EmptyState icon={reserved[kind].icon} title={t('member.comingSoon')} body={t('member.comingSoonBody')} />
          {children}
        </Screen>
      )}
    </AccessGate>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: space[20],
    paddingVertical: space[32],
    paddingHorizontal: space[24],
    borderWidth: 1,
    borderColor: colors.bordureDouce,
    borderRadius: 28,
    backgroundColor: colors.fondSurface,
    boxShadow: '0px 16px 32px rgba(26, 20, 15, 0.12)',
  },
  actions: { gap: space[12], paddingTop: space[8] },
});
