import { SectionHeader } from "./ui/SectionHeader";
import { RevealItem } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { skills } from "@/content/site";

// Reading order: lead with the AI/ML core, end with tooling.
const order = ["AI / ML", "Languages", "Frontend", "Backend", "Databases", "Geospatial & Simulation", "Tools & Cloud"];

export function Skills() {
  const groups = order.map((c) => skills.find((s) => s.category === c)).filter(Boolean) as typeof skills;

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="skills-title"
          index="04"
          label="Toolkit"
          title={
            <>
              The <Serif className="text-sage-ink">craft</Serif>, in parts.
            </>
          }
          lede="The languages, frameworks and tools I work with — from model to interface to infrastructure."
        />
        <ol className="border-t border-ink/80">
          {groups.map((g, i) => (
            <RevealItem
              key={g.category}
              delay={i * 0.04}
              className="grid gap-5 border-b border-line py-8 md:grid-cols-[320px_1fr] md:items-baseline md:gap-10 md:py-10"
            >
              <div className="flex items-baseline gap-4">
                <span className="eyebrow text-lavender-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-[clamp(1.75rem,2.6vw,2.3rem)] leading-none text-ink">{g.category}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="cursor-default rounded-full border border-line-strong bg-paper/50 px-4 py-2 text-[14px] font-medium text-ink/85 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-ivory"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </ol>
      </div>
    </section>
  );
}
