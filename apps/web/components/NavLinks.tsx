'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { publicNav } from '@/lib/site';
import { Icon } from './Icon';

/** Entrées du menu public ; l'entrée de la page ouverte porte `aria-current="page"`. */
export function NavLinks({ className, linkClassName, withIcons, onNavigate }: { className?: string; linkClassName?: string; withIcons?: boolean; onNavigate?: () => void }) {
  const t = useTranslations();
  const pathname = usePathname();
  return (
    <ul className={className}>
      {publicNav.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className={linkClassName}
            aria-current={pathname === item.href ? 'page' : undefined}
            onClick={onNavigate}
          >
            {withIcons ? <Icon name={item.icon} /> : null}
            {t(item.labelKey)}
          </Link>
        </li>
      ))}
    </ul>
  );
}
