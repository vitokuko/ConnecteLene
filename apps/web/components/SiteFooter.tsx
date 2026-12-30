import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CONTACT_EMAIL, infoNav, publicNav, routes, socialLinks } from '@/lib/site';
import { Logo } from './Logo';
import { ManageCookiesButton } from './ManageCookiesButton';
import { ManjakFrieze } from './ManjakFrieze';
import styles from './SiteFooter.module.css';

/**
 * Pied de page (Figma 129:1242). Colonne Navigation = menu public (E01-REQ-32) ;
 * « Nous suivre » remplace « Communauté » (décision du 2026-12-30).
 */
export function SiteFooter() {
  const t = useTranslations();
  const year = new Date().getUTCFullYear();

  return (
    <footer className={styles.footer} data-surface="nuit">
      <ManjakFrieze />
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo />
            <p className={styles.pitch}>{t('footer.pitch')}</p>
            <ul className={styles.social}>
              {socialLinks.map((s) => (
                <li key={s.id}>
                  <a href={s.href} rel="noopener" aria-label={t(s.labelKey)} className={styles.socialLink}>
                    <img src={`/icons/${s.id}.svg`} width={20} height={20} alt="" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-nav">
            <h2 id="footer-nav" className="texte-libelle">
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
            <h2 className="texte-libelle">{t('footer.followTitle')}</h2>
            <ul className={styles.list}>
              <li>
                <Link href={routes.join} className={styles.link}>
                  {t('auth.join')}
                </Link>
              </li>
              {socialLinks.map((s) => (
                <li key={s.id}>
                  <a href={s.href} className={styles.link} rel="noopener">
                    {t(s.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="texte-libelle">{t('footer.memberTitle')}</h2>
            <ul className={styles.list}>
              <li>
                <Link href={routes.login} className={styles.link}>
                  {t('auth.login')}
                </Link>
              </li>
              <li>
                <Link href={`${routes.howItWorks}#faq`} className={styles.link}>
                  {t('footer.faq')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="texte-libelle">{t('footer.contactTitle')}</h2>
            <p className={styles.list}>
              <a href={`mailto:${CONTACT_EMAIL}`} className={styles.link}>
                {t('footer.email')}
              </a>
            </p>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>{t('footer.copyright', { year })}</p>
          <ul className={styles.legal}>
            {infoNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
            <li>
              <ManageCookiesButton />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
