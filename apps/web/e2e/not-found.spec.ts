import { expect, test } from '@playwright/test';

// E01-REQ-11 — adresse inconnue : 404 W14 dans la bonne langue, lien vers l'Accueil.
test('E01-REQ-11 /nexiste-pas : 404 en français', async ({ page }) => {
  const response = await page.goto('/nexiste-pas');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cette page est introuvable');
  const home = page.getByRole('main').getByRole('link', { name: 'Retour à l’accueil' });
  await expect(home).toHaveAttribute('href', '/');
  const explore = page.getByRole('main').getByRole('list').getByRole('link');
  await expect(explore).toHaveText(['À propos', 'Comment ça marche', 'Charte de la communauté']);
});

test('E01-REQ-11 /en/nope : 404 en anglais', async ({ page }) => {
  const response = await page.goto('/en/nope');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('We can’t find this page');
  await expect(page.getByRole('main').getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en');
});

test('les routes futures (Annuaire, Rejoindre, Se connecter) renvoient la 404', async ({ request }) => {
  for (const path of ['/annuaire', '/adhesion', '/connexion', '/evenements', '/blog']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
