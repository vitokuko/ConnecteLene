import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { routes } from '@/lib/site';
import { ButtonLink } from './Button';
import styles from './NotFound.module.css';

/** Page 404 W14 : lien vers l'Accueil, puis « Ou explorez » (À propos, Comment ça marche, Charte). */
export function NotFoundContent() {
  const t = useTranslations();
  const explore = [
    { href: routes.about, label: t('nav.about') },
    { href: routes.howItWorks, label: t('nav.howItWorks') },
    { href: routes.charter, label: t('nav.guidelines') },
  ];
  return (
    <section className={`container ${styles.wrap}`} aria-labelledby="page-title">
      <p className={`texte-libelle ${styles.code}`}>{t('notFound.code')}</p>
      <h1 id="page-title" className={styles.title}>
        {t('notFound.title')}
      </h1>
      <p className={styles.body}>{t('notFound.body')}</p>
      <div className={styles.actions}>
        <ButtonLink href={routes.home}>{t('notFound.home')}</ButtonLink>
      </div>
      <h2 className={styles.exploreTitle}>{t('notFound.explore')}</h2>
      <ul className={styles.list}>
        {explore.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={styles.link}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
