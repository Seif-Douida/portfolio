import { expect, test } from '@playwright/test';
import { globSync, readFileSync } from 'node:fs';
import { routes } from '../routes';

// Check 6 and review focus 5: only the glow loops; reduced motion stops everything and hides
// nothing; without JavaScript or scroll-driven animation every section still shows.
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

test('reveal only animates where scroll-driven animation is supported', () => {
  const css = globSync('.next/static/**/*.css')
    .map((f) => readFileSync(f, 'utf8'))
    .join('');
  expect(css).toMatch(/@supports\s*\(animation-timeline:\s*view\(\)\)\s*{[^}]*\.reveal/);
});
