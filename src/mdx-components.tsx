import type { MDXComponents } from 'mdx/types';
import { AnsweredChart } from '@/components/case-study/AnsweredChart';
import { CoverageChart } from '@/components/case-study/CoverageChart';
import { RoutedChart } from '@/components/case-study/RoutedChart';
import { Shot } from '@/components/case-study/Shot';
import { SystemDiagram } from '@/components/case-study/SystemDiagram';
import { TaggerChart } from '@/components/case-study/TaggerChart';
import { Proof } from '@/components/Proof';
import { slugify } from '@/lib/slug';

// How case-study MDX renders: brand type for headings and body, gold dash bullets like the
// Experience section, emphasis by colour (Inter ships at 400 only), <Proof> for swords, and the
// case-study figures: <Shot>, <SystemDiagram>, and each study's charts.
// Headings get anchor ids for the section list; text keeps a 720 px measure while figures use the
// full column.
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2
      id={slugify(String(children))}
      className="mt-16 max-w-[720px] font-serif text-[30px] leading-[1.15] tracking-[-0.01em] text-ivory min-[900px]:mt-20 min-[900px]:text-[36px]"
    >
      {children}
    </h2>
  ),
  p: ({ children }) => <p className="mt-5 max-w-[720px] text-[17px] leading-[1.7] text-parchment">{children}</p>,
  ul: ({ children }) => <ul className="mt-5 flex max-w-[720px] flex-col gap-4">{children}</ul>,
  ol: ({ children }) => (
    <ol className="mt-5 flex max-w-[720px] list-none flex-col gap-4 [counter-reset:step]">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="relative pl-[30px] text-[17px] leading-[1.7] text-parchment before:absolute before:top-[0.85em] before:left-0 before:h-px before:w-3 before:bg-gold [ol>&]:[counter-increment:step] [ol>&]:before:top-[0.05em] [ol>&]:before:h-auto [ol>&]:before:w-auto [ol>&]:before:bg-transparent [ol>&]:before:font-mono [ol>&]:before:text-[13px] [ol>&]:before:text-gold [ol>&]:before:content-[counter(step,decimal-leading-zero)]">
      {children}
    </li>
  ),
  strong: ({ children }) => <strong className="font-normal text-ivory">{children}</strong>,
  a: ({ href, children }) => (
    <a href={href} className="text-ivory underline decoration-crimson decoration-1 underline-offset-[5px]">
      {children}
    </a>
  ),
  Proof,
  Shot,
  SystemDiagram,
  CoverageChart,
  TaggerChart,
  AnsweredChart,
  RoutedChart,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
