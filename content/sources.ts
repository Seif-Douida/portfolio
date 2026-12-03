import type { StaticImageData } from 'next/image';
import mscDegree from '@/assets/proofs/msc-degree.jpg';

// The sword registry. Every <Proof id> resolves here. Repo links are permalinks pinned to a
// commit (patch and job-insight: main on 2026-11-26; Elden-Lore: main on 2026-12-03), so a sword
// keeps pointing at what it proved.
export type Source = { id: string; label: string } & (
  | { kind: 'repo'; href: string }
  | { kind: 'image'; image: StaticImageData; alt: string; caption: string }
);

const patch = 'https://github.com/Seif-Douida/patch/blob/36a39fe83b3f04c3ab4615c55be06cee14e09af1';
const jobInsight = 'https://github.com/Seif-Douida/job-insight/blob/3c4fbd3a5351631c6dae07ea1f38eef2789dd2b7';
const elden = 'https://github.com/Seif-Douida/Elden-Lore/blob/f6adef52f4791466fd0d8468375d4c2088420c21';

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
    id: 'pp-coverage',
    label: 'PatchPulse causal benchmark',
    kind: 'repo',
    href: `${patch}/reports/causal/benchmark.md`,
  },
  {
    id: 'pp-verifier',
    label: 'PatchPulse eval report, 16 Nov 2026: the verifier',
    kind: 'repo',
    href: `${patch}/reports/evals/2026-11-16.md`,
  },
  {
    id: 'pp-judge',
    label: 'PatchPulse eval report, 16 Nov 2026: the LLM judge',
    kind: 'repo',
    href: `${patch}/reports/evals/2026-11-16.md`,
  },
  {
    id: 'pp-root-cause',
    label: 'PatchPulse eval report, 16 Nov 2026: root causes',
    kind: 'repo',
    href: `${patch}/reports/evals/2026-11-16.md`,
  },
  {
    id: 'pp-gate',
    label: 'PatchPulse PR #40: a weakened verifier the eval gate blocked',
    kind: 'repo',
    href: 'https://github.com/Seif-Douida/patch/pull/40',
  },
  {
    id: 'pp-aspects',
    label: 'PatchPulse aspect model evaluation',
    kind: 'repo',
    href: `${patch}/reports/aspects/phase-2-eval.md`,
  },
  {
    id: 'pp-tests',
    label: 'PatchPulse CI run, 25 Nov 2026',
    kind: 'repo',
    href: 'https://github.com/Seif-Douida/patch/actions/runs/45605226676',
  },
  {
    id: 'ep-cost',
    label: 'Elden Path: how it runs (deploy README)',
    kind: 'repo',
    href: `${elden}/deploy/README.md`,
  },
  {
    id: 'ep-corpus',
    label: 'Elden Path README: Tech stack (the corpus)',
    kind: 'repo',
    href: `${elden}/README.md#tech-stack`,
  },
  {
    id: 'ep-tiers',
    label: 'Elden Path README: The LLM tier chain',
    kind: 'repo',
    href: `${elden}/README.md#the-llm-tier-chain`,
  },
  {
    id: 'ep-limits',
    label: 'Elden Path API settings: limits and daily budget',
    kind: 'repo',
    href: `${elden}/backend/api/config.py`,
  },
  {
    id: 'ep-image',
    label: 'Elden Path README: Server image',
    kind: 'repo',
    href: `${elden}/README.md#server-image`,
  },
  {
    id: 'ep-evalset',
    label: 'Elden Path evaluation set: 67 questions',
    kind: 'repo',
    href: `${elden}/backend/eval/sets/v1.json`,
  },
  {
    id: 'ep-ledger',
    label: 'Elden Path evaluation ledger',
    kind: 'repo',
    href: `${elden}/backend/eval/ledger.jsonl`,
  },
  {
    id: 'ep-eval-before',
    label: 'Elden Path evaluation, before: 1 Dec 2026',
    kind: 'repo',
    href: `${elden}/backend/eval/runs/20261201-1501_baseline/summary.json`,
  },
  {
    id: 'ep-eval',
    label: 'Elden Path evaluation, after: 2 Dec 2026',
    kind: 'repo',
    href: `${elden}/backend/eval/runs/20261202-1301_m3c/summary.json`,
  },
  {
    id: 'ep-parity',
    label: 'Elden Path README: Query embedder parity',
    kind: 'repo',
    href: `${elden}/README.md#query-embedder-parity`,
  },
  {
    id: 'ep-reranker',
    label: 'Elden Path retriever: why the reranker was dropped',
    kind: 'repo',
    href: `${elden}/backend/core/retriever.py`,
  },
  {
    id: 'ep-fallback-tests',
    label: 'Elden Path fallback tests',
    kind: 'repo',
    href: `${elden}/tests/unit/test_fallback.py`,
  },
  {
    id: 'ep-backups',
    label: 'Elden Path deploy README: Backups and the restore drill',
    kind: 'repo',
    href: `${elden}/deploy/README.md#backups-and-the-restore-drill`,
  },
  {
    id: 'ep-uptime',
    label: 'Elden Path uptime check',
    kind: 'repo',
    href: `${elden}/.github/workflows/uptime.yml`,
  },
  {
    id: 'ep-canary',
    label: 'Elden Path canary',
    kind: 'repo',
    href: `${elden}/deploy/checks/canary.py`,
  },
  {
    id: 'ep-tests',
    label: 'Elden Path README: Tests, counted 2 Dec 2026',
    kind: 'repo',
    href: `${elden}/README.md#tests`,
  },
  {
    id: 'ep-testing-tests',
    label: 'Elden Path README: Testing the tests',
    kind: 'repo',
    href: `${elden}/README.md#testing-the-tests`,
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
