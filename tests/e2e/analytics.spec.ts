import { expect, test, type BrowserContext } from '@playwright/test';

// Vercel Web Analytics only runs on a Vercel deployment, so these run against the live site
// (BASE_URL=https://seifdouida.me). Two facts found on the live site (29 Nov 2026):
// - the script loads from a project-specific path (/<16 hex>/script.js) and sends page views to
//   /<16 hex>/view, not /_vercel/insights/...;
// - it sends nothing from automated browsers (navigator.webdriver), so each check here makes its
//   browser look ordinary. Beacons are intercepted and aborted, so checking never adds a visit.
const live = (process.env.BASE_URL ?? '').startsWith('https://');
test.skip(!live, 'runs only against a Vercel deployment');

const SCRIPT = /^\/(?:[0-9a-f]{16}|_vercel\/insights)\/script\.js$/;
const BEACON = /^\/(?:[0-9a-f]{16}|_vercel\/insights)\/(?:view|event)$/;

async function ordinaryBrowser(context: BrowserContext) {
  await context.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  const sent: string[] = [];
  await context.route(
    (url) => BEACON.test(url.pathname),
    (route) => {
      sent.push(route.request().url());
      return route.abort();
    },
  );
  return sent;
}

test('the tracking script loads and reports a page view', async ({ browser }) => {
  const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
  const sent = await ordinaryBrowser(context);
  const page = await context.newPage();
  const script = page.waitForResponse((r) => SCRIPT.test(new URL(r.url()).pathname));
  await page.goto('/');
  expect((await script).status()).toBe(200);
  await expect.poll(() => sent.length).toBeGreaterThan(0);
  await context.close();
});

test('?analytics=off stops counting this browser, and ?analytics=on restarts it', async ({ browser }) => {
  const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
  const sent = await ordinaryBrowser(context);
  const page = await context.newPage();
  await page.goto('/?analytics=off');
  await page.goto('/projects/patchpulse');
  await page.waitForTimeout(3000);
  expect(sent).toEqual([]);
  await page.goto('/?analytics=on');
  await expect.poll(() => sent.length).toBeGreaterThan(0);
  await context.close();
});

test('test browsers carry the opt-out too, so a test run is never counted', async ({ page, context }) => {
  const sent = await ordinaryBrowser(context);
  await page.goto('/');
  expect(await page.evaluate(() => localStorage.getItem('va-disable'))).toBe('1');
  await page.waitForTimeout(3000);
  expect(sent).toEqual([]);
});
