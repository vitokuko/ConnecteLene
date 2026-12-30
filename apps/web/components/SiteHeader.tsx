'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { routes } from '@/lib/site';
import { ButtonLink } from './Button';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';
import styles from './SiteHeader.module.css';

/** En-tête du site public (Figma 131:678) ; sous 1100 px, bouton « Menu » qui ouvre M04. */
export function SiteHeader() {
  const t = useTranslations();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Logo />
        <nav aria-label={t('a11y.mainNav')} className={styles.nav}>
          <NavLinks className={styles.navList} linkClassName={styles.navLink} />
        </nav>
        <div className={styles.actions}>
          <LanguageSwitch />
          <Link href={routes.login} className={styles.login}>
            {t('auth.login')}
          </Link>
          <ButtonLink href={routes.join} size="medium">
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
          <span aria-hidden="true" className={styles.menuIcon} />
          {t('nav.menu')}
        </button>
      </div>
      <MobileMenu
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          menuButton.current?.focus();
        }}
      />
    </header>
  );
}
