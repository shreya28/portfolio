"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroArt } from "./HeroArt";
import { IconLink, LinkButton } from "./ui/Button";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { education, site } from "@/content/site";

const ease = [0.16, 1, 0.3, 1] as const;

const lines: { text: string; italic?: boolean }[] = [
  { text: "Thoughtfully" },
  { text: "engineered." },
  { text: "Intelligently", italic: true },
  { text: "imagined.", italic: true },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease, delay },
});

export function Hero({ resume }: { resume: string | null }) {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Delicate backdrop: hairline grid fading toward the edges */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="hairline-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent_80%)]" />
        <div className="absolute -left-40 top-20 size-[520px] rounded-full bg-lavender-soft blur-3xl" />
      </div>

      <div className="container-x grid min-h-[100svh] items-center gap-16 pb-24 pt-32 md:pt-40 lg:grid-cols-12 lg:gap-10 lg:pb-20">
        <div className="lg:col-span-7">
          <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="eyebrow text-ink">{site.name}</span>
            <span className="inline-flex items-center gap-2 text-[13px] text-stone">
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-sage opacity-80 motion-reduce:hidden" />
                <span className="relative size-1.5 rounded-full bg-sage-ink" />
              </span>
              {site.availability}
            </span>
          </motion.div>

          <h1 id="hero-title" className="mt-10 font-serif text-[clamp(3.4rem,7.4vw,7.2rem)] leading-[0.92] tracking-[-0.025em] text-ink">
            <span className="sr-only">{site.name} — </span>
            {lines.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${line.italic ? "italic text-lavender-ink" : ""} ${i === 1 || i === 3 ? "pl-[0.9em] md:pl-[1.4em]" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.3, ease, delay: 0.12 + i * 0.09 }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...fadeUp(0.6)} className="eyebrow mt-10 text-stone">
            {site.role}
          </motion.p>

          <motion.p {...fadeUp(0.7)} className="mt-5 max-w-[520px] text-pretty text-[17px] leading-[1.75] text-stone md:text-[18px]">
            {site.intro}
          </motion.p>

          <motion.div {...fadeUp(0.8)} className="mt-10 flex flex-wrap items-center gap-3">
            <LinkButton href="#projects" icon={<ArrowDown className="size-4" aria-hidden />}>
              Explore My Work
            </LinkButton>
            {resume && (
              <LinkButton href={resume} external variant="ghost" icon={<ArrowUpRight className="size-4" aria-hidden />}>
                View My Resume
              </LinkButton>
            )}
            <div className="flex items-center gap-2 sm:ml-1">
              {site.linkedin && (
                <IconLink href={site.linkedin} label="LinkedIn">
                  <LinkedinIcon className="size-[17px]" />
                </IconLink>
              )}
              {site.github && (
                <IconLink href={site.github} label="GitHub">
                  <GithubIcon className="size-[17px]" />
                </IconLink>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="px-6 sm:px-10 lg:col-span-5 lg:px-0"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.6, ease, delay: 0.25 }}
        >
          <HeroArt />
        </motion.div>
      </div>

      {/* Meta rail */}
      <motion.div {...fadeUp(1)} className="container-x pb-10">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 md:grid-cols-4">
          {[
            ["Studying", `B.Tech CSE · ${education.institutionShort}`],
            ["CGPA", `${education.cgpa} / ${education.cgpaScale}`],
            ["Currently", "AI/ML Engineer Intern"],
            ["Research", "SmartRoute AI · UROP"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="eyebrow text-mist">{k}</dt>
              <dd className="mt-2 text-[15px] font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
