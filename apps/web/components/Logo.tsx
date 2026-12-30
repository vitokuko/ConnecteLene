import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import styles from './SiteHeader.module.css';

/** Logo provisoire (la cliente remplace le composant Logo dans Figma, question n° 25). */
export function Logo({ onClick }: { onClick?: () => void }) {
  const t = useTranslations('brand');
  return (
    <Link href="/" className={styles.logo} aria-label={t('homeLink')} onClick={onClick}>
      <span aria-hidden="true" className={styles.logoMark} />
      <span aria-hidden="true">{t('name')}</span>
    </Link>
  );
}
