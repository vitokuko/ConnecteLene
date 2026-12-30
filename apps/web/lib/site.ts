/**
 * Routes et liens du site public. Les clés sont des chemins de `packages/i18n`.
 * Annuaire, Événements, Blog, Se connecter et Rejoindre pointent vers leurs routes futures,
 * qui renvoient la 404 tant que leur story n'est pas livrée (story 1.2, E06, E07).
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
} as const;

/** Menu public validé (décision client n° 1) ; le pied de page reprend la même liste (E01-REQ-32). */
export const publicNav = [
  { href: routes.home, labelKey: 'nav.home' },
  { href: routes.about, labelKey: 'nav.about' },
  { href: routes.directory, labelKey: 'nav.directory' },
  { href: routes.events, labelKey: 'nav.events' },
  { href: routes.blog, labelKey: 'nav.blog' },
] as const;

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
