import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { caseStudies, hasCaseStudy } from '@content/case-studies';
import { caseStudyMeta, caseStudyMetaSchema, caseStudySections } from '@content/case-studies/meta';
import { CaseStudyHeader } from '@/components/case-study/CaseStudyHeader';
import { SectionNav } from '@/components/case-study/SectionNav';

// One page per case study, all prerendered. Any other slug is a 404 through notFound() below
// (this Next.js rejects `dynamicParams` alongside cacheComponents). 'navigation' keeps the whole
// page static and makes an unknown slug wait for its full render instead of streaming a fallback
// shell, so notFound() runs before the response starts and the status is a real 404.
export const ensureStatic = 'navigation';

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  if (!hasCaseStudy(slug)) return {};
  const meta = caseStudyMeta[slug];
  // No openGraph field here: it would replace the inherited one, share image included.
  return { title: `${meta.title}: case study`, description: meta.description };
}

export default async function CaseStudyPage({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params;
  if (!hasCaseStudy(slug)) notFound();
  const meta = caseStudyMetaSchema.parse(caseStudyMeta[slug]);
  const { default: Body } = await caseStudies[slug]();

  return (
    <>
      <CaseStudyHeader meta={meta} />
      {/* Wide screens: the section list in a sticky column, the text beside it. Text keeps a
          720 px measure; figures and the diagram use the column's full width. */}
      <div className="mx-auto w-full max-w-[1280px] px-6 pb-8 min-[900px]:px-[72px] min-[1100px]:grid min-[1100px]:grid-cols-[180px_minmax(0,1fr)] min-[1100px]:gap-16">
        <SectionNav sections={caseStudySections} />
        <article className="min-w-0">
          <Body />
        </article>
      </div>
    </>
  );
}
