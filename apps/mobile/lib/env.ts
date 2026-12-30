import Constants from 'expo-constants';

/**
 * En développement, `localhost` désigne le téléphone : on le remplace par l'adresse de
 * l'ordinateur qui sert l'app, pour que les tests avec Expo Go joignent l'API et Supabase.
 */
export function reachable(url: string, hostUri: string | undefined = Constants.expoConfig?.hostUri): string {
  const host = hostUri?.split(':')[0];
  return host ? url.replace(/\/\/(localhost|127\.0\.0\.1)(?=[:/]|$)/, `//${host}`) : url;
}

function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`${name} manque : voir apps/mobile/.env.example`);
  return value;
}

// Expo remplace `process.env.EXPO_PUBLIC_*` à la compilation : chaque nom doit être écrit en entier.
export const env = {
  supabaseUrl: reachable(required('EXPO_PUBLIC_SUPABASE_URL', process.env.EXPO_PUBLIC_SUPABASE_URL)),
  supabaseKey: required('EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY', process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
  apiUrl: reachable(required('EXPO_PUBLIC_API_URL', process.env.EXPO_PUBLIC_API_URL)),
};
