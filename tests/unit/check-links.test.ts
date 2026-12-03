import { describe, expect, it } from 'vitest';
import { collectExternalUrls } from '../../scripts/check-links';

describe('the weekly link check', () => {
  const urls = collectExternalUrls();

  it('includes the pinned eval report', () =>
    expect(urls.some((u) => u.includes('/reports/evals/2026-11-16.md'))).toBe(true));

  it('includes live demos and the code links', () => {
    expect(urls).toContain('https://polite-glacier-0778d900f.4.azurestaticapps.net');
    expect(urls).toContain('https://github.com/Seif-Douida/patch');
  });

  it('includes Elden Path on its own domain and the Waqtach site', () => {
    expect(urls).toContain('https://eldenpath.seifdouida.me');
    expect(urls).toContain('https://waqtach-qr.vercel.app/en');
  });

  it('no longer lists the old Elden Path address', () =>
    expect(urls.some((u) => u.startsWith('https://elden-path.vercel.app'))).toBe(false));

  it('skips LinkedIn, which answers bots with status 999', () =>
    expect(urls.some((u) => u.includes('linkedin.com'))).toBe(false));

  it('has no duplicates', () => expect(new Set(urls).size).toBe(urls.length));
});
