import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost";

const base =
  "group relative inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[14px] font-semibold tracking-[0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-ivory hover:bg-[#3a3836] hover:shadow-[var(--shadow-soft)]",
  ghost: "border border-line-strong bg-paper/60 text-ink hover:border-ink/30 hover:bg-paper",
};

type Props = {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
  external?: boolean;
  download?: boolean;
  icon?: React.ReactNode;
  className?: string;
};

export function LinkButton({ href, variant = "primary", children, external, download, icon, className = "" }: Props) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
    >
      <span>{children}</span>
      <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {icon ?? <ArrowUpRight className="size-4" aria-hidden />}
      </span>
    </a>
  );
}

/** Round icon-only link (social profiles). */
export function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className="inline-flex size-12 items-center justify-center rounded-full border border-line-strong bg-paper/60 text-stone transition-colors duration-500 hover:border-ink/30 hover:bg-paper hover:text-ink"
    >
      {children}
    </a>
  );
}
