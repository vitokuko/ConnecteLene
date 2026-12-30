'use client';

import { startTransition, useActionState, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { RESEND_DELAY_SECONDS, RESET_CODE_LENGTH, type AuthState } from '@connectlene/core';
import { savePassword, sendCode, verifyCode } from '@/lib/actions/auth';
import { withNext } from '@/lib/access';
import { routes } from '@/lib/site';
import { Button, ButtonLink } from '../Button';
import { Field, FormAlert } from '../Field';
import { PasswordRules } from './PasswordRules';
import styles from './Auth.module.css';

type View = 'email' | 'code' | 'password' | 'done';

/** Mot de passe oublié, écrans 55 à 57 : e-mail, code à 6 chiffres, nouveau mot de passe. */
export function ResetFlow({ next }: { next: string }) {
  const t = useTranslations();
  const [view, setView] = useState<View>('email');
  const [email, setEmail] = useState('');
  const [wait, setWait] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef<View>('email');

  // Chaque écran remplace le précédent : le focus va à son titre, qui est donc annoncé.
  useEffect(() => {
    if (shown.current !== view) heading.current?.focus();
    shown.current = view;
  }, [view]);

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const title = { email: 'auth.forgot', code: 'auth.checkEmail', password: 'auth.newPasswordTitle', done: 'auth.passwordSaved' } as const;

  return (
    <>
      <h1 ref={heading} tabIndex={-1} className={styles.title}>
        {t(title[view])}
      </h1>
      {view === 'email' ? (
        <EmailView
          next={next}
          email={email}
          onEmail={setEmail}
          onSent={() => {
            setWait(RESEND_DELAY_SECONDS);
            setView('code');
          }}
        />
      ) : null}
      {view === 'code' ? (
        <CodeView
          email={email}
          wait={wait}
          onResent={() => setWait(RESEND_DELAY_SECONDS)}
          onChangeEmail={() => setView('email')}
          onVerified={() => setView('password')}
        />
      ) : null}
      {view === 'password' ? <PasswordView onSaved={() => setView('done')} /> : null}
      {view === 'done' ? (
        <ButtonLink href={next} icon="fleche-droite" fullWidth>
          {t('common.continue')}
        </ButtonLink>
      ) : null}
    </>
  );
}

/** Action serveur qui appelle `onOk` après un succès. */
function useStep(action: (state: AuthState, form: FormData) => Promise<AuthState>, onOk: () => void) {
  return useActionState(async (previous: AuthState, form: FormData) => {
    const result = await action(previous, form);
    if (result.ok) startTransition(onOk);
    return result;
  }, {});
}

function EmailView({
  next,
  email,
  onEmail,
  onSent,
}: {
  next: string;
  email: string;
  onEmail: (email: string) => void;
  onSent: () => void;
}) {
  const t = useTranslations();
  const [state, action, pending] = useStep(sendCode, onSent);
  return (
    <>
      <p className={styles.lead}>{t('auth.forgotLead')}</p>
      <FormAlert>{state.error ? t(`errors.${state.error}`) : null}</FormAlert>
      <form action={action} noValidate className="stack">
        <Field
          name="email"
          type="email"
          autoComplete="email"
          label={t('auth.email')}
          value={email}
          onChange={(event) => onEmail(event.target.value)}
          error={state.fields?.email ? t(`errors.${state.fields.email}`) : null}
        />
        <Button type="submit" icon="envoyer" fullWidth disabled={pending}>
          {t('auth.sendCode')}
        </Button>
      </form>
      <ButtonLink href={withNext(routes.login, next)} variant="text" icon="retour" fullWidth>
        {t('auth.backToLogin')}
      </ButtonLink>
    </>
  );
}

function CodeView({
  email,
  wait,
  onResent,
  onChangeEmail,
  onVerified,
}: {
  email: string;
  wait: number;
  onResent: () => void;
  onChangeEmail: () => void;
  onVerified: () => void;
}) {
  const t = useTranslations();
  const [code, setCode] = useState('');
  const [state, verify, verifying] = useStep(verifyCode, onVerified);
  const [resent, resend, resending] = useStep(sendCode, () => {
    setCode('');
    onResent();
  });
  const alert = state.error ?? resent.error;

  return (
    <>
      <p className={styles.lead}>{t('auth.checkEmailLead', { email })}</p>
      <FormAlert>{alert ? t(`errors.${alert}`) : null}</FormAlert>
      <form action={verify} noValidate className="stack">
        <input type="hidden" name="email" value={email} />
        <Field
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={RESET_CODE_LENGTH}
          label={t('auth.code')}
          hint={t('auth.spamHint')}
          value={code}
          onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
          error={state.fields?.code ? t(`errors.${state.fields.code}`) : null}
        />
        <Button type="submit" fullWidth disabled={verifying}>
          {t('common.confirm')}
        </Button>
      </form>
      <form action={resend}>
        <input type="hidden" name="email" value={email} />
        {wait > 0 ? <p className={styles.small}>{t('auth.resendIn', { seconds: wait })}</p> : null}
        <Button type="submit" variant="secondary" fullWidth disabled={wait > 0 || resending}>
          {t('auth.resend')}
        </Button>
      </form>
      <Button variant="text" icon="retour" fullWidth onClick={onChangeEmail}>
        {t('auth.changeEmail')}
      </Button>
    </>
  );
}

function PasswordView({ onSaved }: { onSaved: () => void }) {
  const t = useTranslations();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [state, action, pending] = useStep(savePassword, onSaved);
  return (
    <>
      <FormAlert>{state.error ? t(`errors.${state.error}`) : null}</FormAlert>
      <form action={action} noValidate className="stack">
        <Field
          name="password"
          type="password"
          autoComplete="new-password"
          label={t('auth.newPassword')}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          hint={<PasswordRules password={password} />}
          error={state.fields?.password ? t(`errors.${state.fields.password}`) : null}
        />
        <Field
          name="confirm"
          type="password"
          autoComplete="new-password"
          label={t('auth.confirmPassword')}
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
          error={state.fields?.confirm ? t(`errors.${state.fields.confirm}`) : null}
        />
        <Button type="submit" fullWidth disabled={pending}>
          {t('auth.savePassword')}
        </Button>
      </form>
    </>
  );
}
