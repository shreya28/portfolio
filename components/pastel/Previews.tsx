/**
 * Small animated illustrations of each project. They describe what the product
 * does — no invented numbers or metrics.
 */

const INK = "#40344F";

export function ProjectPreview({ id }: { id: string }) {
  switch (id) {
    case "smartroute":
      return <RoutePreview />;
    case "marketmind":
      return <MarketPreview />;
    case "bondly":
      return <BondlyPreview />;
    case "industrialtwin":
      return <TwinPreview />;
    case "zolra":
      return <ZolraPreview />;
    default:
      return <DietPreview />;
  }
}

function RoutePreview() {
  const blocks = [
    [40, 30, 70, 46],
    [140, 30, 50, 70],
    [230, 30, 90, 40],
    [40, 110, 50, 60],
    [120, 130, 80, 40],
    [240, 100, 60, 70],
    [330, 90, 40, 80],
  ];
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#EEF6FF" />
      {blocks.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="10" fill="#fff" stroke={INK} strokeOpacity="0.25" />
      ))}
      {/* Disruption */}
      <g>
        <rect x="205" y="80" width="26" height="26" rx="7" fill="#F8DDE8" stroke="#D9668F" strokeWidth="1.5" />
        <path d="M212 87 l12 12 M224 87 l-12 12" stroke="#D9668F" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path
        d="M25 185 V95 H105 V115 H110 V185 H220 V120 H310 V80 H385"
        pathLength={1}
        className="draw-path"
        fill="none"
        stroke="#5B8FD6"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="185" r="7" fill="#fff" stroke="#5B8FD6" strokeWidth="3" />
      <g className="pulse-soft">
        <circle cx="385" cy="80" r="9" fill="#5B8FD6" />
        <circle cx="385" cy="80" r="3.5" fill="#fff" />
      </g>
      <text x="22" y="20" fontSize="11" fontWeight="700" fill={INK} opacity="0.55" fontFamily="ui-sans-serif">
        RL AGENT · REROUTING AROUND DISRUPTION
      </text>
    </svg>
  );
}

function MarketPreview() {
  const shops = [
    [62, 62], [78, 78], [92, 58], [74, 50], [104, 76],
    [186, 48], [202, 62], [214, 44],
    [70, 142], [88, 154], [100, 136], [82, 130],
  ];
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#F3EEFF" />
      <rect x="28" y="26" width="222" height="150" rx="14" fill="#fff" stroke={INK} strokeOpacity="0.3" />
      <path d="M28 104 C 90 88, 170 120, 250 98 M140 26 C 152 76, 128 126, 144 176" stroke="#E9DFFF" strokeWidth="7" fill="none" />
      <circle cx="82" cy="65" r="34" fill="#9B7BE0" opacity="0.14" />
      <circle cx="200" cy="52" r="24" fill="#9B7BE0" opacity="0.14" />
      <circle cx="85" cy="141" r="28" fill="#9B7BE0" opacity="0.14" />
      {shops.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#9B7BE0" />
      ))}
      <circle cx="196" cy="136" r="27" fill="#FFF3DC" stroke="#E0A33A" strokeWidth="1.5" strokeDasharray="5 4" />
      <g className="float-a">
        <path d="M196 148 c -9 -11 -10 -15 -10 -19 a 10 10 0 0 1 20 0 c 0 4 -1 8 -10 19 z" fill="#E0A33A" />
        <circle cx="196" cy="129" r="3.5" fill="#fff" />
      </g>
      <rect x="268" y="26" width="106" height="150" rx="14" fill="#fff" stroke={INK} strokeOpacity="0.3" />
      <path d="M282 92 C 304 86, 332 62, 360 46" stroke="#5FAE8B" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M282 92 C 304 88, 332 80, 360 72" stroke="#9B7BE0" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M282 92 C 304 94, 332 98, 360 100" stroke="#D9668F" strokeWidth="3" fill="none" strokeLinecap="round" />
      {[34, 25, 16].map((w, i) => (
        <rect key={i} x={321 - w} y={122 + i * 15} width={w * 2} height="8" rx="4" fill="#9B7BE0" opacity={0.75 - i * 0.2} />
      ))}
      <text x="28" y="18" fontSize="11" fontWeight="700" fill={INK} opacity="0.55" fontFamily="ui-sans-serif">
        MAP · GAPS · FEASIBILITY
      </text>
    </svg>
  );
}

function BondlyPreview() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#FDEEF4" />
      <rect x="150" y="14" width="100" height="186" rx="22" fill="#fff" stroke={INK} strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="182" y="24" width="36" height="6" rx="3" fill={INK} opacity="0.15" />
      <g className="pulse-soft" transform="translate(200 82)">
        <path d="M0 22 s-26 -15 -26 -31 c0 -9 7 -15 14 -15 c5 0 9 3 12 7 c3 -4 7 -7 12 -7 c7 0 14 6 14 15 c0 16 -26 31 -26 31Z" fill="#F29BBB" stroke={INK} strokeWidth="1.5" />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(166 ${128 + i * 20})`}>
          <circle cx="6" cy="6" r="6" fill={["#F8DDE8", "#E9DFFF", "#FFF2C6"][i]} stroke={INK} strokeOpacity="0.3" />
          <rect x="18" y="3" width={[52, 40, 58][i]} height="6" rx="3" fill={INK} opacity="0.2" />
        </g>
      ))}
      <g className="float-a">
        <rect x="40" y="50" width="86" height="40" rx="12" fill="#fff" stroke={INK} strokeOpacity="0.2" />
        <text x="83" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B0466F" fontFamily="ui-sans-serif">
          Memories
        </text>
      </g>
      <g className="float-b">
        <rect x="276" y="110" width="94" height="40" rx="12" fill="#fff" stroke={INK} strokeOpacity="0.2" />
        <text x="323" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B0466F" fontFamily="ui-sans-serif">
          Celebrations
        </text>
      </g>
    </svg>
  );
}

function TwinPreview() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full overflow-hidden" aria-hidden>
      <rect width="400" height="200" fill="#FFF8DF" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${40 + i * 58} 40)`}>
          <rect width="46" height="130" rx="8" fill="#fff" stroke={INK} strokeOpacity="0.35" />
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <g key={r}>
              <rect x="7" y={10 + r * 19} width="32" height="12" rx="3" fill="#FFF2C6" />
              <circle cx="33" cy={16 + r * 19} r="2" fill={r === 2 && i === 1 ? "#D9668F" : "#4FB57E"} className={r === 2 && i === 1 ? "pulse-soft" : undefined} />
            </g>
          ))}
        </g>
      ))}
      <rect x="230" y="40" width="140" height="130" rx="14" fill="#fff" stroke={INK} strokeOpacity="0.25" />
      <text x="244" y="60" fontSize="10" fontWeight="700" fill={INK} opacity="0.55" fontFamily="ui-sans-serif">
        COOLING · SENSOR TWIN
      </text>
      <svg x="236" y="70" width="128" height="90" viewBox="0 0 128 90">
        <g className="wave-line">
          <path d="M0 50 q15 -30 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="#E0A526" strokeWidth="2.5" />
          <path d="M0 64 q15 -14 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="#8CC8FF" strokeWidth="2" />
        </g>
      </svg>
    </svg>
  );
}

function DietPreview() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#EAF8EF" />
      <g transform="translate(120 100)">
        <circle r="70" fill="#fff" stroke={INK} strokeOpacity="0.25" />
        <circle r="48" fill="none" stroke="#DDF3E5" strokeWidth="18" />
        <circle r="48" fill="none" stroke="#7FD3A2" strokeWidth="18" pathLength={1} className="draw-path" transform="rotate(-90)" />
        <text y="-2" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-sans-serif">
          Daily
        </text>
        <text y="13" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-sans-serif">
          target
        </text>
      </g>
      {["Breakfast", "Lunch", "Dinner"].map((m, i) => (
        <g key={m} transform={`translate(226 ${46 + i * 42})`} className={i === 1 ? "float-a" : undefined}>
          <rect width="140" height="32" rx="10" fill="#fff" stroke={INK} strokeOpacity="0.2" />
          <circle cx="16" cy="16" r="6" fill={["#FFF2C6", "#FBE4D6", "#E9DFFF"][i]} stroke={INK} strokeOpacity="0.3" />
          <text x="30" y="20" fontSize="11" fontWeight="600" fill={INK} fontFamily="ui-sans-serif">
            {m}
          </text>
          <rect x="92" y="13" width="36" height="6" rx="3" fill="#7FD3A2" opacity="0.7" />
        </g>
      ))}
    </svg>
  );
}

/** Weekly founder check-ins with one at-risk alert — what the cohort tools do, no real data. */
function ZolraPreview() {
  const rows = [
    { name: "Startup A", ok: true },
    { name: "Startup B", ok: false },
    { name: "Startup C", ok: true },
  ];
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#F1EDFF" />
      <text x="40" y="38" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-sans-serif">
        Weekly check-ins
      </text>
      {rows.map((r, i) => (
        <g key={r.name} transform={`translate(40 ${52 + i * 44})`} className={!r.ok ? "float-a" : undefined}>
          <rect width="220" height="34" rx="10" fill="#fff" stroke={r.ok ? INK : "#FF6FA5"} strokeOpacity={r.ok ? 0.2 : 0.9} strokeWidth={r.ok ? 1 : 2} />
          <circle cx="18" cy="17" r="7" fill={r.ok ? "#BCEFD9" : "#FFD3E2"} stroke={INK} strokeOpacity="0.3" />
          <text x="34" y="21" fontSize="11" fontWeight="600" fill={INK} fontFamily="ui-sans-serif">
            {r.name}
          </text>
          <text x="208" y="21" textAnchor="end" fontSize="10.5" fontWeight="700" fill={r.ok ? "#2F8F5B" : "#D6366F"} fontFamily="ui-sans-serif">
            {r.ok ? "On track" : "At risk"}
          </text>
        </g>
      ))}
      <g transform="translate(290 60)">
        <rect width="80" height="96" rx="14" fill="#fff" stroke={INK} strokeOpacity="0.2" />
        <text x="40" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fontFamily="ui-sans-serif">
          CSV import
        </text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x="16" y={38 + i * 16} width="48" height="8" rx="4" fill="#DCCBFF" opacity={0.9 - i * 0.2} />
        ))}
      </g>
    </svg>
  );
}
