'use client';

import { useTranslations } from 'next-intl';
import { PASSWORD_RULES, passwordRules } from '@connectlene/core';
import { Icon } from '../Icon';
import styles from './Auth.module.css';

/** Règles du mot de passe, chacune « fait » ou « manquant » en toutes lettres (écran 61). */
export function PasswordRules({ password }: { password: string }) {
  const t = useTranslations('auth.rules');
  const state = passwordRules(password);
  return (
    <ul className={styles.rules} aria-label={t('title')}>
      {PASSWORD_RULES.map((rule) => (
        <li key={rule} data-done={state[rule]}>
          <Icon name={state[rule] ? 'verifie' : 'fermer'} size={20} />
          <span>
            {t(rule)} · <strong>{t(state[rule] ? 'done' : 'missing')}</strong>
          </span>
        </li>
      ))}
    </ul>
  );
}
