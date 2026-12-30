import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { CardGrid } from '@/components/CardGrid';
import { PageHero } from '@/components/PageHero';
import styles from '@/components/Page.module.css';
import { pageMetadata } from '@/lib/metadata';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, 'charter', routes.charter);

/** Charte de la communauté W12. */
export default async function CharterPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations();

  return (
    <>
      <PageHero eyebrow={t('legal.updated')} title={t('charter.title')} lead={t('charter.lead')} />

      <section className={`container ${styles.section}`} aria-labelledby="rules-title">
        <h2 id="rules-title" className={styles.sectionTitle}>
          {t('charter.rules.title')}
        </h2>
        <CardGrid
          numbered
          items={(['respect', 'help', 'identity', 'privacy', 'noSpam', 'report'] as const).map((id) => ({
            id,
            title: t(`charter.rules.${id}.title`),
            body: t(`charter.rules.${id}.body`),
          }))}
        />
      </section>

      <section className={`container ${styles.section}`} aria-labelledby="moderation-title">
        <h2 id="moderation-title" className={styles.sectionTitle}>
          {t('charter.moderation.title')}
        </h2>
        <div className={styles.prose}>
          <p>{t('charter.moderation.body1')}</p>
          <p>{t('charter.moderation.body2')}</p>
        </div>
      </section>
    </>
  );
}
