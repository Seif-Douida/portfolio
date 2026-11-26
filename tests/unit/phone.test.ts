import { describe, expect, it } from 'vitest';
import { findPhoneNumbers } from '../lib/phone';

describe('check 1: findPhoneNumbers', () => {
  it.each(['+213 555 12 34 56', '+44 7700 900123', '07700 900123', '0555 12 34 56', '(0)770-090-0123'])(
    'flags %s',
    (s) => expect(findPhoneNumbers(`call ${s} today`)).toHaveLength(1),
  );

  it.each([
    'about 2 million reviews',
    '2026-11-16',
    '4,134 reviews a second',
    '1120 × 1400',
    '16 → 32 → 64 → 128',
    'June 2024 to now',
  ])('ignores %s', (s) => expect(findPhoneNumbers(s)).toEqual([]));

  it('does not join numbers across lines', () => {
    expect(findPhoneNumbers('2024\n2025\n2026')).toEqual([]);
  });
});
