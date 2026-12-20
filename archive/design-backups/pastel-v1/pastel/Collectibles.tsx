"use client";

import { useState } from "react";
import { BookOpen, Flag, Music, RotateCw, Trophy, type LucideIcon } from "lucide-react";
import type { Achievement } from "@/content/site";

const look: Record<Achievement["kind"], { bg: string; icon: LucideIcon; label: string }> = {
  competition: { bg: "linear-gradient(145deg,#FFF2C6,#FBE4D6)", icon: Trophy, label: "Competition" },
  participation: { bg: "linear-gradient(145deg,#DCEEFF,#E9DFFF)", icon: Flag, label: "Hackathon" },
  learning: { bg: "linear-gradient(145deg,#DDF3E5,#DCEEFF)", icon: BookOpen, label: "Learning" },
};
const tilt = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1", "-rotate-2"];

/** Collectible cards: tap or click to flip for the details. */
export function Collectibles({ items, extras }: { items: Achievement[]; extras: Record<string, string> }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((a, i) => (
        <li key={a.event} className={i === 0 ? "lg:col-span-2" : undefined}>
          <Card a={a} detail={extras[a.event] ?? a.note} rotate={tilt[i % tilt.length]} />
        </li>
      ))}
    </ul>
  );
}

function Card({ a, detail, rotate }: { a: Achievement; detail?: string; rotate: string }) {
  const [flipped, setFlipped] = useState(false);
  const l = look[a.kind];
  const Icon = a.event.includes("Guitar") ? Music : l.icon;
  const face = "absolute inset-0 flex flex-col rounded-[26px] border-[1.5px] border-white p-6 [backface-visibility:hidden]";

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${a.event}: ${a.result}. ${flipped ? "Showing details" : "Flip for details"}`}
      className={`group relative block h-[230px] w-full text-left [perspective:1200px] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1.5 ${rotate}`}
    >
      <span
        className="relative block size-full rounded-[26px] shadow-[0_22px_44px_-28px_rgb(57_51_68/0.6)] transition-transform duration-700 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : undefined }}
      >
        {/* Front */}
        <span className={face} style={{ background: l.bg }} aria-hidden={flipped}>
          <span className="flex items-start justify-between">
            <span className="grid size-12 place-items-center rounded-2xl border-[1.5px] border-ink bg-white">
              <Icon className="size-5" />
            </span>
            <span className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-soft">{l.label}</span>
          </span>
          <span className="mt-auto block font-serif text-[1.45rem] font-semibold leading-tight">{a.event}</span>
          <span className="mt-2 flex items-center justify-between">
            <span className="rounded-full bg-ink px-3 py-1 text-[12px] font-bold text-cream">{a.result}</span>
            <RotateCw className="size-4 text-ink-faint transition-transform group-hover:rotate-90" aria-hidden />
          </span>
        </span>
        {/* Back */}
        <span className={`${face} [transform:rotateY(180deg)] bg-white`} aria-hidden={!flipped}>
          <span className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">{l.label}</span>
          <span className="mt-2 block font-serif text-xl font-semibold leading-tight">{a.event}</span>
          <span className="mt-3 block space-y-1 text-[14.5px] leading-relaxed text-ink-soft">
            {a.organizer && <span className="block">By {a.organizer}</span>}
            <span className="block font-semibold text-ink">{a.result}</span>
            {detail && <span className="block">{detail}</span>}
          </span>
          <span className="mt-auto text-xs text-ink-faint">Tap to flip back</span>
        </span>
      </span>
    </button>
  );
}
