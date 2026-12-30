import { Redirect, useRouter, type Href } from 'expo-router';
import { Image, StyleSheet, useWindowDimensions, View, type ImageSourcePropType } from 'react-native';
import { useTranslations } from 'use-intl';
import { space } from '@connectlene/ui-tokens';
import { destination, MEMBER_HOME } from '@connectlene/core';
import { Retry } from '@/components/AccessGate';
import { Launch, ManjakFrieze } from '@/components/Brand';
import { Button, Lead, Screen, Title } from '@/components/ui';
import { useSession } from '@/lib/session';

const ILLUSTRATION = require('../assets/bienvenue.jpg') as ImageSourcePropType;

/** Lancement et Bienvenue (écrans 01 et 02). Un membre reprend où il s'est arrêté. */
export default function WelcomeScreen() {
  const t = useTranslations('auth');
  const router = useRouter();
  const session = useSession();
  // 300 px dans Figma (844 px de haut), moins sur un petit téléphone.
  const side = Math.min(300, Math.round(useWindowDimensions().height * 0.36));
  if (session.status === 'loading') return <Launch />;
  if (session.status === 'error') return <Retry />;
  if (session.status === 'member') return <Redirect href={destination(session.member.onboardingStep, MEMBER_HOME) as Href} />;
  return (
    <Screen
      actions={
        <>
          <Button label={t('join')} icon="fleche-droite" onPress={() => router.push('/adhesion')} />
          <Button label={t('haveAccount')} icon="profil" variant="text" onPress={() => router.push('/connexion')} />
        </>
      }
      footer={<ManjakFrieze />}
    >
      <Image source={ILLUSTRATION} accessible={false} style={[styles.illustration, { width: side, height: side }]} />
      <View style={styles.text}>
        <Title center>{t('welcome.title')}</Title>
        <Lead center>{t('welcome.body')}</Lead>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  illustration: { alignSelf: 'center', borderRadius: 40 },
  text: { gap: space[12] },
});
