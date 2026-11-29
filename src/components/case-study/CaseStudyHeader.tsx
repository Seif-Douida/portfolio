import Link from 'next/link';
import type { CaseStudyMeta } from '@content/case-studies/meta';
import { Glow } from '@/components/Glow';
import { Proof } from '@/components/Proof';

const external = { target: '_blank', rel: 'noopener' } as const;

// The top of a case study: a way back, the title and lead, the four key numbers with their swords,
// then the header strip (role, dates, status, links, stack) on a card. The glow sits behind the
// title, as on the homepage.
export function CaseStudyHeader({ meta }: { meta: CaseStudyMeta }) {
  const facts = [
    ['Role', meta.role],
    ['Dates', meta.dates],
    ['Status', meta.status],
  ] as const;

  return (
    <header className="relative isolate mx-auto w-full max-w-[1280px] px-6 pt-[120px] min-[900px]:px-[72px] min-[900px]:pt-[160px]">
      <Glow size={760} style={{ top: -120, left: -420 }} />
      <Link href="/#projects" className="rise-in text-[15px] text-parchment transition-colors hover:text-ivory">
        <span aria-hidden="true">← </span>All projects
      </Link>
      <span className="label rise-in mt-10 block" style={{ '--i': 1 } as React.CSSProperties}>
        Case study
      </span>
      <h1
        className="rise-in mt-3 font-serif text-[44px] leading-[1.05] tracking-[-0.01em] min-[900px]:text-[64px]"
        style={{ '--i': 2 } as React.CSSProperties}
      >
        {meta.title}
      </h1>
      <p
        className="rise-in mt-5 max-w-[720px] text-[20px] leading-normal text-ivory"
        style={{ '--i': 3 } as React.CSSProperties}
      >
        {meta.description}
      </p>

      <ul
        data-highlights=""
        className="rise-in mt-12 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-6 gap-y-8 min-[1100px]:grid-cols-[repeat(4,minmax(0,1fr))]"
        style={{ '--i': 4 } as React.CSSProperties}
      >
        {meta.highlights.map((h) => (
          <li key={h.proof} className="flex flex-col gap-2">
            <span className="font-serif text-[36px] leading-none min-[900px]:text-[48px]">
              <Proof id={h.proof} variant="underline">
                {h.value}
              </Proof>
            </span>
            <span className="max-w-[220px] text-[15px] leading-[1.5] text-parchment">{h.label}</span>
          </li>
        ))}
      </ul>

      <div
        data-strip=""
        className="card rise-in mt-10 grid grid-cols-1 gap-x-10 gap-y-6 p-6 min-[600px]:grid-cols-[repeat(2,minmax(0,1fr))] min-[600px]:p-8 min-[1100px]:grid-cols-[repeat(4,minmax(0,1fr))]"
        style={{ '--i': 5 } as React.CSSProperties}
      >
        <dl className="contents">
          {facts.map(([term, value]) => (
            <div key={term} className="flex flex-col gap-1.5">
              <dt className="label">{term}</dt>
              <dd className="text-[15px] leading-[1.5] text-ivory">{value}</dd>
            </div>
          ))}
          <div className="flex flex-col gap-1.5">
            <dt className="label">Links</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
              {meta.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  {...external}
                  className="text-ivory underline decoration-crimson decoration-1 underline-offset-[5px]"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </dd>
          </div>
          <div className="flex flex-col gap-1.5 min-[600px]:col-span-full">
            <dt className="label">Stack</dt>
            <dd className="flex flex-wrap gap-x-2 font-mono text-[13px] leading-[1.7] text-parchment">
              {meta.stack.map((tool, i) => (
                <span key={tool} className="whitespace-nowrap">
                  {tool}
                  {i < meta.stack.length - 1 && <span aria-hidden="true"> ·</span>}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
