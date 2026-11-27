import { allDemosLive, caseStudyHref, projects } from '@content/projects';
import { Glow } from '@/components/Glow';
import { ProjectCard, SmallProjectCard } from '@/components/ProjectCard';
import { Section } from '@/components/Section';

export function Projects() {
  const main = projects.filter((p) => p.tier === 'main');
  const also = projects.filter((p) => p.tier === 'also');

  return (
    <Section
      id="projects"
      label="Releases"
      title="Projects"
      glow={
        <>
          <Glow variant="b" style={{ top: 80, left: -400 }} />
          <Glow style={{ top: 1180, right: -400 }} />
        </>
      }
    >
      <p className="lede mt-4 max-w-[640px] text-[17px] leading-[1.6] text-parchment">
        {allDemosLive(projects)
          ? 'Three AI systems I built on my own, all live. A gold sword after a number opens its source.'
          : 'Three AI systems I built on my own. A gold sword after a number opens its source.'}
      </p>

      <div className="mt-12">
        {main.map((p) => (
          <ProjectCard key={p.slug} project={p} caseStudy={caseStudyHref(p.slug)} />
        ))}
      </div>

      <div className="mt-16 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="label">Also built</span>
        <span className="text-[14px] text-parchment">Private repos. The work is shown, the code isn’t.</span>
      </div>
      <div className="mt-5 grid grid-cols-1 items-start gap-6 min-[900px]:grid-cols-2">
        {also.map((p) => (
          <SmallProjectCard key={p.slug} project={p} caseStudy={caseStudyHref(p.slug)} />
        ))}
      </div>
    </Section>
  );
}
