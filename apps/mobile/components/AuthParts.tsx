import { useState } from 'react';
import { useCanGoBack, useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { PASSWORD_RULES, passwordRules, type AuthState, type OAuthProvider } from '@connectlene/core';
import { colors, space } from '@connectlene/ui-tokens';
import { continueWithProvider } from '@/lib/auth';
import { useEnter } from '@/lib/navigation';
import { Icon } from './Icon';
import { Body, Button, ErrorText, fonts } from './ui';

/** « Retour », absent sur le premier écran de la pile sauf si `onPress` est donné. */
export function BackButton({ onPress }: { onPress?: () => void }) {
  const t = useTranslations('common');
  const router = useRouter();
  const canGoBack = useCanGoBack();
  return onPress || canGoBack ? <Button label={t('back')} icon="retour" variant="text" onPress={onPress ?? (() => router.back())} /> : null;
}

/** Lien vers un autre écran d'accès, sans empiler les écrans. */
export function SwitchButton({ label, href }: { label: string; href: string }) {
  const router = useRouter();
  return <Button label={label} variant="text" onPress={() => router.replace(href as Href)} />;
}

/** LinkedIn et Google : l'un sous l'autre à l'inscription (écran 03), côte à côte à la connexion (W10). */
export function ProviderButtons({ next, compact = false }: { next: string; compact?: boolean }) {
  const t = useTranslations();
  const enter = useEnter();
  const [pending, setPending] = useState(false);
  // Posé par `/auth/callback` quand le téléphone avait fermé l'app.
  const failed = useLocalSearchParams<{ error?: string }>().error === 'provider';
  const [error, setError] = useState<AuthState['error']>(failed ? 'provider' : undefined);

  async function start(provider: OAuthProvider) {
    setPending(true);
    setError(undefined);
    const result = await continueWithProvider(provider, next).catch((): AuthState => ({ error: 'provider' }));
    const final = result.ok ? await enter(next) : result;
    setError(final.error);
    setPending(false);
  }

  const linkedin = { icon: 'profil', disabled: pending, onPress: () => void start('linkedin_oidc') } as const;
  const google = { icon: 'globe', variant: 'secondary', disabled: pending, onPress: () => void start('google') } as const;
  return (
    <>
      {error ? <ErrorText>{t(`errors.${error}`)}</ErrorText> : null}
      {compact ? (
        <View style={styles.row}>
          <Button {...linkedin} variant="secondary" align="fill" label={t('auth.linkedin')} spoken={t('auth.withLinkedin')} />
          <Button {...google} align="fill" label={t('auth.google')} spoken={t('auth.withGoogle')} />
        </View>
      ) : (
        <>
          <Button {...linkedin} label={t('auth.withLinkedin')} />
          <Button {...google} label={t('auth.withGoogle')} />
        </>
      )}
    </>
  );
}

export function OrDivider() {
  const t = useTranslations('auth');
  return (
    <View style={styles.divider}>
      <View style={styles.line} />
      <Body tone="soft">{t('or')}</Body>
      <View style={styles.line} />
    </View>
  );
}

/** Règles du mot de passe (écran 61) : icône et mot « fait » ou « manquant », jamais la couleur seule. */
export function PasswordRules({ password }: { password: string }) {
  const t = useTranslations('auth.rules');
  const state = passwordRules(password);
  return (
    <View style={styles.rules}>
      {PASSWORD_RULES.map((rule) => {
        const done = state[rule];
        const color = done ? colors.retourSucces : colors.texteSecondaire;
        return (
          <View key={rule} accessible accessibilityLabel={`${t(rule)} · ${t(done ? 'done' : 'missing')}`} style={styles.rule}>
            <Icon name={done ? 'verifie' : 'fermer'} size={20} color={color} />
            <Body tone={done ? 'main' : 'soft'}>{t(rule)}</Body>
            <Text style={[styles.state, { color }]}>{`· ${t(done ? 'done' : 'missing')}`}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space[12] },
  divider: { flexDirection: 'row', alignItems: 'center', gap: space[12] },
  line: { flex: 1, height: 1, backgroundColor: colors.bordureDouce },
  rules: { gap: 4 },
  rule: { flexDirection: 'row', flexWrap: 'wrap', minHeight: 32, alignItems: 'center', gap: 10 },
  state: { fontFamily: fonts.strong, fontSize: 14, lineHeight: 20 },
});
