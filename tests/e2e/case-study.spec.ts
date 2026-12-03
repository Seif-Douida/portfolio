import { expect, test } from '@playwright/test';

// What every case study must have, checked on each one; then each study's own details.
const studies = [
  {
    slug: 'patchpulse',
    title: 'PatchPulse',
    status: 'Runs every other night',
    links: [
      { name: /Dashboard/, href: 'https://polite-glacier-0778d900f.4.azurestaticapps.net' },
      { name: /Code/, href: 'https://github.com/Seif-Douida/patch' },
    ],
    keyNumber: '1,718',
    minSwords: 8,
    shotHref: /^https:\/\/polite-glacier-0778d900f\.4\.azurestaticapps\.net\//,
    steps: ['All', '1 Fetch', '2 Store', '3 Explain', '4 Publish', '5 Answer', '6 Watch'],
  },
  {
    slug: 'elden-path',
    title: 'Elden Path',
    status: 'Live since December 2026',
    links: [
      { name: /Demo/, href: 'https://eldenpath.seifdouida.me' },
      { name: /Code/, href: 'https://github.com/Seif-Douida/Elden-Lore' },
    ],
    keyNumber: '449',
    minSwords: 12,
    shotHref: /^https:\/\/eldenpath\.seifdouida\.me\//,
    steps: ['All', '1 Read', '2 Ask', '3 Understand', '4 Find', '5 Answer', '6 Watch'],
  },
];

for (const s of studies) {
  test.describe(s.title, () => {
    test('title, header strip and its links', async ({ page }) => {
      await page.goto(`/projects/${s.slug}`);
      await expect(page.locator('h1')).toHaveText(s.title);
      const strip = page.locator('[data-strip]');
      await expect(strip).toContainText('Solo');
      await expect(strip).toContainText(s.status);
      for (const link of s.links) await expect(strip.getByRole('link', { name: link.name })).toHaveAttribute('href', link.href);
      await expect(page.getByRole('link', { name: /All projects/ })).toHaveAttribute('href', '/#projects');
    });

    test('the draft is fully converted: swords on the numbers, five parts, no notes left', async ({ page }) => {
      await page.goto(`/projects/${s.slug}`);
      const main = page.locator('main');
      expect(await main.locator('[data-proof]').count()).toBeGreaterThanOrEqual(s.minSwords);
      await expect(main).not.toContainText(/Interactive diagram|Count from the CI log|To confirm|\[sword|mermaid|Held back/);
      await expect(main.locator('h2')).toHaveText([
        'The problem',
        'What I built',
        'How I checked it',
        'What the numbers don’t say',
        'What’s next',
      ]);
    });

    test('the key numbers lead the page, each with its sword', async ({ page }) => {
      await page.goto(`/projects/${s.slug}`);
      const items = page.locator('[data-highlights] li');
      await expect(items).toHaveCount(4);
      for (const item of await items.all()) await expect(item.locator('[data-proof] .proof-underline')).toHaveCount(1);
      await expect(page.locator('[data-highlights]')).toContainText(s.keyNumber);
    });

    test('three screenshots of the live product, each captioned and linked', async ({ page }) => {
      await page.goto(`/projects/${s.slug}`);
      const shots = page.locator('main figure[data-shot]');
      await expect(shots).toHaveCount(3);
      for (const shot of await shots.all()) {
        const img = shot.locator('img');
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
        expect((await img.getAttribute('alt'))!.length).toBeGreaterThan(20);
        await expect(shot.locator('figcaption')).not.toBeEmpty();
        await expect(shot.locator('a[data-frame]')).toHaveAttribute('href', s.shotHref);
      }
    });

    test('two charts, each with a summary, a table of its numbers and a source', async ({ page }) => {
      await page.goto(`/projects/${s.slug}`);
      const charts = page.locator('main figure[data-chart]');
      await expect(charts).toHaveCount(2);
      for (const chart of await charts.all()) {
        await expect(chart.locator('[role="img"]')).toHaveAttribute('aria-label', /.{30,}/);
        expect(await chart.locator('details table tbody tr').count()).toBeGreaterThanOrEqual(2);
        expect(await chart.locator('figcaption [data-proof]').count()).toBeGreaterThanOrEqual(1);
      }
    });

    test('the system diagram has its steps, and All lights nothing', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(`/projects/${s.slug}`);
      const diagram = page.locator('[data-diagram]');
      const buttons = diagram.getByRole('button');
      await expect(buttons).toHaveText(s.steps);
      await expect(buttons.first()).toHaveAttribute('aria-pressed', 'true');
      await expect(diagram.locator('[data-dim]')).toHaveCount(0);
    });

    test('on desktop a sticky list of the five sections sits beside the text', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(`/projects/${s.slug}`);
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

    test('the diagram is wide on desktop and tall on a phone', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(`/projects/${s.slug}`);
      await expect(page.locator('[data-diagram] [data-layout="wide"]')).toBeVisible();
      await expect(page.locator('[data-diagram] [data-layout="tall"]')).toBeHidden();
      await page.setViewportSize({ width: 390, height: 844 });
      await expect(page.locator('[data-diagram] [data-layout="tall"]')).toBeVisible();
      await expect(page.locator('[data-diagram] [data-layout="wide"]')).toBeHidden();
    });
  });
}

test('an unknown case study is a 404', async ({ page }) => {
  const response = await page.goto('/projects/nope');
  expect(response?.status()).toBe(404);
});

test('on the homepage PatchPulse and Elden Path link to their case studies', async ({ page }) => {
  await page.goto('/');
  const links = page.getByRole('link', { name: /Read the case study/ });
  await expect(links).toHaveCount(2);
  expect(await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual([
    '/projects/patchpulse',
    '/projects/elden-path',
  ]);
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

test('an Elden Path accuracy point shows its count on focus', async ({ page }) => {
  await page.goto('/projects/elden-path');
  const point = page.locator('figure[data-chart="routed"] [data-point]').first();
  await point.scrollIntoViewIfNeeded();
  await point.focus();
  await expect(page.locator('figure[data-chart="routed"] [role="tooltip"]')).toContainText(/\d+ of \d+/);
});

test('on a phone the section list is hidden', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/projects/patchpulse');
  await expect(page.getByRole('navigation', { name: 'On this page' })).toBeHidden();
});

test('the PatchPulse diagram steps through one night’s run', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/projects/patchpulse');
  const diagram = page.locator('[data-diagram]');
  const buttons = diagram.getByRole('button');
  await buttons.nth(5).click();
  await expect(buttons.nth(5)).toHaveAttribute('aria-pressed', 'true');
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'false');
  await expect(diagram.locator('[data-caption]')).toContainText('Ask');
  expect(await diagram.locator('[data-layout="wide"] [data-node][data-dim]').count()).toBeGreaterThan(0);
  await expect(diagram.locator('[data-layout="wide"] [data-node="api"]')).not.toHaveAttribute('data-dim');
  await buttons.first().click();
  await expect(diagram.locator('[data-dim]')).toHaveCount(0);
});

test('the Elden Path diagram lights the search step', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/projects/elden-path');
  const diagram = page.locator('[data-diagram]');
  await diagram.getByRole('button', { name: '4 Find' }).click();
  await expect(diagram.locator('[data-caption]')).toContainText('Qdrant');
  await expect(diagram.locator('[data-layout="wide"] [data-node="qdrant"]')).not.toHaveAttribute('data-dim');
  await expect(diagram.locator('[data-layout="wide"] [data-node="gen"]')).toHaveAttribute('data-dim');
});
