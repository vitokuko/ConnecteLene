/**
 * INV-3 — la page demandée voyage dans un paramètre `next` à travers l'inscription,
 * la connexion, le retour LinkedIn/Google et les 4 étapes d'accueil.
 * Seul un chemin interne est accepté : jamais une URL externe (`https://…`, `//…`).
 */

/** Page ouverte par défaut à un membre connecté : le Fil (web) / l'Accueil (app). */
export const MEMBER_HOME = '/fil';

/** Taille maximale d'un `next` accepté (évite de faire voyager une chaîne démesurée). */
const MAX_LENGTH = 512;

/**
 * Renvoie `value` s'il s'agit d'un chemin interne sûr, sinon `fallback` (l'Accueil membre).
 * Accepté : commence par un seul `/`, sans barre oblique inverse ni caractère de contrôle.
 */
export function safeNext(value: unknown, fallback: string = MEMBER_HOME): string {
  if (typeof value !== 'string') return fallback;
  if (value.length === 0 || value.length > MAX_LENGTH) return fallback;
  if (!value.startsWith('/') || value.startsWith('//')) return fallback;
  // `/\evil.com` est lu comme `//evil.com` par certains navigateurs.
  if (value.includes('\\')) return fallback;
  // Caractères de contrôle (dont tabulation et retour à la ligne, ignorés par les navigateurs).
  if (/[\u0000-\u001f\u007f]/.test(value)) return fallback;
  // Les pages d'accès elles-mêmes ne sont pas une destination de retour.
  if (AUTH_PATHS.some((p) => stripLocale(value) === p || stripLocale(value).startsWith(`${p}/`) || stripLocale(value).startsWith(`${p}?`))) {
    return fallback;
  }
  return value;
}

/** Chemins des parcours d'accès : y revenir après la connexion n'aurait pas de sens. */
const AUTH_PATHS = ['/adhesion', '/connexion', '/mot-de-passe-oublie', '/bienvenue', '/auth'] as const;

/** Retire le préfixe de langue (`/en/fil` → `/fil`) : chaque client le remet selon sa langue. */
export function stripLocale(path: string): string {
  const rest = path.replace(/^\/(?:en|fr)(?=\/|$|\?)/, '');
  return rest.startsWith('/') ? rest : `/${rest}`;
}

/** `safeNext` sans préfixe de langue ; contrôlé de nouveau, car `/en//evil.com` deviendrait `//evil.com`. */
export function nextPath(value: unknown, fallback: string = MEMBER_HOME): string {
  return safeNext(stripLocale(safeNext(value, fallback)), fallback);
}

/** Étapes d'accueil : `/bienvenue/1` à `/bienvenue/4`, sur le web et dans l'app. */
export const WELCOME_PATH = '/bienvenue';

/** Ajoute la page à retrouver (INV-3) à une adresse d'accès. */
export function withNext(path: string, next: string): string {
  return `${path}?next=${encodeURIComponent(next)}`;
}

/** Où aller une fois la session ouverte : l'étape d'accueil en cours, sinon la page demandée. */
export function destination(onboardingStep: number | null, next: string): string {
  return onboardingStep === null ? next : withNext(`${WELCOME_PATH}/${onboardingStep}`, next);
}
