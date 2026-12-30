/**
 * Écrit les clés Supabase dans `apps/web/.env.local` et `apps/mobile/.env.local` (ignorés
 * par Git). Les autres variables de ces fichiers sont gardées.
 * - `env:local` : Supabase local, après `pnpm supabase start` ; écrit aussi `.env.e2e.local`,
 *   lu par les tests de bout en bout, qui ne tournent que sur la base locale.
 * - `env:cloud` : projet cloud relié par `pnpm supabase link`, après `pnpm supabase login`.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const cloud = process.argv[2] === 'cloud';

function supabase(...args: string[]): unknown {
  const raw = execFileSync('pnpm', ['--silent', 'supabase', ...args], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  return JSON.parse(raw.slice(raw.search(/[[{]/), Math.max(raw.lastIndexOf('}'), raw.lastIndexOf(']')) + 1));
}

type Keys = { url?: string; publishable?: string; secret?: string };

function localKeys(): Keys {
  const status = supabase('status', '-o', 'json') as Record<string, string>;
  return { url: status.API_URL, publishable: status.PUBLISHABLE_KEY, secret: status.SECRET_KEY };
}

function cloudKeys(): Keys {
  const ref = readFileSync(join(root, 'packages/db/supabase/.temp/project-ref'), 'utf8').trim();
  const { keys } = supabase('projects', 'api-keys', '--project-ref', ref, '--reveal', '--output-format', 'json') as {
    keys: { type: string; api_key: string }[];
  };
  const find = (type: string) => keys.find((key) => key.type === type)?.api_key;
  return { url: `https://${ref}.supabase.co`, publishable: find('publishable'), secret: find('secret') };
}

const keys = cloud ? cloudKeys() : localKeys();

function write(path: string, values: Record<string, string | undefined>) {
  if (!existsSync(dirname(path))) return;
  const kept = existsSync(path)
    ? readFileSync(path, 'utf8')
        .split('\n')
        .filter((line) => line.trim() && !Object.keys(values).some((key) => line.startsWith(`${key}=`)))
    : [];
  const lines = Object.entries(values).map(([key, value]) => {
    if (!value) throw new Error(`Valeur absente de la réponse de Supabase : ${key}`);
    return `${key}=${value}`;
  });
  writeFileSync(path, [...kept, ...lines, ''].join('\n'));
  console.log(`écrit : ${path.slice(root.length + 1)}`);
}

const web = { SUPABASE_URL: keys.url, SUPABASE_PUBLISHABLE_KEY: keys.publishable, SUPABASE_SECRET_KEY: keys.secret };
write(join(root, 'apps/web/.env.local'), web);
if (!cloud) write(join(root, 'apps/web/.env.e2e.local'), web);
write(join(root, 'apps/mobile/.env.local'), {
  EXPO_PUBLIC_SUPABASE_URL: keys.url,
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: keys.publishable,
  EXPO_PUBLIC_API_URL: 'http://localhost:3000',
});
