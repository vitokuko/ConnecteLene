import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CONTACT_EMAIL, routes } from '@/lib/site';
import { ButtonLink } from './Button';
import { PageHero } from './PageHero';
import { Toc } from './Toc';
import styles from './LegalLayout.module.css';

export type LegalSection = { id: string; title: string; body: string; items?: string[] };

type Props = {
  title: string;
  lead: string;
  sections: LegalSection[];
  /** Onglets Confidentialité / Conditions (W13, W13b). Absents de la charte (W12). */
  current?: 'privacy' | 'terms';
  eyebrow?: string;
  question?: string;
};

/** Textes longs W12, W13 et W13b : sommaire à gauche, article, puis « Nous écrire ». */
export function LegalLayout({ current, eyebrow, title, lead, question, sections }: Props) {
  const t = useTranslations();
  const tabs = [
    { key: 'privacy', href: routes.privacy, label: t('nav.privacy') },
    { key: 'terms', href: routes.terms, label: t('nav.terms') },
  ] as const;

  return (
    <>
      <div className={current ? styles.withTabs : undefined}>
        <PageHero eyebrow={eyebrow ?? t('legal.eyebrow')} title={title} lead={lead}>
          <p className={styles.updated}>{t('legal.updated')}</p>
          {current ? (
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
          ) : null}
        </PageHero>
      </div>

      <div className={`container ${styles.layout}`}>
        <nav aria-labelledby="toc-title" className={styles.toc}>
          <h2 id="toc-title" className={`texte-libelle ${styles.tocTitle}`}>
            {t('legal.toc')}
          </h2>
          <Toc items={sections.map(({ id, title: label }) => ({ id, title: label }))} />
        </nav>

        <article className={styles.article}>
          {sections.map((s) => (
            <section key={s.id} id={s.id} className={styles.section} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className={styles.sectionTitle}>
                {s.title}
              </h2>
              <p className={styles.sectionBody}>{s.body}</p>
              {s.items ? (
                <ul className={styles.items}>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <div className={styles.contact}>
            <div>
              <p className={styles.contactTitle}>{question ?? t('legal.question')}</p>
              <p className={styles.contactMail}>{t('footer.email')}</p>
            </div>
            <ButtonLink href={`mailto:${CONTACT_EMAIL}`} variant="secondary" icon="messages">
              {t('footer.contact')}
            </ButtonLink>
          </div>
        </article>
      </div>
    </>
  );
}
