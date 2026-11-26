import { expect, test } from '@playwright/test';
import { routes } from '../routes';

// Check 7: placeholder and draft text never renders.
const words = [/\bTODO\b/i, /\bTBD\b/i, /\bplaceholder\b/i, /\bto add\b/i, /\bDraft note\b/i];

for (const route of routes) {
  test(`check 7: no placeholder text on ${route}`, async ({ page }) => {
    await page.goto(route);
    const text = await page.innerText('body');
    const found = words.filter((w) => w.test(text)).map(String);
    if (text.includes('[sword:')) found.push('[sword:');
    expect(found).toEqual([]);
  });
}
