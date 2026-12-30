import { makeRedirectUri } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import {
  checkCode,
  checkForgot,
  checkLogin,
  checkNewPassword,
  checkSignup,
  loginFailure,
  savePasswordFailure,
  sendCodeFailure,
  signupFailure,
  verifyCodeFailure,
  withNext,
  type AuthState,
  type OAuthProvider,
} from '@connectlene/core';
import { supabase } from './supabase';

/** Parcours d'accès de l'app : mêmes contrôles et mêmes messages que le web (INV-13). */
export async function signUp(values: { email: string; password: string }): Promise<AuthState> {
  const { data, state } = checkSignup(values);
  if (state) return state;
  const { error } = await supabase.auth.signUp(data);
  return error ? signupFailure(error) : { ok: true };
}

export async function logIn(values: { email: string; password: string }): Promise<AuthState> {
  const { data, state } = checkLogin(values);
  if (state) return state;
  const { error } = await supabase.auth.signInWithPassword(data);
  return error ? loginFailure(error) : { ok: true };
}

export async function sendCode(email: string): Promise<AuthState> {
  const { data, state } = checkForgot({ email });
  if (state) return state;
  const { error } = await supabase.auth.resetPasswordForEmail(data.email);
  return error ? sendCodeFailure(error) : { ok: true };
}

export async function verifyCode(values: { email: string; code: string }): Promise<AuthState> {
  const { data, state } = checkCode(values);
  if (state) return state;
  const { error } = await supabase.auth.verifyOtp({ email: data.email, token: data.code, type: 'recovery' });
  return error ? verifyCodeFailure(error) : { ok: true };
}

export async function savePassword(values: { password: string; confirm: string }): Promise<AuthState> {
  const { data, state } = checkNewPassword(values);
  if (state) return state;
  const { error } = await supabase.auth.updateUser({ password: data.password });
  return error ? savePasswordFailure(error) : { ok: true };
}

let waiting = false;
/** Vrai pendant que `continueWithProvider` attend le retour : l'écran `/auth/callback` le laisse finir. */
export const isWaitingForProvider = () => waiting;

export async function exchangeCode(code: string): Promise<AuthState> {
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  return error ? { error: 'provider' } : { ok: true };
}

/** LinkedIn ou Google dans le navigateur du téléphone. `{}` : la personne a fermé la fenêtre. */
export async function continueWithProvider(provider: OAuthProvider, next: string): Promise<AuthState> {
  const callback = makeRedirectUri({ scheme: 'connectlene', path: 'auth/callback' });
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo: withNext(callback, next), skipBrowserRedirect: true },
  });
  if (error || !data.url) return { error: 'provider' };
  waiting = true;
  try {
    // Sans les paramètres : Android compare le début de l'adresse, et Supabase peut les réordonner.
    const result = await WebBrowser.openAuthSessionAsync(data.url, callback);
    if (result.type !== 'success') return {};
    const code = /[?&]code=([^&#]+)/.exec(result.url)?.[1];
    return code ? await exchangeCode(decodeURIComponent(code)) : { error: 'provider' };
  } finally {
    waiting = false;
  }
}
