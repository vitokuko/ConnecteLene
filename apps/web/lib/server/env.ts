import 'server-only';

export type SupabaseEnv = { url: string; publishableKey: string; secretKey: string };

/** Clés Supabase, lues à l'exécution et côté serveur seulement. */
export function supabaseEnv(): SupabaseEnv {
  const { SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: publishableKey, SUPABASE_SECRET_KEY: secretKey } = process.env;
  if (!url || !publishableKey || !secretKey) {
    throw new Error('Supabase non configuré : voir apps/web/.env.example');
  }
  return { url, publishableKey, secretKey };
}
