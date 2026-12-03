import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:3100';

// Against a live deployment, every test browser carries the analytics opt-out (src/lib/analytics.ts),
// so test runs never count as visits. tests/e2e/analytics.spec.ts clears it to check the tracking.
const storageState = process.env.BASE_URL
  ? { cookies: [], origins: [{ origin: new URL(baseURL).origin, localStorage: [{ name: 'va-disable', value: '1' }] }] }
  : undefined;

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'test-results/artifacts',
  reporter: [['list']],
  forbidOnly: !!process.env.CI,
  use: { baseURL, storageState },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } }],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'npm run start -- --port 3100', url: baseURL, reuseExistingServer: false, timeout: 120_000 },
});
