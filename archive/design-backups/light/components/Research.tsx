import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { research } from "@/content/site";

const steps = [
  { k: "i", role: "Road network", name: "SUMO + OpenStreetMap" },
  { k: "ii", role: "Generative traffic", name: "GAN / diffusion scenarios" },
  { k: "iii", role: "RL agent", name: "Learns the routing policy" },
  { k: "iv", role: "Reward", name: "Feedback on route quality" },
  { k: "v", role: "Output", name: "Real-time route · dashboard" },
];

const sans = { fontFamily: "var(--font-manrope)" } as const;
const label = { ...sans, fontWeight: 600, letterSpacing: "0.18em" } as const;

/** Conceptual pipeline of the approach — an illustration, not results. */
function Pipeline() {
  const bw = 290;
  const bh = 66;
  const x = 24;
  const gap = 30;
  const y = (i: number) => 14 + i * (bh + gap);
  const H = y(steps.length - 1) + bh + 14;
  const loopX = x + bw + 46;
  const midY = (y(2) + y(3)) / 2 + bh / 2;
  return (
    <svg viewBox={`0 0 420 ${H}`} className="mx-auto h-auto w-full max-w-[420px]" role="img" aria-labelledby="pipeline-title">
      <title id="pipeline-title">
        Conceptual pipeline: a SUMO and OpenStreetMap road network, with traffic simulated by GANs and diffusion models, trains a
        reinforcement-learning agent; reward on route quality feeds back into the agent; the output is a real-time route shown on a dashboard.
      </title>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#252525" />
        </marker>
        <marker id="arrow-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#6e5f9c" />
        </marker>
      </defs>
      {steps.slice(0, -1).map((_, i) => (
        <line key={i} x1={x + bw / 2} y1={y(i) + bh} x2={x + bw / 2} y2={y(i + 1) - 3} stroke="#252525" strokeOpacity="0.55" strokeWidth="0.9" markerEnd="url(#arrow)" />
      ))}
      <path
        d={`M ${x + bw} ${y(3) + bh / 2} H ${loopX} V ${y(2) + bh / 2} H ${x + bw + 4}`}
        fill="none"
        stroke="#6e5f9c"
        strokeWidth="1"
        className="anim-dash"
        markerEnd="url(#arrow-l)"
      />
      <text x={loopX + 16} y={midY} fontSize="9.5" fill="#6e5f9c" style={label} textAnchor="middle" transform={`rotate(90 ${loopX + 16} ${midY})`}>
        REWARD
      </text>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <g key={s.k}>
            <rect
              x={x}
              y={y(i)}
              width={bw}
              height={bh}
              rx="14"
              fill={last ? "#252525" : "#ffffff"}
              stroke={last ? "#252525" : "#d9d3c9"}
            />
            <text x={x + 20} y={y(i) + 26} fontSize="9.5" fill={last ? "#d9d3c9" : "#6d6964"} style={label}>
              {s.k.toUpperCase()} · {s.role.toUpperCase()}
            </text>
            <text
              x={x + 20}
              y={y(i) + 50}
              fontSize="19"
              fill={last ? "#faf9f6" : "#252525"}
              style={{ fontFamily: "var(--font-instrument-serif)" }}
            >
              {s.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Research() {
  const [first, ...rest] = research.title.split(" ");
  const meta = [
    ["Programme", research.program],
    ["Supervisor", research.supervisor],
    ["Publication status", research.status],
  ];
  return (
    <section id="research" aria-labelledby="research-title" className="relative bg-cream py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="research-title"
          index="05"
          label="Research"
          title={
            <>
              {first} <Serif className="text-sage-ink">{rest.join(" ")}</Serif>
            </>
          }
          lede={research.subtitle}
        />

        <Reveal>
          <article className="overflow-hidden rounded-[32px] border border-line bg-ivory shadow-[var(--shadow-soft)]">
            <dl className="grid border-b border-line md:grid-cols-3">
              {meta.map(([k, v], i) => (
                <div key={k} className={`p-7 md:px-10 md:py-8 ${i < 2 ? "border-b border-line md:border-b-0 md:border-r" : ""}`}>
                  <dt className="eyebrow text-mist">{k}</dt>
                  <dd className="mt-3 flex items-start gap-2 text-[15px] leading-relaxed text-ink">
                    {i === 2 && <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-sage-ink" aria-hidden />}
                    {v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="grid lg:grid-cols-12">
              <div className="p-7 sm:p-12 lg:col-span-7 lg:border-r lg:border-line">
                <p className="eyebrow text-sage-ink">Abstract</p>
                <p className="mt-5 text-pretty font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.28] text-ink">
                  <span aria-hidden className="float-left mr-3 mt-1 font-serif text-[4.5rem] italic leading-[0.75] text-sage-ink">
                    {research.problem.charAt(0)}
                  </span>
                  <span className="sr-only">{research.problem.charAt(0)}</span>
                  {research.problem.slice(1)}
                </p>

                <div className="mt-14 grid gap-12 md:grid-cols-2">
                  <div>
                    <h3 className="eyebrow text-ink">Methodology</h3>
                    <p className="mt-4 text-pretty text-[15.5px] leading-[1.8] text-stone">{research.approach}</p>
                  </div>
                  <div>
                    <h3 className="eyebrow text-ink">Objectives</h3>
                    <ol className="mt-4 space-y-4">
                      {research.objectives.map((o, i) => (
                        <li key={o} className="flex gap-4 text-[15px] leading-[1.7] text-stone">
                          <span className="font-serif text-[18px] italic leading-[1.4] text-sage-ink">{["i", "ii", "iii", "iv"][i]}.</span>
                          {o}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-14 border-t border-line pt-8">
                  <h3 className="eyebrow text-ink">Methods & tools</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {research.methods.map((m) => (
                      <li key={m} className="rounded-full border border-line-strong bg-paper px-3.5 py-1 text-[12.5px] font-medium text-ink/80">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <figure className="flex flex-col justify-center border-t border-line bg-[radial-gradient(70%_60%_at_50%_45%,#ecf0e8,transparent)] p-7 sm:p-12 lg:col-span-5 lg:border-t-0">
                <Pipeline />
                <figcaption className="mt-8 text-center">
                  <span className="eyebrow text-mist">Fig. 02</span>
                  <span className="mt-1 block font-serif text-[18px] italic text-stone">Conceptual overview of the approach</span>
                </figcaption>
              </figure>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
