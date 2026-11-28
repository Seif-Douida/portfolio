import { expect, test } from '@playwright/test';

test('Experience lists the three AIUNIVERS bullets', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#experience li')).toHaveCount(3);
  await expect(page.locator('#experience')).toContainText('JUN 2024 — NOW');
});

test('How I work: five rules, and no gold on the ivory band', async ({ page }) => {
  await page.goto('/');
  const rules = page.locator('#how ol li');
  await expect(rules).toHaveCount(5);
  await expect(rules.first()).toContainText('I design the whole system, not just the model.');
  const gold = await page.evaluate(() =>
    [...document.querySelectorAll('#how, #how *')].filter((e) => getComputedStyle(e).color === 'rgb(201, 162, 75)')
      .length,
  );
  expect(gold).toBe(0);
  await expect(page.locator('#how .label')).toHaveCSS('color', 'rgb(200, 16, 46)');
});

test('Research shows the thesis and its photo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#research h3')).toHaveText('Finding the cosmic web’s thinnest threads');
  const img = page.locator('#research img');
  await expect(img).toHaveAttribute('alt', 'Seif presenting the 3D Residual U-Net architecture from his MSc thesis');
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
});

test('How I work: large crimson numerals, on a rounded ivory panel', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const numerals = page.locator('#how ol li [data-numeral]');
  await expect(numerals).toHaveCount(5);
  for (const n of await numerals.all()) {
    await expect(n).toHaveCSS('color', 'rgb(200, 16, 46)');
    expect(parseFloat(await n.evaluate((e) => getComputedStyle(e).fontSize))).toBeGreaterThanOrEqual(24);
  }
  await expect(page.locator('#how [data-panel]')).toHaveCSS('border-top-left-radius', '14px');
});
