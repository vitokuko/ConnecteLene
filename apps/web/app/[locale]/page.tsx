import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { ButtonLink } from '@/components/Button';
import { CardGrid } from '@/components/CardGrid';
import { ContentList } from '@/components/ContentList';
import { CtaBand } from '@/components/CtaBand';
import { ManjakFrieze } from '@/components/ManjakFrieze';
import { Testimonials } from '@/components/Testimonials';
import styles from '@/components/Page.module.css';
import { getLatestArticles, getTestimonials, getUpcomingEvents } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { proposedFigures, settings } from '@/lib/settings';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, 'home', routes.home);

/** Accueil W01 / M01 (E01-REQ-01 à 05). Aucune donnée de membre n'est lue (INV-1). */
export default async function HomePage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();

  const [events, articles, testimonials] = await Promise.all([
    getUpcomingEvents(locale),
    getLatestArticles(locale),
    settings.showTestimonials ? getTestimonials(locale) : Promise.resolve([]),
  ]);

  return (
    <>
      <section className={`${styles.hero} ${styles.heroHome}`} aria-labelledby="page-title">
        <div className="container">
          <p className={`texte-libelle ${styles.eyebrow}`}>{t('brand.positioning')}</p>
          <h1 id="page-title" className={styles.display}>
            {t('home.hero.title')}
          </h1>
          <p className={styles.lead}>{t('home.hero.lead')}</p>
          <div className={styles.heroActions}>
            <ButtonLink href={routes.join}>{t('auth.join')}</ButtonLink>
            <ButtonLink href={routes.howItWorks} variant="secondary">
              {t('home.hero.secondary')}
            </ButtonLink>
          </div>
          {settings.showFigures && (
            <p className={styles.proof}>
              {t('home.hero.socialProof', { members: proposedFigures.members, countries: proposedFigures.countries })}
            </p>
          )}
        </div>
      </section>
      <ManjakFrieze thin />

      {settings.showFigures && (
        <section className={`container ${styles.section}`} aria-labelledby="figures-title">
          <h2 id="figures-title" className={styles.sectionTitle}>
            {t('home.figures.title')}
          </h2>
          <dl className={styles.figures}>
            {(['members', 'countries', 'circles'] as const).map((key) => (
              <div key={key} className={styles.figure}>
                <dt>{t(`home.figures.${key}`, { count: proposedFigures[key] })}</dt>
                <dd>{proposedFigures[key]}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className={`container ${styles.section}`} aria-labelledby="steps-title">
        <h2 id="steps-title" className={styles.sectionTitle}>
          {t('brand.threeSteps')}
        </h2>
        <p className={styles.sectionLead}>{t('home.steps.lead')}</p>
        <CardGrid
          numbered
          items={(['ask', 'mention', 'write'] as const).map((id) => ({
            id,
            title: t(`home.steps.${id}.title`),
            body: t(`home.steps.${id}.body`),
          }))}
        />
      </section>

      <section className={styles.sectionNight} data-surface="nuit" aria-labelledby="values-title">
        <div className="container">
          <h2 id="values-title" className={styles.sectionTitle}>
            {t('brand.oneCommunity')}
          </h2>
          <p className={styles.sectionLead}>{t('home.values.lead')}</p>
          <CardGrid
            items={(['mouth', 'trust', 'borders'] as const).map((id) => ({
              id,
              title: t(`home.values.${id}.title`),
              body: t(`home.values.${id}.body`),
            }))}
          />
        </div>
      </section>

      {settings.showTestimonials && testimonials.length > 0 && <Testimonials items={testimonials} />}

      <ContentList
        id="upcoming-events"
        title={t('event.upcoming')}
        allHref={routes.events}
        allLabel={t('event.seeAll')}
        items={events.map((e) => ({ id: e.slug, href: `${routes.events}/${e.slug}`, title: e.title, meta: e.place }))}
      />
      <ContentList
        id="latest-articles"
        title={t('blog.latest')}
        allHref={routes.blog}
        allLabel={t('blog.all')}
        items={articles.map((a) => ({ id: a.slug, href: `${routes.blog}/${a.slug}`, title: a.title, meta: a.excerpt }))}
      />

      <CtaBand title={t('brand.cta')} body={t('home.cta.body')} />
    </>
  );
}
