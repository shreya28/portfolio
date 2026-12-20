"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, MessageCircleHeart } from "lucide-react";
import { pastel } from "@/content/pastel";
import { education, site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Cloud, Flower, HeartDoodle, Star } from "./Decor";

function useTyping(words: string[]) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduce) {
      let i = 0;
      const t = setInterval(() => setText(words[(i = (i + 1) % words.length)]), 3000);
      return () => clearInterval(t);
    }
    let w = 0;
    let c = words[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      if (!deleting && c === word.length) {
        deleting = true;
        timer = setTimeout(tick, 1700);
        return;
      }
      if (deleting && c === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        timer = setTimeout(tick, 250);
        return;
      }
      c += deleting ? -1 : 1;
      setText(words[w].slice(0, c));
      timer = setTimeout(tick, deleting ? 28 : 62);
    };
    timer = setTimeout(tick, 1600);
    return () => clearTimeout(timer);
  }, [reduce, words]);
  return text;
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Hero() {
  const typed = useTyping(pastel.roles);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const far = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const mid = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const near = useTransform(scrollYProgress, [0, 1], [0, -190]);

  return (
    <section ref={ref} id="home" aria-labelledby="home-title" className="relative overflow-hidden pb-20 pt-28 sm:pt-36 lg:min-h-[100svh] lg:pb-28">
      <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.09 }}>
          <motion.p variants={item} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#7FD3A2] opacity-70" />
              <span className="relative size-2 rounded-full bg-[#4FB57E]" />
            </span>
            {site.availability}
          </motion.p>

          <motion.h1
            id="home-title"
            variants={item}
            className="mt-6 font-serif text-[clamp(3rem,8vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
          >
            Hi, I&apos;m{" "}
            <span className="whitespace-nowrap">
              <span className="italic text-rose">Shreya!</span>
              <HeartDoodle className="pulse-soft ml-2 inline-block size-[0.5em] -translate-y-[0.4em]" />
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-[34ch] text-pretty font-serif text-[clamp(1.25rem,2.2vw,1.6rem)] leading-snug text-ink">
            {pastel.subtitle}
          </motion.p>

          <motion.p variants={item} className="mt-5 flex min-h-[2rem] items-center gap-2 text-[15px] text-ink-soft">
            <Star className="size-4 shrink-0" color="#B79DFF" />
            <span aria-hidden className="font-medium text-ink">
              {typed}
              <span className="caret ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] rounded bg-violet" />
            </span>
            <span className="sr-only">{pastel.roles.join(" | ")}</span>
          </motion.p>
          <motion.p variants={item} className="mt-1 hidden text-[13px] text-ink-faint sm:block">
            {pastel.roles.join("  |  ")}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex h-[52px] items-center gap-2 rounded-full bg-ink px-7 text-[15px] font-semibold text-cream shadow-[0_14px_30px_-14px_rgb(57_51_68/0.7)] transition-transform hover:-translate-y-0.5"
            >
              Explore My Work <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex h-[52px] items-center gap-2 rounded-full px-7 text-[15px] font-semibold transition-transform hover:-translate-y-0.5"
            >
              Let&apos;s Connect <MessageCircleHeart className="size-4 text-rose" />
            </a>
            <div className="flex items-center gap-1.5 pl-1">
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="glass grid size-11 place-items-center rounded-full transition-transform hover:-translate-y-0.5">
                <GithubIcon className="size-[18px]" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="glass grid size-11 place-items-center rounded-full transition-transform hover:-translate-y-0.5">
                <LinkedinIcon className="size-[18px]" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Illustrated composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-[520px]"
          aria-hidden
        >
          <motion.div style={{ y: far }} className="absolute inset-[6%] rounded-full bg-gradient-to-br from-blue via-lavender to-pink" />
          <motion.div style={{ y: far }} className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_30%_25%,rgb(255_255_255/0.85),transparent_55%)]" />
          {/* Moon */}
          <motion.div style={{ y: mid }} className="absolute right-[18%] top-[14%]">
            <div className="size-16 rounded-full border-[1.5px] border-ink bg-butter shadow-[0_0_40px_10px_rgb(255_242_198/0.9)] sm:size-20" />
          </motion.div>
          {/* Stars */}
          <motion.svg style={{ y: mid }} viewBox="0 0 400 400" className="absolute inset-0">
            {[
              [70, 90, 10],
              [140, 50, 7],
              [320, 180, 8],
              [60, 220, 6],
              [250, 70, 6],
              [350, 300, 7],
            ].map(([cx, cy, r], i) => (
              <path
                key={i}
                className="twinkle"
                style={{ animationDelay: `${i * 0.45}s` }}
                d={`M${cx} ${cy - r}c${r * 0.25} ${r * 0.7} ${r * 0.3} ${r * 0.75} ${r} ${r}c-${r * 0.7} ${r * 0.25} -${r * 0.75} ${r * 0.3} -${r} ${r}c-${r * 0.25} -${r * 0.7} -${r * 0.3} -${r * 0.75} -${r} -${r}c${r * 0.7} -${r * 0.25} ${r * 0.75} -${r * 0.3} ${r} -${r}Z`}
                fill={i % 2 ? "#B79DFF" : "#F5C84C"}
              />
            ))}
          </motion.svg>

          {/* Floating info chips */}
          <motion.div style={{ y: mid }} className="absolute left-[2%] top-[30%]">
            <div className="glass float-a rounded-2xl px-4 py-3 text-left">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-faint">CGPA</p>
              <p className="font-serif text-2xl font-semibold">
                {education.cgpa}
                <span className="text-sm text-ink-faint">/{education.cgpaScale}</span>
              </p>
            </div>
          </motion.div>
          <motion.div style={{ y: near }} className="absolute right-[0%] top-[52%]">
            <div className="glass float-b rounded-2xl px-4 py-3 text-left">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-faint">Researching</p>
              <p className="text-sm font-semibold">RL route planning</p>
            </div>
          </motion.div>

          {/* Clouds + the cloud Mochi sits on */}
          <motion.div style={{ y: near }} className="absolute left-[8%] top-[10%] w-24 opacity-90">
            <Cloud className="float-b w-full" />
          </motion.div>
          <div className="absolute bottom-[14%] left-1/2 w-[62%] -translate-x-1/2">
            <div data-mochi-spot="home" className="mx-auto -mb-[9%] h-[84px] w-[84px]" />
            <Cloud className="w-full drop-shadow-[0_14px_20px_rgb(57_51_68/0.12)]" />
          </div>

          {/* Flowers */}
          <Flower className="float-a absolute bottom-[8%] left-[10%] size-12" />
          <Flower className="float-b absolute bottom-[4%] right-[14%] size-9" petal="#CDBBFF" />
          <Flower className="float-a absolute bottom-[22%] right-[4%] size-7" petal="#9FD8B6" center="#FFF2C6" />
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink lg:inline-flex"
      >
        There&apos;s more to explore <ArrowDown className="size-4 animate-bounce" />
      </a>
    </section>
  );
}
