'use client';

import { useTranslations } from 'next-intl';
import { OPEN_CONSENT_EVENT } from '@/lib/consent';
import styles from './SiteFooter.module.css';

export function ManageCookiesButton() {
  const t = useTranslations('footer');
  return (
    <button type="button" className={styles.manage} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      {t('manageCookies')}
    </button>
  );
}
