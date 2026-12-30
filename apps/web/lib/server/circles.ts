import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Circle } from '@connectlene/core';

/** Cercles proposés à l'étape 4 ; sans nom anglais, l'anglais affiche le français (AD-5). */
export async function listCircles(client: SupabaseClient): Promise<Circle[]> {
  const { data, error } = await client
    .from('circle')
    .select('slug, name_fr, name_en')
    .order('position')
    .overrideTypes<{ slug: string; name_fr: string; name_en: string | null }[], { merge: false }>();
  if (error) throw new Error(`Lecture des cercles impossible (${error.code})`);
  return data.map((row) => ({ slug: row.slug, name: { fr: row.name_fr, en: row.name_en ?? row.name_fr } }));
}
