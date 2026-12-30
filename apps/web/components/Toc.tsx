'use client';

import { useEffect, useState } from 'react';
import styles from './LegalLayout.module.css';

/** Sommaire : la section lue est marquée (`aria-current`). */
export function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setCurrent(entry.target.id);
      },
      { rootMargin: '-96px 0px -70% 0px' },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <ol className={styles.tocList}>
      {items.map(({ id, title }) => (
        <li key={id}>
          <a href={`#${id}`} className={styles.tocLink} aria-current={id === current ? 'true' : undefined}>
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}
