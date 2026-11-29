import { ChartFigure } from './ChartFigure';
import { ChartPoint } from './ChartPoint';

// PatchPulse's causal benchmark (reports/causal/benchmark.md at 36a39fe): both methods against the
// rule fixed before the first run. Coverage had to land between 85% and 95%; false alarms at no
// effect had to stay at 10% or under. Both passed, and the lower error picked synthetic control.
const methods = [
  { name: 'Synthetic control', coverage: 91, falseAlarms: 7, rmse: '3.12', chosen: true },
  { name: 'Interrupted time series', coverage: 93, falseAlarms: 7, rmse: '3.35', chosen: false },
];

type Panel = {
  title: string;
  min: number;
  max: number;
  ticks: number[];
  pass: [number, number];
  passLabel: string;
  value: (m: (typeof methods)[number]) => number;
};

const panels: Panel[] = [
  {
    title: 'Caught the true effect',
    min: 70,
    max: 100,
    ticks: [70, 80, 90, 100],
    pass: [85, 95],
    passLabel: 'Pass: 85% to 95%',
    value: (m) => m.coverage,
  },
  {
    title: 'False alarms when there was no effect',
    min: 0,
    max: 20,
    ticks: [0, 5, 10, 15, 20],
    pass: [0, 10],
    passLabel: 'Pass: 10% or less',
    value: (m) => m.falseAlarms,
  },
];

const pct = (v: number, p: Panel) => `${((v - p.min) / (p.max - p.min)) * 100}%`;

function DotPanel({ panel }: { panel: Panel }) {
  return (
    <div className="min-w-0">
      <p className="text-[14px] text-ivory">{panel.title}</p>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-y-1">
        {methods.map((m) => (
          <div key={m.name} className="flex flex-col gap-1">
            <span className="text-[13px] text-parchment">{m.name}</span>
            <div className="relative h-8">
              {/* The pass region, then the track, then the dot. */}
              <span
                aria-hidden="true"
                className="chart-pass absolute inset-y-0"
                style={{ left: pct(panel.pass[0], panel), width: `calc(${pct(panel.pass[1], panel)} - ${pct(panel.pass[0], panel)})` }}
              />
              <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-border" />
              <ChartPoint
                left={pct(panel.value(m), panel)}
                top="50%"
                chosen={m.chosen}
                label={m.name}
                lines={[`${panel.value(m)}%`, panel.title.toLowerCase()]}
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 ml-4 -translate-y-1/2 text-[13px] text-ivory tabular-nums"
                style={{ left: pct(panel.value(m), panel) }}
              >
                {panel.value(m)}%
              </span>
            </div>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="relative mt-2 h-5 border-t border-border text-[12px] text-parchment tabular-nums">
        {panel.ticks.map((t, i) => (
          <span
            key={t}
            className={`absolute top-1 ${i === 0 ? '' : i === panel.ticks.length - 1 ? '-translate-x-full' : '-translate-x-1/2'}`}
            style={{ left: pct(t, panel) }}
          >
            {t}%
          </span>
        ))}
      </div>
      <p className="mt-2 flex items-center gap-2 text-[12px] text-parchment">
        <span aria-hidden="true" className="chart-pass block h-3 w-5" />
        {panel.passLabel}
      </p>
    </div>
  );
}

export function CoverageChart({ children }: { children: React.ReactNode }) {
  return (
    <ChartFigure
      id="coverage"
      title="Both methods passed the rule I set before the first run"
      legend={[
        { label: 'Synthetic control (the default: lower error)', chosen: true },
        { label: 'Interrupted time series', chosen: false },
      ]}
      table={{
        head: ['Method', 'Caught the true effect', 'False alarms at no effect', 'Error (RMSE, points)'],
        rows: methods.map((m) => [m.name, `${m.coverage}%`, `${m.falseAlarms}%`, m.rmse]),
      }}
      caption={children}
    >
      {/* The summary for screen readers sits apart from the plot, whose points stay focusable. */}
      <span
        role="img"
        className="sr-only"
        aria-label="Synthetic control's 90% intervals caught the true effect in 91% of trials, interrupted time series' in 93%; both inside the 85% to 95% pass band. Both raised false alarms in 7% of trials with no effect, under the 10% limit."
      />
      <div className="mt-6 grid grid-cols-1 gap-8 min-[700px]:grid-cols-[repeat(2,minmax(0,1fr))] min-[700px]:gap-10">
        {panels.map((p) => (
          <DotPanel key={p.title} panel={p} />
        ))}
      </div>
    </ChartFigure>
  );
}
