import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { logOut } from '@/lib/actions/auth';
import { Button } from '../Button';
import { LanguageSwitch } from '../LanguageSwitch';
import { Logo } from '../Logo';
import { SiteFooter } from '../SiteFooter';
import { MemberNav } from './MemberNav';
import styles from './Member.module.css';

/** Espace membre : en-tête connecté (D-02). Notifications et profil arrivent avec leurs epics. */
export function MemberChrome({ children }: { children: ReactNode }) {
  const t = useTranslations('auth');
  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.bar}`}>
          <Logo compact />
          <MemberNav />
          <div className={styles.actions}>
            <LanguageSwitch />
            <form action={logOut}>
              <Button type="submit" variant="text">
                {t('logout')}
              </Button>
            </form>
          </div>
        </div>
      </header>
      <main id="contenu" tabIndex={-1} className={`container ${styles.main}`}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
