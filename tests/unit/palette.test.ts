import { globSync, readFileSync } from 'node:fs';
import { sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { tokens } from '@/lib/tokens';
import { findColourLiterals } from './colours';

describe('findColourLiterals', () => {
  it('finds hex and functional colours', () => {
    expect(findColourLiterals('a{color:#fff;b:rgb(0 0 0);c:oklch(0.5 0.1 20)}')).toEqual(['#fff', 'rgb(', 'oklch(']);
  });
  it('ignores token references and color-mix of tokens', () => {
    expect(
      findColourLiterals('color:var(--color-ink);x:color-mix(in srgb,var(--color-card) 90%,transparent)'),
    ).toEqual([]);
  });
});

describe('check 4: palette', () => {
  const css = readFileSync('src/app/globals.css', 'utf8');
  const block = css.split('/* tokens:start */')[1].split('/* tokens:end */')[0];

  it('the token block defines exactly the eight brand colours', () => {
    const hexes = block.match(/#[0-9A-Fa-f]{6}/g)!.map((h) => h.toUpperCase()).sort();
    expect(hexes).toEqual(Object.values(tokens).map((h) => h.toUpperCase()).sort());
  });

  it('no colour literal anywhere else in src/ or content/', () => {
    const files = globSync('{src,content}/**/*.{ts,tsx,css,mdx}').filter(
      (f) => !f.split(sep).join('/').endsWith('src/lib/tokens.ts'),
    );
    const offenders = files.flatMap((f) => {
      let text = readFileSync(f, 'utf8');
      if (f.endsWith('globals.css')) text = text.replace(block, '');
      return findColourLiterals(text).map((lit) => `${f}: ${lit}`);
    });
    expect(offenders).toEqual([]);
  });
});
