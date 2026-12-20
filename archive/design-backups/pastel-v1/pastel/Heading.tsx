import { Reveal } from "@/components/ui/Reveal";
import { Star } from "./Decor";

/** Section heading with a reserved free spot on the right where Mochi stands. */
export function Heading({
  id,
  kicker,
  title,
  intro,
  starColor = "#F5C84C",
  align = "left",
}: {
  id: string;
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  starColor?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`mb-12 flex items-end gap-6 md:mb-16 ${align === "center" ? "justify-center text-center" : "justify-between"}`}>
      <Reveal className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        <p className={`inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-soft`}>
          <Star className="size-4" color={starColor} /> {kicker}
        </p>
        <h2 id={`${id}-title`} className="mt-4 text-balance font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.02em]">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[52ch] text-pretty text-[17px] leading-relaxed text-ink-soft">{intro}</p>}
      </Reveal>
      {align === "left" && <div data-mochi-spot={id} aria-hidden className="hidden size-[84px] shrink-0 lg:block" />}
    </div>
  );
}
