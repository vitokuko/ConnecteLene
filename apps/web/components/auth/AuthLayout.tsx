import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { routes } from '@/lib/site';
import { ButtonLink } from '../Button';
import { LanguageSwitch } from '../LanguageSwitch';
import { Logo } from '../Logo';
import { ManjakFrieze } from '../ManjakFrieze';
import styles from './Auth.module.css';

/** Cadre des écrans d'accès (W04, W10, W15) : carte sur fond sable, panneau nuit à gauche, formulaire à droite. */
export function AuthLayout({ children }: { children: ReactNode }) {
  const t = useTranslations('auth');
  return (
    <div className={styles.page}>
      <ManjakFrieze />
      <header className={`container ${styles.top}`}>
        <ButtonLink href={routes.home} variant="text" icon="retour">
          {t('backToSite')}
        </ButtonLink>
        <LanguageSwitch />
      </header>
      <div className={styles.card}>
        <div className={styles.night} data-surface="nuit">
          <Logo />
          <p className={styles.nightText}>{t('nightPanel')}</p>
          <img src="/images/etape-1.jpg" width={1024} height={1024} alt="" className={styles.art} />
        </div>
        <main id="contenu" tabIndex={-1} className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}
