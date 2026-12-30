import type { BrowserContext, Page } from '@playwright/test';

export const PUBLIC_PAGES = [
  { path: '/', name: 'home' },
  { path: '/a-propos', name: 'about' },
  { path: '/comment-ca-marche', name: 'how' },
  { path: '/charte', name: 'charter' },
  { path: '/confidentialite', name: 'privacy' },
  { path: '/conditions', name: 'terms' },
] as const;

export const DESKTOP = { width: 1440, height: 900 };
export const MOBILE = { width: 390, height: 844 };

/** Pose un choix de cookies (tout refusé) pour que le bandeau ne gêne pas le test. */
export async function dismissConsent(context: BrowserContext, baseURL: string) {
  await context.addCookies([
    { name: 'cl_consent', value: encodeURIComponent(JSON.stringify({ v: 1, audience: false })), url: baseURL },
  ]);
}

export function header(page: Page) {
  return page.locator('header').first();
}

/** Pages réservées (E01-REQ-12, 13) et titre propre à chaque contenu. */
export const RESERVED_PAGES = [
  { path: '/annuaire', title: 'L’annuaire est réservé aux membres', en: 'The directory is for members only', member: 'Annuaire' },
  { path: '/membres/x', title: 'Les profils sont réservés aux membres', en: 'Profiles are for members only', member: 'Profil d’un membre' },
  { path: '/entreprises/x', title: 'Les pages entreprise sont réservées aux membres', en: 'Company pages are for members only', member: 'Page entreprise' },
  { path: '/opportunites/x', title: 'Les opportunités sont réservées aux membres', en: 'Opportunities are for members only', member: 'Opportunité' },
  { path: '/cercles/x', title: 'Les cercles sont réservés aux membres', en: 'Circles are for members only', member: 'Cercle' },
  { path: '/fil', title: 'Le fil est réservé aux membres', en: 'The feed is for members only', member: 'Bonjour Test' },
  { path: '/publications/x', title: 'Les publications sont réservées aux membres', en: 'Posts are for members only', member: 'Publication' },
] as const;

export async function logIn(page: Page, email: string, password: string) {
  await page.getByLabel('E-mail', { exact: true }).fill(email);
  await page.getByLabel('Mot de passe', { exact: true }).fill(password);
  await page.getByRole('main').getByRole('button', { name: 'Se connecter' }).click();
}
