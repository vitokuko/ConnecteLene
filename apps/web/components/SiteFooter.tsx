import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CONTACT_EMAIL, infoNav, publicNav, routes, socialLinks } from '@/lib/site';
import { ManageCookiesButton } from './ManageCookiesButton';
import { ManjakFrieze } from './ManjakFrieze';
import styles from './SiteFooter.module.css';

/**
 * Pied de page public (Figma 131:479). Colonne Navigation = menu public (E01-REQ-32) ;
 * « Nous suivre » remplace « Communauté » (décision du 2026-12-30).
 */
export function SiteFooter() {
  const t = useTranslations();
  const year = new Date().getUTCFullYear();

  return (
    <footer className={styles.footer} data-surface="nuit">
      <ManjakFrieze />
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <p className={styles.brandName}>{t('brand.name')}</p>
          <p className={styles.tagline}>{t('brand.tagline')}</p>
          <p className={styles.contact}>
            <span className="sr-only">{t('footer.contact')}</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.link}>
              {t('footer.email')}
            </a>
          </p>
        </div>

        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav" className={styles.colTitle}>
            {t('footer.navTitle')}
          </h2>
          <ul className={styles.list} data-testid="footer-nav">
            {publicNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.colTitle}>{t('footer.followTitle')}</h2>
          <ul className={styles.list}>
            <li>
              <Link href={routes.join} className={styles.link}>
                {t('auth.join')}
              </Link>
            </li>
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a href={s.href} className={styles.link} rel="noopener">
                  <img src={`/icons/${s.id}.svg`} width={24} height={24} alt="" />
                  {t(s.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-labelledby="footer-info">
          <h2 id="footer-info" className={styles.colTitle}>
            {t('footer.infoTitle')}
          </h2>
          <ul className={styles.list}>
            {infoNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={`container ${styles.bottom}`}>
        <p>{t('footer.copyright', { year })}</p>
        <ManageCookiesButton />
      </div>
    </footer>
  );
}
