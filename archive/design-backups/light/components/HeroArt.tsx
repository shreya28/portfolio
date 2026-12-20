"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

/**
 * Hero composition: an architectural arch holding soft translucent colour
 * fields (lavender, rose, sage) beneath a fine-line drawing of an orbiting
 * network — "intelligence, by design". Responds gently to the pointer;
 * everything is static under reduced motion.
 */
export function HeroArt() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });
  const fieldX = useTransform(sx, (v) => v * -14);
  const fieldY = useTransform(sy, (v) => v * -14);
  const lineX = useTransform(sx, (v) => v * 8);
  const lineY = useTransform(sy, (v) => v * 8);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  const cx = 200;
  const cy = 250;
  const nodes = [
    { r: 70, a: -30 },
    { r: 70, a: 150 },
    { r: 118, a: 40 },
    { r: 118, a: 215 },
    { r: 118, a: 300 },
    { r: 162, a: 105 },
    { r: 162, a: 255 },
  ].map((n) => ({
    x: cx + Math.cos((n.a * Math.PI) / 180) * n.r,
    y: cy + Math.sin((n.a * Math.PI) / 180) * n.r,
  }));

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px]" aria-hidden>
      {/* The arch */}
      <div className="absolute inset-0 overflow-hidden rounded-b-[28px] rounded-t-[999px] border border-line-strong bg-[linear-gradient(180deg,#f1ecf7_0%,#f7f0ed_55%,#eff2eb_100%)] shadow-[var(--shadow-lift)]">
        <motion.div className="absolute inset-0" style={{ x: fieldX, y: fieldY }}>
          <div className="anim-drift-a absolute left-[-12%] top-[8%] size-[70%] rounded-full bg-lavender/55 blur-3xl mix-blend-multiply" />
          <div className="anim-drift-b absolute right-[-18%] top-[34%] size-[66%] rounded-full bg-rose/60 blur-3xl mix-blend-multiply" />
          <div className="anim-drift-a absolute bottom-[-14%] left-[10%] size-[62%] rounded-full bg-sage/55 blur-3xl mix-blend-multiply [animation-delay:-9s]" />
        </motion.div>

        <motion.svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" style={{ x: lineX, y: lineY }}>
          <defs>
            <pattern id="ha-dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" fill="rgba(37,37,37,0.16)" />
            </pattern>
            <radialGradient id="ha-fade">
              <stop offset="40%" stopColor="white" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="ha-mask">
              <rect width="400" height="500" fill="url(#ha-fade)" />
            </mask>
          </defs>
          <rect width="400" height="500" fill="url(#ha-dots)" mask="url(#ha-mask)" />

          {/* Concentric orbits */}
          {[70, 118, 162].map((r, i) => (
            <circle
              key={r}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="rgba(37,37,37,0.22)"
              strokeWidth="0.75"
              strokeDasharray={i === 1 ? "2 5" : undefined}
            />
          ))}
          <ellipse cx={cx} cy={cy} rx="185" ry="58" fill="none" stroke="rgba(110,95,156,0.45)" strokeWidth="0.75" transform={`rotate(-24 ${cx} ${cy})`} />
          <line x1={cx} y1="40" x2={cx} y2="470" stroke="rgba(37,37,37,0.1)" strokeWidth="0.75" />
          <line x1="20" y1={cy} x2="380" y2={cy} stroke="rgba(37,37,37,0.1)" strokeWidth="0.75" />

          {/* Connections */}
          {nodes.map((n, i) =>
            nodes.slice(i + 1).map((m, k) =>
              (i + k) % 3 === 0 ? (
                <line key={`${i}-${k}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke="rgba(37,37,37,0.14)" strokeWidth="0.6" />
              ) : null,
            ),
          )}
          {nodes.map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r="5" fill="#faf9f6" stroke="rgba(37,37,37,0.55)" strokeWidth="0.9" />
              {i % 3 === 0 && <circle cx={n.x} cy={n.y} r="2" fill="#6e5f9c" />}
            </g>
          ))}

          {/* Slow orbiting satellite */}
          <g className="anim-spin" style={{ transformBox: "view-box", transformOrigin: `${cx}px ${cy}px`, animationDuration: "48s" }}>
            <circle cx={cx + 162} cy={cy} r="7" fill="#252525" />
            <circle cx={cx + 162} cy={cy} r="14" fill="none" stroke="rgba(37,37,37,0.25)" strokeWidth="0.75" />
          </g>

          {/* Core */}
          <circle cx={cx} cy={cy} r="22" fill="#faf9f6" stroke="#252525" strokeWidth="0.9" />
          <circle cx={cx} cy={cy} r="7" fill="#6e5f9c" />
        </motion.svg>
      </div>

      {/* Circular mark */}
      <div className="absolute -right-5 -top-3 size-28 rounded-full border border-line-strong bg-ivory/80 backdrop-blur-sm md:-right-8 md:size-32">
        <svg viewBox="0 0 120 120" className="anim-spin h-full w-full" style={{ animationDuration: "40s" }}>
          <defs>
            <path id="ha-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
          </defs>
          <text fontSize="9.6" letterSpacing="3.2" fill="#6d6964" style={{ fontFamily: "var(--font-manrope)", fontWeight: 600 }}>
            <textPath href="#ha-circle">AI · MACHINE LEARNING · SOFTWARE ·</textPath>
          </text>
        </svg>
        <span className="absolute inset-0 m-auto size-2 rounded-full bg-lavender-ink" />
      </div>

      {/* Caption */}
      <div className="absolute -bottom-6 -left-4 rounded-2xl border border-line bg-paper/90 px-5 py-4 shadow-[var(--shadow-soft)] backdrop-blur md:-left-10">
        <p className="eyebrow text-mist">Fig. 01</p>
        <p className="mt-1 font-serif text-[19px] italic leading-tight text-ink">Intelligence, by design</p>
      </div>
    </div>
  );
}
