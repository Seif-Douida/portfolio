import { expect, test } from '@playwright/test';

const card = (page: import('@playwright/test').Page, name: string) =>
  page.locator('#projects article').filter({ has: page.getByRole('heading', { name, exact: true }) });

test('the intro says all live, since every main demo is up', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#projects .lede')).toContainText('all live');
});

test('Elden Path is live: its frame and demo link open it on its own domain', async ({ page }) => {
  await page.goto('/');
  const elden = card(page, 'Elden Path');
  await expect(elden.locator('[data-status]')).toHaveText('Live, checked twice a day');
  await expect(elden.locator('[data-frame]')).toHaveAttribute('href', 'https://eldenpath.seifdouida.me');
  await expect(elden.getByRole('link', { name: /^Demo/ })).toHaveAttribute('href', 'https://eldenpath.seifdouida.me');
  await expect(elden.getByRole('link', { name: /Read the case study/ })).toHaveAttribute('href', '/projects/elden-path');
  await expect(page.locator('a[href^="https://elden-path.vercel.app"]')).toHaveCount(0);
});

test('the PatchPulse frame opens the dashboard and its preview loads', async ({ page }) => {
  await page.goto('/');
  const frame = card(page, 'PatchPulse').locator('[data-frame]');
  await expect(frame).toHaveAttribute('href', 'https://polite-glacier-0778d900f.4.azurestaticapps.net');
  const img = frame.locator('img');
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
});

test('Waqtach shows its live site, with no code link', async ({ page }) => {
  await page.goto('/');
  const waqtach = card(page, 'Waqtach');
  await expect(waqtach.locator('[data-status]')).toHaveText('Live pilot · Private repo');
  const frame = waqtach.locator('[data-frame]');
  await expect(frame).toHaveAttribute('href', 'https://waqtach-qr.vercel.app/en');
  const img = frame.locator('img');
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  await expect(waqtach.getByRole('link', { name: /^Site/ })).toHaveAttribute('href', 'https://waqtach-qr.vercel.app/en');
  await expect(waqtach.getByRole('link', { name: /^Code/ })).toHaveCount(0);
});

test('hovering a card lifts it and scrolls its preview', async ({ page }) => {
  await page.goto('/');
  const pp = card(page, 'PatchPulse');
  await pp.scrollIntoViewIfNeeded();
  await pp.hover({ position: { x: 40, y: 40 } });
  await page.waitForTimeout(3000);
  await expect(pp).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, -4)');
  await expect(pp).toHaveCSS('border-top-color', 'rgb(200, 16, 46)');
  const y = await pp
    .locator('[data-frame] img')
    .evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).m42);
  expect(y).toBeLessThan(-300);
});

test('on touch screens a tap leaves no hover effect behind', async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('/');
  expect(await page.evaluate(() => matchMedia('(hover: hover)').matches)).toBe(false);
  const pp = card(page, 'PatchPulse');
  await pp.locator('h3').scrollIntoViewIfNeeded();
  await pp.locator('h3').tap();
  await page.waitForTimeout(400);
  await expect(pp).toHaveCSS('transform', 'none');
  await context.close();
});
