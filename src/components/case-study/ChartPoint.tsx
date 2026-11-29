'use client';

import { useState } from 'react';

// One data point: a ring-separated dot inside a 28 px hit target. Hover or keyboard focus shows
// its numbers in a tooltip; Escape or leaving hides it. Every number is also in the chart's table.
export function ChartPoint({
  left,
  top,
  chosen,
  label,
  lines,
}: {
  left: string;
  top: string;
  chosen: boolean;
  label: string;
  lines: string[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <span className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left, top }}>
      <button
        type="button"
        data-point=""
        aria-label={`${label}: ${lines.join(', ')}`}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
        className="grid size-7 cursor-default place-items-center rounded-full"
      >
        <span
          aria-hidden="true"
          className={`block size-3 rounded-full ring-2 ring-card ${chosen ? 'bg-crimson-bright' : 'chart-muted-bg'}`}
        />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 mb-1 w-max max-w-[240px] -translate-x-1/2 rounded-control border border-border bg-ink px-3 py-2 text-left shadow-lg"
        >
          {lines.map((line, i) => (
            <span key={line} className={`block text-[13px] leading-[1.5] ${i === 0 ? 'text-ivory' : 'text-parchment'}`}>
              {line}
            </span>
          ))}
          <span className="block text-[12px] leading-[1.5] text-parchment">{label}</span>
        </span>
      )}
    </span>
  );
}
