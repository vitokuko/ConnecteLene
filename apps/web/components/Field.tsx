'use client';

import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import styles from './Field.module.css';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'name'> & {
  name: string;
  label: string;
  hint?: ReactNode;
  /** Message d'erreur déjà traduit, lié au champ par `aria-describedby` (INV-12). */
  error?: ReactNode;
};

/** Champ du design system : libellé visible, aide, erreur. */
export function Field({ label, hint, error, type, ...input }: Props) {
  const t = useTranslations();
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ');

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        {...input}
        id={id}
        type={isPassword && visible ? 'text' : type}
        className={styles.input}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
      />
      {isPassword ? (
        <button type="button" className={styles.toggle} onClick={() => setVisible((v) => !v)}>
          {t(visible ? 'auth.hidePassword' : 'auth.showPassword')}
        </button>
      ) : null}
      {error ? (
        <div id={`${id}-error`} className={styles.error}>
          <span className="sr-only">{t('errors.errorPrefix')} </span>
          {error}
        </div>
      ) : null}
      {hint ? (
        <div id={`${id}-hint`} className={styles.hint}>
          {hint}
        </div>
      ) : null}
    </div>
  );
}

/** Erreur du formulaire entier, annoncée dès son apparition. */
export function FormAlert({ children }: { children?: ReactNode }) {
  return <div role="alert">{children ? <p className={styles.alert}>{children}</p> : null}</div>;
}
