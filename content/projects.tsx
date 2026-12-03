import type { StaticImageData } from 'next/image';
import elden from '@/assets/previews/elden.jpg';
import jardin from '@/assets/previews/jardin.jpg';
import jobInsight from '@/assets/previews/jobinsight.jpg';
import patchpulse from '@/assets/previews/patchpulse.jpg';
import waqtach from '@/assets/previews/waqtach.jpg';
import { Proof } from '@/components/Proof';
import { hasCaseStudy } from '@content/case-studies';

// Project cards. Facts come from each project's repo (the repo overrides any draft copy).
export type DemoState = 'live' | 'offline';

export type Project = {
  slug: 'patchpulse' | 'job-insight' | 'elden-path' | 'waqtach' | 'jardin-de-parfums';
  tier: 'main' | 'also';
  label: string;
  status: string;
  name: string;
  line: string;
  proof: React.ReactNode;
  stack: string;
  demo?: { label: 'Dashboard' | 'Demo' | 'Preview' | 'Site'; url: string; state: DemoState };
  code?: string;
  preview?: { image: StaticImageData; address: string; alt: string; scrolls: boolean };
};

export const projects: Project[] = [
  {
    slug: 'patchpulse',
    tier: 'main',
    label: 'Agents · Causal inference',
    status: 'Runs every other night',
    name: 'PatchPulse',
    line: "An analyst agent that explains why a game's Steam reviews turned, and refuses to state a number it can't verify.",
    proof: (
      <>
        It runs on 12 games and about 2 million reviews, for <Proof id="pp-cost">$0 a month</Proof>.{' '}
        <Proof id="pp-injections">0 of 30</Proof> prompt injections hidden in reviews got through.
      </>
    ),
    stack: 'Solo · Python · dbt · Azure · Qdrant · Gemini',
    demo: { label: 'Dashboard', url: 'https://polite-glacier-0778d900f.4.azurestaticapps.net', state: 'live' },
    code: 'https://github.com/Seif-Douida/patch',
    preview: {
      image: patchpulse,
      address: 'polite-glacier-0778d900f.4.azurestaticapps.net',
      alt: 'The PatchPulse dashboard for Cities: Skylines II: the daily share of positive reviews over 90 days, with its 90% range, patches and a Steam sale marked',
      scrolls: true,
    },
  },
  {
    slug: 'job-insight',
    tier: 'main',
    label: 'LLM extraction · Data',
    status: 'Running daily',
    name: 'Job Insight',
    line: 'Reads job adverts with an LLM and shows what employers actually ask for, with the sample size next to every figure.',
    proof: (
      <>
        Skills extracted at <Proof id="ji-eval">81% precision and 80% recall</Proof>. Refusals cut from{' '}
        <Proof id="ji-quota">18% to 5.4%</Proof> once I found the real quota.
      </>
    ),
    stack: 'Solo · Python · Airflow · dbt · Postgres · Next.js',
    demo: { label: 'Demo', url: 'https://job-insight-five.vercel.app', state: 'live' },
    code: 'https://github.com/Seif-Douida/job-insight',
    preview: {
      image: jobInsight,
      address: 'job-insight-five.vercel.app',
      alt: "Job Insight's page for AI Engineer roles in the UK: 124 openings at 33 companies, a median of 5 years' experience asked for, and the skills postings name most",
      scrolls: true,
    },
  },
  {
    slug: 'elden-path',
    tier: 'main',
    label: 'RAG · Retrieval',
    status: 'Live, checked twice a day',
    name: 'Elden Path',
    line: 'An Elden Ring lore and guide assistant that answers only from the wiki, and says so when the wiki is silent.',
    proof: (
      <>
        Type “Melania” and it still finds Malenia. I tested a neural reranker, saw it rank the wrong characters
        higher, and removed it. It answered all <Proof id="ep-eval">67 evaluation questions</Proof>, first word in
        2.2 s, for <Proof id="ep-cost">$0 a month</Proof>.
      </>
    ),
    stack: 'Solo · FastAPI · Qdrant · Gemini · Next.js · Oracle Cloud',
    demo: { label: 'Demo', url: 'https://eldenpath.seifdouida.me', state: 'live' },
    code: 'https://github.com/Seif-Douida/Elden-Lore',
    preview: {
      image: elden,
      address: 'eldenpath.seifdouida.me',
      alt: 'Elden Path answering “How do I beat Melania?”: an answer about Malenia, Blade of Miquella, with her picture from the wiki',
      scrolls: true,
    },
  },
  {
    slug: 'waqtach',
    tier: 'also',
    label: 'Backend · Real-time',
    status: 'Live pilot · Private repo',
    name: 'Waqtach',
    line: 'A live patient queue for clinics in Algeria. Patients wait at home and get an alert when their turn is near.',
    // Plain text until the screenshot of the test run exists to back a sword.
    proof: <>125 tests, including race tests I checked fail when their lock is removed.</>,
    stack: 'Backend, with Mohamed Bouzekri on the frontend · Node.js · Express · Postgres · Web Push',
    demo: { label: 'Site', url: 'https://waqtach-qr.vercel.app/en', state: 'live' },
    preview: {
      image: waqtach,
      address: 'waqtach-qr.vercel.app/en',
      alt: 'The Waqtach landing page in English: “When? Your patients know, from home”, a phone showing a queue number with 5 patients before it, and below, “A full room, and one question all day”',
      scrolls: true,
    },
  },
  {
    slug: 'jardin-de-parfums',
    tier: 'also',
    label: 'Client work · E-commerce',
    status: 'Live preview · Private repo',
    name: 'Jardin de Parfums',
    line: 'A French and Arabic shop for a perfume boutique in Constantine, with ordering and cash on delivery across Algeria.',
    proof: (
      <>
        Delivery priced for all 69 wilayas. The server recomputes every total, so it never trusts a price sent by the
        browser.
      </>
    ),
    stack: "Solo, for the shop's owner · Next.js · Payload CMS · Supabase",
    demo: { label: 'Preview', url: 'https://jardin-de-parfums.vercel.app', state: 'live' },
    preview: {
      image: jardin,
      address: 'jardin-de-parfums.vercel.app',
      alt: "The Jardin de Parfums home page in French: “L'art du parfum authentique”, with a perfume bottle and the catalogue button",
      scrolls: true,
    },
  },
];

export function cardStatus(p: Project): string {
  return p.demo?.state === 'offline' ? 'Demo offline' : p.status;
}

// Where a card's preview frame links: the live demo, else the case study, else nowhere.
export function frameHref(p: Project, caseStudyHref: string | null): string | null {
  if (p.demo?.state === 'live') return p.demo.url;
  return caseStudyHref;
}

// The intro may say "all live" only when every main project's demo is up.
export function allDemosLive(ps: Project[]): boolean {
  return ps.filter((p) => p.tier === 'main').every((p) => !p.demo || p.demo.state === 'live');
}

// A card links to its case study only once that page exists.
export function caseStudyHref(slug: Project['slug']): string | null {
  return hasCaseStudy(slug) ? `/projects/${slug}` : null;
}
