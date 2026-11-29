'use client';

import { useEffect } from 'react';

// Marks the fixed site header once the page has scrolled, so it gains its backdrop (globals.css).
// At the top it stays clear and the hero runs behind it.
export function HeaderScrollState() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('[data-site-header]');
    if (!header) return;
    const update = () => header.toggleAttribute('data-scrolled', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return null;
}
