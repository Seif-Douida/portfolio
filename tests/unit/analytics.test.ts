import { describe, expect, it } from 'vitest';
import { dropOwnVisits } from '@/lib/analytics';
import { resolveSiteUrl } from '@/lib/site-url';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
    has: (k: string) => data.has(k),
  };
}

const view = (url: string) => ({ type: 'pageview' as const, url });

describe('own visits are left out of analytics', () => {
  it('sends a normal visit', () => {
    const event = view('https://seifdouida.me/');
    expect(dropOwnVisits(event, memoryStorage())).toBe(event);
  });

  it('?analytics=off drops that visit and every later one from this browser', () => {
    const storage = memoryStorage();
    expect(dropOwnVisits(view('https://seifdouida.me/?analytics=off'), storage)).toBeNull();
    expect(storage.has('va-disable')).toBe(true);
    expect(dropOwnVisits(view('https://seifdouida.me/projects/patchpulse'), storage)).toBeNull();
  });

  it('reads the switch from the page address, since the script strips the query from the event', () => {
    const storage = memoryStorage();
    expect(dropOwnVisits(view('https://seifdouida.me/'), storage, 'https://seifdouida.me/?analytics=off')).toBeNull();
    expect(storage.has('va-disable')).toBe(true);
  });

  it('?analytics=on counts this browser again', () => {
    const storage = memoryStorage({ 'va-disable': '1' });
    const event = view('https://seifdouida.me/?analytics=on');
    expect(dropOwnVisits(event, storage)).toBe(event);
    expect(storage.has('va-disable')).toBe(false);
  });

  it('still sends the visit when storage is blocked', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
      removeItem: () => {
        throw new Error('blocked');
      },
    };
    const event = view('https://seifdouida.me/');
    expect(dropOwnVisits(event, blocked)).toBe(event);
  });
});

describe('the site address', () => {
  it('is the custom domain in production', () =>
    expect(resolveSiteUrl({ VERCEL_ENV: 'production', VERCEL_URL: 'portfolio-abc.vercel.app' }).href).toBe(
      'https://seifdouida.me/',
    ));

  it('is the deployment’s own address on a preview', () =>
    expect(resolveSiteUrl({ VERCEL_ENV: 'preview', VERCEL_URL: 'portfolio-abc.vercel.app' }).href).toBe(
      'https://portfolio-abc.vercel.app/',
    ));

  it('is the local test server off Vercel', () => expect(resolveSiteUrl({}).href).toBe('http://127.0.0.1:3100/'));
});
