import { SectionHeader } from "./ui/SectionHeader";
import { Reveal, RevealItem } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { achievements, certifications, otherAchievements } from "@/content/site";

const roman = ["", "I", "II", "III", "IV", "V"];

function stageNumeral(stage: string) {
  const n = Number(stage.match(/(\d+)/)?.[1]);
  return roman[n] ?? null;
}

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="achievements-title"
          index="06"
          label="Achievements"
          title={
            <>
              Recognition, <Serif className="text-rose-ink">quietly earned.</Serif>
            </>
          }
          lede="National-level competitions where I advanced beyond the opening round — and the hackathons and programmes along the way."
        />

        <ol className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:grid-cols-3">
          {achievements.map((a, i) => {
            const numeral = stageNumeral(a.stage);
            return (
              <RevealItem key={a.event} delay={i * 0.08} className="group relative flex flex-col bg-ivory p-8 transition-colors duration-700 hover:bg-paper md:p-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="eyebrow text-stone">{a.organizer}</span>
                  <span className="eyebrow text-mist">{String(i + 1).padStart(2, "0")}</span>
                </div>
                {numeral && (
                  <div className="my-10 flex items-end gap-3 md:my-14" aria-hidden>
                    <span className="font-serif text-[clamp(5.5rem,9vw,8rem)] italic leading-[0.75] text-lavender transition-colors duration-700 group-hover:text-lavender-ink">
                      {numeral}
                    </span>
                    <span className="eyebrow pb-1 text-stone">Round</span>
                  </div>
                )}
                <h3 className="mt-auto text-balance font-serif text-[clamp(1.7rem,2.4vw,2.1rem)] leading-[1.08] text-ink">{a.event}</h3>
                <p className="mt-4 text-pretty text-[14.5px] leading-[1.7] text-stone">{a.note ?? `Advanced to ${a.stage}.`}</p>
              </RevealItem>
            );
          })}
        </ol>

        <div className="mt-24 grid gap-16 lg:grid-cols-12 lg:gap-10">
          {otherAchievements.length > 0 && (
            <Reveal className="lg:col-span-5">
              <h3 className="font-serif text-[30px] leading-none text-ink">
                Hackathons <Serif className="text-stone">&amp; competitions</Serif>
              </h3>
              <ul className="mt-8 border-t border-ink/80">
                {otherAchievements.map((o) => (
                  <li key={o.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-5">
                    <span className="text-[16px] font-medium text-ink">{o.name}</span>
                    <span className="text-[13.5px] text-stone">{o.detail}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          {certifications.length > 0 && (
            <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
              <h3 className="font-serif text-[30px] leading-none text-ink">
                Certifications <Serif className="text-stone">&amp; programmes</Serif>
              </h3>
              <ul className="mt-8 border-t border-ink/80">
                {certifications.map((c) => (
                  <li key={c.name} className="flex flex-col gap-1 border-b border-line py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <span>
                      <span className="block text-[16px] font-medium text-ink">{c.name}</span>
                      {c.issuer && <span className="mt-1 block text-[13.5px] text-stone">{c.issuer}</span>}
                    </span>
                    {c.year && <span className="eyebrow shrink-0 text-mist">{c.year}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
