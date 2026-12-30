import { Link } from '@/i18n/navigation';
import { ButtonLink } from './Button';
import styles from './Page.module.css';

export type ContentItem = { id: string; href: string; title: string; meta: string };

type Props = { id: string; eyebrow: string; title: string; lead?: string; sand?: boolean; items: ContentItem[]; allHref: string; allLabel: string };

/** Section « Prochains événements » / « Derniers articles » : rendue seulement si `items` n'est pas vide (E01-REQ-04). */
export function ContentList({ id, eyebrow, title, lead, sand = false, items, allHref, allLabel }: Props) {
  if (items.length === 0) return null;
  return (
    <section id={id} className={`${styles.section} ${sand ? styles.sand : ''}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className={styles.sectionHead}>
          <div>
            <p className={`texte-libelle ${styles.eyebrow}`}>{eyebrow}</p>
            <h2 id={`${id}-title`} className={styles.sectionTitle}>
              {title}
            </h2>
            {lead && <p className={styles.sectionLead}>{lead}</p>}
          </div>
          <ButtonLink href={allHref} variant="text" icon="fleche-droite">
            {allLabel}
          </ButtonLink>
        </div>
        <ul className={styles.grid}>
          {items.map((item) => (
            <li key={item.id} className={styles.card}>
              <h3 className={styles.cardTitle}>
                <Link href={item.href}>{item.title}</Link>
              </h3>
              <p className={styles.cardBody}>{item.meta}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
