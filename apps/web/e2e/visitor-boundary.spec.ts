import { expect, test } from '@playwright/test';
import { createMember } from './db';
import { PUBLIC_PAGES, RESERVED_PAGES } from './helpers';

// INV-1 / AD-4 — aucune réponse servie à un visiteur ne contient un nom de membre.
const MEMBER_NAMES = [/Moussa Diop/i, /\bMoussa\b/, /\bAwa\b/, /\bKader\b/, /\bAminata\b/];

test('INV-1 aucun nom de membre dans le HTML ni dans les réponses réseau', async ({ page }) => {
  test.setTimeout(180_000);
  // Un vrai membre dans la base : ni son nom ni son identifiant ne doivent sortir.
  const member = await createMember({ fullName: 'Zeynabou Frontière' });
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

  const access = [...RESERVED_PAGES.map((p) => p.path), '/cercles', '/messages', '/inviter', '/adhesion', '/connexion', '/mot-de-passe-oublie'];
  for (const path of [...PUBLIC_PAGES.map((p) => p.path), ...access]) {
    for (const prefix of ['', '/en']) {
      await page.goto(`${prefix}${path === '/' && prefix ? '' : path}`);
      await page.waitForLoadState('load');
    }
  }
  await Promise.all(pending);
  // Le lien exact d'un profil : son identifiant est déjà dans l'adresse, son nom reste absent.
  const profile = await (await page.request.get(`/membres/${member.id}`)).text();
  expect(profile).not.toContain('Zeynabou');

  expect(bodies.length).toBeGreaterThan(0);
  for (const { url, text } of bodies) {
    expect(text, url).not.toContain('Zeynabou');
    expect(text, url).not.toContain(member.id);
    for (const name of MEMBER_NAMES) expect(text, `${url} contient ${name}`).not.toMatch(name);
  }
});
