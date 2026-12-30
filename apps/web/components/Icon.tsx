import type { CSSProperties } from 'react';
import styles from './Icon.module.css';

export type IconName =
  | 'accueil' | 'alerte' | 'calendrier' | 'cercles' | 'chevron' | 'envoyer' | 'fermer' | 'fleche-droite' | 'globe'
  | 'menu' | 'messages' | 'parrainage' | 'partager' | 'plus' | 'profil' | 'recherche' | 'recommander' | 'retour' | 'verifie';

/** Icône du design system (24 px, trait 2 px), à la couleur du texte. Toujours à côté d'un mot, donc décorative. */
export function Icon({ name, size = 24, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.icon} ${className}`}
      style={{ '--icone': `url(/icons/${name}.svg)`, '--taille': `${size}px` } as CSSProperties}
    />
  );
}
