import 'server-only';
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { supabaseEnv } from './env';

/** Client de la personne connectée (cookie de session) ; ses lectures passent par RLS. */
export async function sessionClient() {
  const { url, publishableKey } = supabaseEnv();
  const store = await cookies();
  return createServerClient(url, publishableKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(items) {
        try {
          for (const { name, value, options } of items) store.set(name, value, options);
        } catch {
          // Un composant serveur ne peut pas écrire de cookie : `proxy.ts` rafraîchit la session.
        }
      },
    },
  });
}

/** Client d'un appel de l'application, avec `Authorization: Bearer <access_token>`. */
export function bearerClient(token: string) {
  const { url, publishableKey } = supabaseEnv();
  return createClient(url, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
}

/** Client de l'API, seul autorisé à écrire (AD-2). Ne jamais renvoyer ses données sans contrôle. */
export function serviceClient() {
  const { url, secretKey } = supabaseEnv();
  return createClient(url, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
}
