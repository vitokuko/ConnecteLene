import { useTranslations } from 'next-intl';
import { withNext } from '@/lib/access';
import { reserved, type ReservedKind } from '@/lib/reserved';
import { routes } from '@/lib/site';
import { ButtonLink } from '../Button';
import { Icon } from '../Icon';
import styles from './Member.module.css';

/**
 * Page d'accès réservé (W05b, W05c, M05). L'aperçu flouté est une image fixe et rien ici
 * ne lit une table de membres (INV-1, E01-REQ-16).
 */
export function AccessPage({ kind, next }: { kind: ReservedKind; next: string }) {
  const t = useTranslations();
  const { access, body, header } = reserved[kind];
  return (
    <section aria-labelledby="page-title">
      <div className={styles.band}>
        <p className={`container ${styles.bandTitle}`}>{t(`access.${header}`)}</p>
      </div>
      <div className={styles.stage}>
        <img src="/images/access-preview.svg" alt="" className={styles.preview} />
        <div className={styles.accessCard}>
          <span className={styles.medallion}>
            <Icon name="profil" size={32} />
          </span>
          <h1 id="page-title" className={styles.accessTitle}>
            {t(`access.${access}`)}
          </h1>
          <p className={styles.hint}>{t(`access.${body}`)}</p>
          <ButtonLink href={withNext(routes.join, next)} icon="fleche-droite" fullWidth>
            {t('auth.join')}
          </ButtonLink>
          <ButtonLink href={withNext(routes.login, next)} variant="secondary" icon="profil" fullWidth>
            {t('auth.login')}
          </ButtonLink>
          <p className={styles.hint}>
            <strong>{t('access.haveReferral')}</strong> <span>{t('access.referralBody')}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
