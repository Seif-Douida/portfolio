// Every case study, by slug. A slug here gets a page at /projects/<slug>, and its card links to it.
export const caseStudies = {
  patchpulse: () => import('./patchpulse.mdx'),
  'elden-path': () => import('./elden-path.mdx'),
};

export type CaseStudySlug = keyof typeof caseStudies;

export function hasCaseStudy(slug: string): slug is CaseStudySlug {
  return Object.hasOwn(caseStudies, slug);
}
