import { ChartFigure } from './ChartFigure';
import { ChartPoint } from './ChartPoint';

// Elden Path's routing and retrieval, scored only on the questions each run routed
// (Elden-Lore@f6adef5, the two runs' summary.json, "when_routed"). The before run routed far fewer
// questions, so its counts are small. The axis starts at 80%: these are dots, not bars, so no
// length is read from zero.
const measures = [
  { name: 'Intent right', before: [22, 23], after: [59, 62] },
  { name: 'Entity right', before: [13, 14], after: [41, 44] },
  { name: 'Right page first', before: [13, 14], after: [40, 44] },
  { name: 'Right page in the top 5', before: [13, 14], after: [43, 44] },
] as const;

const MIN = 80;
const MAX = 100;
const ticks = [80, 85, 90, 95, 100];
const share = ([k, n]: readonly [number, number]) => (k / n) * 100;
const pct = (v: number) => `${((v - MIN) / (MAX - MIN)) * 100}%`;
const fmt = (c: readonly [number, number]) => `${c[0]} of ${c[1]} (${Math.round(share(c))}%)`;

export function RoutedChart({ children }: { children: React.ReactNode }) {
  return (
    <ChartFigure
      id="routed"
      title="Where the old setup answered, it was already about as accurate"
      legend={[
        { label: 'After (44 to 62 questions)', chosen: true },
        { label: 'Before (14 to 23 questions)', chosen: false },
      ]}
      table={{
        head: ['On the questions each run routed', 'Before', 'After'],
        rows: measures.map((m) => [m.name, fmt(m.before), fmt(m.after)]),
      }}
      caption={children}
    >
      <span
        role="img"
        className="sr-only"
        aria-label="On the questions each run routed, the two setups scored about the same. Intent right: 96% before, 95% after. Entity right: 93% both. Right page first: 93% before, 91% after. Right page in the top 5: 93% before, 98% after."
      />
      <div className="mt-6 flex flex-col gap-5">
        {measures.map((m) => (
          <div key={m.name} className="grid grid-cols-1 gap-1 min-[700px]:grid-cols-[180px_minmax(0,1fr)_150px] min-[700px]:items-center min-[700px]:gap-4">
            <span className="text-[14px] text-ivory">{m.name}</span>
            <div className="relative h-10">
              <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-border" />
              {/* Before sits a little above the line, after a little below, so equal scores stay apart. */}
              <ChartPoint left={pct(share(m.before))} top="30%" chosen={false} label={`Before: ${m.name}`} lines={[fmt(m.before)]} />
              <ChartPoint left={pct(share(m.after))} top="70%" chosen label={`After: ${m.name}`} lines={[fmt(m.after)]} />
            </div>
            <span className="text-[13px] text-parchment tabular-nums">
              {Math.round(share(m.before))}% before, <span className="text-ivory">{Math.round(share(m.after))}% after</span>
            </span>
          </div>
        ))}
        <div className="grid grid-cols-1 min-[700px]:grid-cols-[180px_minmax(0,1fr)_150px] min-[700px]:gap-4">
          <span className="hidden min-[700px]:block" />
          <div aria-hidden="true" className="relative h-5 border-t border-border text-[12px] text-parchment tabular-nums">
            {ticks.map((t, i) => (
              <span
                key={t}
                className={`absolute top-1 ${i === 0 ? '' : i === ticks.length - 1 ? '-translate-x-full' : '-translate-x-1/2'}`}
                style={{ left: pct(t) }}
              >
                {t}%
              </span>
            ))}
          </div>
        </div>
      </div>
    </ChartFigure>
  );
}
