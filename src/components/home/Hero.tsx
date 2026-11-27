import Image from 'next/image';
import hero from '@/assets/hero.jpg';
import { Glow } from '@/components/Glow';
import { Proof } from '@/components/Proof';
import { site } from '@/lib/site';

// The homepage hero. The glow stays left of (desktop) or below (phone) the photo, never on it.
// Six blocks rise in one after another; the photo fades in.
export function Hero() {
  return (
    <header
      id="top"
      className="relative isolate mx-auto w-full max-w-[1280px] [--glow-left:-300px] [--glow-size:600px] [--glow-top:500px] min-[900px]:min-h-[720px] min-[900px]:pb-16 min-[900px]:[--glow-left:-440px] min-[900px]:[--glow-size:860px] min-[900px]:[--glow-top:200px]"
    >
      {/* Phone: below the photo, behind the text. Desktop: the mockup's spot, left of the photo. */}
      <Glow
        style={{
          top: 'var(--glow-top)',
          left: 'var(--glow-left)',
          width: 'var(--glow-size)',
          height: 'var(--glow-size)',
        }}
      />
      <div
        data-portrait=""
        className="photo-in relative h-[460px] w-full overflow-hidden min-[900px]:absolute min-[900px]:top-9 min-[900px]:right-0 min-[900px]:h-[684px] min-[900px]:w-[min(560px,44%)]"
      >
        <Image
          src={hero}
          alt={`Portrait of ${site.name}`}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 900px) 560px, 100vw"
          className="portrait object-cover object-[50%_30%] mix-blend-lighten"
        />
      </div>

      <div className="relative flex flex-col gap-[22px] px-6 pt-2 pb-4 min-[900px]:w-[min(640px,calc(56%-72px))] min-[900px]:box-content min-[900px]:px-[72px] min-[900px]:pt-[180px]">
        <span className="label rise-in" style={{ '--i': 0 } as React.CSSProperties}>
          AI engineer · Manchester
        </span>
        <h1
          className="rise-in font-serif text-[44px] leading-[1.05] tracking-[-0.01em] min-[900px]:text-[clamp(48px,5vw,64px)]"
          style={{ '--i': 1 } as React.CSSProperties}
        >
          AI that <span className="text-crimson">shows</span> its work.
        </h1>
        <p className="rise-in max-w-[560px] text-[20px] leading-normal" style={{ '--i': 2 } as React.CSSProperties}>
          I design the whole system, verify before I trust, and measure before I ship.
        </p>
        <p
          className="rise-in max-w-[560px] text-[17px] leading-[1.6] text-parchment"
          style={{ '--i': 3 } as React.CSSProperties}
        >
          Agents, retrieval, data pipelines, and the infrastructure under them, built end to end and run in
          production. MSc in AI and Data Science, <Proof id="msc-degree">Distinction</Proof>
        </p>
        <div className="rise-in mt-1.5 flex flex-wrap items-center gap-4" style={{ '--i': 4 } as React.CSSProperties}>
          <a
            href="#projects"
            className="inline-flex min-h-12 items-center rounded-control bg-crimson px-[22px] text-[15px] text-ivory transition-shadow hover:shadow-[0_0_22px_color-mix(in_srgb,var(--color-crimson-bright)_45%,transparent)]"
          >
            See the projects
          </a>
          <a
            href="#how"
            className="inline-flex min-h-12 items-center rounded-control border border-border px-[22px] text-[15px] text-ivory transition-colors hover:border-crimson"
          >
            How I work
          </a>
        </div>
        <span className="rise-in text-[14px] text-parchment" style={{ '--i': 5 } as React.CSSProperties}>
          Open to full-time, remote, relocation, and freelance.
        </span>
      </div>
    </header>
  );
}
