import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Icon } from './Icon';
import styles from './Logo.module.css';

/** Logo provisoire : la cliente fournit le fichier définitif (question n° 25). `compact` : la cartouche seule. */
export function Logo({ onClick, compact = false }: { onClick?: () => void; compact?: boolean }) {
  const t = useTranslations('brand');
  return (
    <Link href="/" className={styles.logo} aria-label={t('homeLink')} onClick={onClick}>
      <span aria-hidden="true" className={styles.tile}>
        <Icon name="cercles" size={28} />
      </span>
      {compact ? null : <span aria-hidden="true">{t('name')}</span>}
    </Link>
  );
}
