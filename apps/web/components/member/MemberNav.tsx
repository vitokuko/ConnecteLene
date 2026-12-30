'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { memberNav } from '@/lib/site';
import { Icon } from '../Icon';
import styles from './Member.module.css';

/** Fil, Cercles, Annuaire, Événements, Messages (D-02). Une page de détail garde sa section active. */
export function MemberNav() {
  const t = useTranslations();
  const pathname = usePathname();
  return (
    <nav aria-label={t('a11y.memberNav')} className={styles.nav}>
      <ul className={styles.list}>
        {memberNav.map(({ href, labelKey, icon }) => (
          <li key={href}>
            <Link
              href={href}
              className={styles.link}
              aria-current={pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined}
            >
              <span className={styles.linkIcon}>
                <Icon name={icon} />
              </span>
              {t(labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
