'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { withNext } from '@/lib/access';
import { routes } from '@/lib/site';
import { ButtonLink } from './Button';
import { Icon } from './Icon';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';
import styles from './SiteHeader.module.css';

/** En-tête du site public (Figma 131:678) ; sous 1240 px, bouton « Menu » qui ouvre M04. */
export function SiteHeader({ next }: { next?: string }) {
  const t = useTranslations();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const login = next ? withNext(routes.login, next) : routes.login;
  const join = next ? withNext(routes.join, next) : routes.join;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Logo />
        <nav aria-label={t('a11y.mainNav')} className={styles.nav}>
          <NavLinks className={styles.navList} linkClassName={styles.navLink} />
        </nav>
        <div className={styles.actions}>
          <LanguageSwitch />
          <ButtonLink href={login} variant="secondary" size="medium">
            {t('auth.login')}
          </ButtonLink>
          <ButtonLink href={join} size="medium">
            {t('auth.join')}
          </ButtonLink>
        </div>
        <button
          ref={menuButton}
          type="button"
          className={styles.menuButton}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Icon name="menu" />
          {t('nav.menu')}
        </button>
      </div>
      <MobileMenu
        login={login}
        join={join}
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          menuButton.current?.focus();
        }}
      />
    </header>
  );
}
