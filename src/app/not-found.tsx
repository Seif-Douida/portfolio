import type { Metadata } from 'next';
import Link from 'next/link';
import { Glow } from '@/components/Glow';

export const metadata: Metadata = { title: 'Page not found' };

// A plain on-brand 404. Whether a "mask" easter egg lives here is still undecided, so there is none.
export default function NotFound() {
  return (
    <section className="relative isolate mx-auto flex min-h-[70vh] w-full max-w-[1280px] flex-col justify-center px-6 pt-[120px] pb-16 min-[900px]:px-[72px]">
      <Glow size={720} style={{ top: 40, left: -380 }} />
      <span className="label">404</span>
      <h1 className="mt-3 font-serif text-[44px] leading-[1.05] tracking-[-0.01em] min-[900px]:text-[64px]">
        This page isn’t here.
      </h1>
      <Link
        href="/"
        className="mt-10 inline-flex min-h-12 w-fit items-center rounded-control bg-crimson px-[22px] text-[15px] text-ivory"
      >
        Back to the homepage
      </Link>
    </section>
  );
}
