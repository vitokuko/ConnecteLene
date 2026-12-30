import { useTranslations } from 'next-intl';
import type { Testimonial } from '@/lib/content';
import page from './Page.module.css';
import styles from './Testimonials.module.css';

/**
 * Témoignages (E01-REQ-02, INV-1) : citation + métier/ville. Le nom est remplacé par une
 * forme floutée statique ; il n'existe pas dans le HTML ni dans les données envoyées.
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const t = useTranslations('home.testimonials');
  return (
    <section className={page.section} aria-labelledby="testimonials-title">
      <div className="container">
        <p className={`texte-libelle ${page.eyebrow}`}>{t('eyebrow')}</p>
        <h2 id="testimonials-title" className={page.sectionTitle}>
          {t('title')}
        </h2>
        <ul className={page.grid}>
          {items.map((item) => (
            <li key={item.id} className={`${page.card} ${page.sand}`}>
              <figure className={styles.figure}>
                <blockquote className={styles.quote}>
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption className={styles.person}>
                  <span aria-hidden="true" className={styles.blurredAvatar} />
                  <span>
                    <span aria-hidden="true" className={styles.blurredName} />
                    <span className="sr-only">{t('anonymous')}</span>
                    <span className={styles.role}>{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
