import { Image, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useTranslations } from 'use-intl';
import { colors, radius, space } from '@connectlene/ui-tokens';
import { Icon } from './Icon';
import { fonts } from './ui';

const FRIEZE = require('../assets/frise-manjak.png') as ImageSourcePropType;

/** Frise « manjak », signature Teranga (Figma 9:136), répétée sur la largeur. Décorative. */
export function ManjakFrieze() {
  return (
    <View style={styles.frieze}>
      <Image source={FRIEZE} accessible={false} resizeMode="cover" style={styles.friezeImage} />
      <Image source={FRIEZE} accessible={false} resizeMode="cover" style={styles.friezeImage} />
    </View>
  );
}

/** Cartouche nuit du logo. Logo provisoire : la cliente fournit le fichier (question n° 25). */
export function LogoTile({ size = 56 }: { size?: number }) {
  return (
    <View style={[styles.tile, { width: size, height: size }]}>
      <Icon name="cercles" size={size * 0.6} color={colors.fondOr} />
    </View>
  );
}

/** Lancement (écran 01), le temps de relire la session. */
export function Launch() {
  const t = useTranslations();
  return (
    <View style={styles.launch} accessible accessibilityLabel={t('state.loading')}>
      <StatusBar style="light" />
      <View style={styles.launchLogo}>
        <Icon name="cercles" size={96} color={colors.fondOr} />
        <Text style={styles.launchName}>{t('brand.name')}</Text>
      </View>
      <ManjakFrieze />
    </View>
  );
}

const styles = StyleSheet.create({
  frieze: { flexDirection: 'row', height: 12, overflow: 'hidden' },
  friezeImage: { width: 480, height: 12 },
  tile: { alignItems: 'center', justifyContent: 'center', borderRadius: radius.l, backgroundColor: colors.fondNuit },
  launch: { flex: 1, backgroundColor: colors.fondNuit },
  launchLogo: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space[8] },
  launchName: { fontFamily: fonts.title, fontSize: 32, lineHeight: 40, color: colors.texteSurNuit },
});
