/**
 * Enveloppe d'erreur de `/api/v1` (arch-spine, Consistency conventions) :
 * `{ "error": { "code": "…", "messageKey": "…" } }`. Le client affiche la clé traduite.
 */
export const API_ERRORS = {
  unauthenticated: { status: 401, messageKey: 'errors.unauthenticated' },
  invalid_input: { status: 400, messageKey: 'errors.invalidInput' },
  onboarding_step_locked: { status: 409, messageKey: 'errors.stepLocked' },
  unknown_circle: { status: 400, messageKey: 'errors.unknownCircle' },
  unknown_provider: { status: 400, messageKey: 'errors.generic' },
  server_error: { status: 500, messageKey: 'errors.generic' },
} as const;

export type ApiErrorCode = keyof typeof API_ERRORS;
export type ApiErrorBody = { error: { code: ApiErrorCode; messageKey: string } };

export function apiError(code: ApiErrorCode): { status: number; body: ApiErrorBody } {
  const { status, messageKey } = API_ERRORS[code];
  return { status, body: { error: { code, messageKey } } };
}

export function isApiErrorBody(value: unknown): value is ApiErrorBody {
  if (typeof value !== 'object' || value === null || !('error' in value)) return false;
  const error = (value as { error: unknown }).error;
  return typeof error === 'object' && error !== null && 'code' in error && 'messageKey' in error;
}
