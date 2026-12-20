"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { site } from "@/content/site";
import { pastel } from "@/content/pastel";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ModeSwitch } from "@/components/ui/ModeSwitch";
import { Reveal } from "@/components/ui/Reveal";
import { Cloud, Flower, HeartDoodle, Star } from "./Decor";

export function Contact({ resume }: { resume: string | null }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  const links = [
    { label: "LinkedIn", href: site.linkedin, icon: LinkedinIcon, bg: "bg-blue" },
    { label: "GitHub", href: site.github, icon: GithubIcon, bg: "bg-lavender" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative px-3 pb-10 pt-24 sm:px-5 md:pt-32">
      <Reveal className="mx-auto max-w-[1180px]">
        <div className="relative overflow-hidden rounded-[40px] border border-white bg-gradient-to-br from-pink via-lavender to-blue p-7 sm:p-10 md:p-14">
          <Star className="twinkle absolute left-[46%] top-10 size-5" />
          <Star className="twinkle absolute right-[30%] top-[20%] size-4 [animation-delay:1s]" color="#fff" />
          <Cloud className="float-b absolute -right-6 top-8 w-32 opacity-80" />

          <div className="relative grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                <HeartDoodle className="size-4" /> Let&apos;s be friends
              </p>
              <h2 id="contact-title" className="mt-4 text-balance font-serif text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.02em]">
                Have something <span className="italic text-rose">exciting</span> in mind?
              </h2>
              <p className="mt-5 max-w-[44ch] text-lg text-ink-soft">{pastel.contactIntro}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink px-7 text-[15px] font-semibold text-cream shadow-[0_14px_30px_-14px_rgb(57_51_68/0.7)] transition-transform hover:-translate-y-0.5"
                >
                  <Mail className="size-4" /> Say hello
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="glass inline-flex h-14 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-transform hover:-translate-y-0.5"
                >
                  {copied ? <Check className="size-4 text-[#2F8257]" /> : <Copy className="size-4" />}
                  <span aria-live="polite">{copied ? "Email copied!" : site.email}</span>
                </button>
              </div>

              <ul className="mt-6 flex flex-wrap gap-3">
                {links.map(({ label, href, icon: Icon, bg }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-12 items-center gap-2 rounded-full border border-white px-5 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${bg}`}
                    >
                      <Icon className="size-4" /> {label} <ArrowUpRight className="size-3.5" />
                    </a>
                  </li>
                ))}
                {resume && (
                  <li>
                    <a
                      href={resume}
                      download=""
                      className="inline-flex h-12 items-center gap-2 rounded-full border border-white bg-butter px-5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                    >
                      <Download className="size-4" /> Resume
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Little hill where Mochi waves goodbye */}
            <div className="relative mx-auto hidden h-[260px] w-full max-w-[340px] lg:block" aria-hidden>
              <div className="absolute inset-x-0 bottom-0 h-[110px] rounded-t-[50%] border-[1.5px] border-b-0 border-ink/70 bg-mint" />
              <div data-mochi-spot="contact" className="absolute bottom-[96px] left-1/2 size-[84px] -translate-x-1/2" />
              <div className="absolute bottom-[100px] right-[8%] rotate-6 rounded-xl border-[1.5px] border-ink/70 bg-cream px-3 py-2 font-serif text-sm font-semibold italic shadow-sm">
                say hi! ♡
                <span className="absolute -bottom-6 left-1/2 h-6 w-[3px] -translate-x-1/2 bg-ink/60" />
              </div>
              <Flower className="float-a absolute bottom-6 left-[12%] size-10" />
              <Flower className="float-b absolute bottom-10 right-[14%] size-8" petal="#CDBBFF" />
              <Flower className="float-a absolute bottom-3 left-[48%] size-7" petal="#FFE38A" center="#F8C9DA" />
            </div>
          </div>
        </div>
      </Reveal>

      <footer className="mx-auto mt-10 flex max-w-[1180px] flex-col items-center justify-between gap-5 px-3 pb-6 text-sm text-ink-soft md:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name} · Built with Next.js
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs">Design mode</span>
          <ModeSwitch current="pastel" className="bg-white/70" />
          <a href="#home" aria-label="Back to top" className="glass grid size-10 place-items-center rounded-full">
            <ArrowUp className="size-4" />
          </a>
        </div>
      </footer>
    </section>
  );
}
