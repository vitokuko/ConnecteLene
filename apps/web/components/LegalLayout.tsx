import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CONTACT_EMAIL, routes } from '@/lib/site';
import { PageHero } from './PageHero';
import styles from './LegalLayout.module.css';

export type LegalSection = { id: string; title: string; body: string };

/** Mise en page des textes légaux W13 / W13b : onglets Confidentialité / Conditions, sommaire, article. */
export function LegalLayout({
  current,
  title,
  lead,
  sections,
}: {
  current: 'privacy' | 'terms';
  title: string;
  lead: string;
  sections: LegalSection[];
}) {
  const t = useTranslations();
  const tabs = [
    { key: 'privacy', href: routes.privacy, label: t('nav.privacy') },
    { key: 'terms', href: routes.terms, label: t('nav.terms') },
  ] as const;

  return (
    <>
      <PageHero eyebrow={t('legal.updated')} title={title} lead={lead}>
        <nav aria-label={t('legal.tabs')}>
          <ul className={styles.tabs}>
            {tabs.map((tab) => (
              <li key={tab.key}>
                <Link href={tab.href} className={styles.tab} aria-current={tab.key === current ? 'page' : undefined}>
                  {tab.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className={`container ${styles.layout}`}>
        <nav aria-labelledby="toc-title" className={styles.toc}>
          <h2 id="toc-title" className="texte-libelle">
            {t('legal.toc')}
          </h2>
          <ol className={styles.tocList}>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={styles.tocLink}>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className={styles.article}>
          {sections.map((s) => (
            <section key={s.id} id={s.id} className={styles.section} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className={styles.sectionTitle}>
                {s.title}
              </h2>
              <p className={styles.sectionBody}>{s.body}</p>
            </section>
          ))}
          <p className={styles.contact}>
            {t.rich('legal.contact', {
              email: CONTACT_EMAIL,
              mail: (chunks) => <a href={`mailto:${CONTACT_EMAIL}`}>{chunks}</a>,
            })}
          </p>
        </article>
      </div>
    </>
  );
}
