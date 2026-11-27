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
