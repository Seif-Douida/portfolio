// The crimson background glow: the only thing on the site that loops. Each section places its
// own with `style`; the section must be `relative isolate` so z-index -1 stays inside it.
export function Glow({
  style,
  variant = 'a',
  size = 780,
}: {
  style: React.CSSProperties;
  variant?: 'a' | 'b';
  size?: number;
}) {
  return (
    <div
      aria-hidden="true"
      data-glow=""
      className={`glow glow-${variant}`}
      style={{ width: size, height: size, ...style }}
    />
  );
}
