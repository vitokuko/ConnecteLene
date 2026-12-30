import { useState } from 'react';
import { Redirect, useRouter, type Href } from 'expo-router';
import { useTranslations } from 'use-intl';
import { destination, withNext, type AuthState } from '@connectlene/core';
import { BackButton, OrDivider, ProviderButtons, SwitchButton } from '@/components/AuthParts';
import { Button, ErrorText, Field, Screen, Title } from '@/components/ui';
import { logIn } from '@/lib/auth';
import { useEnter, useNext } from '@/lib/navigation';
import { useSession } from '@/lib/session';

/** Connexion (E01-REQ-23). */
export default function LoginScreen() {
  const t = useTranslations();
  const router = useRouter();
  const next = useNext();
  const enter = useEnter();
  const session = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [{ error, fields }, setState] = useState<AuthState>({});

  if (session.status === 'member' && !pending) return <Redirect href={destination(session.member.onboardingStep, next) as Href} />;

  async function submit() {
    setPending(true);
    const result = await logIn({ email, password }).catch((): AuthState => ({ error: 'generic' }));
    setState(result.ok ? await enter(next) : result);
    setPending(false);
  }

  return (
    <Screen
      header={<BackButton />}
      actions={<Button label={t('auth.login')} icon="fleche-droite" disabled={pending} onPress={() => void submit()} />}
    >
      <Title>{t('auth.loginTitle')}</Title>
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
      <Field
        label={t('auth.password')}
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoComplete="current-password"
        secureTextEntry
        error={fields?.password ? t(`errors.${fields.password}`) : null}
      />
      <Button
        label={t('auth.forgot')}
        icon="alerte"
        variant="text"
        align="start"
        onPress={() => router.push(withNext('/mot-de-passe-oublie', next) as Href)}
      />
      <OrDivider />
      <ProviderButtons next={next} compact />
      <SwitchButton label={t('auth.notMemberJoin')} href={withNext('/adhesion', next)} />
    </Screen>
  );
}
