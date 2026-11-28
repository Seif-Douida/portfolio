import { expect, test } from '@playwright/test';
import { existsSync } from 'node:fs';
import { site } from '../../src/lib/site';

test('homepage sections come in the fixed order', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('main > [id]').evaluateAll((els) => els.map((e) => e.id));
  expect(ids).toEqual(['top', 'projects', 'experience', 'how', 'research', 'contact']);
});

test('Copy puts the address on the clipboard', async ({ browser }) => {
  const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  await page.goto('/');
  const button = page.locator('#contact button[data-copy]');
  await button.click();
  await expect(button).toHaveText('Copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(site.email);
  await context.close();
});

test('without the Clipboard API, Copy selects the address and says how to copy it', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.goto('/');
  const button = page.locator('#contact button[data-copy]');
  await button.click();
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(site.email);
  await expect(button).toContainText('to copy');
});

test('contact links match the site details', async ({ page }) => {
  await page.goto('/');
  const contact = page.locator('#contact');
  await expect(contact.locator(`a[href="mailto:${site.email}"]`)).toHaveCount(1);
  await expect(contact.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', site.linkedin);
  await expect(contact.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', site.github);
  if (!existsSync('public/Seif-Eddine-Douida-CV.pdf')) {
    await expect(contact.getByRole('link', { name: /CV/ })).toHaveCount(0);
  }
});

test('copying the email raises the "Email copied" banner, then it fades away', async ({ browser }) => {
  const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  await page.goto('/');
  await page.locator('#contact button[data-copy]').click();
  const banner = page.locator('[data-copied-banner]');
  await expect(banner).toBeVisible();
  await expect(banner).toHaveText('Email copied');
  await expect(banner).toHaveAttribute('aria-hidden', 'true');
  await expect(banner).toHaveCSS('pointer-events', 'none');
  await expect(banner).toHaveCount(0, { timeout: 6000 });
  await context.close();
});

test('under reduced motion the banner shows without moving', async ({ browser }) => {
  const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'], reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  await page.locator('#contact button[data-copy]').click();
  const banner = page.locator('[data-copied-banner]');
  await expect(banner).toBeVisible();
  expect(await banner.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  await context.close();
});
