import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { colors } from '@connectlene/ui-tokens';
import { reachable } from '@/lib/env';
import { secureStorage } from '@/lib/secure-storage';

const mockStore = new Map<string, string>();
jest.mock('expo-secure-store', () => ({
  getItemAsync: async (key: string) => mockStore.get(key) ?? null,
  setItemAsync: async (key: string, value: string) => {
    if (value.length > 2048) throw new Error('trop long');
    mockStore.set(key, value);
  },
  deleteItemAsync: async (key: string) => void mockStore.delete(key),
}));

test('la session longue est coupée, relue puis effacée du trousseau', async () => {
  const long = `é${'x'.repeat(6000)}`;
  await secureStorage.setItem('sb-token', long);
  expect(await secureStorage.getItem('sb-token')).toBe(long);
  await secureStorage.setItem('sb-token', 'court');
  expect(await secureStorage.getItem('sb-token')).toBe('court');
  expect(mockStore.size).toBe(2);
  await secureStorage.removeItem('sb-token');
  expect(await secureStorage.getItem('sb-token')).toBeNull();
  expect(mockStore.size).toBe(0);
});

test('en développement, localhost devient l’adresse de l’ordinateur', () => {
  expect(reachable('http://localhost:3000', '192.168.1.5:8081')).toBe('http://192.168.1.5:3000');
  expect(reachable('http://127.0.0.1:54321', '192.168.1.5:8081')).toBe('http://192.168.1.5:54321');
  expect(reachable('https://api.connectlene.com', '192.168.1.5:8081')).toBe('https://api.connectlene.com');
  expect(reachable('http://localhost:3000', undefined)).toBe('http://localhost:3000');
});

test('les couleurs de l’app sont celles de tokens.css', () => {
  const css = readFileSync(join(__dirname, '../../../packages/ui-tokens/tokens.css'), 'utf8');
  const names = new Map([...css.matchAll(/--couleur-([\w-]+):\s*(#[0-9a-f]{6})/g)].map(([, name, value]) => [name!.replaceAll('-', ''), value]));
  for (const [name, value] of Object.entries(colors)) expect([name, names.get(name.toLowerCase())]).toEqual([name, value]);
});
