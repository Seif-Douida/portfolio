import { CopyEmail } from '@/components/CopyEmail';
import { Glow } from '@/components/Glow';
import { CV_PATH, hasCv } from '@/lib/cv';
import { site } from '@/lib/site';

const handle = (url: string) => url.replace(/\/$/, '').split('/').pop();

export function Contact() {
  const row = 'flex items-center justify-between gap-4 border-b border-border py-5 text-[17px] text-ivory';
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate mx-auto w-full max-w-[1280px] px-6 pt-24 min-[900px]:px-[72px] min-[900px]:pt-[120px]"
    >
      <Glow size={760} style={{ top: 0, left: -380 }} />
      <div className="card reveal grid grid-cols-1 gap-10 p-6 min-[600px]:p-10 min-[900px]:grid-cols-2 min-[900px]:gap-14 min-[900px]:p-16">
        <div>
          <span className="label">Contact</span>
          <h2 id="contact-title" className="mt-3 font-serif text-[44px] leading-[1.1] tracking-[-0.01em] min-[900px]:text-[56px]">
            Let’s talk.
          </h2>
          <p className="mt-4 max-w-[640px] text-[17px] leading-[1.6] text-parchment">
            I’m open to full-time roles, remote or with relocation, and to freelance work. Email is the fastest way to
            reach me.
          </p>
          <p className="mt-6 font-mono text-[12px] text-parchment">Based in {site.location}</p>
        </div>
        <div className="flex flex-col justify-center">
          <CopyEmail email={site.email} />
          <a href={site.linkedin} target="_blank" rel="noopener" className={`${row} transition-colors hover:border-crimson`}>
            <span>LinkedIn</span>
            <span className="font-mono text-[12px] text-parchment">
              seif-douida <span aria-hidden="true">↗</span>
            </span>
          </a>
          <a href={site.github} target="_blank" rel="noopener" className={`${row} transition-colors hover:border-crimson`}>
            <span>GitHub</span>
            <span className="font-mono text-[12px] text-parchment">
              {handle(site.github)} <span aria-hidden="true">↗</span>
            </span>
          </a>
          {hasCv() && (
            <div className="pt-7">
              <a
                href={CV_PATH}
                className="inline-flex min-h-12 items-center rounded-control bg-crimson px-[22px] text-[15px] text-ivory"
              >
                Download my CV
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
