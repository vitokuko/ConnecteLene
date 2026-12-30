/**
 * Réglages d'affichage du site public. Lus côté serveur, à la construction.
 *
 * - SHOW_FIGURES (E01-REQ-05, OQ-1) : aucun chiffre n'est affiché tant que la cliente
 *   ne les a pas confirmés. Les valeurs ci-dessous sont la proposition de la maquette.
 * - SHOW_TESTIMONIALS : section masquée tant que la cliente n'a pas fourni de vrais témoignages.
 */
export const settings = {
  showFigures: process.env.SHOW_FIGURES === 'true',
  showTestimonials: process.env.SHOW_TESTIMONIALS === 'true',
} as const;

/** Proposition de la maquette (question client n° 22), à confirmer avant d'activer SHOW_FIGURES. */
export const proposedFigures = { members: 3200, countries: 24, circles: 6 } as const;
