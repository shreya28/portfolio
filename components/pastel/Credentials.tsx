import { Users } from "lucide-react";
import type { Activity } from "@/content/site";

/** Leadership and activities, above the collectible cards. (Certifications live in the About section.) */
export function Credentials({ leadership }: { leadership: Activity[] }) {
  return (
    <div>
      <div className="rounded-[28px] border-2 border-ink bg-mint p-6 shadow-[5px_5px_0_var(--ink)] md:p-7">
        <h3 className="flex items-center gap-2 font-display text-2xl font-bold">
          <Users className="size-6" aria-hidden /> Leadership &amp; activities
        </h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {leadership.map((a) => (
            <li key={a.role + a.organization} className="rounded-2xl border-[1.5px] border-ink/70 bg-white/70 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="text-[15px] font-bold leading-snug">{a.role}</p>
                {a.period && <p className="text-[12px] font-semibold text-ink-soft">{a.period}</p>}
              </div>
              <p className="text-[13.5px] text-ink-soft">{a.organization}</p>
              {a.detail && <p className="mt-1.5 text-[14px] leading-relaxed">{a.detail}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
