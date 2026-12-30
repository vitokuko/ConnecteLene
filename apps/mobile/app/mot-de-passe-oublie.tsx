import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { passwordRules, RESEND_DELAY_SECONDS, RESET_CODE_LENGTH, withNext, type AuthState } from '@connectlene/core';
import { colors, space, target } from '@connectlene/ui-tokens';
import { BackButton, PasswordRules, SwitchButton } from '@/components/AuthParts';
import { Body, Button, CodeField, ErrorText, Field, fonts, Lead, Screen, Title } from '@/components/ui';
import { savePassword, sendCode, verifyCode } from '@/lib/auth';
import { useEnter, useNext } from '@/lib/navigation';

type Step = 'email' | 'code' | 'password' | 'done';
const TITLES = { email: 'auth.forgot', code: 'auth.checkEmail', password: 'auth.newPasswordTitle', done: 'auth.passwordSaved' } as const;

/** Mot de passe oublié (écrans 59 à 61, E01-REQ-24, 25). */
export default function ForgotScreen() {
  const t = useTranslations();
  const next = useNext();
  const enter = useEnter();
  const [view, setView] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [wait, setWait] = useState(0);
  const [pending, setPending] = useState(false);
  const [{ error, fields }, setState] = useState<AuthState>({});

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  async function run(action: () => Promise<AuthState>, onOk?: () => void) {
    setPending(true);
    const result = await action().catch((): AuthState => ({ error: 'generic' }));
    setState(result);
    if (result.ok) onOk?.();
    setPending(false);
  }
  const send = () =>
    run(
      () => sendCode(email),
      () => {
        setCode('');
        setWait(RESEND_DELAY_SECONDS);
        setView('code');
      },
    );

  const verify = (value: string) => run(() => verifyCode({ email, code: value }), () => setView('password'));
  const changeEmail = () => {
    setState({});
    setView('email');
  };
  const rulesMet = Object.values(passwordRules(password)).every(Boolean);

  const actions = {
    email: (
      <>
        <Button label={t('auth.sendCode')} icon="envoyer" disabled={pending} onPress={() => void send()} />
        <SwitchButton label={t('auth.backToLogin')} href={withNext('/connexion', next)} />
      </>
    ),
    code: (
      <>
        <Button label={t('common.confirm')} disabled={pending || code.length < RESET_CODE_LENGTH} onPress={() => void verify(code)} />
        <Button label={t('auth.changeEmail')} variant="text" onPress={changeEmail} />
      </>
    ),
    password: (
      <Button
        label={t('auth.savePassword')}
        disabled={pending || !rulesMet}
        onPress={() => void run(() => savePassword({ password, confirm }), () => setView('done'))}
      />
    ),
    done: <Button label={t('common.continue')} icon="fleche-droite" disabled={pending} onPress={() => void run(() => enter(next))} />,
  };

  return (
    <Screen
      header={view === 'email' ? <BackButton /> : view === 'code' ? <BackButton onPress={changeEmail} /> : undefined}
      actions={actions[view]}
    >
      <View style={styles.heading}>
        <Title>{t(TITLES[view])}</Title>
        {view === 'email' ? <Lead>{t('auth.forgotLead')}</Lead> : null}
        {view === 'code' ? <Lead>{t('auth.checkEmailLead', { email })}</Lead> : null}
      </View>
      {error ? <ErrorText>{t(`errors.${error}`)}</ErrorText> : null}
      {view === 'email' ? (
        <Field
          label={t('auth.email')}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          error={fields?.email ? t(`errors.${fields.email}`) : null}
        />
      ) : null}
      {view === 'code' ? (
        <>
          <CodeField
            label={t('auth.code')}
            value={code}
            length={RESET_CODE_LENGTH}
            onChange={(value) => {
              setCode(value);
              // Validation automatique au 6e chiffre (écran 60).
              if (value.length === RESET_CODE_LENGTH && value !== code && !pending) void verify(value);
            }}
            error={fields?.code ? t(`errors.${fields.code}`) : null}
          />
          <View>
            <Body tone="soft">{t('auth.spamHint')}</Body>
            {wait > 0 ? (
              <View style={styles.wait}>
                <Text style={styles.waitText}>{t('auth.resendIn', { seconds: wait })}</Text>
              </View>
            ) : (
              <Button label={t('auth.resend')} variant="text" align="start" disabled={pending} onPress={() => void send()} />
            )}
          </View>
        </>
      ) : null}
      {view === 'password' ? (
        <>
          <Field
            label={t('auth.newPassword')}
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
            autoComplete="new-password"
            secureTextEntry
            error={fields?.password ? t(`errors.${fields.password}`) : null}
          >
            <PasswordRules password={password} />
          </Field>
          <Field
            label={t('auth.confirmPassword')}
            value={confirm}
            onChangeText={setConfirm}
            revealable={false}
            autoCapitalize="none"
            autoComplete="new-password"
            secureTextEntry
            error={fields?.confirm ? t(`errors.${fields.confirm}`) : null}
          />
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { gap: space[12] },
  wait: { minHeight: target.confort, justifyContent: 'center' },
  waitText: { fontFamily: fonts.strong, fontSize: 16, lineHeight: 24, color: colors.texteSecondaire },
});
