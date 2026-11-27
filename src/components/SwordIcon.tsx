// The gold sword proof mark. Paths come from the mockup (viewBox 0 0 32 12).
// 'flat' sits after a number. 'underline' stretches under a large number: the hilt and tip
// keep their shape and only the blade grows.

export function SwordIcon({ variant }: { variant: 'flat' | 'underline' }) {
  if (variant === 'flat') {
    return (
      <svg
        className="sw-flat ml-[0.35em] inline-block h-[0.75em] w-[2em] fill-gold align-[0.02em]"
        viewBox="0 0 32 12"
        aria-hidden="true"
        focusable="false"
      >
        <Hilt />
        <path d="M10.4 4.4L26 4.9L31.8 6L26 7.1L10.4 7.6Z" />
      </svg>
    );
  }

  return (
    <span className="absolute inset-x-0 bottom-0 flex h-[0.25em] fill-gold" aria-hidden="true">
      <svg className="h-full w-auto shrink-0" viewBox="0 0 10.9 12" focusable="false">
        <Hilt />
      </svg>
      <svg className="h-full min-w-0 flex-1" viewBox="0 0 1 12" preserveAspectRatio="none" focusable="false">
        <path d="M0 4.6L1 4.9L1 7.1L0 7.4Z" />
      </svg>
      <svg className="h-full w-auto shrink-0" viewBox="26 0 5.8 12" focusable="false">
        <path d="M26 4.9L31.8 6L26 7.1Z" />
      </svg>
    </span>
  );
}

function Hilt() {
  return (
    <>
      <circle cx="2.4" cy="6" r="2.2" />
      <rect x="4.2" y="5" width="4.4" height="2" rx="0.6" />
      <path d="M9.4 0.4C10.9 3.5 10.9 8.5 9.4 11.6C7.9 8.5 7.9 3.5 9.4 0.4Z" />
    </>
  );
}
