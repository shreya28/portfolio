import { ArrowUp } from "lucide-react";
import { navItems, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="container-x pb-10 pt-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] text-ink">
              Shreya <em className="italic text-stone">Sudhakar</em>
            </p>
            <p className="eyebrow mt-5 text-stone">{site.role}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-[14px] font-medium text-stone sm:grid-cols-3">
              {navItems.slice(1).map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="transition-colors duration-300 hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-16 flex items-center justify-between border-t border-line-strong pt-6 text-[13px] text-stone">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <a href="#home" className="group inline-flex items-center gap-2 font-medium transition-colors hover:text-ink">
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
