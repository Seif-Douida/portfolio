import { expect, test } from '@playwright/test';

const card = (page: import('@playwright/test').Page, name: string) =>
  page.locator('#projects article').filter({ has: page.getByRole('heading', { name, exact: true }) });

test('the intro makes no "all live" claim', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#projects .lede')).toBeVisible();
  await expect(page.locator('#projects .lede')).not.toContainText('all live');
});

test('Elden Path shows its demo as offline and links nowhere live', async ({ page }) => {
  await page.goto('/');
  const elden = card(page, 'Elden Path');
  await expect(elden.locator('[data-status]')).toHaveText('Demo offline');
  await expect(elden.getByRole('link', { name: /^Demo/ })).toHaveCount(0);
  await expect(page.locator('a[href^="https://elden-path.vercel.app"]')).toHaveCount(0);
  await expect(elden.locator('[data-frame]')).toBeVisible();
  expect(await elden.locator('[data-frame]').evaluate((e) => e.tagName)).not.toBe('A');
});

test('the PatchPulse frame opens the dashboard and its preview loads', async ({ page }) => {
  await page.goto('/');
  const frame = card(page, 'PatchPulse').locator('[data-frame]');
  await expect(frame).toHaveAttribute('href', 'https://polite-glacier-0778d900f.4.azurestaticapps.net');
  const img = frame.locator('img');
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
});

test('Waqtach has no frame, and no case study link exists yet', async ({ page }) => {
  await page.goto('/');
  await expect(card(page, 'Waqtach').locator('[data-frame]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Read the case study/ })).toHaveCount(0);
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
