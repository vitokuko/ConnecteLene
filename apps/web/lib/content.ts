import type { Locale } from '@connectlene/i18n';

/**
 * Sources des sections de l'Accueil (E01-REQ-03/04). Les événements arrivent avec E06,
 * les articles avec E07 : en S1, les deux sources sont vides et les sections sont masquées.
 * Aucune de ces fonctions ne lit une donnée de membre (INV-1, AD-4).
 */
export type EventSummary = { slug: string; title: string; startsAt: string; place: string };
export type ArticleSummary = { slug: string; title: string; publishedAt: string; excerpt: string };

/**
 * Un témoignage public : citation et métier/ville seulement. Le nom n'existe pas dans
 * ce type : il est remplacé à l'affichage par une forme floutée statique (INV-1).
 */
export type Testimonial = { id: string; quote: string; role: string };

export async function getUpcomingEvents(_locale: Locale): Promise<EventSummary[]> {
  return [];
}

export async function getLatestArticles(_locale: Locale): Promise<ArticleSummary[]> {
  return [];
}

export async function getTestimonials(_locale: Locale): Promise<Testimonial[]> {
  return [];
}
