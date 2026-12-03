import { describe, expect, it } from 'vitest';
import { allDemosLive, cardStatus, frameHref, projects } from '@content/projects';

const elden = projects.find((p) => p.slug === 'elden-path')!;
const pp = projects.find((p) => p.slug === 'patchpulse')!;
const waqtach = projects.find((p) => p.slug === 'waqtach')!;

describe('projects', () => {
  it('main tier is PatchPulse, Job Insight, Elden Path', () =>
    expect(projects.filter((p) => p.tier === 'main').map((p) => p.name)).toEqual([
      'PatchPulse',
      'Job Insight',
      'Elden Path',
    ]));

  it('also tier is Waqtach, Jardin de Parfums', () =>
    expect(projects.filter((p) => p.tier === 'also').map((p) => p.name)).toEqual(['Waqtach', 'Jardin de Parfums']));

  it('an offline demo reads Demo offline', () =>
    expect(cardStatus({ ...elden, demo: { ...elden.demo!, state: 'offline' } })).toBe('Demo offline'));

  it('PatchPulse status comes from its schedule', () => expect(cardStatus(pp)).toBe('Runs every other night'));

  it('Elden Path is live on its own domain, checked twice a day', () => {
    expect(elden.demo).toEqual({ label: 'Demo', url: 'https://eldenpath.seifdouida.me', state: 'live' });
    expect(cardStatus(elden)).toBe('Live, checked twice a day');
    expect(elden.preview?.address).toBe('eldenpath.seifdouida.me');
  });

  it('a frame opens the live demo, else the case study, else nothing', () => {
    expect(frameHref(elden, '/projects/elden-path')).toBe('https://eldenpath.seifdouida.me');
    const offline = { ...elden, demo: { ...elden.demo!, state: 'offline' as const } };
    expect(frameHref(offline, '/projects/elden-path')).toBe('/projects/elden-path');
    expect(frameHref(offline, null)).toBeNull();
  });

  it('every main demo is live now', () => expect(allDemosLive(projects)).toBe(true));

  it('Waqtach shows its live site and a preview, but no code', () => {
    expect(cardStatus(waqtach)).toBe('Live pilot · Private repo');
    expect(waqtach.demo).toEqual({ label: 'Site', url: 'https://waqtach-qr.vercel.app/en', state: 'live' });
    expect(waqtach.preview?.address).toBe('waqtach-qr.vercel.app/en');
    expect(waqtach.code).toBeUndefined();
  });
});
