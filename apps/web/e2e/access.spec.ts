import { expect, test } from '@playwright/test';
import { createMember, PASSWORD } from './db';
import { dismissConsent, logIn, MOBILE, RESERVED_PAGES } from './helpers';

test.beforeEach(async ({ context, baseURL }) => dismissConsent(context, baseURL!));

// E01-REQ-12 à 16 — page d'accès de chaque page réservée.
for (const { path, title, en } of RESERVED_PAGES) {
  test(`E01-REQ-12/13/14/15 visiteur sur ${path}`, async ({ page }) => {
    await page.goto(`${path}?onglet=1`);
    const main = page.getByRole('main');
    await expect(main.getByRole('heading', { level: 1 })).toHaveText(title);
    const next = `?next=${encodeURIComponent(`${path}?onglet=1`)}`;
    await expect(main.getByRole('link', { name: 'Rejoindre ConnectLène' })).toHaveAttribute('href', `/adhesion${next}`);
    await expect(main.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', `/connexion${next}`);
    // INV-3 : les liens de l'en-tête gardent aussi la page demandée.
    const banner = page.getByRole('banner');
    await expect(banner.getByRole('link', { name: 'Rejoindre ConnectLène' })).toHaveAttribute('href', `/adhesion${next}`);
    await expect(banner.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', `/connexion${next}`);
    await expect(page.getByText(/Demander mon accès/i)).toHaveCount(0);
    await expect(main.getByText('Vous avez reçu un lien de parrainage ?')).toBeVisible();
    await expect(main.getByText(/Ouvrez le lien reçu/)).toBeVisible();
    // E01-REQ-16 : le fond est une image fixe, chargée et décorative.
    const preview = main.locator('img');
    await expect(preview).toHaveCount(1);
    await expect(preview).toHaveAttribute('src', '/images/access-preview.svg');
    await expect(preview).toHaveAttribute('alt', '');
    expect(await preview.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

    await page.goto(`/en${path}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(en);
  });
}

test('/messages, /cercles et /inviter sont réservées aussi', async ({ page }) => {
  for (const path of ['/messages', '/cercles', '/inviter']) {
    await page.goto(path);
    await expect(page.getByRole('main').getByRole('link', { name: 'Rejoindre ConnectLène' })).toBeVisible();
  }
});

// E01-REQ-22 / INV-3 — la connexion ramène à chaque type de page réservée.
test('E01-REQ-22 connexion depuis chaque page réservée', async ({ browser, baseURL }) => {
  test.setTimeout(120_000);
  const member = await createMember();
  for (const { path, member: heading } of RESERVED_PAGES) {
    const context = await browser.newContext({ baseURL });
    await dismissConsent(context, baseURL!);
    const page = await context.newPage();
    await page.goto(path);
    await page.getByRole('main').getByRole('link', { name: 'Se connecter' }).click();
    await logIn(page, member.email, PASSWORD);
    await expect(page).toHaveURL(`${baseURL}${path}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    await context.close();
  }
});

test('INV-3 la page demandée survit au changement de langue', async ({ page, baseURL }) => {
  const member = await createMember();
  await page.goto('/connexion?next=%2Fmembres%2Fx');
  await page.getByRole('radio', { name: 'English' }).click();
  await expect(page).toHaveURL(`${baseURL}/en/connexion?next=%2Fmembres%2Fx`);
  await page.getByLabel('Email', { exact: true }).fill(member.email);
  await page.getByLabel('Password', { exact: true }).fill(PASSWORD);
  await page.getByRole('main').getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL(`${baseURL}/en/membres/x`);
});

for (const evil of ['https://evil.com', '//evil.com', '/\\evil.com', '/en//evil.com', '/connexion']) {
  test(`INV-3 next=${evil} : espace membre par défaut`, async ({ page, baseURL }) => {
    const member = await createMember();
    await page.goto(`/connexion?next=${encodeURIComponent(evil)}`);
    await logIn(page, member.email, PASSWORD);
    await expect(page).toHaveURL(`${baseURL}/fil`);
  });
}

test.describe('390 px', () => {
  test.use({ viewport: MOBILE });
  test('M05 page d’accès mobile sans défilement horizontal', async ({ page }) => {
    await page.goto('/annuaire');
    await expect(page.getByRole('main').getByRole('link', { name: 'Rejoindre ConnectLène' })).toBeVisible();
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.getByRole('dialog').getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/connexion?next=%2Fannuaire');
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});
