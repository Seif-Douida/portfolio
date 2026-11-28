'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Entrances for `.reveal` blocks. Blocks already on screen are left alone, so nothing blinks out
// at load. Blocks below the fold wait hidden (data-pending) and rise in once when they arrive;
// blocks arriving together stagger. Without JavaScript, or under reduced motion, nothing is marked
// and nothing hides.
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty('--i', String(order++));
          el.removeAttribute('data-pending');
          el.setAttribute('data-shown', '');
          observer.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    );

    for (const el of document.querySelectorAll<HTMLElement>('.reveal:not([data-shown])')) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.setAttribute('data-pending', '');
      observer.observe(el);
    }
    document.documentElement.setAttribute('data-reveal', 'ready');

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
