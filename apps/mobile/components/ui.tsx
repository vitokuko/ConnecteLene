import type { ReactNode } from 'react';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
  type ImageSourcePropType,
  type TextInputProps,
  type TextProps,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslations } from 'use-intl';
import { colors, radius, space, target } from '@connectlene/ui-tokens';
import { Icon, type IconName } from './Icon';

export const fonts = {
  title: 'Fraunces_600SemiBold',
  figures: 'Fraunces_400Regular',
  body: 'Manrope_400Regular',
  strong: 'Manrope_700Bold',
} as const;

type ScreenProps = {
  children: ReactNode;
  /** Bouton « Retour », en haut à gauche. */
  header?: ReactNode;
  /** Actions fixes en bas, au-dessus du clavier. */
  actions?: ReactNode;
  /** Bord bas de l'écran (frise). */
  footer?: ReactNode;
  background?: ImageSourcePropType;
  /** Contenu centré en hauteur (page d'accès). */
  centered?: boolean;
  /** Hauteur laissée libre en bas pour la barre flottante. */
  bottomSpace?: number;
};

export function Screen({ children, header, actions, footer, background, centered = false, bottomSpace = 0 }: ScreenProps) {
  const insets = useSafeAreaInsets();
  // Texte très agrandi : les actions défilent avec le contenu au lieu de le recouvrir.
  const fixed = useWindowDimensions().fontScale <= 1.3;
  const bar = actions ? (
    <View style={[styles.actions, fixed && styles.actionsFixed, fixed && { paddingBottom: footer ? space[16] : Math.max(insets.bottom, space[16]) }]}>
      {actions}
    </View>
  ) : null;
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      {background ? <Image source={background} accessible={false} resizeMode="cover" style={styles.background} testID="fond" /> : null}
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {header ? <View style={styles.header}>{header}</View> : null}
        <ScrollView
          style={styles.fill}
          contentContainerStyle={[
            styles.content,
            !header && styles.contentTop,
            centered && styles.centered,
            { paddingBottom: space[24] + bottomSpace + (bar && fixed ? 0 : insets.bottom) },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {children}
          {fixed ? null : bar}
        </ScrollView>
        {fixed ? bar : null}
      </KeyboardAvoidingView>
      {footer}
    </SafeAreaView>
  );
}

export function Loading() {
  const t = useTranslations('state');
  return (
    <SafeAreaView style={[styles.screen, styles.loading]}>
      <ActivityIndicator color={colors.actionPrincipale} accessibilityLabel={t('loading')} />
    </SafeAreaView>
  );
}

/** Titre/T1. */
export function Title({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <Text accessibilityRole="header" style={[styles.title, center && styles.center]}>
      {children}
    </Text>
  );
}

/** Titre/T2. */
export function Heading({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <Text accessibilityRole="header" style={[styles.heading, center && styles.center]}>
      {children}
    </Text>
  );
}

/** Texte/Libellé : petites capitales au-dessus d'une rubrique. */
export function Label({ children, header = false }: { children: ReactNode; header?: boolean }) {
  return (
    <Text accessibilityRole={header ? 'header' : undefined} style={styles.label}>
      {children}
    </Text>
  );
}

/** Texte/Grand : chapeau sous un titre. */
export function Lead({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return <Text style={[styles.lead, center && styles.center]}>{children}</Text>;
}

export function Body({ children, tone = 'main', center = false, ...props }: TextProps & { tone?: 'main' | 'soft' | 'strong'; center?: boolean }) {
  return (
    <Text {...props} style={[styles.body, tone === 'soft' && styles.soft, tone === 'strong' && styles.strong, center && styles.center]}>
      {children}
    </Text>
  );
}

type ButtonProps = {
  label: string;
  onPress: () => void;
  icon?: IconName;
  variant?: 'primary' | 'secondary' | 'text';
  disabled?: boolean;
  /** Texte plus long que le mot affiché, pour les lecteurs d'écran. Contient le mot affiché. */
  spoken?: string;
  /** Pourquoi le bouton est désactivé, lu avec lui. */
  hint?: string;
  /** « start » : bouton texte aligné sur le contenu ; « fill » : partage une ligne. */
  align?: 'start' | 'fill';
};

/** Bouton (Figma 8:95) : une seule action principale par écran, 64 px ; les autres 56 px. */
export function Button({ label, onPress, icon, variant = 'primary', disabled = false, spoken, hint, align }: ButtonProps) {
  const primary = variant === 'primary';
  const color = disabled ? colors.texteDesactive : primary ? colors.texteSurAction : colors.textePrincipal;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken ?? label}
      accessibilityHint={hint}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        primary && styles.primary,
        variant === 'secondary' && styles.secondary,
        pressed && (primary ? styles.primaryPressed : styles.pressed),
        disabled && primary && styles.disabled,
        disabled && variant === 'secondary' && styles.secondaryDisabled,
        align === 'start' && styles.start,
        align === 'fill' && styles.fill,
      ]}
    >
      {icon ? <Icon name={icon} color={color} /> : null}
      <Text style={[primary ? styles.buttonText : styles.buttonTextSmall, { color }]}>{label}</Text>
    </Pressable>
  );
}

type FieldProps = Omit<TextInputProps, 'style' | 'accessibilityLabel'> & {
  label: string;
  hint?: string;
  error?: string | null;
  /** Propose « Afficher le mot de passe » (champ secret). */
  revealable?: boolean;
  children?: ReactNode;
};

/** Champ (Figma 9:69) : libellé visible, aide sous la saisie, erreur lue avec le champ et annoncée. */
export function Field({ label, hint, error, secureTextEntry, revealable = true, children, ...input }: FieldProps) {
  const t = useTranslations();
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      <Body tone="strong">{label}</Body>
      <TextInput
        {...input}
        accessibilityLabel={label}
        accessibilityHint={error ? `${t('errors.errorPrefix')} ${error}` : hint}
        secureTextEntry={secureTextEntry && !visible}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[styles.input, focused && styles.inputFocused, error ? styles.inputError : null]}
      />
      {error ? <ErrorText>{error}</ErrorText> : null}
      {hint ? <Body tone="soft">{hint}</Body> : null}
      {secureTextEntry && revealable ? (
        <Pressable accessibilityRole="button" onPress={() => setVisible((v) => !v)} style={styles.reveal}>
          <Body tone="strong">{t(visible ? 'auth.hidePassword' : 'auth.showPassword')}</Body>
        </Pressable>
      ) : null}
      {children}
    </View>
  );
}

/** Code reçu par e-mail (écran 60) : un seul champ, affiché en cases. */
export function CodeField({ label, value, length, onChange, error }: { label: string; value: string; length: number; onChange: (code: string) => void; error?: string | null }) {
  const t = useTranslations();
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      <Body tone="strong">{label}</Body>
      <View>
        <View style={styles.boxes} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {Array.from({ length }, (_, index) => (
            <View
              key={index}
              style={[
                styles.box,
                index < value.length && styles.boxFilled,
                focused && index === value.length && styles.boxCurrent,
                error ? styles.inputError : null,
              ]}
            >
              <Text style={styles.digit} maxFontSizeMultiplier={1.3}>
                {value[index] ?? ''}
              </Text>
            </View>
          ))}
        </View>
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={error ? `${t('errors.errorPrefix')} ${error}` : undefined}
          value={value}
          onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, length))}
          keyboardType="number-pad"
          autoComplete="one-time-code"
          textContentType="oneTimeCode"
          caretHidden
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={styles.boxesInput}
        />
      </View>
      {error ? <ErrorText>{error}</ErrorText> : null}
    </View>
  );
}

export function ErrorText({ children }: { children: ReactNode }) {
  return (
    <View style={styles.errorRow}>
      <Icon name="alerte" size={20} color={colors.retourErreur} />
      <Text accessibilityRole="alert" accessibilityLiveRegion="assertive" style={[styles.body, styles.error]}>
        {children}
      </Text>
    </View>
  );
}

type ChoiceProps = { label: string; checked: boolean; onPress: () => void };
const checkbox = ({ label, checked, onPress }: ChoiceProps) =>
  ({ accessibilityRole: 'checkbox', accessibilityLabel: label, accessibilityState: { checked }, onPress }) as const;

/** Puce de sélection (étape 3, Figma 30:819). */
export function Chip(props: ChoiceProps) {
  const { label, checked } = props;
  const color = checked ? colors.texteSurNuit : colors.textePrincipal;
  return (
    <Pressable {...checkbox(props)} style={[styles.chip, checked && styles.chipChecked]}>
      <Icon name={checked ? 'verifie' : 'plus'} size={20} color={color} />
      <Text style={[styles.body, styles.strong, styles.shrink, { color }]}>{label}</Text>
    </Pressable>
  );
}

/** Carte de choix (étape 4, Figma 30:807). */
export function ChoiceCard({ icon, ...props }: ChoiceProps & { icon: IconName }) {
  const { label, checked } = props;
  return (
    <Pressable {...checkbox(props)} style={[styles.choiceCard, checked && styles.choiceCardChecked]}>
      <View style={[styles.disc, checked && styles.discChecked]}>
        <Icon name={icon} color={checked ? colors.texteSurNuit : colors.textePrincipal} />
      </View>
      <Text style={styles.choiceTitle}>{label}</Text>
      <View style={[styles.ring, checked && styles.ringChecked]}>
        {checked ? <Icon name="verifie" size={18} color={colors.texteSurNuit} /> : null}
      </View>
    </Pressable>
  );
}

/** Pastille ronde avec icône, au-dessus d'un titre centré. */
export function Medallion({ icon, tone = 'surface' }: { icon: IconName; tone?: 'surface' | 'gold' }) {
  return (
    <View style={[styles.medallion, tone === 'gold' && styles.gold]}>
      <Icon name={icon} size={32} />
    </View>
  );
}

/** État vide (Figma 183:1485). */
export function EmptyState({ icon, title, body }: { icon: IconName; title: string; body: string }) {
  return (
    <View style={styles.empty}>
      <Medallion icon={icon} />
      <Heading center>{title}</Heading>
      <Lead center>{body}</Lead>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  shrink: { flexShrink: 1 },
  center: { textAlign: 'center' },
  background: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  screen: { flex: 1, backgroundColor: colors.fondPage },
  loading: { alignItems: 'center', justifyContent: 'center' },
  header: { minHeight: target.confort, alignItems: 'flex-start', paddingHorizontal: space[8] },
  content: { flexGrow: 1, gap: space[24], paddingTop: space[8], paddingHorizontal: space[24] },
  contentTop: { paddingTop: space[24] },
  centered: { justifyContent: 'center' },
  actions: { gap: space[8] },
  actionsFixed: { paddingTop: space[12], paddingHorizontal: space[24], backgroundColor: colors.fondPage },
  title: { fontFamily: fonts.title, fontSize: 32, lineHeight: 36, color: colors.textePrincipal },
  heading: { fontFamily: fonts.title, fontSize: 24, lineHeight: 30, color: colors.textePrincipal },
  label: { fontFamily: fonts.strong, fontSize: 16, lineHeight: 21, letterSpacing: 1.28, textTransform: 'uppercase', color: colors.texteSecondaire },
  lead: { fontFamily: fonts.body, fontSize: 18, lineHeight: 27, color: colors.texteSecondaire },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.textePrincipal },
  soft: { color: colors.texteSecondaire },
  strong: { fontFamily: fonts.strong },
  errorRow: { flexDirection: 'row', gap: space[8] },
  error: { flex: 1, fontFamily: fonts.strong, color: colors.retourErreur },
  button: {
    flexDirection: 'row',
    minHeight: target.confort,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[12],
    paddingHorizontal: space[24],
    paddingVertical: space[8],
    borderRadius: radius.l,
  },
  start: { alignSelf: 'flex-start', paddingHorizontal: 0 },
  primary: { minHeight: 64, backgroundColor: colors.actionPrincipale },
  primaryPressed: { backgroundColor: colors.actionPrincipalePressee },
  pressed: { backgroundColor: colors.fondSable },
  secondary: { borderWidth: 1.5, borderColor: colors.bordureForte, backgroundColor: colors.fondSurface },
  disabled: { backgroundColor: colors.actionDesactivee },
  secondaryDisabled: { borderColor: colors.bordureDouce },
  buttonText: { flexShrink: 1, fontFamily: fonts.strong, fontSize: 18, lineHeight: 24, textAlign: 'center' },
  buttonTextSmall: { flexShrink: 1, fontFamily: fonts.strong, fontSize: 16, lineHeight: 24, textAlign: 'center' },
  field: { gap: space[8] },
  input: {
    minHeight: target.confort,
    paddingHorizontal: space[16],
    borderWidth: 1.5,
    // Plus foncé que Figma (bordure/douce) : 3:1 demandé autour d'un champ (WCAG 1.4.11, INV-12).
    borderColor: colors.texteSecondaire,
    borderRadius: radius.m,
    backgroundColor: colors.fondSurface,
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.textePrincipal,
  },
  inputFocused: { borderWidth: 2, borderColor: colors.bordureFocus },
  inputError: { borderWidth: 2, borderColor: colors.retourErreur },
  reveal: { alignSelf: 'flex-start', justifyContent: 'center', minHeight: target.min },
  boxes: { flexDirection: 'row', gap: space[8] },
  box: {
    flex: 1,
    maxWidth: 56,
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.texteSecondaire,
    borderRadius: 14,
    backgroundColor: colors.fondSurface,
  },
  boxFilled: { borderColor: colors.bordureForte },
  boxCurrent: { borderWidth: 2, borderColor: colors.bordureFocus },
  digit: { fontFamily: fonts.figures, fontSize: 28, lineHeight: 34, color: colors.textePrincipal },
  boxesInput: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', color: 'transparent', opacity: 0.02 },
  chip: {
    flexDirection: 'row',
    minHeight: target.confort,
    maxWidth: '100%',
    alignItems: 'center',
    gap: space[8],
    paddingLeft: space[16],
    paddingRight: space[20],
    borderWidth: 1.5,
    borderColor: colors.bordureForte,
    borderRadius: 28,
    backgroundColor: colors.fondSurface,
  },
  chipChecked: { borderColor: colors.fondNuit, backgroundColor: colors.fondNuit },
  choiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[16],
    padding: space[20],
    borderWidth: 2,
    borderColor: colors.bordureDouce,
    borderRadius: radius.l,
    backgroundColor: colors.fondSurface,
  },
  choiceCardChecked: { borderColor: colors.bordureForte, backgroundColor: colors.fondSable },
  choiceTitle: { flex: 1, fontFamily: fonts.strong, fontSize: 20, lineHeight: 28, color: colors.textePrincipal },
  disc: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: colors.fondSable },
  discChecked: { backgroundColor: colors.fondNuit },
  ring: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.bordureForte, borderRadius: 14 },
  ringChecked: { borderColor: colors.fondNuit, backgroundColor: colors.fondNuit },
  medallion: { width: 72, height: 72, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', borderRadius: 36, backgroundColor: colors.fondSurface },
  gold: { backgroundColor: colors.fondOrDoux },
  empty: { gap: space[12], paddingVertical: space[32], paddingHorizontal: space[24], borderRadius: 24, backgroundColor: colors.fondSable },
});
