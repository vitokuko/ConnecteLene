import { defineConfig, devices } from '@playwright/test';
import { env } from './e2e/db';

const PORT = Number(process.env.E2E_PORT ?? 3200);

/** Les specs tournent sur le build de production (`next start`) avec le Supabase local (`pnpm supabase start`). */
export default defineConfig({
  testDir: './e2e',
  globalTeardown: './e2e/teardown.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    ...devices['Desktop Chrome'],
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command: `pnpm exec next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Toujours le Supabase local, même si `.env.local` vise le cloud.
    env,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
