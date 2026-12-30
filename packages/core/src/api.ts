import type { OnboardingStep } from './onboarding';

/** Chemins de `/api/v1` (gestionnaires de routes de `apps/web`), partagés par le web et l'app. */
export const API_PATHS = {
  me: '/api/v1/me',
  onboarding: '/api/v1/onboarding',
  circles: '/api/v1/circles',
  signupEvent: '/api/v1/signup-event',
} as const;

/** Réponse de `GET /api/v1/me`. */
export type MeResponse = {
  member: {
    id: string;
    fullName: string | null;
    profession: string | null;
    country: string | null;
    city: string | null;
    lookingFor: string[];
    circles: string[];
    /** Étape d'accueil en cours, `null` une fois les 4 étapes passées. */
    onboardingStep: OnboardingStep | null;
  };
};

/** Un cercle de l'étape 4 (`GET /api/v1/circles`). */
export type Circle = { slug: string; name: { fr: string; en: string } };
export type CirclesResponse = { circles: Circle[] };

/** Réponse de `POST /api/v1/onboarding`. */
export type OnboardingResponse = { onboardingStep: OnboardingStep | null };

/** Réponse de `POST /api/v1/signup-event` : `recorded` est faux si l'inscription était déjà mesurée. */
export type SignupEventResponse = { recorded: boolean };
