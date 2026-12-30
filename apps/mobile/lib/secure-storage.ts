import * as SecureStore from 'expo-secure-store';

/**
 * Session gardée dans le trousseau du téléphone. Une valeur y est limitée à environ 2 Ko :
 * la session est donc coupée en morceaux, avec leur nombre sous la clé principale.
 */
const SIZE = 1800;
const safe = (key: string) => key.replace(/[^\w.-]/g, '_');

async function count(key: string): Promise<number> {
  return Number((await SecureStore.getItemAsync(key)) ?? 0) || 0;
}

export const secureStorage = {
  async getItem(name: string): Promise<string | null> {
    const key = safe(name);
    const parts = await Promise.all(
      Array.from({ length: await count(key) }, (_, i) => SecureStore.getItemAsync(`${key}.${i}`)),
    );
    return parts.length === 0 || parts.includes(null) ? null : decodeURIComponent(parts.join(''));
  },
  async setItem(name: string, value: string): Promise<void> {
    const key = safe(name);
    // Encodée en ASCII, pour que la taille en caractères soit la taille en octets.
    const encoded = encodeURIComponent(value);
    const before = await count(key);
    const total = Math.ceil(encoded.length / SIZE);
    for (let i = 0; i < total; i++) await SecureStore.setItemAsync(`${key}.${i}`, encoded.slice(i * SIZE, (i + 1) * SIZE));
    await SecureStore.setItemAsync(key, String(total));
    for (let i = total; i < before; i++) await SecureStore.deleteItemAsync(`${key}.${i}`);
  },
  async removeItem(name: string): Promise<void> {
    const key = safe(name);
    const total = await count(key);
    await SecureStore.deleteItemAsync(key);
    for (let i = 0; i < total; i++) await SecureStore.deleteItemAsync(`${key}.${i}`);
  },
};
