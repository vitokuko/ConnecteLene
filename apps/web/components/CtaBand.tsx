import { useTranslations } from 'next-intl';
import { routes } from '@/lib/site';
import { ButtonLink } from './Button';
import styles from './Page.module.css';

/** Appel final, bandeau nuit au-dessus du pied de page. */
export function CtaBand({ title, body }: { title: string; body?: string }) {
  const t = useTranslations('auth');
  return (
    <section className={styles.cta} data-surface="nuit" aria-labelledby="cta-title">
      <div className={`container ${styles.ctaInner}`}>
        <h2 id="cta-title" className={styles.sectionTitle}>
          {title}
        </h2>
        {body && <p className={styles.ctaBody}>{body}</p>}
        <ButtonLink href={routes.join} icon="fleche-droite">
          {t('join')}
        </ButtonLink>
      </div>
    </section>
  );
}
