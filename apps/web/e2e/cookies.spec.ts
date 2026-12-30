import { expect, test } from '@playwright/test';

const ESSENTIAL = new Set(['cl_consent', 'NEXT_LOCALE']);

// E01-REQ-06 — première visite : bandeau W01b visible, focus sur son titre.
test('E01-REQ-06 bandeau visible à la première visite, focus géré', async ({ page }) => {
  await page.goto('/');
  const banner = page.getByRole('dialog', { name: 'Des cookies, seulement si vous le voulez' });
  await expect(banner).toBeVisible();
  await expect(banner.getByRole('heading', { level: 2 })).toBeFocused();
  for (const name of ['Tout refuser', 'Personnaliser', 'Tout accepter']) {
    await expect(banner.getByRole('button', { name })).toBeVisible();
  }
});

// E01-REQ-07 — « Tout refuser » : bandeau fermé, seuls les cookies essentiels existent, et il reste fermé.
test('E01-REQ-07 tout refuser', async ({ page, context }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Tout refuser' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('#contenu')).toBeFocused();

  const cookies = await context.cookies();
  expect(cookies.map((c) => c.name).filter((n) => !ESSENTIAL.has(n))).toEqual([]);
  const consent = cookies.find((c) => c.name === 'cl_consent');
  expect(JSON.parse(decodeURIComponent(consent!.value))).toEqual({ v: 1, audience: false });
  expect(consent!.expires - Date.now() / 1000).toBeGreaterThan(170 * 24 * 3600);

  // Le visiteur rouvre le site : le bandeau reste fermé (rendu serveur, pas de flash).
  const response = await page.goto('/a-propos');
  expect(await response!.text()).not.toContain('role="dialog"');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('Personnaliser : interrupteur « Mesure d’audience » désactivé par défaut', async ({ page, context }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Personnaliser' }).click();
  const toggle = page.getByRole('switch', { name: 'Mesure d’audience' });
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-checked', 'true');
  await page.getByRole('button', { name: 'Enregistrer mes choix' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const consent = (await context.cookies()).find((c) => c.name === 'cl_consent');
  expect(JSON.parse(decodeURIComponent(consent!.value))).toEqual({ v: 1, audience: true });

  // Rouvrir « Gérer les cookies » montre le choix enregistré, aussi après rechargement.
  await page.getByRole('button', { name: 'Gérer les cookies' }).click();
  await page.getByRole('button', { name: 'Personnaliser' }).click();
  await expect(page.getByRole('switch', { name: 'Mesure d’audience' })).toHaveAttribute('aria-checked', 'true');
  await page.reload();
  await page.getByRole('button', { name: 'Gérer les cookies' }).click();
  await page.getByRole('button', { name: 'Personnaliser' }).click();
  await expect(page.getByRole('switch', { name: 'Mesure d’audience' })).toHaveAttribute('aria-checked', 'true');
});

test('« Tout accepter » n’ajoute aucun cookie non essentiel ; « Gérer les cookies » rouvre le bandeau', async ({ page, context }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Tout accepter' }).click();
  expect((await context.cookies()).map((c) => c.name).filter((n) => !ESSENTIAL.has(n))).toEqual([]);
  await page.getByRole('button', { name: 'Gérer les cookies' }).click();
  await expect(page.getByRole('dialog', { name: 'Des cookies, seulement si vous le voulez' })).toBeVisible();
});
