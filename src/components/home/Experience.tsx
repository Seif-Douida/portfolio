import { experience } from '@content/experience';
import { Glow } from '@/components/Glow';
import { Section } from '@/components/Section';

export function Experience() {
  return (
    <Section
      id="experience"
      label="Changelog"
      title="Experience"
      glow={<Glow variant="b" size={760} style={{ top: -40, right: -420 }} />}
    >
      {experience.map((job) => (
        <div
          key={job.org}
          className="reveal mt-12 grid grid-cols-1 gap-6 border-t border-border pt-10 min-[900px]:grid-cols-[300px_minmax(0,1fr)] min-[900px]:gap-12"
        >
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[13px] text-gold">{job.dates}</span>
            <span className="text-[17px]">{job.org}</span>
            <span className="font-mono text-[12px] text-parchment">{job.place}</span>
          </div>
          <div className="flex flex-col gap-[22px]">
            <h3 className="font-serif text-[28px] leading-[1.1] min-[900px]:text-[30px]">{job.role}</h3>
            <ul className="flex max-w-[720px] flex-col gap-3.5">
              {job.bullets.map((b) => (
                <li
                  key={b}
                  className="relative pl-[22px] text-[17px] leading-[1.6] text-parchment before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2.5 before:bg-gold"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </Section>
  );
}
