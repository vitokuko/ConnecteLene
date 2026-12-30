import styles from './Page.module.css';

export type CardItem = { id: string; title: string; body: string };

/** Grille de cartes ; `numbered` affiche le rang de chaque carte (étapes). */
export function CardGrid({ items, numbered = false, headingLevel = 3 }: { items: CardItem[]; numbered?: boolean; headingLevel?: 3 | 4 }) {
  const Heading = headingLevel === 3 ? 'h3' : 'h4';
  const List = numbered ? 'ol' : 'ul';
  return (
    <List className={styles.grid}>
      {items.map((item, index) => (
        <li key={item.id} className={styles.card}>
          {numbered && (
            <span aria-hidden="true" className={styles.stepNumber}>
              {index + 1}
            </span>
          )}
          <Heading className={styles.cardTitle}>{item.title}</Heading>
          <p className={styles.cardBody}>{item.body}</p>
        </li>
      ))}
    </List>
  );
}
