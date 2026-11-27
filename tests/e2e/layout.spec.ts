import { expect, test } from '@playwright/test';
import { routeName, routes, widths } from '../routes';

// Check 9: no horizontal scroll at any width; a full-page screenshot of each for review.
for (const route of routes) {
  for (const width of widths) {
    test(`check 9: ${route} at ${width}px has no horizontal scroll`, async ({ page }) => {
      // Reduced motion shows every scroll-revealed block, so the full-page screenshot has no gaps.
      // Width doesn't depend on motion: entrances move only opacity and a 14 px vertical offset.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      await page.screenshot({ path: `test-results/screens/${routeName(route)}-${width}.png`, fullPage: true });
      expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    });

    // <main> clips sideways overflow (for the glows), which would also hide content spilling off
    // screen. So check content directly: nothing outside a glow or a clipping box crosses an edge.
    test(`check 9: ${route} at ${width}px has no content past the screen edges`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const spilling = await page.evaluate(() => {
        const edge = document.documentElement.clientWidth;
        const main = document.querySelector('main')!;
        const clipped = (el: Element) => {
          for (let a = el.parentElement; a && a !== main; a = a.parentElement) {
            const o = getComputedStyle(a).overflowX;
            if (o === 'hidden' || o === 'clip') return true;
          }
          return false;
        };
        return [...document.querySelectorAll('body *')]
          .filter((el) => !el.closest('[data-glow]') && !clipped(el))
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 1 && (r.right > edge + 0.5 || r.left < -0.5);
          })
          .map((el) => `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 40)}"`);
      });
      expect(spilling).toEqual([]);
    });
  }
}
