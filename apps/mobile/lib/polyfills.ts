import '@formatjs/intl-locale/polyfill.js';
import '@formatjs/intl-pluralrules/polyfill.js';
import '@formatjs/intl-pluralrules/locale-data/fr.js';
import '@formatjs/intl-pluralrules/locale-data/en.js';
import * as ExpoCrypto from 'expo-crypto';

/**
 * Hermes n'a pas WebCrypto : sans lui, Supabase enverrait le secret PKCE en clair au lieu de
 * son empreinte SHA-256. Seules les deux fonctions utilisées sont fournies.
 */
const current = globalThis.crypto as Partial<Crypto> | undefined;
if (!current?.subtle) {
  Object.defineProperty(globalThis, 'crypto', {
    configurable: true,
    value: {
      getRandomValues: ExpoCrypto.getRandomValues,
      randomUUID: ExpoCrypto.randomUUID,
      subtle: {
        digest: (_algorithm: string, data: BufferSource) => ExpoCrypto.digest(ExpoCrypto.CryptoDigestAlgorithm.SHA256, data),
      },
    },
  });
}
