"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactDetails } from "@/lib/pages";
import { cn } from "@/lib/utils";

/**
 * Where the three offices actually are.
 *
 * One live map with the office you pick dropped on it, rather than three maps
 * stacked: three iframes is three third-party embeds loading at once on a page
 * whose job is a form, and a reader only ever looks at one of them.
 *
 * The embed is Google's keyless `?output=embed`, so there is no API key to
 * leak or bill, and `loading="lazy"` keeps it off the critical path — the map
 * sits below the form, and nobody scrolls here before the page is up.
 */
const MAP = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&hl=en&z=15&output=embed`;

const DIRECTIONS = (query: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;

export function OfficeMap() {
  const [active, setActive] = useState(0);
  const office = contactDetails.offices[active];
  const query = office.mapQuery;

  return (
    <section className="bg-mist-50 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="ON THE MAP"
          title="Find us in"
          gradient="Dublin, London and the Bay Area"
          body="Pick an office to drop it on the map — then get directions in a tap."
          center
          className="mx-auto max-w-2xl"
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-6">
          {/* The three pins, as a list you can click */}
          <div className="flex flex-col gap-3">
            {contactDetails.offices.map((o, i) => (
              <button
                key={o.city}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={cn(
                  "group flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-colors",
                  i === active
                    ? "border-brand-violet/60 bg-white shadow-[0_18px_40px_-28px_rgba(76,29,149,0.6)]"
                    : "border-mist-200 bg-white/60 hover:border-mist-300 hover:bg-white",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl transition-colors",
                    i === active
                      ? "bg-brand-violet text-white"
                      : "bg-mist-100 text-slate-body group-hover:text-brand-violet",
                  )}
                >
                  <MapPin className="size-4" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span aria-hidden className="text-[15px] leading-none">
                      {o.flag}
                    </span>
                    <span className="text-[14px] font-bold text-slate-heading">{o.city}</span>
                    <span className="ml-auto shrink-0 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-violet">
                      {o.label}
                    </span>
                  </span>
                  <span className="mt-1.5 block text-[12.5px] leading-relaxed text-slate-body">
                    {o.lines.join(", ")}
                  </span>
                </span>
              </button>
            ))}

            <a
              href={DIRECTIONS(query)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink-950 px-4 py-3 text-[13px] font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              <Navigation className="size-4" />
              Directions to {office.city.split(",")[0]}
            </a>
          </div>

          {/*
            `key` on the iframe: changing only `src` leaves a history entry
            behind in the embedded map, so the reader's back button would walk
            them through every office they clicked instead of leaving the page.
          */}
          <div className="relative overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-[0_24px_60px_-40px_rgba(16,16,48,0.5)]">
            <iframe
              key={office.city}
              title={`Map of the ${office.city} office`}
              src={MAP(query)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[460px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
