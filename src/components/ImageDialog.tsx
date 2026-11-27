'use client';

import Image, { type StaticImageData } from 'next/image';
import { useId, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

const noSubscribe = () => () => {};

// A button that opens an image larger in a native modal <dialog>. The dialog is portalled to
// <body> after hydration: triggers sit inside paragraphs, and a <dialog> can't live in a <p>.
// Esc, Close or a backdrop click closes it, and focus returns to the trigger.
export function ImageDialog({
  image,
  alt,
  caption,
  children,
  className,
}: {
  image: StaticImageData;
  alt: string;
  caption: string;
  children: React.ReactNode;
  className?: string;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const captionId = useId();
  const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false);

  const open = () => {
    dialog.current?.showModal();
    close.current?.focus();
  };

  return (
    <>
      <button ref={trigger} type="button" className={className} onClick={open} aria-haspopup="dialog">
        {children}
      </button>
      {hydrated &&
        createPortal(
          <dialog
            ref={dialog}
            aria-labelledby={captionId}
            className="m-auto max-h-[92vh] max-w-[min(92vw,960px)] rounded-card border border-border bg-card p-0 text-ivory backdrop:bg-ink/85"
            onClose={() => trigger.current?.focus()}
            onClick={(e) => {
              if (e.target === e.currentTarget) dialog.current?.close();
            }}
          >
            <figure className="m-0 flex flex-col gap-4 p-5">
              <Image
                src={image}
                alt={alt}
                sizes="(max-width: 1040px) 92vw, 960px"
                className="h-auto max-h-[72vh] w-auto max-w-full self-center rounded-frame"
              />
              <div className="flex items-start justify-between gap-6">
                <figcaption id={captionId} className="text-[15px] leading-relaxed text-parchment">
                  {caption}
                </figcaption>
                <button
                  ref={close}
                  type="button"
                  onClick={() => dialog.current?.close()}
                  className="shrink-0 cursor-pointer rounded-control border border-border px-4 py-2 text-[15px] text-ivory transition-colors hover:border-crimson"
                >
                  Close
                </button>
              </div>
            </figure>
          </dialog>,
          document.body,
        )}
    </>
  );
}
