/** The "ss" monogram: a solid graphite tile with a single signal mark. Used in the nav and favicon. */
export function BrandMark({ className = "" }: { id?: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="4" fill="#161512" stroke="rgb(238 233 223 / 0.28)" strokeWidth="1" />
      <text x="18.5" y="28" textAnchor="middle" fontSize="23" fontStyle="italic" fill="#eee9df" style={{ fontFamily: "var(--font-newsreader)" }}>
        ss
      </text>
      <rect x="29" y="7" width="4.5" height="4.5" fill="#ff5a1f" />
    </svg>
  );
}
