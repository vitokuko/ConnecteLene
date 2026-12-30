import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@connectlene/i18n';
import { ButtonLink } from '@/components/Button';
import { ContentList } from '@/components/ContentList';
import { CtaBand } from '@/components/CtaBand';
import { Icon } from '@/components/Icon';
import { Testimonials } from '@/components/Testimonials';
import styles from '@/components/Page.module.css';
import { getLatestArticles, getTestimonials, getUpcomingEvents } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { proposedFigures, settings } from '@/lib/settings';
import { routes } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, 'home', routes.home);

const STEPS = [
  { id: 'ask', image: '/images/etape-2.jpg' },
  { id: 'mention', image: '/images/etape-1.jpg' },
  { id: 'write', image: '/images/etape-4.jpg' },
] as const;
const WHY = [
  { id: 'countries', icon: 'globe' },
  { id: 'recommend', icon: 'recommander' },
  { id: 'badge', icon: 'verifie' },
] as const;

/** Accueil W01 / M01 (E01-REQ-01 à 05). Aucune donnée de membre n'est lue (INV-1). */
export default async function HomePage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  const format = await getFormatter();

  const [events, articles, testimonials] = await Promise.all([
    getUpcomingEvents(locale),
    getLatestArticles(locale),
    settings.showTestimonials ? getTestimonials(locale) : Promise.resolve([]),
  ]);

  return (
    <>
      <section className={styles.hero} aria-labelledby="page-title">
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <p className={styles.tag}>{t('brand.positioning')}</p>
            <h1 id="page-title" className={styles.display}>
              {t('home.hero.title')}
            </h1>
            <p className={styles.lead}>{t('home.hero.lead')}</p>
            <div className={styles.heroActions}>
              <ButtonLink href={routes.join} icon="fleche-droite">
                {t('auth.join')}
              </ButtonLink>
              <ButtonLink href={routes.howItWorks} variant="secondary" icon="plus">
                {t('home.hero.secondary')}
              </ButtonLink>
            </div>
            {settings.showFigures && (
              <p className={styles.proof}>
                {t('home.hero.socialProof', { members: proposedFigures.members, countries: proposedFigures.countries })}
              </p>
            )}
          </div>
          <div className={styles.frame}>
            <img src="/images/etape-1.jpg" width={1024} height={1024} alt="" fetchPriority="high" />
          </div>
        </div>
      </section>

      {settings.showFigures && (
        <section className={styles.sand} aria-labelledby="figures-title">
          <div className="container">
            <h2 id="figures-title" className="sr-only">
              {t('home.figures.title')}
            </h2>
            <dl className={styles.figures}>
              {(['members', 'countries', 'circles'] as const).map((key) => (
                <div key={key} className={styles.figure}>
                  <dt>{t(`home.figures.${key}`, { count: proposedFigures[key] })}</dt>
                  <dd>{format.number(proposedFigures[key])}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className={styles.section} aria-labelledby="steps-title">
        <div className="container">
          <p className={`texte-libelle ${styles.eyebrow}`}>{t('nav.howItWorks')}</p>
          <h2 id="steps-title" className={styles.sectionTitle}>
            {t('brand.threeSteps')}
          </h2>
          <ol className={styles.grid}>
            {STEPS.map(({ id, image }, index) => (
              <li key={id} className={styles.card}>
                <div className={styles.cardArt}>
                  <img src={image} width={1024} height={1024} alt="" loading="lazy" />
                </div>
                <span aria-hidden="true" className={styles.number}>
                  {`0${index + 1}`}
                </span>
                <h3 className={styles.cardTitle}>{t(`home.steps.${id}.title`)}</h3>
                <p className={styles.cardBody}>{t(`home.steps.${id}.body`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.night}`} data-surface="nuit" aria-labelledby="why-title">
        <div className={`container ${styles.why}`}>
          <div>
            <p className={`texte-libelle ${styles.eyebrow}`}>{t('home.why.eyebrow')}</p>
            <h2 id="why-title" className={styles.sectionTitle}>
              {t('brand.oneCommunity')}
            </h2>
            <ul className={styles.whyList}>
              {WHY.map(({ id, icon }) => (
                <li key={id}>
                  <Icon name={icon} size={28} />
                  {t(`home.why.${id}`)}
                </li>
              ))}
            </ul>
          </div>
          {/* Aperçu flouté : image fixe, aucune publication ni aucun membre (INV-1). */}
          <div className={styles.previews}>
            <div className={styles.preview}>
              <p className={styles.previewLabel}>
                <Icon name="profil" size={20} />
                {t('access.postsBadge')}
              </p>
            </div>
            <div className={styles.circle}>
              <span className={styles.circleTile}>
                <Icon name="cercles" />
              </span>
              <div>
                <p className={styles.circleName}>{t('home.why.circle')}</p>
                <p className={styles.circleHint}>{t('home.why.circleHint')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContentList
        id="upcoming-events"
        eyebrow={t('event.eyebrow')}
        title={t('event.upcoming')}
        lead={t('event.lead')}
        allHref={routes.events}
        allLabel={t('event.seeAll')}
        items={events.map((e) => ({ id: e.slug, href: `${routes.events}/${e.slug}`, title: e.title, meta: e.place }))}
      />

      {settings.showTestimonials && testimonials.length > 0 && <Testimonials items={testimonials} />}

      <ContentList
        id="latest-articles"
        sand
        eyebrow={t('nav.blog')}
        title={t('blog.latest')}
        allHref={routes.blog}
        allLabel={t('blog.read')}
        items={articles.map((a) => ({ id: a.slug, href: `${routes.blog}/${a.slug}`, title: a.title, meta: a.excerpt }))}
      />

      <CtaBand title={t('brand.cta')} body={t('home.cta.body')} />
    </>
  );
}
