import { useState } from 'react';
import { Redirect, type Href } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { destination, withNext, type AuthState } from '@connectlene/core';
import { colors, space } from '@connectlene/ui-tokens';
import { BackButton, PasswordRules, ProviderButtons, SwitchButton } from '@/components/AuthParts';
import { Icon } from '@/components/Icon';
import { Body, Button, ErrorText, Field, Lead, Screen, Title } from '@/components/ui';
import { signUp } from '@/lib/auth';
import { env } from '@/lib/env';
import { useEnter, useNext } from '@/lib/navigation';
import { useSession } from '@/lib/session';

const PERKS = ['badgeLater', 'perks.circles', 'perks.free'] as const;

/** Créer un compte (écran 03) : LinkedIn, Google ou e-mail. */
export default function SignupScreen() {
  const t = useTranslations();
  const next = useNext();
  const enter = useEnter();
  const session = useSession();
  const [byEmail, setByEmail] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [{ error, fields }, setState] = useState<AuthState>({});

  if (session.status === 'member' && !pending) return <Redirect href={destination(session.member.onboardingStep, next) as Href} />;

  async function submit() {
    setPending(true);
    const result = await signUp({ email, password }).catch((): AuthState => ({ error: 'generic' }));
    setState(result.ok ? await enter(next) : result);
    setPending(false);
  }

  const page = (path: string) => (chunks: React.ReactNode) => (
    <Text accessibilityRole="link" style={styles.link} onPress={() => void openBrowserAsync(`${env.apiUrl}${path}`)}>
      {chunks}
    </Text>
  );
  const terms = (
    <Body tone="soft" center>
      {t.rich('auth.terms', { charter: page('/charte'), terms: page('/conditions') })}
    </Body>
  );
  const login = withNext('/connexion', next);

  if (byEmail) {
    return (
      <Screen
        header={<BackButton onPress={() => setByEmail(false)} />}
        actions={<Button label={t('auth.createAccount')} icon="fleche-droite" disabled={pending} onPress={() => void submit()} />}
      >
        <Title>{t('auth.signupAppTitle')}</Title>
        {error ? <ErrorText>{t(`errors.${error}`)}</ErrorText> : null}
        <Field
          label={t('auth.email')}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          error={fields?.email ? t(`errors.${fields.email}`) : null}
        />
        {fields?.email === 'emailTaken' ? <SwitchButton label={t('auth.login')} href={login} /> : null}
        <Field
          label={t('auth.password')}
          value={password}
          onChangeText={setPassword}
          autoCapitalize="none"
          autoComplete="new-password"
          secureTextEntry
          error={fields?.password ? t(`errors.${fields.password}`) : null}
        >
          <PasswordRules password={password} />
        </Field>
        {terms}
      </Screen>
    );
  }

  return (
    <Screen
      header={<BackButton />}
      actions={
        <>
          <ProviderButtons next={next} />
          <Button label={t('auth.withEmail')} icon="messages" variant="text" onPress={() => setByEmail(true)} />
          {terms}
        </>
      }
    >
      <View style={styles.heading}>
        <Title>{t('auth.signupAppTitle')}</Title>
        <Lead>{t('auth.signupAppLead')}</Lead>
      </View>
      <View style={styles.perks}>
        {PERKS.map((perk) => (
          <View key={perk} style={styles.perk}>
            <View style={styles.perkIcon}>
              <Icon name="verifie" size={22} />
            </View>
            <Text style={styles.perkText}>{t(`auth.${perk}`)}</Text>
          </View>
        ))}
      </View>
      <SwitchButton label={t('auth.haveAccount')} href={login} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { gap: space[12] },
  link: { textDecorationLine: 'underline' },
  perks: { gap: space[16] },
  perk: { flexDirection: 'row', alignItems: 'center', gap: space[16] },
  perkIcon: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 20, backgroundColor: colors.fondSable },
  perkText: { flex: 1, fontFamily: 'Manrope_400Regular', fontSize: 18, lineHeight: 27, color: colors.textePrincipal },
});
