/**
 * Mochi — a tiny bunny drawn in SVG. All life (bobbing, blinking, ear twitches,
 * hopping feet, waving) comes from CSS classes in pastel.css, toggled by state.
 */
export function Bunny({
  className = "",
  walking = false,
  waving = false,
  facing = 1,
}: {
  className?: string;
  walking?: boolean;
  waving?: boolean;
  facing?: 1 | -1;
}) {
  const ink = "#393344";
  return (
    <svg
      viewBox="0 0 120 140"
      className={`${className} ${walking ? "mochi-walking" : ""} ${waving ? "mochi-waving" : ""}`}
      style={{ transform: facing === -1 ? "scaleX(-1)" : undefined }}
      aria-hidden
    >
      <ellipse className="mochi-shadow" cx="60" cy="133" rx="30" ry="4.5" fill="rgb(57 51 68 / 0.14)" />
      <g className="mochi-body">
        {/* Ears */}
        <g className="mochi-ear-l">
          <ellipse cx="44" cy="36" rx="11" ry="27" fill="#FFFDF9" stroke={ink} strokeWidth="2.2" />
          <ellipse cx="44" cy="39" rx="5" ry="18" fill="#F8C9DA" />
        </g>
        <g className="mochi-ear-r">
          <g transform="rotate(10 78 62)">
            <ellipse cx="78" cy="36" rx="11" ry="27" fill="#FFFDF9" stroke={ink} strokeWidth="2.2" />
            <ellipse cx="78" cy="39" rx="5" ry="18" fill="#F8C9DA" />
          </g>
          {/* Lavender bow */}
          <g transform="translate(84 60)">
            <path d="M0 0 L-9 -6 L-9 6 Z M0 0 L9 -6 L9 6 Z" fill="#CDBBFF" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
            <circle r="2.6" fill="#B79DFF" stroke={ink} strokeWidth="1.4" />
          </g>
        </g>

        {/* Feet */}
        <ellipse className="mochi-foot-l" cx="45" cy="124" rx="11" ry="6.5" fill="#FFFDF9" stroke={ink} strokeWidth="2.2" />
        <ellipse className="mochi-foot-r" cx="75" cy="124" rx="11" ry="6.5" fill="#FFFDF9" stroke={ink} strokeWidth="2.2" />

        {/* Body */}
        <ellipse cx="60" cy="90" rx="40" ry="36" fill="#FFFDF9" stroke={ink} strokeWidth="2.2" />
        <ellipse cx="60" cy="104" rx="20" ry="14" fill="#FFF3F7" />

        {/* Face */}
        <ellipse cx="37" cy="97" rx="7.5" ry="4.5" fill="#F8C9DA" />
        <ellipse cx="83" cy="97" rx="7.5" ry="4.5" fill="#F8C9DA" />
        <g className="mochi-eye">
          <ellipse cx="47" cy="86" rx="5" ry="6.5" fill={ink} />
          <circle cx="49" cy="83.5" r="1.9" fill="#fff" />
          <circle cx="45.6" cy="89" r="0.9" fill="#fff" />
        </g>
        <g className="mochi-eye">
          <ellipse cx="73" cy="86" rx="5" ry="6.5" fill={ink} />
          <circle cx="75" cy="83.5" r="1.9" fill="#fff" />
          <circle cx="71.6" cy="89" r="0.9" fill="#fff" />
        </g>
        <path d="M57.5 93.5 q2.5 1.8 5 0" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M55 96.5 q2.5 3.2 5 0 q2.5 3.2 5 0" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />

        {/* Paw (waves) */}
        <g className="mochi-paw">
          <ellipse cx="97" cy="98" rx="7" ry="9" fill="#FFFDF9" stroke={ink} strokeWidth="2.2" />
        </g>
        <ellipse cx="23" cy="100" rx="6.5" ry="8.5" fill="#FFFDF9" stroke={ink} strokeWidth="2.2" />
      </g>
    </svg>
  );
}
