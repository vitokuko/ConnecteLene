import { expect, test } from '@playwright/test';
import { dismissConsent, MOBILE, PUBLIC_PAGES } from './helpers';

test.beforeEach(async ({ context, baseURL }) => dismissConsent(context, baseURL!));

const MENU = ['Accueil', 'À propos', 'Annuaire', 'Événements', 'Blog'];

// E01-REQ-32 — colonne Navigation = menu public ; aucun lien « Communauté ».
for (const { path } of PUBLIC_PAGES) {
  test(`E01-REQ-32 pied de page de ${path}`, async ({ page }) => {
    await page.goto(path);
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByTestId('footer-nav').getByRole('link')).toHaveText(MENU);
    const headerMenu = page.getByRole('banner').getByRole('navigation', { name: 'Menu principal' }).getByRole('link');
    await expect(headerMenu).toHaveText(MENU);
    await expect(footer.getByText(/Communauté/)).toHaveCount(0);
    await expect(footer.getByRole('heading', { name: 'Nous suivre' })).toBeVisible();
  });
}

test.describe('mobile', () => {
  test.use({ viewport: MOBILE });
  test('E01-REQ-32 pied de page mobile', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('contentinfo').getByTestId('footer-nav').getByRole('link')).toHaveText(MENU);
  });
});
