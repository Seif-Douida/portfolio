// A homepage section: gold label, Fraunces heading, then the content. Its glow sits behind it.
export function Section({
  id,
  label,
  title,
  children,
  glow,
  className = '',
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
  glow?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative isolate mx-auto w-full max-w-[1280px] px-6 pt-24 min-[900px]:px-[72px] min-[900px]:pt-[120px] ${className}`}
    >
      {glow}
      <span className="label">{label}</span>
      <h2
        id={`${id}-title`}
        className="mt-3 font-serif text-[34px] leading-[1.1] tracking-[-0.01em] text-balance min-[900px]:text-[44px]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
