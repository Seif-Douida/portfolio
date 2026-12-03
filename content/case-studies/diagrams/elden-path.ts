import type { DiagramSpec, Layout } from '@/components/case-study/SystemDiagram';

// Elden Path's architecture, from Seif's case-study draft (a flowchart of the system) checked
// against the Elden-Lore repo at f6adef5: README "How it works" and "The LLM tier chain",
// deploy/README.md, data_pipeline/chunker.py and the watcher workflows.
const nodes = {
  wiki: ['Fextralife wiki', 'lore and guides'],
  pipeline: ['Offline pipeline', 'scrape, chunk, embed'],
  qdrant: ['Qdrant', 'passages and fields'],
  visitor: ['Visitor', 'a browser'],
  site: ['Next.js site', 'on Vercel'],
  api: ['API', 'FastAPI, Oracle VM'],
  router: ['Router', 'intent and names'],
  gen: ['Gemini', 'answers, fallbacks'],
  postgres: ['Postgres', 'chats and budget'],
  actions: ['GitHub Actions', 'uptime, canary'],
  issues: ['GitHub issues', 'alerts'],
} as const;

const edges = {
  'wiki-pipeline': ['wiki', 'pipeline'],
  'pipeline-qdrant': ['pipeline', 'qdrant'],
  'visitor-site': ['visitor', 'site'],
  'site-api': ['site', 'api'],
  'api-postgres': ['api', 'postgres'],
  'api-router': ['api', 'router'],
  'api-qdrant': ['api', 'qdrant'],
  'api-gen': ['api', 'gen'],
  'actions-api': ['actions', 'api'],
  'actions-issues': ['actions', 'issues'],
} as const satisfies Record<string, readonly [keyof typeof nodes, keyof typeof nodes]>;

type NodeId = keyof typeof nodes;
type EdgeId = keyof typeof edges;
type Typed = Layout & { nodes: Record<NodeId, Layout['nodes'][string]>; edges: Record<EdgeId, Layout['edges'][string]> };

// Desktop: the corpus along the top, a question along the middle, the models and Postgres to the
// right of the API, the watchers below it.
const H = 52;
const row = (i: number) => 4 + i * 76;

const wide: Typed = {
  viewBox: '-12 -8 844 380',
  nodes: {
    wiki: { x: 0, y: row(0), w: 140, h: H },
    pipeline: { x: 200, y: row(0), w: 170, h: H },
    qdrant: { x: 430, y: row(0), w: 160, h: H },
    visitor: { x: 0, y: row(2), w: 140, h: H },
    site: { x: 200, y: row(2), w: 170, h: H },
    api: { x: 430, y: row(2), w: 160, h: H },
    router: { x: 660, y: row(1), w: 160, h: H },
    gen: { x: 660, y: row(2), w: 160, h: H },
    postgres: { x: 660, y: row(3), w: 160, h: H },
    actions: { x: 430, y: row(4), w: 160, h: H },
    issues: { x: 660, y: row(4), w: 160, h: H },
  },
  edges: {
    'wiki-pipeline': ['r', 0, 'l', 0],
    'pipeline-qdrant': ['r', 0, 'l', 0],
    'visitor-site': ['r', 0, 'l', 0],
    'site-api': ['r', 0, 'l', 0],
    'api-router': ['r', -12, 'l', 0],
    'api-gen': ['r', 0, 'l', 0],
    'api-postgres': ['r', 12, 'l', 0],
    'api-qdrant': ['t', 0, 'b', 0],
    'actions-api': ['t', 0, 'b', 0],
    'actions-issues': ['r', 0, 'l', 0],
  },
};

// Phones: two columns, with the two long routes running as trunks in the right margin (lanes at
// 352 and 364).
const L = { x: 0, w: 150 };
const R = { x: 190, w: 150 };
const trow = (i: number) => i * 80;

const tall: Typed = {
  viewBox: '-16 -4 396 462',
  nodes: {
    wiki: { ...L, y: trow(0), h: 50 },
    pipeline: { ...R, y: trow(0), h: 50 },
    visitor: { ...L, y: trow(1), h: 50 },
    qdrant: { ...R, y: trow(1), h: 50 },
    site: { ...L, y: trow(2), h: 50 },
    api: { ...R, y: trow(2), h: 50 },
    router: { ...L, y: trow(3), h: 50 },
    gen: { ...R, y: trow(3), h: 50 },
    postgres: { ...R, y: trow(4), h: 50 },
    issues: { ...L, y: trow(5), h: 50 },
    actions: { ...R, y: trow(5), h: 50 },
  },
  edges: {
    'wiki-pipeline': ['r', 0, 'l', 0],
    'pipeline-qdrant': ['b', 0, 't', 0],
    'visitor-site': ['b', 0, 't', 0],
    'site-api': ['r', 0, 'l', 0],
    'api-qdrant': ['t', 0, 'b', 0],
    'api-router': ['b', -45, 't', 30],
    'api-gen': ['b', 20, 't', 20],
    'api-postgres': ['r', 8, 'r', 0, 352],
    'actions-api': ['r', 0, 'r', -8, 364],
    'actions-issues': ['l', 0, 'r', 0],
  },
};

const steps: { name: string; caption: string; edges: EdgeId[] }[] = [
  {
    name: 'Read',
    caption:
      'Offline, a pipeline walks the wiki, splits each page by section into passages of about 350 tokens, keeps stat cards as structured fields, and embeds the passages on my GPU into Qdrant.',
    edges: ['wiki-pipeline', 'pipeline-qdrant'],
  },
  {
    name: 'Ask',
    caption:
      'A question goes from the site on Vercel to the API on an Oracle Cloud VM. The API checks the per-IP limits and the daily budget in Postgres, where the chat is kept.',
    edges: ['visitor-site', 'site-api', 'api-postgres'],
  },
  {
    name: 'Understand',
    caption:
      'A first model call returns the intent, the names (typos kept) and a standalone question. A fuzzy and phonetic matcher maps each name to a wiki entity; when several fit, Gemini Decision 1 picks one by number.',
    edges: ['api-router'],
  },
  {
    name: 'Find',
    caption:
      'Vector search in Qdrant, narrowed by entity, category and stat filters. Counting and ranking questions skip it and use the stored fields, so a count is exact.',
    edges: ['api-qdrant'],
  },
  {
    name: 'Answer',
    caption:
      'Gemini streams the answer from those passages only, back through the site, with its sources. A model that fails is skipped for the next one in the list, before the first word.',
    edges: ['api-gen', 'site-api'],
  },
  {
    name: 'Watch',
    caption:
      'GitHub Actions checks the API twice a day, including whether Google retired a model it uses, and asks three real questions daily. Each check opens an issue when something breaks and closes it when it recovers.',
    edges: ['actions-api', 'actions-issues'],
  },
];

export const eldenPathDiagram: DiagramSpec = {
  nodes,
  edges,
  steps,
  wide,
  tall,
  summary:
    'Elden Path system diagram. Offline, a pipeline turns the Fextralife wiki into passages in Qdrant. A visitor’s question goes from the Next.js site on Vercel to a FastAPI API on an Oracle Cloud VM, which keeps chats and the daily budget in Postgres, asks a Gemini router what the question means, searches Qdrant, and streams Gemini’s answer back. GitHub Actions checks the API and opens GitHub issues when something breaks.',
  allCaption: 'One question end to end, and the corpus it reads. Pick a step to follow it.',
  groupLabel: 'Follow one question',
};
