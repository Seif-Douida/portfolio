import type { DiagramSpec, Layout } from '@/components/case-study/SystemDiagram';

// PatchPulse's architecture, from the README's diagram (patch@36a39fe, "How it fits together").
const nodes = {
  steam: ['Steam', 'reviews, notes, prices'],
  job: ['Scheduled job', 'every other night'],
  sql: ['Azure SQL', 'data and reports'],
  qdrant: ['Qdrant', 'review search'],
  gemini: ['Gemini', 'reports and answers'],
  gemma: ['Gemma 4 31B', 'labels and judging'],
  langfuse: ['Langfuse', 'traces'],
  github: ['GitHub', 'data, alerts, CI/CD'],
  dashboard: ['Dashboard', 'static Next.js'],
  api: ['Ask API', 'FastAPI'],
  retrain: ['Retrain job', 'on drift'],
  mlflow: ['MLflow', 'model registry'],
} as const;

const edges = {
  'steam-job': ['steam', 'job'],
  'job-sql': ['job', 'sql'],
  'job-qdrant': ['job', 'qdrant'],
  'job-gemini': ['job', 'gemini'],
  'job-gemma': ['job', 'gemma'],
  'job-langfuse': ['job', 'langfuse'],
  'job-github': ['job', 'github'],
  'github-dashboard': ['github', 'dashboard'],
  'github-api': ['github', 'api'],
  'dashboard-api': ['dashboard', 'api'],
  'api-qdrant': ['api', 'qdrant'],
  'api-gemini': ['api', 'gemini'],
  'api-langfuse': ['api', 'langfuse'],
  'github-retrain': ['github', 'retrain'],
  'retrain-sql': ['retrain', 'sql'],
  'retrain-mlflow': ['retrain', 'mlflow'],
} as const satisfies Record<string, readonly [keyof typeof nodes, keyof typeof nodes]>;

type NodeId = keyof typeof nodes;
type EdgeId = keyof typeof edges;
type Typed = Layout & { nodes: Record<NodeId, Layout['nodes'][string]>; edges: Record<EdgeId, Layout['edges'][string]> };

const C = { x: 430, w: 160 };
const D = { x: 660, w: 150 };
const H = 52;
const row = (i: number) => 4 + i * 76;

const wide: Typed = {
  viewBox: '-12 -8 836 456',
  nodes: {
    steam: { x: 0, y: row(2), w: 140, h: H },
    job: { x: 210, y: row(2), w: 150, h: H },
    mlflow: { x: 0, y: row(4), w: 140, h: H },
    retrain: { x: 210, y: row(4), w: 150, h: H },
    github: { ...C, y: row(0), h: H },
    sql: { ...C, y: row(1), h: H },
    qdrant: { ...C, y: row(2), h: H },
    gemini: { ...C, y: row(3), h: H },
    gemma: { ...C, y: row(4), h: H },
    langfuse: { ...C, y: row(5), h: H },
    dashboard: { ...D, y: row(0), h: H },
    api: { ...D, y: row(2), h: H },
  },
  edges: {
    'steam-job': ['r', 0, 'l', 0],
    'job-sql': ['r', -6, 'l', 0],
    'job-qdrant': ['r', 0, 'l', 0],
    'job-gemini': ['r', 6, 'l', 0],
    'job-gemma': ['r', 10, 'l', 0],
    'job-langfuse': ['r', 14, 'l', 0],
    'job-github': ['r', -10, 'l', -10],
    'github-dashboard': ['r', -6, 'l', -6],
    'github-api': ['r', 10, 'l', -14],
    'dashboard-api': ['b', 0, 't', 0],
    'api-qdrant': ['l', 4, 'r', 4],
    'api-gemini': ['l', 12, 'r', 0],
    'api-langfuse': ['l', 18, 'r', 0],
    'github-retrain': ['l', 10, 'r', -8],
    'retrain-sql': ['r', 8, 'l', 10],
    'retrain-mlflow': ['l', 0, 'r', 0],
  },
};

// Phones: one column of flow down the middle, two columns of parts, and the side routes running as
// trunks in the margins (left lanes at -12 and -24, right lanes at 352, 364 and 376).
const L = { x: 0, w: 150 };
const R = { x: 190, w: 150 };
const trow = (i: number) => 176 + i * 80;

const tall: Typed = {
  viewBox: '-32 -4 416 590',
  nodes: {
    steam: { x: 75, y: 0, w: 190, h: 50 },
    job: { x: 75, y: 86, w: 190, h: 50 },
    qdrant: { ...L, y: trow(0), h: 50 },
    sql: { ...R, y: trow(0), h: 50 },
    gemini: { ...L, y: trow(1), h: 50 },
    gemma: { ...R, y: trow(1), h: 50 },
    langfuse: { ...L, y: trow(2), h: 50 },
    github: { ...R, y: trow(2), h: 50 },
    api: { ...L, y: trow(3), h: 50 },
    dashboard: { ...R, y: trow(3), h: 50 },
    mlflow: { ...L, y: trow(4), h: 50 },
    retrain: { ...R, y: trow(4), h: 50 },
  },
  edges: {
    'steam-job': ['b', 0, 't', 0],
    'job-qdrant': ['l', 0, 'l', -8, -12],
    'job-gemini': ['l', 0, 'l', -8, -12],
    'job-langfuse': ['l', 0, 'l', -8, -12],
    'job-sql': ['r', 0, 'r', -8, 352],
    'job-gemma': ['r', 0, 'r', -8, 352],
    'job-github': ['r', 0, 'r', -8, 352],
    'github-dashboard': ['b', 30, 't', 30],
    'github-api': ['b', -40, 't', 30],
    'dashboard-api': ['l', 0, 'r', 0],
    'api-qdrant': ['l', 0, 'l', 8, -24],
    'api-gemini': ['l', 0, 'l', 8, -24],
    'api-langfuse': ['l', 0, 'l', 8, -24],
    'github-retrain': ['r', 6, 'r', -8, 364],
    'retrain-sql': ['r', 8, 'r', 8, 376],
    'retrain-mlflow': ['l', 0, 'r', 0],
  },
};

const steps: { name: string; caption: string; edges: EdgeId[] }[] = [
  {
    name: 'Fetch',
    caption: 'Every other night, a scheduled job on Azure fetches new reviews, patch notes and prices from Steam.',
    edges: ['steam-job'],
  },
  {
    name: 'Store',
    caption:
      'It writes reviews, tags, estimates and reports to Azure SQL, and indexes the reviews in Qdrant so answers can cite them. A small model inside the job tags each review.',
    edges: ['job-sql', 'job-qdrant'],
  },
  {
    name: 'Explain',
    caption:
      'For each patch, fixed rules weigh the five causes. Gemini writes the report’s prose, a verifier re-derives every number in it, and Langfuse keeps a trace of every model call.',
    edges: ['job-gemini', 'job-langfuse'],
  },
  {
    name: 'Publish',
    caption:
      'The night’s results go to GitHub, which rebuilds the static dashboard and ships the Ask API its data bundle. A visitor never wakes the database.',
    edges: ['job-github', 'github-dashboard', 'github-api'],
  },
  {
    name: 'Answer',
    caption:
      'A question typed into Ask goes from the dashboard to the Ask API, which finds the reviews in Qdrant and has Gemini draft an answer, checked the same way.',
    edges: ['dashboard-api', 'api-qdrant', 'api-gemini', 'api-langfuse'],
  },
  {
    name: 'Watch',
    caption:
      'Gemma labels a sample of new reviews and judges the reports. Drift or a failed check opens a GitHub issue; drift starts the retrain job, which logs models to MLflow and proposes a better one as a pull request.',
    edges: ['job-gemma', 'job-github', 'github-retrain', 'retrain-sql', 'retrain-mlflow'],
  },
];

export const patchpulseDiagram: DiagramSpec = {
  nodes,
  edges,
  steps,
  wide,
  tall,
  summary:
    'PatchPulse system diagram. Steam feeds a scheduled job on Azure. The job writes to Azure SQL and Qdrant, calls Gemini for reports and Gemma 4 31B for labels and judging, traces to Langfuse, and publishes to GitHub. GitHub rebuilds the static dashboard and ships the Ask API, which answers from Qdrant and Gemini. Drift alerts on GitHub start a retrain job that logs models to MLflow.',
  allCaption: 'One run, end to end. Pick a step to follow it.',
  groupLabel: 'Follow one night’s run',
};
