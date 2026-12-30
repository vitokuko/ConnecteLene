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
