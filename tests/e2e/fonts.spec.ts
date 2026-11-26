import { expect, test } from '@playwright/test';
import { globSync, readFileSync } from 'node:fs';

// Check 5: the built CSS declares only Fraunces 500 and Inter 400 as real (url-sourced) font faces.
test('only Fraunces 500 and Inter 400 are shipped', () => {
  const css = globSync('.next/static/**/*.css')
    .map((f) => readFileSync(f, 'utf8'))
    .join('\n');
  const faces = css.match(/@font-face\s*{[^}]*}/g) ?? [];
  const shipped = new Set(
    faces
      .filter((face) => /url\(/.test(face))
      .map((face) => {
        const family = /font-family:\s*([^;]+)/.exec(face)?.[1].replace(/['"]/g, '').trim();
        const weight = /font-weight:\s*([^;]+)/.exec(face)?.[1].trim();
        return `${family}/${weight}`;
      }),
  );
  expect([...shipped].sort()).toEqual(['Fraunces/500', 'Inter/400']);
});

test('every element set in Fraunces computes to weight 500', async ({ page }) => {
  await page.goto('/');
  const wrong = await page.evaluate(() =>
    [...document.querySelectorAll('body *')]
      .filter((e) => getComputedStyle(e).fontFamily.startsWith('Fraunces'))
      .filter((e) => getComputedStyle(e).fontWeight !== '500')
      .map((e) => e.tagName),
  );
  expect(wrong).toEqual([]);
});
