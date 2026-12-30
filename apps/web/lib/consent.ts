/** Cookie de consentement (strictement nécessaire) : `{v:1, audience:boolean}`, 6 mois. */
export const CONSENT_COOKIE = 'cl_consent';
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 182;
export const CONSENT_VERSION = 1;

export type Consent = { v: typeof CONSENT_VERSION; audience: boolean };

export function parseConsent(raw: string | undefined): Consent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(decodeURIComponent(raw)) as Partial<Consent>;
    if (value.v === CONSENT_VERSION && typeof value.audience === 'boolean') {
      return { v: CONSENT_VERSION, audience: value.audience };
    }
  } catch {
    // cookie illisible : on redemande le choix
  }
  return null;
}

export function serializeConsent(consent: Consent): string {
  return encodeURIComponent(JSON.stringify(consent));
}

/** Événement du navigateur pour rouvrir le bandeau depuis « Gérer les cookies ». */
export const OPEN_CONSENT_EVENT = 'cl:open-consent';
