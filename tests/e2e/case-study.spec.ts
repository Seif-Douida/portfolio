import { expect, test } from '@playwright/test';

test('the PatchPulse case study: title, header strip and its links', async ({ page }) => {
  await page.goto('/projects/patchpulse');
  await expect(page.locator('h1')).toHaveText('PatchPulse');
  const strip = page.locator('[data-strip]');
  await expect(strip).toContainText('Solo');
  await expect(strip).toContainText('Runs every other night');
  await expect(strip.getByRole('link', { name: /Dashboard/ })).toHaveAttribute(
    'href',
    'https://polite-glacier-0778d900f.4.azurestaticapps.net',
  );
  await expect(strip.getByRole('link', { name: /Code/ })).toHaveAttribute('href', 'https://github.com/Seif-Douida/patch');
  await expect(page.getByRole('link', { name: /All projects/ })).toHaveAttribute('href', '/#projects');
});

test('the draft is fully converted: swords on the numbers, no notes left', async ({ page }) => {
  await page.goto('/projects/patchpulse');
  const main = page.locator('main');
  expect(await main.locator('[data-proof]').count()).toBeGreaterThanOrEqual(8);
  await expect(main).not.toContainText(/Interactive diagram|Count from the CI log|To confirm|\[sword/);
  await expect(main).toContainText('1,718');
  await expect(main.locator('h2')).toHaveText([
    'The problem',
    'What I built',
    'How I checked it',
    'What the numbers don’t say',
    'What’s next',
  ]);
});

test('an unknown case study is a 404', async ({ page }) => {
  const response = await page.goto('/projects/nope');
  expect(response?.status()).toBe(404);
});

test('on the homepage only PatchPulse links to its case study', async ({ page }) => {
  await page.goto('/');
  const links = page.getByRole('link', { name: /Read the case study/ });
  await expect(links).toHaveCount(1);
  await expect(links).toHaveAttribute('href', '/projects/patchpulse');
});

test('the key numbers lead the page, each with its sword', async ({ page }) => {
  await page.goto('/projects/patchpulse');
  const items = page.locator('[data-highlights] li');
  await expect(items).toHaveCount(4);
  for (const item of await items.all()) await expect(item.locator('[data-proof] .proof-underline')).toHaveCount(1);
  await expect(page.locator('[data-highlights]')).toContainText('1,718');
});

test('three screenshots of the live dashboard, each captioned and linked', async ({ page }) => {
  await page.goto('/projects/patchpulse');
  const shots = page.locator('main figure[data-shot]');
  await expect(shots).toHaveCount(3);
  for (const shot of await shots.all()) {
    const img = shot.locator('img');
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    expect((await img.getAttribute('alt'))!.length).toBeGreaterThan(20);
    await expect(shot.locator('figcaption')).not.toBeEmpty();
    await expect(shot.locator('a[data-frame]')).toHaveAttribute('href', /^https:\/\/polite-glacier-0778d900f\.4\.azurestaticapps\.net\//);
  }
});

test('two charts, each with a summary, a table of its numbers and a source', async ({ page }) => {
  await page.goto('/projects/patchpulse');
  const charts = page.locator('main figure[data-chart]');
  await expect(charts).toHaveCount(2);
  for (const chart of await charts.all()) {
    await expect(chart.locator('[role="img"]')).toHaveAttribute('aria-label', /.{30,}/);
    expect(await chart.locator('details table tbody tr').count()).toBeGreaterThanOrEqual(2);
    await expect(chart.locator('figcaption [data-proof]')).toHaveCount(1);
  }
});

test('a chart point shows its numbers on keyboard focus', async ({ page }) => {
  await page.goto('/projects/patchpulse');
  const point = page.locator('figure[data-chart="tagger"] [data-point]').first();
  await point.scrollIntoViewIfNeeded();
  await point.focus();
  await expect(page.locator('figure[data-chart="tagger"] [role="tooltip"]')).toBeVisible();
  await expect(page.locator('figure[data-chart="tagger"] [role="tooltip"]')).toContainText('reviews a second');
  await page.keyboard.press('Escape');
  await expect(page.locator('figure[data-chart="tagger"] [role="tooltip"]')).toBeHidden();
});

test('on desktop a sticky list of the five sections sits beside the text', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/projects/patchpulse');
  const toc = page.getByRole('navigation', { name: 'On this page' });
  const links = toc.getByRole('link');
  await expect(links).toHaveCount(5);
  for (const link of await links.all()) {
    const id = (await link.getAttribute('href'))!.slice(1);
    await expect(page.locator(`h2[id="${id}"]`)).toHaveCount(1);
  }
  await expect(toc).toHaveCSS('position', 'sticky');
  await page.locator('h2#whats-next').scrollIntoViewIfNeeded();
  await expect(toc).toBeInViewport();
});

test('on a phone the section list is hidden', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/projects/patchpulse');
  await expect(page.getByRole('navigation', { name: 'On this page' })).toBeHidden();
});

test('the system diagram steps through one night’s run', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/projects/patchpulse');
  const diagram = page.locator('[data-diagram]');
  const buttons = diagram.getByRole('button');
  await expect(buttons).toHaveText(['All', '1 Fetch', '2 Store', '3 Explain', '4 Publish', '5 Answer', '6 Watch']);
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'true');
  await expect(diagram.locator('[data-dim]')).toHaveCount(0);

  await buttons.nth(5).click();
  await expect(buttons.nth(5)).toHaveAttribute('aria-pressed', 'true');
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'false');
  await expect(diagram.locator('[data-caption]')).toContainText('Ask');
  expect(await diagram.locator('[data-layout="wide"] [data-node][data-dim]').count()).toBeGreaterThan(0);
  await expect(diagram.locator('[data-layout="wide"] [data-node="api"]')).not.toHaveAttribute('data-dim');

  await buttons.first().click();
  await expect(diagram.locator('[data-dim]')).toHaveCount(0);
});

test('the diagram is wide on desktop and tall on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/projects/patchpulse');
  await expect(page.locator('[data-diagram] [data-layout="wide"]')).toBeVisible();
  await expect(page.locator('[data-diagram] [data-layout="tall"]')).toBeHidden();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('[data-diagram] [data-layout="tall"]')).toBeVisible();
  await expect(page.locator('[data-diagram] [data-layout="wide"]')).toBeHidden();
});
