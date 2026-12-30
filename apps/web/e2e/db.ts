import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { Pool } from 'pg';

/** Accès au Supabase local, pour préparer et vérifier les données. Jamais une autre base. */
export const env = Object.fromEntries(
  readFileSync(new URL('../.env.e2e.local', import.meta.url), 'utf8')
    .split('\n')
    .filter((line) => line.includes('='))
    .map((line) => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1)]),
) as Record<string, string>;

export const SUPABASE_URL = env.SUPABASE_URL!;
export const PUBLISHABLE_KEY = env.SUPABASE_PUBLISHABLE_KEY!;
if (!/^http:\/\/(127\.0\.0\.1|localhost):/.test(SUPABASE_URL)) {
  throw new Error('Les tests de bout en bout ne tournent que sur le Supabase local.');
}
const MAILPIT = 'http://127.0.0.1:54324';

const pool = new Pool({ connectionString: 'postgresql://postgres:postgres@127.0.0.1:54322/postgres', max: 2 });
export const query = async <T extends object>(sql: string, params: unknown[] = []) => (await pool.query<T>(sql, params)).rows;

const admin = createClient(SUPABASE_URL, env.SUPABASE_SECRET_KEY!, { auth: { persistSession: false, autoRefreshToken: false } });

export const PASSWORD = 'Baobab2026';
export const newEmail = () => `e2e-${randomUUID()}@example.test`;

/** Crée un compte. `step` : étape d'accueil en cours, `null` = accueil terminé. */
export async function createMember({
  step = null,
  provider = 'email',
  fullName = 'Test Membre',
  metadata = { full_name: fullName },
}: { step?: number | null; provider?: string; fullName?: string; metadata?: Record<string, string> } = {}) {
  const email = newEmail();
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password: PASSWORD,
    email_confirm: true,
    user_metadata: metadata,
    app_metadata: { provider, providers: [provider] },
  });
  if (error) throw error;
  await query('update public.member set onboarding_step = $2 where id = $1', [data.user.id, step]);
  return { id: data.user.id, email, fullName };
}

export async function signupEvents(email: string) {
  return query<{ type: string; method: string; occurred_at: Date; invitation_id: string | null }>(
    `select e.type, e.method, e.occurred_at, e.invitation_id from public.product_event e
     join auth.users u on u.id = e.member_id where u.email = $1`,
    [email],
  );
}

/** Dernier code reçu par e-mail (Mailpit). */
export async function readCode(email: string, count = 1): Promise<string> {
  for (let i = 0; i < 40; i++) {
    const search = (await (await fetch(`${MAILPIT}/api/v1/search?query=${encodeURIComponent(`to:"${email}"`)}`)).json()) as {
      messages: { ID: string }[];
    };
    if (search.messages.length >= count) {
      const mail = (await (await fetch(`${MAILPIT}/api/v1/message/${search.messages[0]!.ID}`)).json()) as { HTML: string };
      const code = /data-code="(\d+)"/.exec(mail.HTML)?.[1];
      if (code) return code;
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Aucun code reçu pour ${email}`);
}
