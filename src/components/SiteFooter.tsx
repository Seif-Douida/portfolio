import { site } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-6 pt-7 pb-10 font-mono text-[12px] text-parchment min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between min-[900px]:px-[72px]">
        <span>© 2026 {site.name}</span>
        <span>Every gold sword opens its source.</span>
      </div>
    </footer>
  );
}
