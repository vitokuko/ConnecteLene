import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { CardGrid } from '@/components/CardGrid';
import { CtaBand } from '@/components/CtaBand';
import { PageHero } from '@/components/PageHero';
import styles from '@/components/Page.module.css';
import { pageMetadata } from '@/lib/metadata';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, 'how', routes.howItWorks);

/** Comment ça marche W06 : étapes, confiance, cercles, FAQ (5 questions). */
export default async function HowItWorksPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations();
  const faq = ['free', 'verified', 'mentions', 'profile', 'invite'] as const;

  return (
    <>
      <PageHero eyebrow={t('nav.howItWorks')} title={t('how.title')} lead={t('how.lead')} />

      <section className={`container ${styles.section}`} aria-labelledby="steps-title">
        <h2 id="steps-title" className={styles.sectionTitle}>
          {t('how.steps.title')}
        </h2>
        <CardGrid
          numbered
          items={(['ask', 'mention', 'write', 'solved'] as const).map((id) => ({
            id,
            title: t(`how.steps.${id}.title`),
            body: t(`how.steps.${id}.body`),
          }))}
        />
      </section>

      <section className={styles.sectionNight} data-surface="nuit" aria-labelledby="trust-title">
        <div className="container">
          <h2 id="trust-title" className={styles.sectionTitle}>
            {t('how.trust.title')}
          </h2>
          <CardGrid
            items={(['verified', 'sponsor', 'moderation'] as const).map((id) => ({
              id,
              title: t(`how.trust.${id}.title`),
              body: t(`how.trust.${id}.body`),
            }))}
          />
        </div>
      </section>

      <section className={`container ${styles.section}`} aria-labelledby="circles-title">
        <h2 id="circles-title" className={styles.sectionTitle}>
          {t('how.circles.title')}
        </h2>
        <p className={styles.sectionLead}>{t('how.circles.body')}</p>
      </section>

      <section className={`container ${styles.section}`} aria-labelledby="faq-title">
        <h2 id="faq-title" className={styles.sectionTitle}>
          {t('how.faq.title')}
        </h2>
        <div className={styles.faq}>
          {faq.map((id) => (
            <details key={id} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>{t(`how.faq.${id}.q`)}</summary>
              <p className={styles.faqAnswer}>{t(`how.faq.${id}.a`)}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand title={t('how.cta.title')} body={t('how.cta.body')} />
    </>
  );
}
