"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useSpring } from "framer-motion";
import { Heart, RotateCcw, X } from "lucide-react";
import { Bunny } from "./Bunny";
import { guideLines, pastelNav } from "@/content/pastel";

/**
 * Mochi, the portfolio guide.
 *
 * Each section marks a free spot with `data-mochi-spot="<section id>"` (placed in
 * whitespace beside headings or inside illustrations). Mochi stands on the spot
 * of the section being read while it is on screen, and otherwise walks to a
 * resting corner — so she never covers text. She speaks once per section,
 * can be clicked to repeat herself, and can be hidden for the session.
 */

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
const HIDE_KEY = "mochi-hidden";

export function Guide() {
  const reduce = useReducedMotion();
  const [size, setSize] = useState(84);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState("home");
  const [bubble, setBubble] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(-1);
  const [below, setBelow] = useState(false);
  const [onRight, setOnRight] = useState(true);
  const [greeting, setGreeting] = useState(true);
  const [hasTip, setHasTip] = useState(false);

  const spring = { stiffness: 55, damping: 17, mass: 1 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const seen = useRef(new Set<string>());
  const travelKey = useRef("");
  const traveling = useRef(false);
  const targetRef = useRef({ x: 0, y: 0 });
  const bubbleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dwellTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const activeRef = useRef(active);
  activeRef.current = active;

  const say = useCallback((text: string, ms = 6000) => {
    setBubble(text);
    clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(null), ms);
    setHasTip(false);
  }, []);

  /**
   * Automatic tips. On narrow screens Mochi rests over the content, so instead
   * of popping a bubble she shows a small dot and waits to be tapped.
   */
  const announce = useCallback(
    (text: string, ms?: number) => {
      if (window.innerWidth < 900) setHasTip(true);
      else say(text, ms);
    },
    [say],
  );

  // ---- Where should Mochi be? ----
  const place = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const s = w < 640 ? 60 : w < 1100 ? 70 : 84;
    setSize(s);
    const rest = { x: w - s - 14, y: h - s - 16 };

    let target = rest;
    let key = "rest";
    if (w >= 900) {
      const spot = document.querySelector<HTMLElement>(`[data-mochi-spot="${activeRef.current}"]`);
      if (spot) {
        const r = spot.getBoundingClientRect();
        const visible = r.bottom > 80 && r.top < h - 40 && r.width > 0;
        if (visible) {
          target = { x: clamp(r.left + r.width / 2 - s / 2, 8, w - s - 8), y: clamp(r.bottom - s, 72, h - s - 8) };
          key = `spot:${activeRef.current}`;
        }
      }
    }

    targetRef.current = target;
    setBelow(target.y < 230);
    setOnRight(target.x > w / 2);

    if (!ready || reduce) {
      x.jump(target.x);
      y.jump(target.y);
      travelKey.current = key;
      setReady(true);
      return;
    }
    if (key !== travelKey.current) {
      travelKey.current = key;
      traveling.current = true;
      const dx = target.x - x.get();
      if (Math.abs(dx) > 4) setFacing(dx > 0 ? 1 : -1);
    }
    if (traveling.current) {
      x.set(target.x);
      y.set(target.y);
    } else {
      // Already standing on this spot: stick to it while the page scrolls.
      x.jump(target.x);
      y.jump(target.y);
    }
  }, [ready, reduce, x, y]);

  const onMotion = () => {
    const moving = Math.hypot(x.getVelocity(), y.getVelocity()) > 30;
    setWalking((w) => (w === moving ? w : moving));
    const t = targetRef.current;
    if (traveling.current && !moving && Math.abs(x.get() - t.x) < 1.5 && Math.abs(y.get() - t.y) < 1.5) {
      traveling.current = false;
    }
  };
  useMotionValueEvent(x, "change", onMotion);
  useMotionValueEvent(y, "change", onMotion);

  useEffect(() => {
    place();
    const onMove = () => place();
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
    };
  }, [place]);

  useEffect(() => {
    place();
  }, [active, place]);

  // ---- Which section is being read? ----
  useEffect(() => {
    const els = pastelNav.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // ---- Hidden preference + greeting ----
  useEffect(() => {
    try {
      if (sessionStorage.getItem(HIDE_KEY) === "1") setHidden(true);
    } catch {}
    const t = setTimeout(() => {
      seen.current.add("home");
      if (activeRef.current === "home") announce(guideLines.home, 7000);
    }, 900);
    const g = setTimeout(() => setGreeting(false), 4200);
    return () => {
      clearTimeout(t);
      clearTimeout(g);
    };
  }, [announce]);

  // ---- Speak once per section, only after the reader settles there ----
  useEffect(() => {
    clearTimeout(dwellTimer.current);
    if (hidden || seen.current.has(active)) return;
    dwellTimer.current = setTimeout(() => {
      seen.current.add(active);
      announce(guideLines[active] ?? "");
    }, 700);
    return () => clearTimeout(dwellTimer.current);
  }, [active, hidden, announce]);

  useEffect(() => () => clearTimeout(bubbleTimer.current), []);

  function hide() {
    setBubble(null);
    setHidden(true);
    try {
      sessionStorage.setItem(HIDE_KEY, "1");
    } catch {}
  }
  function show() {
    setHidden(false);
    try {
      sessionStorage.removeItem(HIDE_KEY);
    } catch {}
    say(guideLines[active] ?? guideLines.home);
  }
  function replay() {
    seen.current = new Set(["home"]);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    say(guideLines.home, 7000);
  }

  if (hidden) {
    return (
      <button
        type="button"
        onClick={show}
        className="glass fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2 rounded-full pl-2 pr-4 text-sm font-medium text-ink"
        aria-label="Bring back Mochi, the portfolio guide"
      >
        <Bunny className="size-8" />
        Mochi
      </button>
    );
  }

  const waving = greeting || active === "contact";

  return (
    <motion.div
      className="fixed left-0 top-0 z-40"
      style={{ x, y, width: size, height: size, opacity: ready ? 1 : 0 }}
      initial={false}
    >
      <button
        type="button"
        onClick={() => (bubble ? setBubble(null) : say(guideLines[active] ?? guideLines.home))}
        aria-label={hasTip ? "Mochi has a tip about this section. Show it." : "Mochi, your portfolio guide. Show a tip about this section."}
        aria-expanded={!!bubble}
        className="group relative block size-full rounded-full"
      >
        {hasTip && !bubble && (
          <span aria-hidden className="absolute right-0 top-1 z-10 flex size-3.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-rose opacity-60" />
            <span className="relative size-3.5 rounded-full border-2 border-cream bg-rose" />
          </span>
        )}
        <Bunny className="size-full drop-shadow-[0_6px_10px_rgb(57_51_68/0.12)] transition-transform group-hover:-translate-y-0.5" walking={walking} waving={waving} facing={facing} />
      </button>

      <AnimatePresence>
        {bubble && (
          <motion.div
            key={bubble}
            role="status"
            initial={{ opacity: 0, y: below ? -6 : 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className={`glass absolute w-[min(270px,calc(100vw-32px))] rounded-2xl p-4 text-left text-sm leading-relaxed text-ink ${
              below ? "top-full mt-2" : "bottom-full mb-2"
            } ${onRight ? "right-0 origin-bottom-right" : "left-0 origin-bottom-left"}`}
          >
            <p className="pr-5">{bubble}</p>
            <div className="mt-3 flex items-center gap-3 text-xs font-medium text-ink-soft">
              <button type="button" onClick={replay} className="inline-flex items-center gap-1 hover:text-ink">
                <RotateCcw className="size-3.5" /> Replay intro
              </button>
              <button type="button" onClick={hide} className="inline-flex items-center gap-1 hover:text-ink">
                <Heart className="size-3.5" /> Hide Mochi
              </button>
            </div>
            <button
              type="button"
              onClick={() => setBubble(null)}
              aria-label="Close tip"
              className="absolute right-2 top-2 grid size-7 place-items-center rounded-full text-ink-faint hover:bg-white hover:text-ink"
            >
              <X className="size-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
