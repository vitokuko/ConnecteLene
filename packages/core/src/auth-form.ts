import type { z } from 'zod';
import { codeSchema, forgotSchema, isPasswordValid, loginSchema, newPasswordSchema, signupSchema } from './auth';

/**
 * Réponses des formulaires d'accès, identiques sur le web et dans l'app (INV-13).
 * Chaque erreur est une clé de l'espace `errors` de `packages/i18n`.
 */
export type AuthErrorKey =
  | 'codeFormat'
  | 'codeInvalid'
  | 'emailInvalid'
  | 'emailTaken'
  | 'generic'
  | 'invalidCredentials'
  | 'passwordMismatch'
  | 'passwordRequired'
  | 'passwordWeak'
  | 'provider'
  | 'rateLimited'
  | 'unauthenticated';
export type AuthField = 'email' | 'password' | 'code' | 'confirm';
/** `error` concerne le formulaire entier ; `fields` rattache chaque message à son champ. */
export type AuthState = { ok?: boolean; error?: AuthErrorKey; fields?: Partial<Record<AuthField, AuthErrorKey>> };

type Checked<T> = { data: T; state?: undefined } | { data?: undefined; state: AuthState };

function check<T>(schema: z.ZodType<T>, values: unknown, messages: Partial<Record<AuthField, AuthErrorKey>>): Checked<T> {
  const parsed = schema.safeParse(values);
  if (parsed.success) return { data: parsed.data };
  const invalid = new Set(parsed.error.issues.map((issue) => issue.path[0]));
  return { state: { fields: Object.fromEntries(Object.entries(messages).filter(([field]) => invalid.has(field))) } };
}

export const checkSignup = (values: unknown) =>
  check(signupSchema, values, { email: 'emailInvalid', password: 'passwordWeak' });
export const checkLogin = (values: unknown) =>
  check(loginSchema, values, { email: 'emailInvalid', password: 'passwordRequired' });
export const checkForgot = (values: unknown) => check(forgotSchema, values, { email: 'emailInvalid' });
export const checkCode = (values: unknown) => check(codeSchema, values, { email: 'emailInvalid', code: 'codeFormat' });
export function checkNewPassword(values: { password: string; confirm: string }) {
  // Une seule erreur à la fois : d'abord les règles, puis la confirmation.
  return check(
    newPasswordSchema,
    values,
    isPasswordValid(values.password) ? { confirm: 'passwordMismatch' } : { password: 'passwordWeak' },
  );
}

/** Forme commune des erreurs de Supabase Auth. */
export type AuthFailure = { code?: string; status?: number; name?: string; message: string };

/** Service d'authentification injoignable ou saturé : ne dit rien de la session, qui doit être gardée. */
export function isAuthOutage(error: AuthFailure): boolean {
  return !error.status || error.status === 429 || error.status >= 500;
}

const fallback = (error: AuthFailure): AuthState => ({ error: error.status === 429 ? 'rateLimited' : 'generic' });

export function signupFailure(error: AuthFailure): AuthState {
  if (error.code === 'user_already_exists' || error.code === 'email_exists') return { fields: { email: 'emailTaken' } };
  if (error.code === 'weak_password') return { fields: { password: 'passwordWeak' } };
  return fallback(error);
}

/** Un seul message : ne dit pas si l'e-mail ou le mot de passe est faux. */
export function loginFailure(error: AuthFailure): AuthState {
  return error.code === 'invalid_credentials' ? { error: 'invalidCredentials' } : fallback(error);
}

/**
 * Envoi du code. « … after N seconds » : un code encore valable est parti il y a moins de
 * 60 s ; le dire révélerait que le compte existe, donc l'écran du code s'ouvre comme d'habitude.
 */
export function sendCodeFailure(error: AuthFailure): AuthState {
  return error.status === 429 && /after \d+ second/.test(error.message) ? { ok: true } : fallback(error);
}

/** E01-REQ-25 — code faux et code expiré : le même refus. */
export function verifyCodeFailure(error: AuthFailure): AuthState {
  if (isAuthOutage(error)) return fallback(error);
  return { fields: { code: 'codeInvalid' } };
}

export function savePasswordFailure(error: AuthFailure): AuthState {
  if (error.code === 'same_password') return { ok: true }; // déjà le mot de passe voulu
  if (error.code === 'weak_password') return { fields: { password: 'passwordWeak' } };
  if (error.name === 'AuthSessionMissingError') return { error: 'unauthenticated' };
  return fallback(error);
}
