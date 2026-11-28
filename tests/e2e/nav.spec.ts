import { expect, test } from '@playwright/test';
import { existsSync } from 'node:fs';

const cvMissing = !existsSync('public/Seif-Eddine-Douida-CV.pdf');
const gold = 'rgb(201, 162, 75)';

test('desktop nav lists the sections, in order', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link')).toHaveText(['Projects', 'Experience', 'Research', 'Contact']);
  await expect(page.locator('a[href="/about"]')).toHaveCount(0);
});

test('no CV link while the PDF is missing', async ({ page }) => {
  test.skip(!cvMissing, 'the CV PDF exists');
  await page.goto('/');
  await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);
});

test('on a phone the nav sits behind a Menu button', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const projects = page.locator('[data-site-header] a[href="/#projects"]');
  for (const link of await projects.all()) await expect(link).toBeHidden();

  const menu = page.getByRole('button', { name: 'Menu' });
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator(`#${await menu.getAttribute('aria-controls')} a[href="/#projects"]`)).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  for (const link of await projects.all()) await expect(link).toBeHidden();
  await expect(menu).toBeFocused();
});

test('every header control shows the gold focus ring from the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const seen: string[] = [];
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    const state = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || !(el.closest('[data-site-header]') || el.matches('[data-skip-link]'))) return null;
      const s = getComputedStyle(el);
      return { name: el.textContent?.trim() ?? '', color: s.outlineColor, style: s.outlineStyle };
    });
    if (!state) break;
    seen.push(state.name);
    expect(state, state.name).toMatchObject({ color: gold, style: 'solid' });
  }
  expect(seen).toEqual(['Skip to content', 'Seif Eddine Douida', 'Projects', 'Experience', 'Research', 'Contact']);
});

test('the footer carries the name and the sword line', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(footer).toContainText('© 2026 Seif Eddine Douida');
  await expect(footer).toContainText('Every gold sword opens its source.');
});

test('section links scroll smoothly, and jump under reduced motion', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
});
