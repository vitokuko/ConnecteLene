import { WELCOME_PATH } from '@connectlene/core';
import type { IconName } from '@/components/Icon';

/**
 * Routes et liens du site public. Les clés sont des chemins de `packages/i18n`.
 * Événements (visiteur) et Blog pointent vers leurs routes futures, qui renvoient la 404
 * tant que leur story n'est pas livrée (E06, E07).
 */
export const routes = {
  home: '/',
  about: '/a-propos',
  howItWorks: '/comment-ca-marche',
  charter: '/charte',
  privacy: '/confidentialite',
  terms: '/conditions',
  directory: '/annuaire',
  events: '/evenements',
  blog: '/blog',
  login: '/connexion',
  join: '/adhesion',
  forgot: '/mot-de-passe-oublie',
  welcome: WELCOME_PATH,
  feed: '/fil',
  circles: '/cercles',
  messages: '/messages',
  invite: '/inviter',
} as const;

/** Menu public validé (décision client n° 1) ; le pied de page reprend la même liste (E01-REQ-32). */
export const publicNav = [
  { href: routes.home, labelKey: 'nav.home', icon: 'accueil' },
  { href: routes.about, labelKey: 'nav.about', icon: 'globe' },
  { href: routes.directory, labelKey: 'nav.directory', icon: 'profil' },
  { href: routes.events, labelKey: 'nav.events', icon: 'calendrier' },
  { href: routes.blog, labelKey: 'nav.blog', icon: 'messages' },
] as const satisfies readonly { icon: IconName; [key: string]: string }[];

/** Menu de l'espace membre web (D-02, E01-REQ-27). */
export const memberNav = [
  { href: routes.feed, labelKey: 'nav.feed', icon: 'accueil' },
  { href: routes.circles, labelKey: 'nav.circles', icon: 'cercles' },
  { href: routes.directory, labelKey: 'nav.directory', icon: 'profil' },
  { href: routes.events, labelKey: 'nav.events', icon: 'calendrier' },
  { href: routes.messages, labelKey: 'nav.messages', icon: 'messages' },
] as const satisfies readonly { icon: IconName; [key: string]: string }[];

export const infoNav = [
  { href: routes.howItWorks, labelKey: 'nav.howItWorks' },
  { href: routes.charter, labelKey: 'nav.guidelines' },
  { href: routes.privacy, labelKey: 'nav.privacy' },
  { href: routes.terms, labelKey: 'nav.terms' },
] as const;

/** Adresses des réseaux à confirmer par la cliente. */
export const socialLinks = [
  { id: 'linkedin', href: 'https://www.linkedin.com/company/connectlene', labelKey: 'footer.social.linkedin' },
  { id: 'facebook', href: 'https://www.facebook.com/connectlene', labelKey: 'footer.social.facebook' },
  { id: 'instagram', href: 'https://www.instagram.com/connectlene', labelKey: 'footer.social.instagram' },
  { id: 'tiktok', href: 'https://www.tiktok.com/@connectlene', labelKey: 'footer.social.tiktok' },
] as const;

export const CONTACT_EMAIL = 'contact@connectlene.com';
