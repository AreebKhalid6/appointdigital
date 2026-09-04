"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * What we do — a rail of service cards that advances with the page scroll.
 *
 * From `lg` up the section pins to the top of the viewport and the rail
 * translates sideways in proportion to how far you have scrolled through it,
 * so the cards move under a heading that stays put. The extra scroll distance
 * that needs is added to the wrapper's height and measured from the rail
 * itself, so it is always exactly the travel required — no guessed multiple of
 * the viewport that leaves dead scrolling at one end.
 *
 * Below `lg`, and whenever the visitor asks for reduced motion, none of that
 * applies: the rail is a plain swipeable overflow container. Hijacking the
 * page scroll on a phone is how you make a section impossible to get past.
 */
export function Services() {
  const wrap = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  const [pinned, setPinned] = useState(false);
  const [pinHeight, setPinHeight] = useState<number>();
  const [active, setActive] = useState(0);

  const total = services.items.length;

  /** How far the rail has to travel to bring its last card fully into view. */
  const travel = useCallback(() => {
    const t = track.current;
    const v = viewport.current;
    if (!t || !v) return 0;
    return Math.max(0, t.scrollWidth - v.clientWidth);
  }, []);

  // --- pinned mode (lg and up, motion allowed) ----------------------------
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    const decide = () => setPinned(wide.matches && !still.matches);
    decide();
    wide.addEventListener("change", decide);
    still.addEventListener("change", decide);
    return () => {
      wide.removeEventListener("change", decide);
      still.removeEventListener("change", decide);
    };
  }, []);

  useEffect(() => {
    const t = track.current;
    if (!t) return;

    if (!pinned) {
      t.style.transform = "";
      setPinHeight(undefined);
      return;
    }

    let frame = 0;

    const measure = () => {
      // The pin lasts one viewport plus however far the rail must move.
      setPinHeight(window.innerHeight + travel());
    };

    const update = () => {
      frame = 0;
      const w = wrap.current;
      if (!w || !t) return;

      const distance = w.offsetHeight - window.innerHeight;
      const progress =
        distance <= 0 ? 0 : Math.min(1, Math.max(0, -w.getBoundingClientRect().top / distance));

      t.style.transform = `translate3d(${-progress * travel()}px, 0, 0)`;
      // Round rather than floor so a card counts as reached at its halfway
      // point, which is when it is visually the one you are looking at.
      setActive(Math.min(total - 1, Math.round(progress * (total - 1))));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pinned, travel, total]);

  // --- swipe mode (below lg) ----------------------------------------------
  useEffect(() => {
    const v = viewport.current;
    if (!v || pinned) return;

    const onScroll = () => {
      const t = track.current;
      const card = t?.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.getBoundingClientRect().width + 20;
      const atEnd = v.scrollLeft + v.clientWidth >= v.scrollWidth - 2;
      setActive(
        atEnd ? total - 1 : Math.min(total - 1, Math.max(0, Math.round(v.scrollLeft / step))),
      );
    };

    v.addEventListener("scroll", onScroll, { passive: true });
    return () => v.removeEventListener("scroll", onScroll);
  }, [pinned, total]);

  return (
    <section id="services" className="bg-mist-50">
      <div ref={wrap} className="relative" style={pinned ? { height: pinHeight } : undefined}>
        <div
          className={cn(
            "py-16 sm:py-24",
            pinned && "sticky top-0 flex h-screen flex-col justify-center overflow-hidden",
          )}
        >
          {/* Header: title left, the rest right. */}
          <Container>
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
            Inside the Container so the first card lines up with the heading,
            with the right gutter cancelled so the rail runs off the edge.
            Scrollable below lg; driven by transform when pinned.
          */}
          <Container>
            <div
              ref={viewport}
              className={cn(
                "no-scrollbar -mr-5 mt-10 sm:-mr-8 lg:-mr-12 xl:-mr-16",
                pinned ? "overflow-hidden" : "snap-x snap-mandatory overflow-x-auto pb-2",
              )}
            >
              <ul
                ref={track}
                className={cn("flex w-max gap-5", pinned && "will-change-transform")}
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

                        <ul className="mt-6 flex flex-col">
                          {s.points.map((p) => (
                            <li
                              key={p}
                              className={cn(
                                "flex items-center gap-2.5 border-b py-2.5 text-[13px] font-medium transition-colors duration-500 last:border-b-0",
                                on
                                  ? "border-white/15 text-white/85"
                                  : "border-mist-200 text-slate-body",
                              )}
                            >
                              <Check
                                className={cn(
                                  "size-3.5 shrink-0",
                                  on ? "text-white" : "text-brand-violet",
                                )}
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
            </div>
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
        </div>
      </div>
    </section>
  );
}
