'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { NavItem } from '@/lib/site';

// Below 900 px the section links sit behind a Menu button. Esc, a click outside or choosing a
// link closes the list.
export function MobileNav({ items, cv }: { items: NavItem[]; cv: string | null }) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const link = 'block rounded-control px-4 py-3 text-[17px] text-parchment hover:text-ivory';

  return (
    <div ref={root} className="min-[900px]:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className="min-h-11 cursor-pointer rounded-control border border-border px-4 text-[15px] text-ivory"
      >
        Menu
      </button>
      <nav
        id={listId}
        aria-label="Sections"
        hidden={!open}
        className="absolute inset-x-4 top-[76px] rounded-card border border-border bg-card p-2"
      >
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={link} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          {cv && (
            <li>
              <a href={cv} className={`${link} text-ivory underline decoration-crimson underline-offset-4`}>
                Download CV
              </a>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}
