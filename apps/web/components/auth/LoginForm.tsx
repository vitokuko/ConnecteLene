'use client';

import { useActionState, useState } from 'react';
import { useTranslations } from 'next-intl';
import { logIn } from '@/lib/actions/auth';
import { withNext } from '@/lib/access';
import { routes } from '@/lib/site';
import { Button, ButtonLink } from '../Button';
import { Field, FormAlert } from '../Field';
import styles from './Auth.module.css';

export function LoginForm({ next, providerFailed }: { next: string; providerFailed: boolean }) {
  const t = useTranslations();
  const [email, setEmail] = useState('');
  const [state, action, pending] = useActionState(logIn, {});
  const { fields, error } = state;

  return (
    <>
      <FormAlert>{error ? t(`errors.${error}`) : providerFailed && !fields ? t('errors.provider') : null}</FormAlert>
      <form action={action} noValidate className="stack" aria-label={t('auth.login')}>
        <input type="hidden" name="next" value={next} />
        <Field
          name="email"
          type="email"
          autoComplete="email"
          label={t('auth.email')}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={fields?.email ? t(`errors.${fields.email}`) : null}
        />
        <Field
          name="password"
          type="password"
          autoComplete="current-password"
          label={t('auth.password')}
          error={fields?.password ? t(`errors.${fields.password}`) : null}
        />
        <ButtonLink href={withNext(routes.forgot, next)} variant="text" icon="alerte" className={styles.start}>
          {t('auth.forgot')}
        </ButtonLink>
        <Button type="submit" icon="fleche-droite" fullWidth disabled={pending}>
          {t('auth.login')}
        </Button>
      </form>
    </>
  );
}
