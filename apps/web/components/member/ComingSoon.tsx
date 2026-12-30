import { useTranslations } from 'next-intl';
import { Icon } from '../Icon';
import styles from './Member.module.css';

/** Page membre pas encore construite : son titre et « Bientôt disponible » (décision du 2026-12-30). */
export function ComingSoon({ title }: { title: string }) {
  const t = useTranslations('member');
  return (
    <>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.empty}>
        <span className={styles.medallion}>
          <Icon name="calendrier" size={32} />
        </span>
        <h2 className={styles.cardTitle}>{t('comingSoon')}</h2>
        <p className={styles.hint}>{t('comingSoonBody')}</p>
      </div>
    </>
  );
}
