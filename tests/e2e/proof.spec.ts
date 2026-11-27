import { expect, test } from '@playwright/test';
import { pinned } from '../lib/pinned';
import { routes } from '../routes';

// Check 2: every sword opens its source.
for (const route of routes) {
  test(`check 2: every sword on ${route} opens its source`, async ({ page }) => {
    await page.goto(route);
    const proofs = page.locator('[data-proof]');
    const count = await proofs.count();

    for (let i = 0; i < count; i++) {
      const proof = proofs.nth(i);
      const id = await proof.getAttribute('data-proof');
      const link = proof.locator('a[href]');
      const button = proof.locator('button');

      if ((await link.count()) > 0) {
        await expect(link, `${id} links to a pinned source`).toHaveAttribute('href', pinned);
        await expect(link, `${id} names its source`).toHaveAccessibleName(/ \(source\)$/);
        continue;
      }

      await expect(button, `${id} has a link or a button`).toHaveCount(1);
      await expect(button, `${id} names its source`).toHaveAccessibleName(/ \(source\)$/);
      await button.click();
      const dialog = page.locator('dialog[open]');
      await expect(dialog).toBeVisible();
      const img = dialog.locator('img');
      await expect(img).toBeVisible();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth), { message: `${id} image loads` })
        .toBeGreaterThan(0);
      await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();

      await page.keyboard.press('Escape');
      await expect(page.locator('dialog[open]')).toHaveCount(0);
      await expect(button, `${id}: focus returns to the trigger`).toBeFocused();
    }
  });
}

test('the image dialog also closes with its Close button and a backdrop click', async ({ page }) => {
  await page.goto('/');
  const trigger = page.locator('[data-proof] button').first();
  test.skip((await trigger.count()) === 0, 'no image proof on the homepage');

  await trigger.click();
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(page.locator('dialog[open]')).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('the homepage has at least one sword of each kind', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-proof] a[href]').first()).toBeAttached();
  await expect(page.locator('[data-proof] button').first()).toBeAttached();
});
