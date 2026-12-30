import {
  API_PATHS,
  isApiErrorBody,
  type CirclesResponse,
  type MeResponse,
  type OnboardingInput,
  type OnboardingResponse,
  type SignupEventResponse,
} from '@connectlene/core';
import { env } from './env';
import { supabase } from './supabase';

/** Refus de l'API : `messageKey` est une clé de `packages/i18n`. */
export class ApiError extends Error {
  constructor(
    readonly code: string,
    readonly messageKey: string,
  ) {
    super(code);
  }
}

async function call<T>(path: string, body?: unknown, method = body === undefined ? 'GET' : 'POST'): Promise<T> {
  const { data } = await supabase.auth.getSession();
  const response = await fetch(`${env.apiUrl}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${data.session?.access_token ?? ''}`,
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const json: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw isApiErrorBody(json) ? new ApiError(json.error.code, json.error.messageKey) : new ApiError('server_error', 'errors.generic');
  }
  return json as T;
}

export const api = {
  me: () => call<MeResponse>(API_PATHS.me),
  circles: () => call<CirclesResponse>(API_PATHS.circles),
  onboarding: (input: OnboardingInput) => call<OnboardingResponse>(API_PATHS.onboarding, input),
  signupEvent: () => call<SignupEventResponse>(API_PATHS.signupEvent, undefined, 'POST'),
};
