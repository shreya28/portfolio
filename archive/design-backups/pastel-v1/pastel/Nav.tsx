"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { pastelNav } from "@/content/pastel";
import { ModeSwitch } from "@/components/ui/ModeSwitch";
import { HeartDoodle } from "./Decor";

export function Nav({ resume }: { resume: string | null }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3">
        <a
          href="#home"
          className={`glass inline-flex h-12 items-center gap-2 rounded-full pl-3 pr-4 font-serif text-[17px] font-semibold transition-shadow ${scrolled ? "soft-shadow" : ""}`}
        >
          <HeartDoodle className="size-5" />
          Shreya<span className="text-rose">.</span>
        </a>

        <nav aria-label="Sections" className={`glass hidden h-12 items-center rounded-full px-1.5 lg:flex ${scrolled ? "soft-shadow" : ""}`}>
          <ul className="flex items-center">
            {pastelNav.map((n) => {
              const on = n.id === active;
              return (
                <li key={n.id} className="relative">
                  {on && (
                    <motion.span
                      layoutId="pastel-nav-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-pink to-lavender"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <a
                    href={`#${n.id}`}
                    aria-current={on ? "location" : undefined}
                    className={`relative block rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors ${on ? "text-ink" : "text-ink-soft hover:text-ink"}`}
                  >
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {resume && (
            <a
              href={resume}
              download=""
              className="hidden h-12 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Resume <Download className="size-4" />
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="pastel-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="glass grid size-12 place-items-center rounded-full lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="pastel-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass mx-auto mt-2 max-w-[1180px] origin-top rounded-3xl p-3 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1">
              {pastelNav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={n.id === active ? "location" : undefined}
                    className={`block rounded-2xl px-4 py-3 text-[15px] font-medium ${n.id === active ? "bg-pink" : "hover:bg-white"}`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line px-2 pt-3">
              <ModeSwitch current="pastel" />
              {resume && (
                <a href={resume} download="" className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-cream">
                  Resume <Download className="size-4" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
