'use client';

import { useActionState, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { signUp } from '@/lib/actions/auth';
import { withNext } from '@/lib/access';
import { routes } from '@/lib/site';
import { Button } from '../Button';
import { Field, FormAlert } from '../Field';
import { PasswordRules } from './PasswordRules';
import { ProviderButtons } from './ProviderButtons';
import styles from './Auth.module.css';

/** W04 : LinkedIn, Google, puis « Utiliser mon e-mail » qui ouvre l'e-mail et le mot de passe. */
export function SignupPanel({ next, providerFailed }: { next: string; providerFailed: boolean }) {
  const t = useTranslations();
  const [byEmail, setByEmail] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [state, action, pending] = useActionState(signUp, {});
  const { fields, error } = state;

  return (
    <>
      <FormAlert>{error ? t(`errors.${error}`) : providerFailed && !byEmail ? t('errors.provider') : null}</FormAlert>
      <ProviderButtons next={next} from="join" />
      {byEmail ? (
        <form action={action} noValidate className="stack" aria-label={t('auth.signupEmailTitle')}>
          <input type="hidden" name="next" value={next} />
          <Field
            name="email"
            type="email"
            autoComplete="email"
            autoFocus
            label={t('auth.email')}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={
              fields?.email ? (
                <>
                  {t(`errors.${fields.email}`)}{' '}
                  {fields.email === 'emailTaken' ? (
                    <Link href={withNext(routes.login, next)} className={styles.link}>
                      {t('auth.login')}
                    </Link>
                  ) : null}
                </>
              ) : null
            }
          />
          <Field
            name="password"
            type="password"
            autoComplete="new-password"
            label={t('auth.password')}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            hint={<PasswordRules password={password} />}
            error={fields?.password ? t(`errors.${fields.password}`) : null}
          />
          <Button type="submit" icon="fleche-droite" fullWidth disabled={pending}>
            {t('auth.createAccount')}
          </Button>
        </form>
      ) : (
        <Button variant="text" icon="messages" fullWidth onClick={() => setByEmail(true)}>
          {t('auth.withEmail')}
        </Button>
      )}
    </>
  );
}
