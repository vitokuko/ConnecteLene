import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { CardGrid } from '@/components/CardGrid';
import { CtaBand } from '@/components/CtaBand';
import { PageHero } from '@/components/PageHero';
import styles from '@/components/Page.module.css';
import { pageMetadata } from '@/lib/metadata';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, 'about', routes.about);

/** À propos W11. Les chiffres restent masqués (SHOW_FIGURES, E01-REQ-05). */
export default async function AboutPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations();
  const years = ['y2024', 'y2025', 'y2026'] as const;

  return (
    <>
      <PageHero eyebrow={t('nav.about')} title={t('about.title')} lead={t('about.lead')} />

      <section className={`container ${styles.section}`} aria-labelledby="mission-title">
        <h2 id="mission-title" className={styles.sectionTitle}>
          {t('about.mission.title')}
        </h2>
        <div className={styles.prose}>
          <p>{t('about.mission.body1')}</p>
          <p>{t('about.mission.body2')}</p>
        </div>
      </section>

      <section className={`container ${styles.section}`} aria-labelledby="history-title">
        <h2 id="history-title" className={styles.sectionTitle}>
          {t('about.history.title')}
        </h2>
        <ol className={styles.timeline}>
          {years.map((y) => (
            <li key={y} className={styles.timelineItem}>
              <span className={styles.year}>{t(`about.history.${y}.year`)}</span>
              <p className={styles.timelineText}>{t(`about.history.${y}.text`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.sectionNight} data-surface="nuit" aria-labelledby="values-title">
        <div className="container">
          <h2 id="values-title" className={styles.sectionTitle}>
            {t('about.values.title')}
          </h2>
          <CardGrid
            items={(['help', 'trust', 'borders', 'discretion'] as const).map((id) => ({
              id,
              title: t(`about.values.${id}.title`),
              body: t(`about.values.${id}.body`),
            }))}
          />
        </div>
      </section>

      <CtaBand title={t('about.cta.title')} body={t('about.cta.body')} />
    </>
  );
}
