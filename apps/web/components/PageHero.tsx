import type { ReactNode } from 'react';
import styles from './Page.module.css';

/** Introduction de page sur fond sable. `display` : très grand titre (À propos). */
export function PageHero({
  eyebrow,
  title,
  lead,
  display = false,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  display?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={styles.intro} aria-labelledby="page-title">
      <div className="container">
        <p className={`texte-libelle ${styles.eyebrow}`}>{eyebrow}</p>
        <h1 id="page-title" className={display ? styles.display : styles.title}>
          {title}
        </h1>
        <p className={styles.lead}>{lead}</p>
        {children}
      </div>
    </section>
  );
}
