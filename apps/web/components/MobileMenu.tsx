'use client';

import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { useTranslations } from 'next-intl';
import { ButtonLink } from './Button';
import { Icon } from './Icon';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';
import { NavLinks } from './NavLinks';
import styles from './MobileMenu.module.css';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Menu M04 : dialogue plein écran (`<dialog>` modal). Échap ferme, le focus reste dans
 * le menu, et revient au bouton « Menu » à la fermeture (géré par SiteHeader).
 */
export function MobileMenu({ open, onClose, login, join }: { open: boolean; onClose: () => void; login: string; join: string }) {
  const t = useTranslations();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab' || !ref.current) return;
    const items = [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={trapFocus}
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <Logo onClick={onClose} />
          <button type="button" className={styles.close} onClick={onClose}>
            <Icon name="fermer" />
            {t('common.close')}
          </button>
        </div>
        <h2 id={titleId} className="sr-only">
          {t('nav.menu')}
        </h2>
        <nav aria-label={t('a11y.mainNav')}>
          <NavLinks className={styles.list} linkClassName={styles.link} withIcons onNavigate={onClose} />
        </nav>
        <div className={styles.language}>
          <span className="texte-libelle">{t('settings.language')}</span>
          <LanguageSwitch size="large" onChange={onClose} />
        </div>
        <div className={styles.actions}>
          <ButtonLink href={join} icon="fleche-droite" fullWidth onClick={onClose}>
            {t('auth.join')}
          </ButtonLink>
          <ButtonLink href={login} variant="secondary" icon="profil" fullWidth onClick={onClose}>
            {t('auth.login')}
          </ButtonLink>
        </div>
      </div>
    </dialog>
  );
}
