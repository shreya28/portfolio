"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, site } from "@/content/site";

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0]);
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export function Nav({ resume }: { resume: string | null }) {
  const ids = navItems.map((n) => n.id);
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const pendingTarget = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, Esc to close, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      const target = pendingTarget.current;
      pendingTarget.current = null;
      if (target) {
        // Scroll only after the lock is released, then hand focus to the section.
        const el = document.getElementById(target);
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        history.pushState(null, "", `#${target}`);
        el?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
      } else {
        menuButton.current?.focus();
      }
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
        <nav
          aria-label="Primary"
          className={`mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-6 rounded-full border pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-700 md:h-[60px] md:pl-7 ${
            scrolled || open
              ? "border-line bg-ivory/75 shadow-[var(--shadow-soft)] backdrop-blur-xl backdrop-saturate-150"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#home" className="group flex items-baseline gap-2" aria-label={`${site.name} — back to top`}>
            <span className="font-serif text-[22px] leading-none tracking-[-0.01em] text-ink">Shreya</span>
            <span className="font-serif text-[22px] italic leading-none text-stone transition-colors duration-500 group-hover:text-lavender-ink">
              Sudhakar
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative block px-3 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-stone hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-ink"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {resume && (
              <a
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden h-10 items-center gap-2 rounded-full bg-ink px-5 text-[13px] font-semibold text-ivory transition-colors duration-500 hover:bg-[#3a3836] sm:inline-flex"
              >
                Resume
                <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            )}
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong bg-paper/70 text-ink transition-colors hover:bg-paper lg:hidden"
            >
              {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-40 bg-ivory/95 pt-20 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="container-x flex h-full flex-col justify-between pb-10 pt-6">
              <ul>
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i + 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        pendingTarget.current = item.id;
                        setOpen(false);
                      }}
                      className="flex items-baseline gap-5 border-b border-line py-3"
                    >
                      <span className="eyebrow w-6 text-mist">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={`font-serif text-[clamp(2.1rem,9vw,2.8rem)] leading-tight ${
                          active === item.id ? "italic text-ink" : "text-stone"
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              {resume && (
                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-ivory"
                >
                  View Resume <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
