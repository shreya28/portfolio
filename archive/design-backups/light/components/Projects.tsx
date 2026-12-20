"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { GithubIcon } from "./ui/BrandIcons";
import { ArtFrame } from "./visuals/ArtFrame";
import { ProjectModal } from "./ProjectModal";
import { projects, site, type Project } from "@/content/site";

const ease = [0.16, 1, 0.3, 1] as const;

// Alternating, asymmetric compositions so the section reads like a magazine spread.
const layouts = [
  { art: "lg:col-span-7", text: "lg:col-span-4 lg:col-start-9 lg:pt-28", aspect: "aspect-[4/3]" },
  { art: "lg:col-span-6 lg:col-start-7 lg:order-2", text: "lg:col-span-4 lg:col-start-2 lg:order-1", aspect: "aspect-square" },
  { art: "lg:col-span-8", text: "lg:col-span-3 lg:col-start-10 lg:self-end", aspect: "aspect-[16/11]" },
  { art: "lg:col-span-6 lg:col-start-6 lg:order-2", text: "lg:col-span-4 lg:col-start-1 lg:order-1 lg:pt-32", aspect: "aspect-[5/4]" },
];

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink"
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover/link:bg-[length:0%_1px] group-hover/link:bg-right-bottom">
        {children}
      </span>
      <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  );
}

function Chapter({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project, el: HTMLElement) => void }) {
  const l = layouts[index % layouts.length];
  const num = String(index + 1).padStart(2, "0");

  return (
    <article aria-labelledby={`p-${project.id}`} className="grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-x-8">
      <div className={l.art}>
        <motion.div
          initial={{ clipPath: "inset(10% 10% 10% 10% round 28px)", opacity: 0.4 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.4, ease }}
        >
          <button
            type="button"
            onClick={(e) => onOpen(project, e.currentTarget)}
            aria-label={`Open ${project.name} details`}
            className="group relative block w-full overflow-hidden rounded-[28px] border border-line text-left shadow-[var(--shadow-soft)] transition-shadow duration-700 hover:shadow-[var(--shadow-lift)]"
          >
            <div className="transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]">
              <ArtFrame project={project} className={l.aspect} />
            </div>
            <span className="eyebrow pointer-events-none absolute left-6 top-6 text-stone">{project.category}</span>
            <span className="pointer-events-none absolute bottom-5 right-5 inline-flex size-12 items-center justify-center rounded-full bg-ink text-ivory opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <Plus className="size-5" aria-hidden />
            </span>
          </button>
        </motion.div>
      </div>

      <Reveal delay={0.1} className={l.text}>
        <div className="flex items-center gap-4">
          <span className="font-serif text-[22px] italic text-mist">{num}</span>
          <span className="h-px w-10" style={{ background: project.accent }} aria-hidden />
          <span className="eyebrow text-stone">{project.category}</span>
        </div>
        <h3 id={`p-${project.id}`} className="mt-6 font-serif text-[clamp(2.6rem,4.6vw,4.2rem)] leading-[0.95] tracking-[-0.015em] text-ink">
          {project.name}
        </h3>
        <p className="mt-6 text-pretty text-[16.5px] leading-[1.75] text-stone">{project.description}</p>
        <p className="mt-6 text-[13px] font-medium leading-relaxed text-ink/70">{project.focus.join("  ·  ")}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
          <button
            type="button"
            onClick={(e) => onOpen(project, e.currentTarget)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-paper px-5 text-[13.5px] font-semibold text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-ivory"
          >
            View project
          </button>
          {project.live && <TextLink href={project.live}>Live demo</TextLink>}
          {project.github && <TextLink href={project.github}>Source</TextLink>}
        </div>
      </Reveal>
    </article>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="03"
          label="Selected work"
          title={
            <>
              Projects, <Serif className="text-rose-ink">considered.</Serif>
            </>
          }
          lede="Consumer AI, research, security, industrial systems and the web — each with its own problem, and its own shape."
        />
        <div className="divide-y divide-line border-t border-ink/80">
          {projects.map((p, i) => (
            <Chapter
              key={p.id}
              project={p}
              index={i}
              onOpen={(proj, el) => {
                trigger.current = el;
                setActive(proj);
              }}
            />
          ))}
        </div>
        {site.github && (
          <Reveal>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 border-y border-line py-10 md:py-12"
            >
              <span className="flex items-center gap-5">
                <GithubIcon className="size-6 text-stone transition-colors duration-500 group-hover:text-ink" />
                <span className="font-serif text-[clamp(1.8rem,3.4vw,3rem)] leading-none text-ink">
                  More experiments on <Serif className="text-lavender-ink">GitHub</Serif>
                </span>
              </span>
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                <ArrowUpRight className="size-5" aria-hidden />
              </span>
            </a>
          </Reveal>
        )}
      </div>
      <ProjectModal
        project={active}
        onClose={() => {
          setActive(null);
          trigger.current?.focus();
        }}
      />
    </section>
  );
}
