import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { PageHero } from '@/components/PageHero';
import styles from '@/components/Page.module.css';
import { pageMetadata } from '@/lib/metadata';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, 'about', routes.about);

const VALUES = [
  { id: 'teranga', icon: 'recommander' },
  { id: 'trust', icon: 'verifie' },
  { id: 'sharing', icon: 'parrainage' },
] as const;

/** À propos W11. Les chiffres restent masqués (SHOW_FIGURES, E01-REQ-05). */
export default async function AboutPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations();

  return (
    <>
      <PageHero display eyebrow={t('nav.about')} title={t('about.title')} lead={t('about.lead')}>
        <img src="/images/a-propos.jpg" width={1792} height={768} alt="" className={styles.banner} />
      </PageHero>

      <section className={styles.section} aria-labelledby="origin-title">
        <div className={`container ${styles.split}`}>
          <div>
            <p className={`texte-libelle ${styles.eyebrow}`}>{t('about.origin.eyebrow')}</p>
            <h2 id="origin-title" className={styles.sectionTitle}>
              {t('about.origin.title')}
            </h2>
          </div>
          <div className={styles.prose}>
            <p>{t('about.origin.body1')}</p>
            <p>{t('about.origin.body2')}</p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="values-title">
        <div className="container">
          <h2 id="values-title" className={styles.sectionTitle}>
            {t('about.values.title')}
          </h2>
          <ul className={`${styles.grid} ${styles.values}`}>
            {VALUES.map(({ id, icon }) => (
              <li key={id} className={styles.card}>
                <span className={styles.medallion}>
                  <Icon name={icon} />
                </span>
                <h3 className={styles.valueTitle}>{t(`about.values.${id}.title`)}</h3>
                <p className={styles.valueBody}>{t(`about.values.${id}.body`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sand}`} aria-labelledby="history-title">
        <div className="container">
          <h2 id="history-title" className={styles.sectionTitle}>
            {t('about.history.title')}
          </h2>
          <ol className={styles.timeline}>
            {(['y2024', 'y2025', 'y2026'] as const).map((y) => (
              <li key={y} className={styles.timelineItem}>
                <span className={styles.year}>{t(`about.history.${y}.year`)}</span>
                <div>
                  <h3 className={styles.cardTitle}>{t(`about.history.${y}.title`)}</h3>
                  <p className={styles.timelineText}>{t(`about.history.${y}.text`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title={t('about.cta.title')} />
    </>
  );
}
