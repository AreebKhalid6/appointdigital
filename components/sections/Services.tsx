"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * What we do — a rail of service cards.
 *
 * The card you are on is filled in brand violet and the rest sit white, so the
 * section always has one thing to look at rather than six equal boxes. The
 * fill follows the scroll position, which is also what the counter and the
 * track under the rail report.
 *
 * The rail deliberately runs past the right edge of the container: a card
 * clipped by the viewport is the only honest way to say "there are more of
 * these" without a pair of arrows nobody presses.
 */
export function Services() {
  const rail = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const total = services.items.length;

  const onScroll = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    // Card width plus the gap — read off the DOM so the maths cannot drift
    // from whatever the breakpoint made the cards.
    const step = card.getBoundingClientRect().width + 20;
    // At the end of the rail the leftmost card is not the last one — three of
    // them are on screen — so the counter would stop at 04 of 06 and the track
    // would never fill. Snap to the last card once there is nothing left to
    // scroll.
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setActive(
      atEnd ? total - 1 : Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / step))),
    );
  }, [total]);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onScroll]);

  return (
    <section id="services" className="overflow-hidden bg-mist-50 py-16 sm:py-24">
      <Container>
        {/* Header: title left, the rest right. */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-mist-200 bg-white px-3.5 py-1.5 text-[12px] font-bold text-brand-violet">
              <span aria-hidden className="size-1.5 rounded-full bg-brand-violet" />
              {services.eyebrow}
            </p>
            <h2 className="mt-5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] text-slate-heading sm:text-[46px]">
              {services.title} <span className="text-gradient">{services.titleGradient}</span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-md text-[15px] leading-relaxed text-slate-body">
              {services.body}
            </p>
            <Link
              href={services.cta.href}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-mist-200 bg-white px-5 py-3 text-[13px] font-bold text-slate-heading transition-colors hover:border-brand-violet hover:text-brand-violet"
            >
              {services.cta.label}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </Container>

      {/*
        Inside the Container so the first card lines up with the heading, but
        with the right gutter cancelled so the rail runs off the edge. Trying
        to place it outside and re-create the gutter by hand puts the first
        card out of line with the heading the moment the clamp kicks in.
      */}
      <Container>
        <ul
          ref={rail}
          className="no-scrollbar -mr-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:-mr-8 lg:-mr-12 xl:-mr-16"
        >
          {services.items.map((s, i) => {
            const on = i === active;
            return (
              <li
                key={s.title}
                className="w-[290px] shrink-0 snap-start sm:w-[330px] lg:w-[370px]"
              >
              <Link
                href={s.href}
                className={cn(
                  "group flex h-full flex-col rounded-3xl border p-6 transition-colors duration-500 sm:p-7",
                  on
                    ? "border-transparent bg-brand-violet text-white"
                    : "border-mist-200 bg-white",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-500",
                      on ? "bg-white/15 text-white" : "bg-violet-50 text-brand-violet",
                    )}
                  >
                    <Icon name={s.icon} className="size-[22px]" strokeWidth={1.9} />
                  </span>
                  <span
                    className={cn(
                      "text-[12px] font-semibold tabular-nums transition-colors duration-500",
                      on ? "text-white/60" : "text-slate-body/45",
                    )}
                  >
                    ({String(i + 1).padStart(2, "0")})
                  </span>
                </div>

                <h3
                  className={cn(
                    "mt-6 text-[21px] font-bold leading-snug tracking-[-0.01em] transition-colors duration-500",
                    on ? "text-white" : "text-slate-heading",
                  )}
                >
                  {s.title}
                </h3>

                <p
                  className={cn(
                    "mt-2.5 text-[13px] leading-relaxed transition-colors duration-500",
                    on ? "text-white/70" : "text-slate-body",
                  )}
                >
                  {s.body}
                </p>

                {/* Capabilities, one to a ruled row. */}
                <ul className="mt-6 flex flex-col">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className={cn(
                        "flex items-center gap-2.5 border-b py-2.5 text-[13px] font-medium transition-colors duration-500 last:border-b-0",
                        on ? "border-white/15 text-white/85" : "border-mist-200 text-slate-body",
                      )}
                    >
                      <Check
                        className={cn("size-3.5 shrink-0", on ? "text-white" : "text-brand-violet")}
                        strokeWidth={3}
                      />
                      {p}
                    </li>
                  ))}
                </ul>

                <span
                  className={cn(
                    "mt-7 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-bold transition-colors duration-500",
                    on
                      ? "bg-white text-brand-violet"
                      : "border border-mist-200 text-slate-heading group-hover:border-brand-violet group-hover:text-brand-violet",
                  )}
                >
                  Learn more
                  <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
              </li>
            );
          })}
        </ul>
      </Container>

      {/* Position in the rail. */}
      <Container>
        <div className="mt-8 flex items-center gap-5">
          <span className="shrink-0 text-[12px] font-semibold tabular-nums text-slate-body">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <div className="h-px flex-1 bg-mist-200">
            <div
              className="h-px bg-brand-violet transition-[width] duration-300 ease-out"
              style={{ width: `${((active + 1) / total) * 100}%` }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
