import { cardStatus, frameHref, type Project } from '@content/projects';
import { BrowserFrame } from './BrowserFrame';

function Status({ project }: { project: Project }) {
  const live = project.tier === 'main' && project.demo?.state === 'live';
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[12px] text-parchment">
      {live && <i aria-hidden="true" className="inline-block size-1.5 rounded-full bg-gold" />}
      <span data-status="">{cardStatus(project)}</span>
    </span>
  );
}

const external = { target: '_blank', rel: 'noopener' } as const;
const newTab = <span className="sr-only"> (opens in a new tab)</span>;

function Links({ project, caseStudy }: { project: Project; caseStudy: string | null }) {
  const live = project.demo?.state === 'live' ? project.demo : null;
  if (!caseStudy && !live && !project.code) return null;
  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px]">
      {caseStudy && (
        <a href={caseStudy} className="text-ivory underline decoration-crimson decoration-1 underline-offset-[5px]">
          Read the case study →
        </a>
      )}
      {live && (
        <a href={live.url} {...external} className="text-parchment transition-colors hover:text-ivory">
          {live.label} <span aria-hidden="true">↗</span>
          {newTab}
        </a>
      )}
      {project.code && (
        <a href={project.code} {...external} className="text-parchment transition-colors hover:text-ivory">
          Code <span aria-hidden="true">↗</span>
          {newTab}
        </a>
      )}
    </div>
  );
}

function frameLabel(project: Project, href: string | null) {
  if (!href) return undefined;
  return project.demo?.state === 'live'
    ? `Open the ${project.name} ${project.demo.label.toLowerCase()}`
    : `Read the ${project.name} case study`;
}

// A main-tier card: text left, the live product in a browser frame right. Stacks below 900 px
// with the preview first.
export function ProjectCard({ project, caseStudy }: { project: Project; caseStudy: string | null }) {
  const href = frameHref(project, caseStudy);
  return (
    <article className="card card-link reveal mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 p-5 min-[600px]:p-8 min-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] min-[900px]:items-center min-[900px]:gap-10 min-[900px]:p-10 min-[1200px]:grid-cols-[minmax(0,1fr)_560px] min-[1200px]:gap-14">
      <div className="flex flex-col gap-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="label">{project.label}</span>
          <Status project={project} />
        </div>
        <h3 className="font-serif text-[30px] leading-[1.1] min-[900px]:text-[36px]">{project.name}</h3>
        <p className="text-[18px] leading-[1.55]">{project.line}</p>
        <p className="text-[16px] leading-[1.7] text-parchment">{project.proof}</p>
        <span className="font-mono text-[12px] leading-[1.7] tracking-[0.02em] text-parchment">{project.stack}</span>
        <Links project={project} caseStudy={caseStudy} />
      </div>
      {project.preview && (
        <div className="order-first min-[900px]:order-none">
          <BrowserFrame
            {...project.preview}
            href={href}
            height={350}
            label={frameLabel(project, href)}
          />
        </div>
      )}
    </article>
  );
}

// An "Also built" card: private work, so outputs only. Preview on top when there is one.
export function SmallProjectCard({ project, caseStudy }: { project: Project; caseStudy: string | null }) {
  const href = frameHref(project, caseStudy);
  // Lift only cards that lead somewhere; a card with nothing to click stays still.
  const interactive = Boolean(href || caseStudy || project.code);
  return (
    <article className={`card reveal flex flex-col gap-[22px] p-5 ${interactive ? 'card-link' : ''}`}>
      {project.preview && (
        <BrowserFrame {...project.preview} href={href} height={240} label={frameLabel(project, href)} />
      )}
      <div className="flex flex-col gap-3.5 px-1 pb-2 min-[600px]:px-3">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="label">{project.label}</span>
          <Status project={project} />
        </div>
        <h3 className="font-serif text-[26px] leading-[1.1]">{project.name}</h3>
        <p className="text-[16px] leading-[1.7]">{project.line}</p>
        <p className="text-[16px] leading-[1.7] text-parchment">{project.proof}</p>
        <span className="font-mono text-[12px] leading-[1.7] tracking-[0.02em] text-parchment">{project.stack}</span>
        <Links project={project} caseStudy={caseStudy} />
      </div>
    </article>
  );
}
