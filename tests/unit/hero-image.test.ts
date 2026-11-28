import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// The hero shows the cut-out at up to 550 CSS px wide (125% of a 440 px card); on a 2x screen that needs 1100 real pixels.
describe('hero cut-out', () => {
  it('is wide enough to stay sharp on high-density screens', () => {
    const png = readFileSync('src/assets/hero-cutout.png');
    expect(png.subarray(1, 4).toString()).toBe('PNG');
    expect(png.readUInt32BE(16)).toBeGreaterThanOrEqual(1100);
  });
});
