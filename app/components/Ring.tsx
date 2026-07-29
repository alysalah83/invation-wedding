/**
 * The engagement ring. Drawn once, reused at four sizes: the site icon, the
 * seal on the envelope, the frame around the portrait, and the closing mark.
 *
 * The geometry is fixed on purpose — the band sits at cx 50 / cy 60 / r 46 in a
 * 100 x 114 box, which is the same circle `.medallion-photo` is cropped to.
 */
export function Ring({
  id,
  className,
  stone = true,
}: {
  /** Unique per instance: SVG gradients are referenced by id document-wide. */
  id: string;
  className?: string;
  stone?: boolean;
}) {
  const gradient = `${id}-band`;

  return (
    <svg
      className={`ring ${className ?? ""}`}
      viewBox="0 0 100 114"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8a6c18" />
          <stop offset="22%" stopColor="#e6d19a" />
          <stop offset="46%" stopColor="#c9a227" />
          <stop offset="68%" stopColor="#f0e2b8" />
          <stop offset="100%" stopColor="#8a6c18" />
        </linearGradient>
      </defs>

      <circle className="ring-band" cx="50" cy="60" r="46" stroke={`url(#${gradient})`} />
      <circle className="ring-outer" cx="50" cy="60" r="48.1" />
      <circle className="ring-inner" cx="50" cy="60" r="43.9" />

      {stone && (
        <g>
          <path className="ring-stone" d="M50 1.5 59 9 50 18.5 41 9Z" />
          <path className="ring-facet" d="M41 9h18M50 1.5v17" />
        </g>
      )}
    </svg>
  );
}
