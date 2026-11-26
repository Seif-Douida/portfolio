import { expect, test } from '@playwright/test';
import { routeName, routes, widths } from '../routes';

// Check 9: no horizontal scroll at any width; a full-page screenshot of each for review.
for (const route of routes) {
  for (const width of widths) {
    test(`check 9: ${route} at ${width}px has no horizontal scroll`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      await page.screenshot({ path: `test-results/screens/${routeName(route)}-${width}.png`, fullPage: true });
      expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    });
  }
}
