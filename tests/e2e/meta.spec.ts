import { expect, test } from '@playwright/test';
import { routes } from '../routes';

test('every route has its own title and a description', async ({ page }) => {
  const titles: string[] = [];
  for (const route of routes) {
    await page.goto(route);
    const title = await page.title();
    expect(title.trim(), route).not.toBe('');
    titles.push(title);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.trim(), route).toBeTruthy();
  }
  expect(new Set(titles).size).toBe(titles.length);
});

test('every route has a share image', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator('meta[property="og:image"]'), route).toHaveCount(1);
  }
});

test('the sitemap lists every route and nothing else', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(locs.sort()).toEqual([...routes].sort());
});

test('robots.txt points to the sitemap', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain('Sitemap:');
});

test('the share image is a PNG', async ({ request }) => {
  const res = await request.get('/opengraph-image');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toBe('image/png');
});

test('an unknown page is a 404 with a way home', async ({ page }) => {
  const res = await page.goto('/nope');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page isn’t here.');
  await expect(page.getByRole('link', { name: 'Back to the homepage' })).toHaveAttribute('href', '/');
});
