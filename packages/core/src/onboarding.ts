import { z } from 'zod';

/**
 * Les 4 étapes d'accueil (écrans 04 à 07, E01-REQ-20). Le nom complet, le métier, le pays
 * et la ville sont obligatoires ; l'étape 3 est facultative ; l'étape 4 demande au moins
 * un cercle, sans maximum (E01-REQ-29, D-29).
 */
export const ONBOARDING_STEPS = [1, 2, 3, 4] as const;
export type OnboardingStep = (typeof ONBOARDING_STEPS)[number];

export function isOnboardingStep(value: unknown): value is OnboardingStep {
  return typeof value === 'number' && (ONBOARDING_STEPS as readonly number[]).includes(value);
}

/** Lit un numéro d'étape dans une adresse (`/bienvenue/2`). */
export function parseOnboardingStep(value: unknown): OnboardingStep | null {
  const n = typeof value === 'string' && /^[1-4]$/.test(value) ? Number(value) : value;
  return isOnboardingStep(n) ? n : null;
}

/** Étape 3 « Que cherchez-vous ? » : choix multiple, facultatif. */
export const LOOKING_FOR = ['partner', 'experts', 'clients', 'opportunities', 'newCity'] as const;
export type LookingFor = (typeof LOOKING_FOR)[number];

const text = (max: number) => z.string().trim().min(1).max(max);

export const step1Schema = z.object({ fullName: text(120), profession: text(120) });
export const step2Schema = z.object({ country: text(80), city: text(80) });
export const step3Schema = z.object({ lookingFor: z.array(z.enum(LOOKING_FOR)).max(LOOKING_FOR.length) });
export const step4Schema = z.object({ circles: z.array(z.string().min(1).max(64)).min(1).max(100) });

export type Step1 = z.infer<typeof step1Schema>;
export type Step2 = z.infer<typeof step2Schema>;
export type Step3 = z.infer<typeof step3Schema>;
export type Step4 = z.infer<typeof step4Schema>;

export const stepSchemas = { 1: step1Schema, 2: step2Schema, 3: step3Schema, 4: step4Schema } as const;

/** Corps de `POST /api/v1/onboarding`. */
export const onboardingInputSchema = z.discriminatedUnion('step', [
  z.object({ step: z.literal(1), values: step1Schema }),
  z.object({ step: z.literal(2), values: step2Schema }),
  z.object({ step: z.literal(3), values: step3Schema }),
  z.object({ step: z.literal(4), values: step4Schema }),
]);
export type OnboardingInput = z.infer<typeof onboardingInputSchema>;

/** Champs obligatoires de chaque étape, dans l'ordre de l'écran. */
export const REQUIRED_FIELDS = {
  1: ['fullName', 'profession'],
  2: ['country', 'city'],
  3: [],
  4: ['circles'],
} as const satisfies Record<OnboardingStep, readonly string[]>;

export type OnboardingField = 'fullName' | 'profession' | 'country' | 'city' | 'circles';

/**
 * E01-REQ-21 — champs obligatoires encore vides : « Continuer » reste désactivé
 * et l'écran nomme le premier champ manquant.
 */
export function missingFields(step: OnboardingStep, values: Record<string, unknown>): OnboardingField[] {
  return REQUIRED_FIELDS[step].filter((field) => {
    const value = values[field];
    if (Array.isArray(value)) return value.length === 0;
    return typeof value !== 'string' || value.trim() === '';
  });
}

/** Étape suivante, ou `null` quand l'accueil est terminé (`member.onboarding_step`). */
export function nextOnboardingStep(step: OnboardingStep): OnboardingStep | null {
  return step < 4 ? ((step + 1) as OnboardingStep) : null;
}

/** Prénom affiché dans « Bonjour {prénom} » (écran 51). */
export function firstName(fullName: string | null | undefined): string {
  return (fullName ?? '').trim().split(/\s+/)[0] ?? '';
}

export type StartTask = { id: 'profile' | 'circles' | 'invite'; done: boolean };

/**
 * « Pour bien démarrer » (écran 51, E01-REQ-26). Le profil est fait dès la fin des 4 étapes ;
 * « Inviter un proche » reste à faire jusqu'au parrainage (E08).
 */
export function startChecklist({ circles }: { circles: number }): StartTask[] {
  return [
    { id: 'profile', done: true },
    { id: 'circles', done: circles >= 2 },
    { id: 'invite', done: false },
  ];
}
