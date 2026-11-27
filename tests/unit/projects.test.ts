import { describe, expect, it } from 'vitest';
import { allDemosLive, cardStatus, frameHref, projects } from '@content/projects';

const elden = projects.find((p) => p.slug === 'elden-path')!;
const pp = projects.find((p) => p.slug === 'patchpulse')!;

describe('projects', () => {
  it('main tier is PatchPulse, Job Insight, Elden Path', () =>
    expect(projects.filter((p) => p.tier === 'main').map((p) => p.name)).toEqual([
      'PatchPulse',
      'Job Insight',
      'Elden Path',
    ]));

  it('also tier is Waqtach, Jardin de Parfums', () =>
    expect(projects.filter((p) => p.tier === 'also').map((p) => p.name)).toEqual(['Waqtach', 'Jardin de Parfums']));

  it('an offline demo reads Demo offline', () => expect(cardStatus(elden)).toBe('Demo offline'));

  it('PatchPulse status comes from its schedule', () => expect(cardStatus(pp)).toBe('Runs every other night'));

  it('offline frame falls back to the case study, then to nothing', () => {
    expect(frameHref(elden, '/projects/elden-path')).toBe('/projects/elden-path');
    expect(frameHref(elden, null)).toBeNull();
    expect(frameHref(pp, null)).toBe('https://polite-glacier-0778d900f.4.azurestaticapps.net');
  });

  it('not all demos are live while Elden Path is offline', () => expect(allDemosLive(projects)).toBe(false));

  it('Waqtach has no preview and no sword until its screenshot exists', () =>
    expect(projects.find((p) => p.slug === 'waqtach')!.preview).toBeUndefined());
});
