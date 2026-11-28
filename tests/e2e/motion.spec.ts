import { expect, test } from '@playwright/test';
import { routes } from '../routes';

// Check 6 and review focus 5: only the glow loops; reduced motion stops everything and hides
// nothing; without JavaScript every section still shows; blocks below the fold rise in once.
for (const route of routes) {
  test(`check 6: only the glow loops on ${route}`, async ({ page }) => {
    await page.goto(route);
    const loops = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((a) => a.effect?.getTiming().iterations === Infinity)
        .map((a) => (a.effect as KeyframeEffect).target?.hasAttribute('data-glow') ?? false),
    );
    expect(loops.length).toBeGreaterThan(0);
    expect(loops.every(Boolean)).toBe(true);
  });

  test(`check 6: reduced motion on ${route} stops everything and hides nothing`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll('main *')]
        .filter((e) => getComputedStyle(e).opacity !== '1')
        .map((e) => e.tagName + (e.className ? `.${String(e.className).split(' ')[0]}` : '')),
    );
    expect(hidden).toEqual([]);
  });
}

test('without JavaScript every section heading is visible', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await page.waitForTimeout(1500);
  const headings = await page.locator('main h2').all();
  expect(headings.length).toBeGreaterThan(0);
  for (const h of headings) {
    await h.scrollIntoViewIfNeeded();
    await expect(h).toBeVisible();
  }
  await context.close();
});

test('cards below the fold wait hidden, then rise in once as they scroll into view', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-reveal', 'ready');
  const card = page.locator('#projects article').nth(1);
  await expect(card).toHaveCSS('opacity', '0');
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS('opacity', '1');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await expect(card).toHaveCSS('opacity', '1');
});

test('blocks already on screen at load are never hidden', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 2400 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-reveal', 'ready');
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll('.reveal')]
      .filter((e) => e.getBoundingClientRect().top < innerHeight)
      .filter((e) => e.hasAttribute('data-pending')).length,
  );
  expect(hidden).toBe(0);
});
