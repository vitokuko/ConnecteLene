import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { DESKTOP, dismissConsent, MOBILE, PUBLIC_PAGES } from './helpers';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const PAGES = [...PUBLIC_PAGES.map((p) => p.path), '/nexiste-pas', '/en', '/en/comment-ca-marche'];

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
