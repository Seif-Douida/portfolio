import Image, { type StaticImageData } from 'next/image';

// A live-product preview in a browser window. Tall screenshots scroll on card hover (CSS, in
// globals.css); natural ones keep their own proportions (case-study figures). With no href the
// frame is a plain div, never a dead link.
export function BrowserFrame({
  address,
  image,
  alt,
  href,
  scrolls,
  height = 350,
  label,
  natural = false,
  sizes = "(min-width: 1200px) 560px, (min-width: 900px) 45vw, 100vw",
}: {
  address: string;
  image: StaticImageData;
  alt: string;
  href: string | null;
  scrolls: boolean;
  height?: 350 | 240;
  label?: string;
  natural?: boolean;
  sizes?: string;
}) {
  const body = (
    <>
      <span
        aria-hidden="true"
        className="flex h-9 items-center gap-[7px] border-b border-border bg-card px-3.5"
      >
        <i className="size-2.5 flex-none rounded-full bg-border" />
        <i className="size-2.5 flex-none rounded-full bg-border" />
        <i className="size-2.5 flex-none rounded-full bg-border" />
        <span className="mx-auto min-w-0 max-w-[72%] -translate-x-6 truncate rounded-[6px] bg-ink px-4 py-[5px] font-mono text-[12px] text-parchment">
          {address}
        </span>
      </span>
      {natural ? (
        <Image src={image} alt={alt} sizes={sizes} className="block h-auto w-full" />
      ) : scrolls ? (
        <span className="shot" style={{ '--shot-h': `${height}px` } as React.CSSProperties}>
          <Image src={image} alt={alt} sizes={sizes} className="block h-auto w-full" />
        </span>
      ) : (
        <Image src={image} alt={alt} sizes={sizes} className="block aspect-[16/10] w-full object-cover object-top" />
      )}
    </>
  );

  const frame = 'relative block overflow-hidden rounded-frame border border-border bg-ink';
  if (!href) {
    return (
      <div data-frame="" className={frame}>
        {body}
      </div>
    );
  }
  const external = href.startsWith('http');
  return (
    <a
      data-frame=""
      href={href}
      aria-label={label}
      className={frame}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
    >
      {body}
    </a>
  );
}
