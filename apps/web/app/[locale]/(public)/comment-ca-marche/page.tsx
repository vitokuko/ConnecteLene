import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { PageHero } from '@/components/PageHero';
import styles from '@/components/Page.module.css';
import { pageMetadata } from '@/lib/metadata';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, 'how', routes.howItWorks);

const STEPS = ['join', 'ask', 'mention', 'meet'] as const;
const FAQ = ['who', 'free', 'verified', 'mentions', 'profile'] as const;

/** Comment ça marche W06 : quatre étapes illustrées, puis cinq questions fréquentes. */
export default async function HowItWorksPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations();

  return (
    <>
      <PageHero eyebrow={t('nav.howItWorks')} title={t('how.title')} lead={t('how.lead')} />

      <section className={styles.section} aria-label={t('nav.howItWorks')}>
        <div className="container">
          <ol className={styles.steps}>
            {STEPS.map((id, index) => (
              <li key={id} className={styles.step}>
                <div className={styles.frame}>
                  <img src={`/images/etape-${index + 1}.jpg`} width={1024} height={1024} alt="" loading={index ? 'lazy' : undefined} />
                </div>
                <div>
                  <span aria-hidden="true" className={styles.number}>
                    {`0${index + 1}`}
                  </span>
                  <h2 className={styles.stepTitle}>{t(`how.steps.${id}.title`)}</h2>
                  <p className={styles.lead}>{t(`how.steps.${id}.body`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className={`${styles.section} ${styles.sand}`} aria-labelledby="faq-title">
        <div className="container">
          <h2 id="faq-title" className={styles.sectionTitle}>
            {t('how.faq.title')}
          </h2>
          <div className={styles.faq}>
            {FAQ.map((id, index) => (
              <details key={id} className={styles.faqItem} open={index === 0}>
                <summary className={styles.faqQuestion}>
                  {t(`how.faq.${id}.q`)}
                  <Icon name="chevron" className={styles.faqChevron} />
                </summary>
                <p className={styles.faqAnswer}>{t(`how.faq.${id}.a`)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={t('how.cta.title')} />
    </>
  );
}
