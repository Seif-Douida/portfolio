import { ChartFigure } from './ChartFigure';
import { ChartPoint } from './ChartPoint';

// PatchPulse's aspect-model evaluation (reports/aspects/phase-2-eval.md at 36a39fe): speed on one
// CPU against macro-F1 on the 450-review test set, with 95% intervals. The rule, fixed first: at
// least 70 reviews a second, then the best score. Speed is on a log scale.
const models = [
  { id: 's0', name: 'TF-IDF + logistic regression (s0)', short: 'TF-IDF (chosen)', speed: 4134.4, f1: 0.614, lo: 0.538, hi: 0.676, chosen: true, dodge: 0 },
  { id: 's1a', name: 'Fine-tuned transformer (s1a)', short: 's1a', speed: 9.0, f1: 0.634, lo: 0.551, hi: 0.702, chosen: false, dodge: 6 },
  { id: 's1b', name: 'Fine-tuned transformer, e5 (s1b)', short: 'e5 (s1b)', speed: 8.8, f1: 0.657, lo: 0.586, hi: 0.715, chosen: false, dodge: -6 },
];

const X_DECADES = 4; // 1 to 10,000 reviews a second
const Y_MIN = 0.5;
const Y_MAX = 0.75;
const x = (speed: number) => `${(Math.log10(speed) / X_DECADES) * 100}%`;
const y = (f1: number) => `${(1 - (f1 - Y_MIN) / (Y_MAX - Y_MIN)) * 100}%`;
const fmt = (n: number) => n.toLocaleString('en-GB', { maximumFractionDigits: 1 });

export function TaggerChart({ children }: { children: React.ReactNode }) {
  return (
    <ChartFigure
      id="tagger"
      title="Fast enough first, then the best score"
      legend={[
        { label: 'Chosen: TF-IDF with logistic regression', chosen: true },
        { label: 'Fine-tuned transformers', chosen: false },
      ]}
      table={{
        head: ['Model', 'Reviews a second (1 CPU)', 'Macro-F1, test set', '95% interval'],
        rows: models.map((m) => [m.name, fmt(m.speed), m.f1.toFixed(3), `${m.lo.toFixed(3)} to ${m.hi.toFixed(3)}`]),
      }}
      caption={children}
    >
      <span
        role="img"
        className="sr-only"
        aria-label="Speed against score for three review taggers. TF-IDF with logistic regression ran at 4,134 reviews a second with macro-F1 0.614. Two fine-tuned transformers scored 0.634 and 0.657 but ran at about 9 reviews a second, under the 70 a second the rule required."
      />
      <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
        {/* Y axis */}
        <div aria-hidden="true" className="relative w-9 text-right text-[12px] text-parchment tabular-nums">
          {[0.5, 0.55, 0.6, 0.65, 0.7, 0.75].map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: y(t) }}>
              {t.toFixed(2)}
            </span>
          ))}
        </div>
        {/* Plot */}
        <div className="relative h-[280px] min-[700px]:h-[320px]">
          {[0.5, 0.55, 0.6, 0.65, 0.7, 0.75].map((t) => (
            <span key={t} aria-hidden="true" className="absolute inset-x-0 h-px bg-border" style={{ top: y(t) }} />
          ))}
          {/* Too slow: left of the 70-a-second line. */}
          <span aria-hidden="true" className="chart-fail absolute inset-y-0 left-0" style={{ width: x(70) }} />
          <span aria-hidden="true" className="absolute inset-y-0 w-px bg-parchment" style={{ left: x(70) }} />
          <span
            aria-hidden="true"
            className="absolute top-2 ml-2 max-w-[120px] text-[12px] leading-[1.35] text-parchment"
            style={{ left: x(70) }}
          >
            Rule: at least 70 a second
          </span>
          <span aria-hidden="true" className="absolute top-2 left-2 text-[12px] text-parchment">
            Too slow
          </span>
          {models.map((m) => (
            <span key={m.id}>
              {/* 95% interval */}
              <span
                aria-hidden="true"
                className={`absolute w-0.5 -translate-x-1/2 ${m.chosen ? 'bg-crimson-bright' : 'chart-muted-bg'}`}
                style={{ left: `calc(${x(m.speed)} + ${m.dodge}px)`, top: y(m.hi), height: `calc(${y(m.lo)} - ${y(m.hi)})` }}
              />
              <ChartPoint
                left={`calc(${x(m.speed)} + ${m.dodge}px)`}
                top={y(m.f1)}
                chosen={m.chosen}
                label={m.name}
                lines={[`Macro-F1 ${m.f1.toFixed(3)} (95%: ${m.lo.toFixed(3)} to ${m.hi.toFixed(3)})`, `${fmt(m.speed)} reviews a second`]}
              />
              <span
                aria-hidden="true"
                className={`absolute -translate-y-1/2 text-[13px] whitespace-nowrap text-ivory ${m.chosen ? '-translate-x-full pr-5' : 'pl-5'}`}
                style={{ left: `calc(${x(m.speed)} + ${m.dodge}px)`, top: y(m.f1) }}
              >
                {m.short}
              </span>
            </span>
          ))}
        </div>
        {/* X axis */}
        <span />
        <div aria-hidden="true" className="relative mt-2 h-5 text-[12px] text-parchment tabular-nums">
          {[1, 10, 100, 1000, 10000].map((t, i) => (
            <span
              key={t}
              className={`absolute top-0 ${i === 0 ? '' : i === 4 ? '-translate-x-full' : '-translate-x-1/2'}`}
              style={{ left: x(t) }}
            >
              {fmt(t)}
            </span>
          ))}
        </div>
        <span />
        <p className="mt-1 text-[12px] text-parchment">Reviews a second on one CPU (log scale) · vertical: macro-F1 on the test set</p>
      </div>
    </ChartFigure>
  );
}
