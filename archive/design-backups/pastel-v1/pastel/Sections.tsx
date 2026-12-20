import {
  Bot,
  Brain,
  CircleCheck,
  CircleDashed,
  Code,
  Compass,
  GraduationCap,
  Lightbulb,
  MessagesSquare,
  Network,
  NotebookPen,
  Sparkles,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import {
  siC,
  siCplusplus,
  siCss,
  siDocker,
  siFastapi,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNeon,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { about, education, experience, research } from "@/content/site";
import { pastelSkills } from "@/content/pastel";
import { Reveal } from "@/components/ui/Reveal";
import { Heading } from "./Heading";
import { Flower, HeartDoodle, Star } from "./Decor";

/* ------------------------------------------------------------------ About */

export function About() {
  const current = experience.find((e) => e.period?.includes("Present"));
  const researchRole = experience.find((e) => e.organization.startsWith("SmartRoute"));
  const interests = ["Software engineering", "Machine learning", "Generative AI", "Backend architecture", "Intelligent automation"];
  const technical = ["Reinforcement learning", "LLMs & RAG", "Evaluations", "Full-stack systems", "Simulation (SUMO)"];

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Heading id="about" kicker="My little corner" title={about.heading} starColor="#F29BBB" />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Journal page */}
          <Reveal className="relative lg:col-span-5">
            <div className="paper soft-shadow relative rounded-[28px] border border-line p-7 md:p-9">
              <span className="tape -top-3 left-10 -rotate-6" aria-hidden />
              <span className="tape -top-3 right-10 rotate-6" aria-hidden />
              {/* Illustrated profile */}
              <div className="flex items-center gap-4">
                <div className="relative grid size-20 place-items-center rounded-full border-[1.5px] border-ink bg-gradient-to-br from-pink via-lavender to-blue" aria-hidden>
                  <span className="font-serif text-2xl font-semibold italic">SS</span>
                  <Flower className="absolute -bottom-1 -right-2 size-7" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold">Shreya Sudhakar</p>
                  <p className="text-sm text-ink-soft">B.Tech CSE · {education.institutionShort} · Class of {education.graduation}</p>
                </div>
              </div>
              <div className="mt-7 space-y-4 text-[16.5px] leading-[1.8] text-ink-soft">
                {about.paragraphs.slice(0, 3).map((p, i) => (
                  <p key={i} className={i === 0 ? "text-ink" : undefined}>
                    {p}
                  </p>
                ))}
              </div>
              <HeartDoodle className="absolute -bottom-4 right-8 size-9 rotate-12" />
            </div>
          </Reveal>

          {/* Collage of notes */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <Note tint="bg-butter" rotate="-rotate-1" icon={GraduationCap} title="Education">
              <p className="font-semibold text-ink">{education.degree}</p>
              <p>{education.institution}</p>
              <p className="mt-2">
                {education.years} · CGPA <span className="font-semibold text-ink">{education.cgpa}</span>/{education.cgpaScale}
              </p>
            </Note>
            <Note tint="bg-blue" rotate="rotate-1" icon={Compass} title="Right now">
              {current && (
                <p>
                  <span className="font-semibold text-ink">{current.role}</span> at {current.organization}
                </p>
              )}
              {researchRole && (
                <p className="mt-2">
                  <span className="font-semibold text-ink">{researchRole.role}</span> on SmartRoute AI
                </p>
              )}
            </Note>
            <Note tint="bg-pink" rotate="rotate-1" icon={Lightbulb} title="Areas of interest">
              <Chips items={interests} />
            </Note>
            <Note tint="bg-lavender" rotate="-rotate-1" icon={Brain} title="Technical interests">
              <Chips items={technical} />
            </Note>
            <Note tint="bg-mint" rotate="rotate-0" icon={NotebookPen} title="How I like to work" wide>
              <p className="font-serif text-xl italic leading-snug text-ink">&ldquo;{about.paragraphs[3]}&rdquo;</p>
              <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {about.philosophy.map(([k, v], i) => (
                  <li key={k} className="rounded-2xl bg-white/70 p-3">
                    <span className="text-xs font-semibold text-ink-faint">0{i + 1}</span>
                    <p className="font-serif text-lg font-semibold text-ink">{k}</p>
                    <p className="text-[13px] leading-snug">{v}</p>
                  </li>
                ))}
              </ol>
            </Note>
          </div>
        </div>
      </div>
    </section>
  );
}

function Note({
  tint,
  rotate,
  icon: Icon,
  title,
  wide,
  children,
}: {
  tint: string;
  rotate: string;
  icon: LucideIcon;
  title: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Reveal className={`${wide ? "sm:col-span-2" : ""}`}>
      <div
        className={`h-full rounded-[24px] border border-white/80 p-6 text-[15px] leading-relaxed text-ink-soft shadow-[0_14px_34px_-22px_rgb(57_51_68/0.4)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${tint} ${rotate}`}
      >
        <p className="mb-3 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-ink">
          <span className="grid size-8 place-items-center rounded-full bg-white/80">
            <Icon className="size-4" />
          </span>
          {title}
        </p>
        {children}
      </div>
    </Reveal>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((i) => (
        <li key={i} className="rounded-full bg-white/80 px-3 py-1 text-[13px] font-medium text-ink">
          {i}
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------------------------------------------- Skills */

const brand: Record<string, SimpleIcon> = {
  C: siC,
  "C++": siCplusplus,
  Java: siOpenjdk,
  Python: siPython,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  HTML: siHtml5,
  CSS: siCss,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  FastAPI: siFastapi,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Prisma: siPrisma,
  Neon: siNeon,
  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  Postman: siPostman,
};
const conceptIcon: Record<string, LucideIcon> = {
  "REST APIs": Webhook,
  "Machine Learning": Brain,
  "Deep Learning": Network,
  "Generative AI": Sparkles,
  LLMs: MessagesSquare,
  "Reinforcement Learning": Bot,
  "VS Code": Code,
};

function TechIcon({ name }: { name: string }) {
  const b = brand[name];
  if (b) {
    // Very light brand colours (e.g. JavaScript yellow) get a darker stroke-free variant for contrast.
    const light = ["F7DF1E", "FFFFFF"].includes(b.hex);
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <path d={b.path} fill={light ? "#C9A700" : `#${b.hex}`} />
      </svg>
    );
  }
  const Icon = conceptIcon[name] ?? Sparkles;
  return <Icon className="size-6 text-violet" aria-hidden />;
}

export function Skills() {
  const layout = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4 lg:row-span-2", "lg:col-span-8"];
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Heading
          id="skills"
          kicker="My toolbox"
          title={
            <>
              The tools I <span className="italic text-violet">build</span> with.
            </>
          }
          intro="Grouped by where they sit in a system. No percentages — just what I use."
          starColor="#B79DFF"
        />
        <div className="grid gap-5 lg:grid-cols-12">
          {pastelSkills.map((g, i) => (
            <Reveal key={g.category} delay={i * 0.05} className={layout[i]}>
              <div className="h-full rounded-[28px] p-6 md:p-7" style={{ background: g.tint }}>
                <h3 className="font-serif text-2xl font-semibold">{g.category}</h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {g.items.map((s, j) => (
                    <li
                      key={s}
                      className="group flex items-center gap-2.5 rounded-2xl border border-white bg-white/85 py-2.5 pl-2.5 pr-4 shadow-[0_8px_20px_-14px_rgb(57_51_68/0.45)] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-[-2deg]"
                      style={{ transitionDelay: `${j * 10}ms` }}
                    >
                      <span className="grid size-9 place-items-center rounded-xl bg-cream">
                        <TechIcon name={s} />
                      </span>
                      <span className="text-[14.5px] font-semibold">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Research */

export function Research() {
  const smart = experience.find((e) => e.organization.startsWith("SmartRoute"));
  const progress: { label: string; state: "done" | "ongoing" }[] = [
    { label: "Prototype on SUMO with OpenStreetMap road networks and a route dashboard", state: "done" },
    { label: "Training the MaskablePPO agent on GAN- and diffusion-generated traffic", state: "ongoing" },
    { label: "Evaluating routing under dynamic disruptions in simulation", state: "ongoing" },
    { label: "Paper in preparation for a Q1-indexed IEEE journal", state: "ongoing" },
  ];
  const nodeTints = ["bg-peach", "bg-lavender", "bg-blue", "bg-mint", "bg-butter"];

  return (
    <section id="research" aria-labelledby="research-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Heading
          id="research"
          kicker="Beyond the classroom"
          title={
            <>
              Where the <span className="italic text-rose">serious experimentation</span> happens.
            </>
          }
          starColor="#8CC8FF"
        />

        <Reveal>
          <article className="grid-paper soft-shadow overflow-hidden rounded-[32px] border border-line">
            <header className="flex flex-col gap-5 border-b border-line p-7 md:flex-row md:items-start md:justify-between md:p-10">
              <div className="max-w-2xl">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-butter px-3 py-1 text-xs font-semibold">{research.status}</span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft">UROP · {education.institutionShort}</span>
                </div>
                <h3 className="mt-5 font-serif text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-tight">{research.title}</h3>
                <p className="mt-2 text-pretty font-serif text-lg italic text-ink-soft">{research.subtitle}</p>
              </div>
              <p className="shrink-0 text-sm text-ink-soft md:text-right">
                Supervised by
                <br />
                <span className="font-semibold text-ink">{research.supervisor}</span>
              </p>
            </header>

            <div className="grid gap-8 p-7 md:grid-cols-3 md:p-10">
              <Block title="Overview">{research.overview}</Block>
              <Block title="The problem">{research.problem}</Block>
              <Block title="Why it matters">{research.motivation}</Block>
            </div>

            {/* Pipeline diagram */}
            <figure className="border-y border-line bg-white/50 p-7 md:p-10">
              <figcaption className="mb-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">Proposed pipeline</figcaption>
              <ol className="flex flex-col items-stretch gap-0 lg:flex-row lg:items-center">
                {research.pipeline.map((step, i) => (
                  <li key={step} className="flex flex-col items-center lg:flex-1 lg:flex-row">
                    <div
                      className={`w-full rounded-2xl border-[1.5px] border-ink/80 px-4 py-4 text-center lg:min-h-[96px] lg:content-center ${nodeTints[i]} ${
                        step.includes("Reinforcement") ? "shadow-[0_0_0_6px_rgb(220_238_255/0.9)]" : ""
                      }`}
                    >
                      <span className="text-[11px] font-bold text-ink-faint">STEP 0{i + 1}</span>
                      <p className="mt-1 text-[14.5px] font-semibold leading-snug">{step}</p>
                    </div>
                    {i < research.pipeline.length - 1 && (
                      <svg aria-hidden className="my-1 h-8 w-6 shrink-0 lg:mx-1 lg:my-0 lg:h-6 lg:w-10" viewBox="0 0 40 24">
                        <path d="M2 12 H34" className="flow-dash hidden lg:block" stroke="#8A6FD6" strokeWidth="2" fill="none" strokeLinecap="round" />
                        <path d="M30 6 L37 12 L30 18" className="hidden lg:block" stroke="#8A6FD6" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M20 0 V20" className="flow-dash lg:hidden" stroke="#8A6FD6" strokeWidth="2" fill="none" strokeLinecap="round" />
                      </svg>
                    )}
                  </li>
                ))}
              </ol>
              <p className="mt-5 flex items-center gap-2 text-sm text-ink-soft">
                <span className="inline-block h-0 w-8 border-t-2 border-dashed border-violet" aria-hidden />
                Evaluation results feed back into training the agent.
              </p>
            </figure>

            <div className="grid gap-px bg-line md:grid-cols-2">
              {research.methodology.map((m, i) => (
                <div key={m.name} className="bg-[#fffdf9] p-7 md:p-8">
                  <p className="text-[12px] font-bold text-violet">METHOD 0{i + 1}</p>
                  <h4 className="mt-1 font-serif text-xl font-semibold">{m.name}</h4>
                  <p className="mt-2 leading-relaxed text-ink-soft">{m.body}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-10 border-t border-line p-7 md:grid-cols-2 md:p-10">
              <div>
                <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">Development progress</h4>
                <ul className="mt-4 space-y-3">
                  {progress.map((p) => (
                    <li key={p.label} className="flex gap-3">
                      {p.state === "done" ? (
                        <CircleCheck className="mt-0.5 size-5 shrink-0 text-[#4FB57E]" aria-label="Done" />
                      ) : (
                        <CircleDashed className="mt-0.5 size-5 shrink-0 text-violet" aria-label="In progress" />
                      )}
                      <span className="leading-relaxed">{p.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">My contributions</h4>
                <ul className="mt-4 space-y-3">
                  {smart?.contributions?.slice(0, 2).map((c) => (
                    <li key={c} className="flex gap-3 leading-relaxed">
                      <Star className="mt-1 size-4 shrink-0" color="#F29BBB" /> {c}
                    </li>
                  ))}
                </ul>
                <h4 className="mt-8 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">Technologies</h4>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {research.methods.map((m) => (
                    <li key={m} className="rounded-full border border-line bg-white px-3 py-1 text-[13px] font-medium">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">{title}</h4>
      <p className="mt-2 text-pretty leading-relaxed">{children}</p>
    </div>
  );
}

