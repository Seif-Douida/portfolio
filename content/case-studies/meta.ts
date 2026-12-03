import { z } from 'zod';

// The header strip of each case study. Checked by the schema at build (the page parses it) and in
// the unit tests. The body copy lives in <slug>.mdx.
export const caseStudyMetaSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  role: z.string().min(1),
  dates: z.string().min(1),
  status: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
  links: z.array(z.object({ label: z.string().min(1), href: z.url() })),
  // The key numbers under the title: each a large value with its sword, and a short line.
  highlights: z
    .array(z.object({ value: z.string().min(1), label: z.string().min(1), proof: z.string().min(1) }))
    .length(4),
});

export type CaseStudyMeta = z.infer<typeof caseStudyMetaSchema>;

// Every case study has these five parts, as its h2 headings, in this order.
export const caseStudySections = [
  'The problem',
  'What I built',
  'How I checked it',
  'What the numbers don’t say',
  'What’s next',
] as const;

export const caseStudyMeta = {
  patchpulse: {
    slug: 'patchpulse',
    title: 'PatchPulse',
    description:
      'An analyst agent for game studios. It explains why a game’s Steam reviews turned, estimates what each patch did to them, and refuses to state a number it can’t verify.',
    role: 'Solo',
    dates: 'September 2026 to now',
    status: 'Runs every other night, live since October 2026',
    stack: [
      'Python',
      'dbt',
      'Azure SQL',
      'Container Apps',
      'Static Web Apps',
      'Qdrant',
      'Gemini',
      'MLflow',
      'Langfuse',
      'GitHub Actions',
    ],
    links: [
      { label: 'Dashboard', href: 'https://polite-glacier-0778d900f.4.azurestaticapps.net' },
      { label: 'Code', href: 'https://github.com/Seif-Douida/patch' },
    ],
    highlights: [
      { value: '$0', label: 'a month to run, on free tiers', proof: 'pp-cost' },
      { value: '91%', label: 'of injected effects caught by its 90% intervals', proof: 'pp-coverage' },
      { value: '0 of 30', label: 'prompt injections got through', proof: 'pp-injections' },
      { value: '1,718', label: 'tests passing in CI', proof: 'pp-tests' },
    ],
  },
  'elden-path': {
    slug: 'elden-path',
    title: 'Elden Path',
    description:
      'An Elden Ring lore and guide assistant that answers only from the community wiki, still finds Malenia when you type “Melania”, and keeps answering when one of its models goes down.',
    role: 'Solo',
    dates: 'June 2026 to now',
    status: 'Live since December 2026, checked twice a day',
    stack: ['Python', 'FastAPI', 'Qdrant', 'bge + ONNX Runtime', 'Gemini', 'Postgres', 'Next.js', 'Oracle Cloud', 'Vercel'],
    links: [
      { label: 'Demo', href: 'https://eldenpath.seifdouida.me' },
      { label: 'Code', href: 'https://github.com/Seif-Douida/Elden-Lore' },
    ],
    highlights: [
      { value: '$0', label: 'a month to run, on free tiers', proof: 'ep-cost' },
      { value: '67 of 67', label: 'evaluation questions answered, first word in 2.2 s (median)', proof: 'ep-eval' },
      { value: '43 of 44', label: 'labelled questions with a passage from the right wiki page in the top 5', proof: 'ep-eval' },
      { value: '449', label: 'tests passing in CI', proof: 'ep-tests' },
    ],
  },
} satisfies Record<string, CaseStudyMeta>;
