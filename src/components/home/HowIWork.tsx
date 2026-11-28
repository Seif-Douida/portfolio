import { principles } from '@content/experience';

// The ivory panel: a rounded card inset from the page edges, so it sits in the dark page instead of
// cutting it in two. Inside, text is ink or crimson, never gold. On desktop the heading stays in
// view beside the rules as they scroll past.
export function HowIWork() {
  return (
    <section
      id="how"
      aria-labelledby="how-title"
      className="relative isolate mx-auto mt-24 w-full max-w-[1280px] px-3 min-[900px]:mt-[120px] min-[900px]:px-8"
    >
      <div
        data-panel=""
        className="grid grid-cols-1 gap-8 rounded-card bg-ivory px-5 py-16 text-ink min-[600px]:px-8 min-[900px]:grid-cols-[300px_minmax(0,1fr)] min-[900px]:gap-12 min-[900px]:px-10 min-[900px]:py-24"
      >
        <div className="min-[900px]:sticky min-[900px]:top-16 min-[900px]:self-start">
          <span className="label text-crimson">How I work</span>
          <h2 id="how-title" className="mt-3 font-serif text-[34px] leading-[1.1] tracking-[-0.01em] text-balance min-[900px]:text-[44px]">
            Five rules I build by
          </h2>
        </div>
        <ol className="reveal flex flex-col">
          {principles.map((rule, i) => (
            <li
              key={rule}
              className="grid grid-cols-[52px_minmax(0,1fr)] items-baseline border-t border-ink/15 py-6 last:border-b min-[900px]:grid-cols-[88px_minmax(0,1fr)] min-[900px]:py-7"
            >
              <span data-numeral="" className="font-serif text-[28px] leading-none text-crimson min-[900px]:text-[40px]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-serif text-[21px] leading-[1.3] min-[900px]:text-[26px]">{rule}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
