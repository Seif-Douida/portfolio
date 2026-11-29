'use client';

import { useState } from 'react';

// PatchPulse's architecture, from the README's diagram (patch@36a39fe, "How it fits together"),
// redrawn in the site's style. "All" shows every part; each step lights the parts one night's run
// touches and dims the rest. Two layouts share the data: wide for desktop, tall for phones.
// Without JavaScript the full diagram shows and the step buttons do nothing.

type Side = 'l' | 'r' | 't' | 'b';
type Box = { x: number; y: number; w: number; h: number };
// An edge: [source side, offset along it, target side, offset along it, lane]. A lane is set only
// for same-side routes (left to left, right to right): the x of the vertical trunk in the margin.
type Route = [Side, number, Side, number, number?];
type Layout = { viewBox: string; nodes: Record<NodeId, Box>; edges: Record<EdgeId, Route> };

const NODES = {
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
type NodeId = keyof typeof NODES;

const EDGES = {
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
} as const satisfies Record<string, readonly [NodeId, NodeId]>;
type EdgeId = keyof typeof EDGES;

const STEPS: { name: string; caption: string; edges: EdgeId[] }[] = [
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

const ALL_CAPTION = 'One run, end to end. Pick a step to follow it.';

const C = { x: 430, w: 160 };
const D = { x: 660, w: 150 };
const H = 52;
const row = (i: number) => 4 + i * 76;

const WIDE: Layout = {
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

const TALL: Layout = {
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

const DIR: Record<Side, [number, number]> = { l: [-1, 0], r: [1, 0], t: [0, -1], b: [0, 1] };

function anchor(b: Box, side: Side, offset: number): [number, number] {
  if (side === 'l') return [b.x, b.y + b.h / 2 + offset];
  if (side === 'r') return [b.x + b.w, b.y + b.h / 2 + offset];
  if (side === 't') return [b.x + b.w / 2 + offset, b.y];
  return [b.x + b.w / 2 + offset, b.y + b.h];
}

function edgePath(layout: Layout, id: EdgeId): string {
  const [from, to] = EDGES[id];
  const [s1, o1, s2, o2, lane] = layout.edges[id];
  const [x1, y1] = anchor(layout.nodes[from], s1, o1);
  const [x2, y2] = anchor(layout.nodes[to], s2, o2);
  if (lane !== undefined) {
    // Out to the lane, along it, and back in, with 8-unit rounded corners.
    const r = 8;
    const out = Math.sign(lane - x1);
    const back = Math.sign(x2 - lane);
    const v = Math.sign(y2 - y1) || 1;
    return [
      `M${x1},${y1}`,
      `H${lane - out * r}`,
      `Q${lane},${y1} ${lane},${y1 + v * r}`,
      `V${y2 - v * r}`,
      `Q${lane},${y2} ${lane + back * r},${y2}`,
      `H${x2}`,
    ].join(' ');
  }
  const k = Math.max(22, Math.min(70, Math.hypot(x2 - x1, y2 - y1) * 0.4));
  const [d1x, d1y] = DIR[s1];
  const [d2x, d2y] = DIR[s2];
  return `M${x1},${y1} C${x1 + d1x * k},${y1 + d1y * k} ${x2 + d2x * k},${y2 + d2y * k} ${x2},${y2}`;
}

const SUMMARY =
  'PatchPulse system diagram. Steam feeds a scheduled job on Azure. The job writes to Azure SQL and Qdrant, calls Gemini for reports and Gemma 4 31B for labels and judging, traces to Langfuse, and publishes to GitHub. GitHub rebuilds the static dashboard and ships the Ask API, which answers from Qdrant and Gemini. Drift alerts on GitHub start a retrain job that logs models to MLflow.';

function Diagram({ layout, name, step }: { layout: Layout; name: 'wide' | 'tall'; step: number | null }) {
  const lit = new Set<EdgeId>(step === null ? [] : STEPS[step].edges);
  const litNodes = new Set<NodeId>([...lit].flatMap((e) => [...EDGES[e]]));
  const dimmed = step !== null;

  return (
    <svg
      data-layout={name}
      viewBox={layout.viewBox}
      role="img"
      aria-label={SUMMARY}
      className={`diagram w-full ${name === 'wide' ? 'hidden min-[760px]:block' : 'block min-[760px]:hidden'}`}
    >
      <defs>
        {(['on', 'base'] as const).map((state) => (
          <marker
            key={state}
            id={`arrow-${name}-${state}`}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L8,4 L0,8 z" className={state === 'on' ? 'diagram-arrow-on' : 'diagram-arrow'} />
          </marker>
        ))}
      </defs>
      {(Object.keys(EDGES) as EdgeId[]).map((id) => {
        const on = lit.has(id);
        return (
          <path
            key={id}
            data-edge={id}
            {...(dimmed && !on ? { 'data-dim': '' } : {})}
            d={edgePath(layout, id)}
            className={`diagram-edge ${on ? 'diagram-edge-on' : ''}`}
            markerEnd={`url(#arrow-${name}-${on ? 'on' : 'base'})`}
          />
        );
      })}
      {(Object.keys(NODES) as NodeId[]).map((id) => {
        const b = layout.nodes[id];
        const on = litNodes.has(id);
        const [title, sub] = NODES[id];
        return (
          <g key={id} data-node={id} {...(dimmed && !on ? { 'data-dim': '' } : {})} className="diagram-node">
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} className={on ? 'diagram-box-on' : 'diagram-box'} />
            <text x={b.x + 12} y={b.y + 21} className="diagram-title">
              {title}
            </text>
            <text x={b.x + 12} y={b.y + 39} className="diagram-sub">
              {sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function SystemDiagram() {
  const [step, setStep] = useState<number | null>(null);
  const options = [{ label: 'All', value: null }, ...STEPS.map((s, i) => ({ label: `${i + 1} ${s.name}`, value: i }))];

  return (
    <figure data-diagram="" className="card reveal mt-10 mb-2 p-5 min-[600px]:p-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Follow one night’s run">
        {options.map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={step === o.value}
            onClick={() => setStep(o.value)}
            className={`min-h-10 cursor-pointer rounded-control border px-3.5 text-[14px] transition-colors ${
              step === o.value ? 'border-crimson bg-crimson text-ivory' : 'border-border text-parchment hover:border-crimson hover:text-ivory'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div className="mt-6">
        <Diagram layout={WIDE} name="wide" step={step} />
        <Diagram layout={TALL} name="tall" step={step} />
      </div>
      <figcaption data-caption="" aria-live="polite" className="mt-5 min-h-[3.2em] max-w-[720px] text-[15px] leading-[1.6] text-ivory">
        {step === null ? ALL_CAPTION : `${step + 1}. ${STEPS[step].name}. ${STEPS[step].caption}`}
      </figcaption>
    </figure>
  );
}
