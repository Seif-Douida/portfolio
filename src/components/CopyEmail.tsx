'use client';

import { useEffect, useRef, useState } from 'react';

type State = 'idle' | 'copied' | 'manual';

// The address as a mailto link, plus a Copy button. Where the Clipboard API is missing or
// refused, it selects the address and says which keys copy it.
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>('idle');
  const [keys, setKeys] = useState('Ctrl+C');
  const address = useRef<HTMLAnchorElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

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
    </div>
  );
}
