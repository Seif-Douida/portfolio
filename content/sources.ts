import type { StaticImageData } from 'next/image';
import mscDegree from '@/assets/proofs/msc-degree.jpg';

// The sword registry. Every <Proof id> resolves here. Repo links are permalinks pinned to a
// commit (each repo's main on 2026-11-26), so a sword keeps pointing at what it proved.
export type Source = { id: string; label: string } & (
  | { kind: 'repo'; href: string }
  | { kind: 'image'; image: StaticImageData; alt: string; caption: string }
);

const patch = 'https://github.com/Seif-Douida/patch/blob/36a39fe83b3f04c3ab4615c55be06cee14e09af1';
const jobInsight = 'https://github.com/Seif-Douida/job-insight/blob/3c4fbd3a5351631c6dae07ea1f38eef2789dd2b7';

export const sources: Source[] = [
  {
    id: 'msc-degree',
    label: 'MSc certificate',
    kind: 'image',
    image: mscDegree,
    alt: 'University of Hull certificate awarding Seif Eddine Douida the Master of Science in Artificial Intelligence and Data Science, With Distinction, 19 February 2026.',
    caption: 'MSc in AI and Data Science, with Distinction. University of Hull, 2026.',
  },
  {
    id: 'pp-cost',
    label: 'PatchPulse README: How it fits together',
    kind: 'repo',
    href: `${patch}/README.md#how-it-fits-together`,
  },
  {
    id: 'pp-injections',
    label: 'PatchPulse eval report, 16 Nov 2026',
    kind: 'repo',
    href: `${patch}/reports/evals/2026-11-16.md`,
  },
  {
    id: 'ji-eval',
    label: 'Job Insight methodology',
    kind: 'repo',
    href: `${jobInsight}/docs/methodology.md`,
  },
  {
    id: 'ji-quota',
    label: 'Job Insight README: Engineering notes',
    kind: 'repo',
    href: `${jobInsight}/README.md#engineering-notes`,
  },
];

export function getSource(id: string): Source {
  const source = sources.find((s) => s.id === id);
  if (!source) throw new Error(`Unknown source id: ${id}`);
  return source;
}
