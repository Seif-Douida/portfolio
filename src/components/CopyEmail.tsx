'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type State = 'idle' | 'copied' | 'manual';

// The address as a mailto link, plus a Copy button. Where the Clipboard API is missing or
// refused, it selects the address and says which keys copy it. A successful copy also raises a
// full-width "Email copied" banner, a nod to the death screens of Souls-like games. It is decoration
// only (the button already announces "Copied"), so screen readers skip it and clicks pass through.
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>('idle');
  const [keys, setKeys] = useState('Ctrl+C');
  const address = useRef<HTMLAnchorElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const bannerTimer = useRef<number | undefined>(undefined);
  // A new key per copy restarts the banner's animation when the button is clicked again.
  const [banner, setBanner] = useState(0);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      window.clearTimeout(bannerTimer.current);
    },
    [],
  );

  const raiseBanner = () => {
    window.clearTimeout(bannerTimer.current);
    setBanner((n) => n + 1);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    bannerTimer.current = window.setTimeout(() => setBanner(0), still ? 2600 : 3400);
  };

  const selectAddress = () => {
    const node = address.current;
    const selection = window.getSelection();
    if (!node || !selection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      if (!navigator.clipboard) throw new Error('no clipboard');
      await navigator.clipboard.writeText(email);
      setState('copied');
      raiseBanner();
      timer.current = window.setTimeout(() => setState('idle'), 2000);
    } catch {
      selectAddress();
      setKeys(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? '⌘C' : 'Ctrl+C');
      setState('manual');
    }
  };

  const label = state === 'copied' ? 'Copied' : state === 'manual' ? `Press ${keys} to copy` : 'Copy';

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-border py-5">
      <a ref={address} href={`mailto:${email}`} className="text-[17px] break-all text-ivory min-[600px]:text-[20px]">
        {email}
      </a>
      <button
        type="button"
        data-copy=""
        onClick={copy}
        aria-live="polite"
        className="min-h-10 cursor-pointer rounded-control border border-border px-3.5 font-mono text-[12px] text-ivory transition-colors hover:border-crimson"
      >
        {label}
      </button>
      {banner > 0 &&
        createPortal(
          <div key={banner} data-copied-banner="" aria-hidden="true" className="copied-banner">
            <span>Email copied</span>
          </div>,
          document.body,
        )}
    </div>
  );
}
