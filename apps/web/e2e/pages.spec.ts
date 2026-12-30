import { expect, test } from '@playwright/test';
import { PUBLIC_PAGES } from './helpers';

// E01-REQ-01 — chaque page publique répond 200 sans session et a un titre de niveau 1.
for (const { path } of PUBLIC_PAGES) {
  test(`E01-REQ-01 ${path} s'affiche sans session`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  });

  test(`E01-REQ-01 /en${path === '/' ? '' : path} s'affiche en anglais`, async ({ page }) => {
    const response = await page.goto(`/en${path === '/' ? '' : path}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
}

test('/fr/a-propos redirige vers l’adresse sans préfixe', async ({ page }) => {
  await page.goto('/fr/a-propos');
  await expect(page).toHaveURL(/\/a-propos$/);
});
