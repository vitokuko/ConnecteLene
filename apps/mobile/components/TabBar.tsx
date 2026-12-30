import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Tabs } from 'expo-router/js-tabs';
import { useTranslations } from 'use-intl';
import { colors, radius, space } from '@connectlene/ui-tokens';
import { Icon, type IconName } from './Icon';
import { fonts } from './ui';

/** Barre de l'app : Accueil, Cercles, Événements, Messages, Profil (D-03, E01-REQ-27). */
export const TABS = [
  { name: 'fil', label: 'nav.home', icon: 'accueil' },
  { name: 'cercles', label: 'nav.circles', icon: 'cercles' },
  { name: 'evenements', label: 'nav.events', icon: 'calendrier' },
  { name: 'messages', label: 'nav.messages', icon: 'messages' },
  { name: 'profil', label: 'nav.profile', icon: 'profil' },
] as const satisfies readonly { name: string; label: string; icon: IconName }[];

const HEIGHT = 76;
/** Place à laisser sous le contenu, qui passe derrière la barre. */
export const TAB_BAR_SPACE = HEIGHT + space[16];

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

/** Barre flottante (Figma 22:807) : pilule à 16 px des bords, onglet actif en latérite. */
export function TabBar({ state, emitter, navigateToTab }: TabBarProps) {
  const t = useTranslations();
  const insets = useSafeAreaInsets();
  return (
    <View accessibilityRole="tablist" style={[styles.bar, { bottom: Math.max(insets.bottom, space[16]) }]}>
      {TABS.map(({ name, label, icon }) => {
        const index = state.routes.findIndex((route) => route.name === name);
        const selected = state.index === index;
        const color = selected ? colors.texteSurAction : colors.texteSecondaire;
        const press = () => {
          const { key } = state.routes[index]!;
          const event = emitter.emit({ type: 'tabPress', target: key, canPreventDefault: true });
          if (!selected && !event.defaultPrevented) navigateToTab(key);
        };
        return (
          <Pressable
            key={name}
            accessibilityRole="tab"
            accessibilityLabel={t(label)}
            accessibilityState={{ selected }}
            onPress={press}
            style={[styles.tab, selected && styles.active]}
          >
            <Icon name={icon} color={color} />
            <Text maxFontSizeMultiplier={1.2} numberOfLines={1} style={[styles.label, selected && styles.activeLabel, { color }]}>
              {t(label)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: space[16],
    right: space[16],
    height: HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space[8],
    borderWidth: 1,
    borderColor: colors.bordureDouce,
    borderRadius: radius.pilule,
    backgroundColor: colors.fondSurface,
    boxShadow: '0px 8px 24px rgba(26, 20, 15, 0.12)',
  },
  // Cinq onglets (D-03) au lieu de quatre dans Figma : largeur selon le mot, texte à 12 px.
  tab: { flexGrow: 1, height: 60, alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: 6, borderRadius: radius.pilule },
  active: { paddingHorizontal: 12, backgroundColor: colors.actionPrincipale },
  label: { fontFamily: fonts.body, fontSize: 12, lineHeight: 17 },
  activeLabel: { fontFamily: fonts.strong },
});
