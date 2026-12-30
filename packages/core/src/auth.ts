import { z } from 'zod';

/** E01-REQ-24 / 25 — code à 6 chiffres envoyé par e-mail, valable 10 minutes (écran 56). */
export const RESET_CODE_LENGTH = 6;
export const RESET_CODE_TTL_SECONDS = 600;
/** Un nouveau code peut être demandé 60 s après le précédent. */
export const RESEND_DELAY_SECONDS = 60;

/** Règles du nouveau mot de passe (écran 57), affichées « fait / manquant ». */
export const PASSWORD_MIN_LENGTH = 8;
export type PasswordRule = 'length' | 'uppercase' | 'digit';
export const PASSWORD_RULES: readonly PasswordRule[] = ['length', 'uppercase', 'digit'];

export function passwordRules(password: string): Record<PasswordRule, boolean> {
  return {
    length: password.length >= PASSWORD_MIN_LENGTH,
    uppercase: /\p{Lu}/u.test(password),
    digit: /\d/.test(password),
  };
}

export function isPasswordValid(password: string): boolean {
  return PASSWORD_RULES.every((rule) => passwordRules(password)[rule]);
}

const email = z.string().trim().toLowerCase().pipe(z.email());

/** Inscription par e-mail (W04, écran 03). */
export const signupSchema = z.object({
  email,
  password: z.string().refine(isPasswordValid),
});

/** Connexion par e-mail et mot de passe. Aucune règle de forme : le message d'erreur reste unique. */
export const loginSchema = z.object({
  email,
  password: z.string().min(1),
});

/** Demande d'un code (écran 55). */
export const forgotSchema = z.object({ email });

/** Code reçu par e-mail (écran 56). */
export const codeSchema = z.object({
  email,
  code: z.string().regex(new RegExp(`^\\d{${RESET_CODE_LENGTH}}$`)),
});

export function isCodeFormatValid(code: string): boolean {
  return codeSchema.shape.code.safeParse(code).success;
}

/** Nouveau mot de passe (écran 57). */
export const newPasswordSchema = z
  .object({ password: z.string(), confirm: z.string() })
  .refine((v) => isPasswordValid(v.password), { path: ['password'] })
  .refine((v) => v.password === v.confirm, { path: ['confirm'] });

/** Méthodes d'inscription mesurées (E01-REQ-28). */
export const SIGNUP_METHODS = ['email', 'google', 'linkedin'] as const;
export type SignupMethod = (typeof SIGNUP_METHODS)[number];

/** Fournisseurs Supabase Auth proposés aux membres. */
export const OAUTH_PROVIDERS = ['linkedin_oidc', 'google'] as const;
export type OAuthProvider = (typeof OAUTH_PROVIDERS)[number];

export function isOAuthProvider(value: unknown): value is OAuthProvider {
  return typeof value === 'string' && (OAUTH_PROVIDERS as readonly string[]).includes(value);
}

/** `user.app_metadata.provider` de Supabase → méthode d'inscription ; `null` si inconnue. */
export function signupMethodFromProvider(provider: unknown): SignupMethod | null {
  switch (provider) {
    case 'email':
      return 'email';
    case 'google':
      return 'google';
    case 'linkedin_oidc':
    case 'linkedin':
      return 'linkedin';
    default:
      return null;
  }
}
