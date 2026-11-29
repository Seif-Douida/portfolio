'use client';

import { useEffect, useState } from 'react';
import { slugify } from '@/lib/slug';

// The five parts of every case study, as a sticky list beside the text on wide screens. The part
// being read is marked; links jump to each part (smoothly, unless motion is reduced).
export function SectionNav({ sections }: { sections: readonly string[] }) {
  const ids = sections.map(slugify);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const headings = ids.map((id) => document.getElementById(id)).filter((h): h is HTMLElement => h !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target.id);
        if (visible.length > 0) setActive(visible[0]);
      },
      { rootMargin: '-96px 0px -60% 0px' },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
    // ids derive from the static sections list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[128px] mt-[72px] hidden self-start min-[1100px]:block"
    >
      <span className="label">On this page</span>
      <ol className="mt-4 flex flex-col border-l border-border">
        {sections.map((title, i) => {
          const current = ids[i] === active;
          return (
            <li key={ids[i]}>
              <a
                href={`#${ids[i]}`}
                aria-current={current ? 'location' : undefined}
                className={`-ml-px block border-l py-2 pl-4 text-[14px] leading-[1.4] transition-colors ${
                  current ? 'border-crimson text-ivory' : 'border-transparent text-parchment hover:text-ivory'
                }`}
              >
                {title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
