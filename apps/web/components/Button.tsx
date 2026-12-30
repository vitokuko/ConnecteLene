import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { Icon, type IconName } from './Icon';
import styles from './Button.module.css';

type Common = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'text';
  size?: 'large' | 'medium';
  icon?: IconName;
  fullWidth?: boolean;
  className?: string;
};

function classes({ variant = 'primary', size = 'large', fullWidth, className }: Omit<Common, 'children' | 'icon'>) {
  return [styles.button, styles[variant], size === 'medium' ? styles.medium : '', fullWidth ? styles.full : '', className ?? '']
    .filter(Boolean)
    .join(' ');
}

/** Bouton du design system (Principal, Secondaire, Texte × Grand/Moyen) rendu comme un lien. */
export function ButtonLink({ href, onClick, icon, children, ...rest }: Common & { href: string; onClick?: () => void }) {
  const content = (
    <>
      {icon ? <Icon name={icon} /> : null}
      {children}
    </>
  );
  return href.startsWith('mailto:') ? (
    <a href={href} className={classes(rest)}>
      {content}
    </a>
  ) : (
    <Link href={href} onClick={onClick} className={classes(rest)}>
      {content}
    </Link>
  );
}

/** Bouton du design system rendu comme un vrai `<button>`. */
export function Button({
  variant,
  size,
  icon,
  fullWidth,
  className,
  children,
  type = 'button',
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes({ variant, size, fullWidth, className })} {...props}>
      {icon ? <Icon name={icon} /> : null}
      {children}
    </button>
  );
}
