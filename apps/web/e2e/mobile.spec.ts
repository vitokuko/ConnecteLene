import { expect, test } from '@playwright/test';
import { dismissConsent, MOBILE } from './helpers';

test.use({ viewport: MOBILE });
test.beforeEach(async ({ context, baseURL }) => dismissConsent(context, baseURL!));

test('390 px : en-tête mobile avec « Menu », menu M04 avec les entrées publiques et la langue', async ({ page }) => {
  await page.goto('/a-propos');
  const banner = page.getByRole('banner');
  await expect(banner.getByRole('navigation', { name: 'Menu principal' })).toBeHidden();
  const menuButton = banner.getByRole('button', { name: 'Menu' });
  await expect(menuButton).toBeVisible();

  await menuButton.click();
  const dialog = page.getByRole('dialog', { name: 'Menu' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('navigation').getByRole('link')).toHaveText(['Accueil', 'À propos', 'Annuaire', 'Événements', 'Blog']);
  await expect(dialog.getByRole('link', { name: 'À propos' })).toHaveAttribute('aria-current', 'page');
  await expect(dialog.getByRole('radiogroup', { name: 'Langue du site' })).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Rejoindre ConnectLène' })).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Se connecter' })).toBeVisible();

  // Focus piégé : Maj+Tab depuis le premier élément va au dernier.
  await expect(dialog.getByRole('link', { name: 'ConnectLène, retour à l’accueil' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: 'Se connecter' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('link', { name: 'ConnectLène, retour à l’accueil' })).toBeFocused();

  // Échap ferme et rend le focus au bouton « Menu ».
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(menuButton).toBeFocused();
});

test('390 px : changer de langue depuis le menu', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('dialog').getByRole('radio', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('banner').getByRole('button', { name: 'Menu' })).toBeVisible();
});
