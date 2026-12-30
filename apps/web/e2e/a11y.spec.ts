import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { createMember, PASSWORD } from './db';
import { DESKTOP, dismissConsent, logIn, MOBILE, PUBLIC_PAGES, RESERVED_PAGES } from './helpers';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const PAGES = [
  ...PUBLIC_PAGES.map((p) => p.path),
  ...RESERVED_PAGES.map((p) => p.path),
  '/adhesion',
  '/connexion',
  '/mot-de-passe-oublie',
  '/nexiste-pas', '/en', '/en/comment-ca-marche',
];

async function audit(page: import('@playwright/test').Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const summary = violations.map((v) => `${v.id} (${v.impact}) : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
  expect(summary).toEqual([]);
}

// INV-12 — 0 violation WCAG 2.1 AA sur chaque page, en 1440 et 390 px.
for (const [label, viewport] of [['1440', DESKTOP], ['390', MOBILE]] as const) {
  test.describe(`${label} px`, () => {
    test.use({ viewport });

    for (const path of PAGES) {
      test(`INV-12 ${path}`, async ({ page, context, baseURL }) => {
        await dismissConsent(context, baseURL!);
        await page.goto(path);
        await audit(page);
      });
    }

    test('INV-12 bandeau cookies et panneau Personnaliser', async ({ page }) => {
      await page.goto('/');
      await audit(page);
      await page.getByRole('button', { name: 'Personnaliser' }).click();
      await audit(page);
    });

    if (label === '390') {
      test('INV-12 menu mobile ouvert', async ({ page, context, baseURL }) => {
        await dismissConsent(context, baseURL!);
        await page.goto('/');
        await page.getByRole('button', { name: 'Menu' }).click();
        await audit(page);
      });
    }

    test('INV-12 inscription par e-mail, erreurs, 4 étapes et espace membre', async ({ page, context, baseURL }) => {
      test.setTimeout(90_000);
      await dismissConsent(context, baseURL!);
      await page.goto('/adhesion');
      await page.getByRole('button', { name: 'Utiliser mon e-mail' }).click();
      await page.getByRole('button', { name: 'Créer mon compte' }).click();
      await expect(page.locator('[aria-invalid="true"]')).toHaveCount(2);
      await audit(page);

      const member = await createMember({ step: 4 });
      await page.goto('/connexion');
      await logIn(page, member.email, PASSWORD);
      await expect(page).toHaveURL(/bienvenue\/4/);
      for (const step of [1, 2, 3, 4]) {
        await page.goto(`/bienvenue/${step}`);
        await audit(page);
      }
      await page.getByLabel('Finance').check();
      await page.getByRole('main').getByRole('button', { name: /^Continuer/ }).click();
      await expect(page).toHaveURL(/\/fil$/);
      for (const path of ['/fil', '/annuaire']) {
        await page.goto(path);
        await audit(page);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      }
    });

    test('INV-12 cibles d’au moins 44 px et focus visible de 3 px', async ({ page, context, baseURL }) => {
      await dismissConsent(context, baseURL!);
      await page.goto('/comment-ca-marche');
      const small = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('header a, header button, footer a, footer button, main a, main button, main summary')]
          .filter((el) => el.offsetParent !== null)
          .map((el) => ({ text: el.textContent?.trim(), h: el.getBoundingClientRect().height }))
          .filter((r) => r.h < 44),
      );
      expect(small).toEqual([]);
      await page.keyboard.press('Tab');
      const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineWidth);
      expect(outline).toBe('3px');
    });
  });
}
