import { expect, test } from '@playwright/test';
import { createMember, PASSWORD, query } from './db';
import { dismissConsent, logIn } from './helpers';

test.beforeEach(async ({ context, baseURL }) => dismissConsent(context, baseURL!));

test('E01-REQ-26/27 premier Accueil : « Pour bien démarrer » et menu membre', async ({ page, baseURL }) => {
  const member = await createMember({ fullName: 'Test Membre' });
  await query(`insert into public.member_circle (member_id, circle_id) select $1, id from public.circle where slug = 'finance'`, [member.id]);
  await page.goto('/connexion');
  await logIn(page, member.email, PASSWORD);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bonjour Test');
  const card = page.getByRole('region', { name: 'Pour bien démarrer' });
  await expect(card.getByText('1 étape sur 3')).toBeVisible();
  await expect(card.getByRole('listitem')).toHaveText([/Compléter mon profil.*Fait/, /Rejoindre 2 cercles.*À faire/, /Inviter un proche.*À faire/]);
  await expect(page.getByText('Votre fil est encore calme')).toBeVisible();

  const menu = page.getByRole('navigation', { name: 'Menu de l’espace membre' });
  await expect(menu.getByRole('link')).toHaveText(['Fil', 'Cercles', 'Annuaire', 'Événements', 'Messages']);
  await expect(menu.getByRole('link', { name: 'Fil' })).toHaveAttribute('aria-current', 'page');
  for (const [name, path] of [
    ['Cercles', '/cercles'],
    ['Annuaire', '/annuaire'],
    ['Événements', '/evenements'],
    ['Messages', '/messages'],
  ] as const) {
    await menu.getByRole('link', { name }).click();
    await expect(page).toHaveURL(`${baseURL}${path}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
    await expect(page.getByText('Bientôt disponible')).toBeVisible();
  }
});

test('un jeton expiré est renouvelé sans déconnecter le membre', async ({ page, context, baseURL }) => {
  const member = await createMember();
  await page.goto('/connexion');
  await logIn(page, member.email, PASSWORD);
  await expect(page).toHaveURL(`${baseURL}/fil`);
  // Avance l'expiration gardée dans le cookie de session.
  const cookies = (await context.cookies()).filter((c) => /^sb-.*auth-token(\.\d+)?$/.test(c.name)).sort((a, b) => a.name.localeCompare(b.name));
  const session = JSON.parse(Buffer.from(cookies.map((c) => c.value).join('').replace('base64-', ''), 'base64url').toString()) as Record<string, unknown>;
  const before = session.access_token;
  const encoded = `base64-${Buffer.from(JSON.stringify({ ...session, expires_at: 1 })).toString('base64url')}`;
  const name = cookies[0]!.name.replace(/\.\d+$/, '');
  await context.clearCookies({ name: /^sb-/ });
  const size = 3000;
  await context.addCookies(
    Array.from({ length: Math.ceil(encoded.length / size) }, (_, i) => ({
      name: encoded.length > size ? `${name}.${i}` : name,
      value: encoded.slice(i * size, (i + 1) * size),
      url: baseURL!,
    })),
  );
  await page.goto('/annuaire');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Annuaire');
  const after = (await context.cookies()).filter((c) => /^sb-.*auth-token(\.\d+)?$/.test(c.name)).sort((a, b) => a.name.localeCompare(b.name));
  const renewed = JSON.parse(Buffer.from(after.map((c) => c.value).join('').replace('base64-', ''), 'base64url').toString()) as Record<string, unknown>;
  expect(renewed.access_token).not.toBe(before);
});

test('accueil inachevé : /evenements renvoie à l’étape en cours', async ({ page, baseURL }) => {
  const member = await createMember({ step: 2 });
  await page.goto('/connexion');
  await logIn(page, member.email, PASSWORD);
  await expect(page).toHaveURL(/\/bienvenue\/2/);
  await page.goto('/evenements');
  await expect(page).toHaveURL(`${baseURL}/bienvenue/2?next=%2Fevenements`);
});
