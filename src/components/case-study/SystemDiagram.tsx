'use client';

import { useState } from 'react';

// A case study's system diagram, redrawn from the project's README in the site's style. "All"
// shows every part; each step lights the parts it touches and dims the rest. Two layouts share the
// data: wide for desktop, tall for phones. Without JavaScript the full diagram shows and the step
// buttons do nothing. Each project's parts, steps and layouts live in content/case-studies/diagrams/.

export type Side = 'l' | 'r' | 't' | 'b';
export type Box = { x: number; y: number; w: number; h: number };
// An edge: [source side, offset along it, target side, offset along it, lane]. A lane is set only
// for same-side routes (left to left, right to right): the x of the vertical trunk in the margin.
export type Route = [Side, number, Side, number, number?];
export type Layout = { viewBox: string; nodes: Record<string, Box>; edges: Record<string, Route> };

export type DiagramSpec = {
  /** Each part: its name and a short line under it. */
  nodes: Record<string, readonly [string, string]>;
  /** Each arrow: from one part to another. */
  edges: Record<string, readonly [string, string]>;
  steps: { name: string; caption: string; edges: string[] }[];
  wide: Layout;
  tall: Layout;
  /** What the whole diagram shows, for screen readers. */
  summary: string;
  /** The caption under "All". */
  allCaption: string;
  /** The step buttons' group name, e.g. "Follow one night’s run". */
  groupLabel: string;
};

const DIR: Record<Side, [number, number]> = { l: [-1, 0], r: [1, 0], t: [0, -1], b: [0, 1] };

function anchor(b: Box, side: Side, offset: number): [number, number] {
  if (side === 'l') return [b.x, b.y + b.h / 2 + offset];
  if (side === 'r') return [b.x + b.w, b.y + b.h / 2 + offset];
  if (side === 't') return [b.x + b.w / 2 + offset, b.y];
  return [b.x + b.w / 2 + offset, b.y + b.h];
}

function edgePath(spec: DiagramSpec, layout: Layout, id: string): string {
  const [from, to] = spec.edges[id];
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

function Diagram({
  spec,
  layout,
  name,
  step,
}: {
  spec: DiagramSpec;
  layout: Layout;
  name: 'wide' | 'tall';
  step: number | null;
}) {
  const lit = new Set<string>(step === null ? [] : spec.steps[step].edges);
  const litNodes = new Set<string>([...lit].flatMap((e) => [...spec.edges[e]]));
  const dimmed = step !== null;

  return (
    <svg
      data-layout={name}
      viewBox={layout.viewBox}
      role="img"
      aria-label={spec.summary}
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
      {Object.keys(spec.edges).map((id) => {
        const on = lit.has(id);
        return (
          <path
            key={id}
            data-edge={id}
            {...(dimmed && !on ? { 'data-dim': '' } : {})}
            d={edgePath(spec, layout, id)}
            className={`diagram-edge ${on ? 'diagram-edge-on' : ''}`}
            markerEnd={`url(#arrow-${name}-${on ? 'on' : 'base'})`}
          />
        );
      })}
      {Object.keys(spec.nodes).map((id) => {
        const b = layout.nodes[id];
        const on = litNodes.has(id);
        const [title, sub] = spec.nodes[id];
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

export function SystemDiagram({ diagram }: { diagram: DiagramSpec }) {
  const [step, setStep] = useState<number | null>(null);
  const options = [{ label: 'All', value: null }, ...diagram.steps.map((s, i) => ({ label: `${i + 1} ${s.name}`, value: i }))];

  return (
    <figure data-diagram="" className="card reveal mt-10 mb-2 p-5 min-[600px]:p-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label={diagram.groupLabel}>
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
        <Diagram spec={diagram} layout={diagram.wide} name="wide" step={step} />
        <Diagram spec={diagram} layout={diagram.tall} name="tall" step={step} />
      </div>
      <figcaption data-caption="" aria-live="polite" className="mt-5 min-h-[3.2em] max-w-[720px] text-[15px] leading-[1.6] text-ivory">
        {step === null ? diagram.allCaption : `${step + 1}. ${diagram.steps[step].name}. ${diagram.steps[step].caption}`}
      </figcaption>
    </figure>
  );
}
