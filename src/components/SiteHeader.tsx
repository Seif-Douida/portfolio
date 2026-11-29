import Link from 'next/link';
import { CV_PATH, hasCv } from '@/lib/cv';
import { navItems, site } from '@/lib/site';
import { HeaderScrollState } from './HeaderScrollState';
import { MobileNav } from './MobileNav';

// The header is fixed to the top. Over the hero it is clear, so the photo runs behind it; once
// the page scrolls it gains a translucent ink backdrop and a hairline (globals.css).
export function SiteHeader() {
  const items = navItems();
  const cv = hasCv() ? CV_PATH : null;

  return (
    <header data-site-header="" className="site-header fixed inset-x-0 top-0 z-30">
      <HeaderScrollState />
      <div className="relative mx-auto flex h-[88px] max-w-[1280px] items-center justify-between px-6 min-[900px]:px-[72px]">
        <Link href="/" className="font-serif text-[20px] text-ivory">
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 min-[900px]:flex">
          {items.map((item) => (
            <a key={item.href} href={item.href} className="text-[15px] text-parchment transition-colors hover:text-ivory">
              {item.label}
            </a>
          ))}
          {cv && (
            <a href={cv} className="text-[15px] text-ivory underline decoration-crimson underline-offset-4">
              Download CV
            </a>
          )}
        </nav>
        <MobileNav items={items} cv={cv} />
      </div>
    </header>
  );
}
