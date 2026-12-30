import { useTranslations } from 'next-intl';
import { routes } from '@/lib/site';
import { ButtonLink } from './Button';
import styles from './NotFound.module.css';

/** Page 404 W14 : lien vers l'Accueil, puis « Ou explorez » (À propos, Comment ça marche, Charte). */
export function NotFoundContent() {
  const t = useTranslations();
  const explore = [
    { href: routes.about, label: t('nav.about'), icon: 'globe' },
    { href: routes.howItWorks, label: t('nav.howItWorks'), icon: 'cercles' },
    { href: routes.charter, label: t('nav.guidelines'), icon: 'verifie' },
  ] as const;
  return (
    <section className={`container ${styles.wrap}`} aria-labelledby="page-title">
      <img src="/images/introuvable.jpg" width={960} height={960} alt="" className={styles.art} />
      <div>
        <p className={`texte-libelle ${styles.label}`}>{t('notFound.code')}</p>
        <h1 id="page-title" className={styles.title}>
          {t('notFound.title')}
        </h1>
        <p className={styles.body}>{t('notFound.body')}</p>
        <ButtonLink href={routes.home} icon="accueil" className={styles.home}>
          {t('notFound.home')}
        </ButtonLink>
        <h2 className={`texte-libelle ${styles.label}`}>{t('notFound.explore')}</h2>
        <ul className={styles.list}>
          {explore.map(({ href, label, icon }) => (
            <li key={href}>
              <ButtonLink href={href} variant="secondary" icon={icon}>
                {label}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
