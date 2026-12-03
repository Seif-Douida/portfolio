import { describe, expect, it } from 'vitest';
import { caseStudies, hasCaseStudy } from '@content/case-studies';
import { caseStudyMeta, caseStudyMetaSchema } from '@content/case-studies/meta';
import { caseStudyHref } from '@content/projects';

describe('case studies', () => {
  it('every case study has header-strip data that passes the schema, under its own slug', () => {
    expect(Object.keys(caseStudies).length).toBeGreaterThan(0);
    for (const slug of Object.keys(caseStudies)) {
      const meta = caseStudyMetaSchema.parse(caseStudyMeta[slug as keyof typeof caseStudyMeta]);
      expect(meta.slug).toBe(slug);
    }
  });

  it('PatchPulse and Elden Path have case studies; Job Insight does not yet', () => {
    expect(hasCaseStudy('patchpulse')).toBe(true);
    expect(hasCaseStudy('elden-path')).toBe(true);
    expect(hasCaseStudy('job-insight')).toBe(false);
  });

  it('the Elden Path strip links the demo on its own domain and the code', () =>
    expect(caseStudyMeta['elden-path'].links).toEqual([
      { label: 'Demo', href: 'https://eldenpath.seifdouida.me' },
      { label: 'Code', href: 'https://github.com/Seif-Douida/Elden-Lore' },
    ]));

  it('a card links to a case study only once it exists', () => {
    expect(caseStudyHref('patchpulse')).toBe('/projects/patchpulse');
    expect(caseStudyHref('elden-path')).toBe('/projects/elden-path');
    expect(caseStudyHref('job-insight')).toBeNull();
  });
});
