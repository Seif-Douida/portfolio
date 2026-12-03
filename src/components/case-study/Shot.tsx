import type { StaticImageData } from 'next/image';
import { BrowserFrame } from '@/components/BrowserFrame';

// A screenshot of the live product in a case study: the page in a browser frame that opens it,
// with a caption saying what it shows.
export function Shot({
  image,
  href,
  alt,
  children,
}: {
  image: StaticImageData;
  href: string;
  alt: string;
  children: React.ReactNode;
}) {
  const url = new URL(href);
  return (
    <figure data-shot="" className="reveal mt-10 mb-2">
      <BrowserFrame
        address={url.host + url.pathname}
        image={image}
        alt={alt}
        href={href}
        scrolls={false}
        natural
        label={`Open this page of the live site: ${url.host}${url.pathname}`}
        sizes="(min-width: 1100px) 860px, 100vw"
      />
      {/* MDX wraps the caption in a <p>; the caption keeps its own smaller size. */}
      <figcaption className="mt-3 max-w-[720px] text-[14px] leading-[1.6] text-parchment [&_p]:mt-0 [&_p]:text-[14px] [&_p]:leading-[1.6]">
        {children}
      </figcaption>
    </figure>
  );
}
