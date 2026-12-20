"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";
import { RevealItem } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { experience, type Experience } from "@/content/site";

function hasDetails(e: Experience) {
  return Boolean(e.summary || e.contributions?.length || e.technologies?.length);
}

function Row({ item, index, defaultOpen }: { item: Experience; index: number; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const expandable = hasDetails(item);

  const head = (
    <div className="grid w-full grid-cols-1 gap-y-3 py-9 text-left md:grid-cols-[200px_1fr_auto] md:items-center md:gap-x-10 md:py-11">
      <div className="flex items-center gap-4">
        <span className="eyebrow text-lavender-ink">{String(index + 1).padStart(2, "0")}</span>
        {item.period && <span className="eyebrow text-stone">{item.period}</span>}
      </div>
      <div>
        <h3 className="font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1] tracking-[-0.015em] text-ink transition-transform duration-700 ease-[var(--ease-out-expo)] md:group-hover:translate-x-2">
          {item.organization}
        </h3>
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-stone">
          <span className="font-medium text-ink/85">{item.role}</span>
          {item.type && (
            <>
              <span aria-hidden className="size-1 rounded-full bg-line-strong" />
              <span>{item.type}</span>
            </>
          )}
        </p>
      </div>
      {expandable && (
        <span
          aria-hidden
          className={`hidden size-11 items-center justify-center rounded-full border border-line-strong text-stone transition-[transform,background-color,color] duration-500 group-hover:bg-paper group-hover:text-ink md:inline-flex ${
            open ? "rotate-45 bg-paper text-ink" : ""
          }`}
        >
          <Plus className="size-4" />
        </span>
      )}
    </div>
  );

  return (
    <RevealItem delay={index * 0.04} className="group border-b border-line">
      {expandable ? (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={panelId} className="w-full">
          {head}
        </button>
      ) : (
        head
      )}
      <AnimatePresence initial={false}>
        {expandable && open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pb-12 md:grid-cols-[200px_1fr] md:gap-x-10">
              <div className="hidden md:block" />
              <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
                <div className="space-y-4 text-[15.5px] leading-[1.75] text-stone">
                  {item.summary && <p>{item.summary}</p>}
                  {item.contributions?.length ? (
                    <ul className="space-y-3">
                      {item.contributions.map((c) => (
                        <li key={c} className="flex gap-4">
                          <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-lavender" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                {item.technologies?.length ? (
                  <div>
                    <p className="eyebrow text-stone">Tools & methods</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.technologies.map((t) => (
                        <li key={t} className="rounded-full border border-line-strong bg-paper px-3.5 py-1 text-[12.5px] font-medium text-ink/80">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </RevealItem>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-cream py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="experience-title"
          index="02"
          label="Experience"
          title={
            <>
              Where I&apos;ve been <Serif className="text-lavender-ink">building.</Serif>
            </>
          }
          lede="Roles across AI/ML engineering and full-stack development. Select a role to read more."
        />
        <ol className="border-t border-ink/80">
          {experience.map((item, i) => (
            <Row key={item.organization} item={item} index={i} defaultOpen={i === 0} />
          ))}
        </ol>
      </div>
    </section>
  );
}
