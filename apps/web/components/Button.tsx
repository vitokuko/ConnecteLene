import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'text';
type Size = 'large' | 'medium';

type Common = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  onNight?: boolean;
  fullWidth?: boolean;
  className?: string;
};

function classes({ variant = 'primary', size = 'large', onNight, fullWidth, className }: Omit<Common, 'children'>) {
  return [
    styles.button,
    styles[variant],
    size === 'medium' ? styles.medium : '',
    onNight ? styles.onNight : '',
    fullWidth ? styles.full : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
}

/** Bouton du design system (Principal, Secondaire, Texte × Grand/Moyen) rendu comme un lien interne. */
export function ButtonLink({ href, onClick, ...rest }: Common & { href: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={classes(rest)}>
      {rest.children}
    </Link>
  );
}

/** Bouton du design system rendu comme un vrai `<button>`. */
export function Button({
  variant,
  size,
  onNight,
  fullWidth,
  className,
  children,
  type = 'button',
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes({ variant, size, onNight, fullWidth, className })} {...props}>
      {children}
    </button>
  );
}
