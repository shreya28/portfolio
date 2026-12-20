import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  id?: string;
};

/** Editorial section opener: numbered small-caps label, hairline, large serif title. */
export function SectionHeader({ index, label, title, lede, id }: Props) {
  return (
    <header className="mb-16 md:mb-24">
      <Reveal>
        <SectionLabel index={index} label={label} />
      </Reveal>
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal delay={0.05} className="lg:col-span-8">
          <h2
            id={id}
            className="text-balance font-serif text-[clamp(2.75rem,6.4vw,5.6rem)] leading-[0.98] tracking-[-0.02em] text-ink"
          >
            {title}
          </h2>
        </Reveal>
        {lede ? (
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-3">
            <p className="text-pretty text-[16px] leading-[1.75] text-stone md:text-[17px]">{lede}</p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}

export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="eyebrow flex items-center gap-4 text-stone">
      <span className="text-lavender-ink">{index}</span>
      <span className="h-px w-12 bg-line-strong" aria-hidden />
      <span>{label}</span>
    </div>
  );
}
