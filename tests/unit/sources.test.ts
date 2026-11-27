import { describe, expect, it } from 'vitest';
import { getSource, sources } from '@content/sources';
import { pinned } from '../lib/pinned';

describe('check 2: the sources list', () => {
  it('ids are unique', () => expect(new Set(sources.map((s) => s.id)).size).toBe(sources.length));

  it('every repo source is a pinned permalink or a pull request', () => {
    for (const s of sources) if (s.kind === 'repo') expect(s.href, s.id).toMatch(pinned);
  });

  it('every image source has alt text and a caption', () => {
    for (const s of sources) {
      if (s.kind === 'image') {
        expect(s.alt.trim(), s.id).not.toBe('');
        expect(s.caption.trim(), s.id).not.toBe('');
      }
    }
  });

  it('unknown ids throw', () => expect(() => getSource('nope')).toThrow('Unknown source id: nope'));
});
