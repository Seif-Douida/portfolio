import { ChartFigure } from './ChartFigure';
import { ChartPoint } from './ChartPoint';

// Elden Path's two evaluation runs on the same 67 questions (Elden-Lore@f6adef5,
// backend/eval/runs/20261201-1501_baseline and 20261202-1301_m3c, summary.json). One panel per
// measure, each on its own scale: a lollipop from zero to the value. The before run's times cover
// only the 19 questions it answered.
const runs = [
  { id: 'before', name: 'Before: Gemma first', chosen: false },
  { id: 'after', name: 'After: Flash-Lite first, with fallbacks', chosen: true },
] as const;

type Panel = {
  title: string;
  max: number;
  ticks: number[];
  unit: (v: number) => string;
  values: Record<(typeof runs)[number]['id'], { value: number; label: string; detail: string }>;
};

const seconds = (v: number) => `${v} s`;

const panels: Panel[] = [
  {
    title: 'Questions answered',
    max: 100,
    ticks: [0, 50, 100],
    unit: (v) => `${v}%`,
    values: {
      before: { value: 28, label: '19 of 67', detail: '28% of the questions answered' },
      after: { value: 100, label: '67 of 67', detail: 'every question answered' },
    },
  },
  {
    title: 'First word, median',
    max: 25,
    ticks: [0, 10, 20],
    unit: seconds,
    values: {
      before: { value: 21.5, label: '21.5 s', detail: '95th percentile 331.5 s' },
      after: { value: 2.2, label: '2.2 s', detail: '95th percentile 3.2 s' },
    },
  },
  {
    title: 'Full answer, median',
    max: 35,
    ticks: [0, 10, 20, 30],
    unit: seconds,
    values: {
      before: { value: 32.8, label: '32.8 s', detail: '95th percentile 332.8 s' },
      after: { value: 3.0, label: '3.0 s', detail: '95th percentile 4.9 s' },
    },
  },
];

const pct = (v: number, p: Panel) => `${(v / p.max) * 100}%`;

function LollipopPanel({ panel }: { panel: Panel }) {
  return (
    <div className="min-w-0">
      <p className="text-[14px] text-ivory">{panel.title}</p>
      <div className="mt-3 flex flex-col gap-1">
        {runs.map((r) => {
          const v = panel.values[r.id];
          return (
            <div key={r.id} className="flex flex-col gap-1">
              <span className="text-[13px] text-parchment">{r.id === 'before' ? 'Before' : 'After'}</span>
              <div className="relative h-8 mr-14">
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 left-0 h-0.5 -translate-y-1/2 rounded-full ${r.chosen ? 'bg-crimson-bright' : 'chart-muted-bg'}`}
                  style={{ width: pct(v.value, panel) }}
                />
                <ChartPoint
                  left={pct(v.value, panel)}
                  top="50%"
                  chosen={r.chosen}
                  label={r.name}
                  lines={[`${panel.title}: ${v.label}`, v.detail]}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 ml-4 -translate-y-1/2 text-[13px] whitespace-nowrap text-ivory tabular-nums"
                  style={{ left: pct(v.value, panel) }}
                >
                  {v.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <div aria-hidden="true" className="relative mt-2 mr-14 h-5 border-t border-border text-[12px] text-parchment tabular-nums">
        {panel.ticks.map((t, i) => (
          <span
            key={t}
            className={`absolute top-1 ${i === 0 ? '' : t === panel.max ? '-translate-x-full' : '-translate-x-1/2'}`}
            style={{ left: pct(t, panel) }}
          >
            {panel.unit(t)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AnsweredChart({ children }: { children: React.ReactNode }) {
  return (
    <ChartFigure
      id="answered"
      title="Every question answered, about ten times faster"
      legend={runs.map((r) => ({ label: r.name, chosen: r.chosen })).reverse()}
      table={{
        head: ['On the 67 questions', 'Before: Gemma first', 'After: Flash-Lite first, with fallbacks'],
        rows: [
          ['Questions answered', '19 of 67 (28%)', '67 of 67 (100%)'],
          ['First word, median / 95th percentile', '21.5 s / 331.5 s', '2.2 s / 3.2 s'],
          ['Full answer, median / 95th percentile', '32.8 s / 332.8 s', '3.0 s / 4.9 s'],
          ['Router, median', '3.9 s', '1.4 s'],
          ['Questions that needed a fallback model', 'not recorded', '1 of 67'],
        ],
      }}
      caption={children}
    >
      {/* The summary for screen readers sits apart from the plot, whose points stay focusable. */}
      <span
        role="img"
        className="sr-only"
        aria-label="Before the rebuild, Elden Path answered 19 of 67 evaluation questions, with a median of 21.5 seconds to the first word and 32.8 seconds to the full answer. After it, it answered all 67, with medians of 2.2 seconds and 3.0 seconds."
      />
      <div className="mt-6 grid grid-cols-1 gap-8 min-[760px]:grid-cols-[repeat(3,minmax(0,1fr))] min-[760px]:gap-8">
        {panels.map((p) => (
          <LollipopPanel key={p.title} panel={p} />
        ))}
      </div>
    </ChartFigure>
  );
}
