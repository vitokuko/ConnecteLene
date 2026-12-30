import { expect, test } from '@playwright/test';
import { dismissConsent } from './helpers';

test.beforeEach(async ({ context, baseURL }) => dismissConsent(context, baseURL!));

// E01-REQ-10 — première visite sans cookie de langue : français, même si le navigateur demande l'anglais.
test.describe('navigateur en anglais', () => {
  test.use({ locale: 'en-US', extraHTTPHeaders: { 'Accept-Language': 'en-US,en;q=0.9' } });

  test('E01-REQ-10 français par défaut, Accept-Language ignoré', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.getByRole('navigation', { name: 'Menu principal' }).getByRole('link', { name: 'Accueil' })).toBeVisible();
  });
});

// E01-REQ-08/09 — choix EN : tout en anglais, puis la visite suivante revient en anglais.
test('E01-REQ-08/09 choisir EN puis revenir', async ({ page, context }) => {
  await page.goto('/a-propos');
  const switcher = page.getByRole('banner').getByRole('radiogroup', { name: 'Langue du site' });
  const fr = switcher.getByRole('radio', { name: 'Français' });
  const en = switcher.getByRole('radio', { name: 'English' });
  await expect(fr).toHaveAttribute('aria-checked', 'true');
  await expect(fr).toHaveAttribute('lang', 'fr');
  await expect(en).toHaveAttribute('lang', 'en');

  await en.click();
  await expect(page).toHaveURL(/\/en\/a-propos$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('A network born from word of mouth');
  await expect(page.getByRole('banner').getByRole('link', { name: 'Join ConnectLène' })).toBeVisible();
  await expect(page.getByRole('banner').getByRole('radio', { name: 'English' })).toHaveAttribute('aria-checked', 'true');

  const cookie = (await context.cookies()).find((c) => c.name === 'NEXT_LOCALE');
  expect(cookie?.value).toBe('en');
  expect(cookie!.expires - Date.now() / 1000).toBeGreaterThan(360 * 24 * 3600);

  // Visite suivante : nouvel onglet sur `/`.
  const next = await context.newPage();
  await next.goto('/');
  await expect(next).toHaveURL(/\/en$/);
  await expect(next.locator('html')).toHaveAttribute('lang', 'en');

  // Retour au français : le choix est remplacé.
  await next.getByRole('banner').getByRole('radio', { name: 'Français' }).click();
  await expect(next).toHaveURL(/\/$/);
  await expect(next.locator('html')).toHaveAttribute('lang', 'fr');
  await next.goto('/charte');
  await expect(next).toHaveURL(/\/charte$/);
});

test('la bascule de langue se pilote au clavier (flèches)', async ({ page }) => {
  await page.goto('/');
  const fr = page.getByRole('banner').getByRole('radio', { name: 'Français' });
  await fr.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
