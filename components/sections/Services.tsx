"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site";

/**
 * What we do — a showcase rather than a grid of cards.
 *
 * Two earlier passes failed the same way: a row of small boxes, each led by a
 * stock line icon, all six competing for the same attention. There is real
 * artwork for every service sitting in public/images, so the section now uses
 * it. Picking a service on the left brings its render up on the right.
 *
 * The list is a tablist, not six links: on a phone there is no hover, so a row
 * has to be tappable to *select* without also navigating away. The link out
 * lives in the panel, where it can name the service it goes to.
 *
 * Only the active image is mounted. These renders are 1.8MB PNGs — Next
 * optimises them hard, but mounting all six so they could cross-fade would
 * still fetch six of them on load to show one.
 */
export function Services() {
  const [active, setActive] = useState(0);
  const current = services.items[active];

  return (
    <section id="services" className="bg-mist-50 py-16 sm:py-24">
      <Container>
        <div className="lg:max-w-2xl">
          <SectionHeading
            eyebrow={services.eyebrow}
            title={services.title}
            gradient={services.titleGradient}
            body={services.body}
          />
        </div>

        {/*
          DOM order is tabs, panel, then the CTA. On a phone that puts the
          artwork directly under the row you just tapped instead of below a
          button 500px further down; on desktop the CTA is placed back into the
          left column under the list.
        */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-x-14 lg:gap-y-8">
          {/* Selector */}
          <div className="lg:col-start-1 lg:row-start-1">
            <div role="tablist" aria-label="Our services" className="flex flex-col">
              {services.items.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    id={`svc-tab-${i}`}
                    aria-selected={on}
                    aria-controls="svc-panel"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative flex w-full items-center gap-4 border-b border-mist-200 py-4 text-left transition-colors first:border-t sm:gap-5 sm:py-5"
                  >
                    {/*
                      The numbers are real: this is the order the services are
                      listed in everywhere else on the site.
                    */}
                    <span
                      className={`shrink-0 text-[13px] font-bold tabular-nums transition-colors ${
                        on ? "text-brand-violet" : "text-slate-body/40"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`flex-1 text-[16px] font-bold leading-snug transition-colors sm:text-[18px] ${
                        on ? "text-slate-heading" : "text-slate-body group-hover:text-slate-heading"
                      }`}
                    >
                      {s.title}
                    </span>

                    <ArrowRight
                      aria-hidden
                      className={`size-4 shrink-0 transition-all duration-300 ${
                        on
                          ? "translate-x-0 text-brand-violet opacity-100"
                          : "-translate-x-2 text-slate-body opacity-0"
                      }`}
                    />

                    {/* Underline that tracks the selection. */}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 bottom-[-1px] h-px origin-left bg-brand-violet transition-transform duration-500 ${
                        on ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

          </div>

          {/* Panel */}
          <div
            role="tabpanel"
            id="svc-panel"
            aria-labelledby={`svc-tab-${active}`}
            className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-28"
          >
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-mist-200 bg-ink-950 shadow-[0_30px_80px_-40px_rgba(16,16,48,0.55)]">
                <div className="relative aspect-[4/3] sm:aspect-[16/11]">
                  {/*
                    Keyed on the image so React swaps the element rather than
                    the src — that restarts the fade, and a half-loaded new
                    render never shows through the old one.
                  */}
                  <Image
                    key={current.image}
                    src={current.image}
                    alt={`${current.title} — Appoint Digital`}
                    fill
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="animate-[fade-in_400ms_ease-out] object-cover"
                    priority={active === 0}
                  />
                </div>

                <div className="border-t border-white/10 p-6 sm:p-7">
                  <h3 className="text-[17px] font-bold text-white sm:text-[19px]">
                    {current.title}
                  </h3>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {current.points.map((p) => (
                      <li
                        key={p}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[12px] font-medium text-white/70"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={current.href}
                    className="group/link mt-6 inline-flex items-center gap-2 text-[13px] font-bold text-white transition-colors hover:text-brand-magenta"
                  >
                    Explore {current.title}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-start-1 lg:row-start-2">
            <Button
              href={services.cta.href}
              variant="outline"
              arrow
              className="w-full sm:w-auto"
            >
              {services.cta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
