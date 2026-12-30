import { Link } from '@/i18n/navigation';
import { ButtonLink } from './Button';
import styles from './Page.module.css';

export type ContentItem = { id: string; href: string; title: string; meta: string };

/** Section « Prochains événements » / « Derniers articles » : rendue seulement si `items` n'est pas vide (E01-REQ-04). */
export function ContentList({ id, title, items, allHref, allLabel }: { id: string; title: string; items: ContentItem[]; allHref: string; allLabel: string }) {
  if (items.length === 0) return null;
  return (
    <section id={id} className={`container ${styles.section}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.sectionTitle}>
        {title}
      </h2>
      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.id} className={styles.card}>
            <p className={styles.cardBody}>{item.meta}</p>
            <h3 className={styles.cardTitle}>
              <Link href={item.href}>{item.title}</Link>
            </h3>
          </li>
        ))}
      </ul>
      <div className={styles.heroActions}>
        <ButtonLink href={allHref} variant="secondary">
          {allLabel}
        </ButtonLink>
      </div>
    </section>
  );
}
