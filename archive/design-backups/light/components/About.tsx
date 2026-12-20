import { Reveal } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { SectionLabel } from "./ui/SectionHeader";
import { about, education, experience, projects } from "@/content/site";

export function About() {
  const [a, b, c, d, rest] = about.statement;
  const stats = [
    { value: education.cgpa, unit: `/ ${education.cgpaScale}`, label: "Cumulative GPA", note: "B.Tech CSE, SRMIST" },
    { value: String(experience.length).padStart(2, "0"), label: "Engineering roles", note: "AI/ML & full-stack" },
    { value: String(projects.length).padStart(2, "0"), label: "Projects built", note: "From research to product" },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="01" label="About" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            id="about-title"
            className="mt-12 max-w-[1180px] text-balance font-serif text-[clamp(2.3rem,5vw,4.6rem)] leading-[1.08] tracking-[-0.015em] text-ink"
          >
            {a} <Serif className="text-lavender-ink">{b}</Serif> {c} <Serif className="text-rose-ink">{d}</Serif>{" "}
            <span className="text-stone/80">{rest}</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-16 md:mt-28 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="space-y-6 text-pretty text-[17px] leading-[1.8] text-stone">
              {about.paragraphs.map((p, i) => (
                <p key={p} className={i === 0 ? "text-ink" : ""}>
                  {p}
                </p>
              ))}
            </div>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Interests">
              {about.interests.map((i) => (
                <li key={i} className="rounded-full border border-line-strong bg-paper/60 px-4 py-1.5 text-[13px] font-medium text-ink/80">
                  {i}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <dl className="border-t border-ink/80">
              {about.facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[112px_1fr] gap-4 border-b border-line py-5 md:grid-cols-[150px_1fr]">
                  <dt className="eyebrow pt-1 text-mist">{k}</dt>
                  <dd className="text-[15.5px] leading-relaxed text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Statistics band */}
        <Reveal className="mt-24 md:mt-32">
          <div className="grid overflow-hidden rounded-[28px] border border-line bg-cream sm:grid-cols-3">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`relative px-8 py-10 md:px-10 md:py-14 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}
              >
                <p className="eyebrow text-stone">{s.label}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-serif text-[clamp(3.6rem,7vw,6rem)] leading-[0.85] tracking-[-0.02em] text-ink tabular-nums">
                    {s.value}
                  </span>
                  {s.unit && <span className="font-serif text-2xl italic text-mist">{s.unit}</span>}
                </div>
                <p className="mt-5 text-[14px] text-stone">{s.note}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
