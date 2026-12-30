import { useTranslations } from 'next-intl';
import { routes } from '@/lib/site';
import { ButtonLink } from './Button';
import styles from './Page.module.css';

export function CtaBand({ title, body }: { title: string; body?: string }) {
  const t = useTranslations('auth');
  return (
    <section className={`container ${styles.cta}`} aria-labelledby="cta-title">
      <div className={styles.ctaInner}>
        <div>
          <h2 id="cta-title" className={styles.ctaTitle}>
            {title}
          </h2>
          {body && <p className={styles.ctaBody}>{body}</p>}
        </div>
        <ButtonLink href={routes.join}>{t('join')}</ButtonLink>
      </div>
    </section>
  );
}
