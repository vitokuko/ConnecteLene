import { createClient } from '@supabase/supabase-js';
import { env } from './env';
import { secureStorage } from './secure-storage';

/** Sert à l'identité seulement ; toute donnée métier passe par `/api/v1` (AD-2). */
export const supabase = createClient(env.supabaseUrl, env.supabaseKey, {
  auth: { storage: secureStorage, flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
});
