'use client';

import { useRef, type ReactNode } from 'react';

// Tilts its contents gently toward a mouse pointer and settles when the pointer leaves. Touch and
// pen are ignored, and the CSS (.tilt in globals.css) applies only to hover-capable pointers
// without reduced motion, so everyone else sees it flat.
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const set = (rx: number, ry: number) => {
    ref.current?.style.setProperty('--rx', `${rx}deg`);
    ref.current?.style.setProperty('--ry', `${ry}deg`);
  };

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    set(-y * 8, x * 10);
  };

  return (
    <div ref={ref} data-tilt="" onPointerMove={move} onPointerLeave={() => set(0, 0)} className={`tilt ${className}`}>
      {children}
    </div>
  );
}
