import { expect, test } from '@playwright/test';

test('hero copy, buttons and availability', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('#top');
  await expect(hero.locator('h1')).toHaveText('AI that shows its work.');
  await expect(hero.locator('h1 span', { hasText: 'shows' })).toHaveCSS('color', 'rgb(200, 16, 46)');
  await expect(hero.getByRole('link', { name: 'See the projects' })).toHaveAttribute('href', '#projects');
  await expect(hero.getByRole('link', { name: 'How I work' })).toHaveAttribute('href', '#how');
  await expect(hero.getByText('Open to full-time, remote, relocation, and freelance.')).toBeVisible();
  await expect(hero.locator('[data-proof="msc-degree"]')).toBeVisible();
});

test('hero entrance: six rising blocks and a fading photo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#top .rise-in')).toHaveCount(6);
  await expect(page.locator('#top [data-portrait]')).toHaveClass(/\bphoto-in\b/);
});

for (const width of [390, 1024, 1280]) {
  test(`the glow never touches the photo at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const boxes = await page.evaluate(() => {
      const glow = document.querySelector('#top [data-glow]') as HTMLElement;
      const photo = document.querySelector('#top [data-portrait]') as HTMLElement;
      const anim = document.getAnimations().find((a) => (a.effect as KeyframeEffect).target === glow)!;
      const duration = Number(anim.effect!.getTiming().duration);
      anim.pause();
      const at = (t: number) => {
        anim.currentTime = t;
        const g = glow.getBoundingClientRect();
        const p = photo.getBoundingClientRect();
        return !(g.right <= p.left || g.left >= p.right || g.bottom <= p.top || g.top >= p.bottom);
      };
      return { start: at(0), end: at(duration) };
    });
    expect(boxes).toEqual({ start: false, end: false });
  });
}

for (const width of [390, 1280]) {
  test(`the portrait is a cut-out on a plain card like the project cards, its head above the card, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const figure = page.locator('#top [data-portrait]');
    await expect(figure.locator('img')).toHaveAttribute('src', /hero-cutout/);
    const card = figure.locator('[data-card]');
    const projectCard = page.locator('#projects article').first();
    // Like a project card, but fully opaque so the gold frame behind it never shows through.
    await expect(card).toHaveCSS('background-color', 'rgb(30, 23, 22)');
    for (const prop of ['border-top-color', 'border-top-left-radius', 'background-image']) {
      await expect(card).toHaveCSS(prop, await projectCard.evaluate((e, p) => getComputedStyle(e).getPropertyValue(p), prop));
    }
    // No grid, corner marks or caption: the card holds only the photo.
    await expect(figure.locator('figcaption')).toHaveCount(0);
    await expect(card.locator('*')).toHaveCount(0);
    const [img, box] = await Promise.all([figure.locator('img').boundingBox(), card.boundingBox()]);
    expect(img!.y).toBeLessThan(box!.y);
    // The space above the portrait must not push the site header down (a collapsing margin did).
    expect((await page.locator('[data-site-header]').boundingBox())!.y).toBe(0);
  });
}

for (const width of [390, 1280]) {
  test(`a gold hairline frame sits offset behind the photo card at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const frame = page.locator('#top [data-portrait] [data-gold-frame]');
    await expect(frame).toHaveCSS('border-top-width', '1px');
    await expect(frame).toHaveCSS('border-top-left-radius', '14px');
    const [f, c] = await Promise.all([frame.boundingBox(), page.locator('#top [data-card]').boundingBox()]);
    expect(f!.x).toBeGreaterThan(c!.x);
    expect(f!.y).toBeGreaterThan(c!.y);
    expect(f!.x + f!.width).toBeGreaterThan(c!.x + c!.width);
    expect(f!.y + f!.height).toBeGreaterThan(c!.y + c!.height);
  });
}

test('on load the photo rises into its card and the gold frame slides out, once', async ({ page }) => {
  await page.goto('/');
  const names = await page.evaluate(() =>
    document
      .getAnimations()
      .filter((a) => (a.effect as KeyframeEffect).target instanceof Element && (a.effect as KeyframeEffect).target!.closest('#top [data-portrait]'))
      .map((a) => [(a as CSSAnimation).animationName, a.effect!.getTiming().iterations]),
  );
  expect(names).toEqual(expect.arrayContaining([['photo-rise', 1], ['frame-slide', 1]]));
});

test('on desktop the photo card tilts toward the mouse and settles when it leaves', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const tilt = page.locator('#top [data-tilt]');
  const box = (await tilt.boundingBox())!;
  await page.mouse.move(box.x + 20, box.y + 20);
  await page.mouse.move(box.x + 30, box.y + 30);
  await expect.poll(() => tilt.evaluate((e) => new DOMMatrixReadOnly(getComputedStyle(e).transform).isIdentity)).toBe(false);
  await page.mouse.move(5, 5);
  await expect.poll(() => tilt.evaluate((e) => new DOMMatrixReadOnly(getComputedStyle(e).transform).isIdentity)).toBe(true);
});

test('under reduced motion the photo card never tilts', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const tilt = page.locator('#top [data-tilt]');
  const box = (await tilt.boundingBox())!;
  await page.mouse.move(box.x + 20, box.y + 20);
  await page.mouse.move(box.x + 30, box.y + 30);
  await page.waitForTimeout(600);
  await expect(tilt).toHaveCSS('transform', 'none');
});

for (const width of [900, 1024, 1280]) {
  test(`the hero text keeps clear of the portrait at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const textRight = await page.evaluate(() =>
      Math.max(...[...document.querySelectorAll('#top .rise-in')].map((e) => e.getBoundingClientRect().right)),
    );
    const portraitLeft = (await page.locator('#top [data-card]').boundingBox())!.x;
    expect(textRight).toBeLessThanOrEqual(portraitLeft - 32);
  });
}
