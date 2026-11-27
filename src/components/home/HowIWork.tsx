import { principles } from '@content/experience';

// The ivory band. It covers the glow behind it, and inside it text is ink or crimson, never gold.
export function HowIWork() {
  return (
    <section id="how" aria-labelledby="how-title" className="relative isolate mt-24 bg-ivory text-ink min-[900px]:mt-[120px]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-6 py-20 min-[900px]:grid-cols-[340px_minmax(0,1fr)] min-[900px]:gap-12 min-[900px]:px-[72px] min-[900px]:py-28">
        <div>
          <span className="label text-crimson">How I work</span>
          <h2 id="how-title" className="mt-3 font-serif text-[34px] leading-[1.1] tracking-[-0.01em] text-balance min-[900px]:text-[44px]">
            Five rules I build by
          </h2>
        </div>
        <ol className="reveal flex flex-col">
          {principles.map((rule, i) => (
            <li
              key={rule}
              className="grid grid-cols-[44px_minmax(0,1fr)] border-t border-ink/18 py-[22px] last:border-b min-[900px]:grid-cols-[56px_minmax(0,1fr)]"
            >
              <span className="pt-2 font-mono text-[13px] text-crimson">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-serif text-[22px] leading-[1.3] min-[900px]:text-[28px]">{rule}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
