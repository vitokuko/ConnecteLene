import { expect, test } from '@playwright/test';
import { PUBLIC_PAGES } from './helpers';

// INV-1 / AD-4 — aucune réponse servie à un visiteur ne contient un nom de membre.
const MEMBER_NAMES = [/Moussa Diop/i, /\bMoussa\b/, /\bAwa\b/, /\bKader\b/, /\bAminata\b/];

test('INV-1 aucun nom de membre dans le HTML ni dans les réponses réseau', async ({ page }) => {
  test.setTimeout(120_000);
  const pending: Promise<void>[] = [];
  const bodies: { url: string; text: string }[] = [];
  page.on('response', (response) => {
    const type = response.headers()['content-type'] ?? '';
    if (/text|json|javascript|x-component/.test(type)) {
      pending.push(
        response
          .text()
          .then((text) => void bodies.push({ url: response.url(), text }))
          .catch(() => undefined),
      );
    }
  });

  for (const { path } of PUBLIC_PAGES) {
    for (const prefix of ['', '/en']) {
      await page.goto(`${prefix}${path === '/' && prefix ? '' : path}`);
      await page.waitForLoadState('load');
    }
  }
  await Promise.all(pending);

  expect(bodies.length).toBeGreaterThan(0);
  for (const { url, text } of bodies) {
    for (const name of MEMBER_NAMES) expect(text, `${url} contient ${name}`).not.toMatch(name);
  }
});
