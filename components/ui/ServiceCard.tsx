import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export type ServiceCardData = {
  href: string;
  icon: string;
  title: string;
  body: string;
  points: readonly string[];
};

/**
 * One service, as a card.
 *
 * Shared so a service looks the same wherever it appears — the home rail and
 * the services page were drawing two different cards from two different
 * datasets, and a visitor moving between them saw the same six services twice
 * in two unrelated designs.
 *
 * `dark` only swaps the palette. The anatomy, the spacing and the type scale
 * are identical on both grounds, which is what actually makes the two read as
 * the same component.
 */
export function ServiceCard({
  service,
  index,
  active = false,
  dark = false,
}: {
  service: ServiceCardData;
  index: number;
  /** Filled in the brand colour. The rail marks the card you are on. */
  active?: boolean;
  dark?: boolean;
}) {
  return (
    <Link
      href={service.href}
      className={cn(
        "group flex h-full flex-col rounded-3xl border p-6 pb-8 transition-colors duration-500 sm:p-7 sm:pb-8",
        active
          ? "border-transparent bg-brand-violet text-white"
          : dark
            ? "border-white/10 bg-white/[0.03] hover:border-brand-violet/50 hover:bg-white/[0.055]"
            : "border-mist-200 bg-white hover:border-brand-violet/30",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-500",
            active
              ? "bg-white/15 text-white"
              : dark
                ? "border border-white/10 bg-white/[0.06] text-brand-magenta"
                : "bg-violet-50 text-brand-violet",
          )}
        >
          <Icon name={service.icon} className="size-[22px]" strokeWidth={1.9} />
        </span>

        <span
          className={cn(
            "text-[12px] font-semibold tabular-nums transition-colors duration-500",
            active ? "text-white/60" : dark ? "text-white/35" : "text-slate-body/45",
          )}
        >
          ({String(index + 1).padStart(2, "0")})
        </span>
      </div>

      <h3
        className={cn(
          "mt-6 text-[21px] font-bold leading-snug tracking-[-0.01em] transition-colors duration-500",
          active ? "text-white" : dark ? "text-white" : "text-slate-heading",
        )}
      >
        {service.title}
      </h3>

      <p
        className={cn(
          "mt-2.5 text-[13px] leading-relaxed transition-colors duration-500",
          active ? "text-white/70" : dark ? "text-white/55" : "text-slate-body",
        )}
      >
        {service.body}
      </p>

      <ul className="mt-6 flex flex-col">
        {service.points.map((p) => (
          <li
            key={p}
            className={cn(
              "flex items-center gap-2.5 border-b py-2.5 text-[13px] font-medium transition-colors duration-500 last:border-b-0",
              active
                ? "border-white/15 text-white/85"
                : dark
                  ? "border-white/10 text-white/70"
                  : "border-mist-200 text-slate-body",
            )}
          >
            <Check
              className={cn(
                "size-3.5 shrink-0",
                active ? "text-white" : dark ? "text-brand-magenta" : "text-brand-violet",
              )}
              strokeWidth={3}
            />
            {p}
          </li>
        ))}
      </ul>

      {/* `mt-auto` so the button sits on a common baseline however many lines
          the title above it wrapped to. */}
      <span
        className={cn(
          "mt-auto inline-flex w-fit items-center gap-2 rounded-full px-4 py-2.5 pt-2.5 text-[13px] font-bold transition-colors duration-500",
          "mt-7",
          active
            ? "bg-white text-brand-violet"
            : dark
              ? "border border-white/15 text-white group-hover:border-brand-violet group-hover:bg-brand-violet"
              : "border border-mist-200 text-slate-heading group-hover:border-brand-violet group-hover:text-brand-violet",
        )}
      >
        Learn more
        <ArrowUpRight className="size-3.5" />
      </span>
    </Link>
  );
}
