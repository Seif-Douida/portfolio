import { getSource } from '@content/sources';
import { ImageDialog } from './ImageDialog';
import { SwordIcon } from './SwordIcon';

// A number that opens its source, marked with the gold sword. Repo sources open the pinned
// file in a new tab; image sources open the image in a dialog.
export function Proof({
  id,
  variant = 'inline',
  children,
}: {
  id: string;
  variant?: 'inline' | 'underline';
  children: React.ReactNode;
}) {
  const source = getSource(id);
  const underline = variant === 'underline';
  const className = underline ? 'proof proof-underline' : 'proof';
  const number = (
    <>
      {children}
      <span className="sr-only"> (source)</span>
    </>
  );

  return (
    <span
      data-proof={id}
      className={underline ? 'relative inline-block whitespace-nowrap pb-[0.4em]' : 'whitespace-nowrap'}
    >
      {source.kind === 'repo' ? (
        <a className={className} href={source.href} target="_blank" rel="noopener" title={source.label}>
          {number}
        </a>
      ) : (
        <ImageDialog
          image={source.image}
          alt={source.alt}
          caption={source.caption}
          className={`${className} cursor-pointer`}
        >
          {number}
        </ImageDialog>
      )}
      <SwordIcon variant={underline ? 'underline' : 'flat'} />
    </span>
  );
}
