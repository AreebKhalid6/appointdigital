"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { workPage } from "@/lib/pages";
import { cn } from "@/lib/utils";

/**
 * The industry showcase grid. Filters are derived from the items themselves, so
 * adding a design to `workPage.gallery` adds its industry to the rail — the two
 * cannot drift apart.
 */
export function WorkGallery() {
  const filters = useMemo(
    () => ["All", ...Array.from(new Set(workPage.gallery.map((g) => g.industry)))],
    [],
  );
  const [active, setActive] = useState("All");

  const shown = active === "All" ? workPage.gallery : workPage.gallery.filter((g) => g.industry === active);

  return (
    <section className="bg-mist-50 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={workPage.galleryHeading.eyebrow}
          title={workPage.galleryHeading.title}
          gradient={workPage.galleryHeading.titleGradient}
          body={workPage.galleryHeading.body}
          center
          className="mx-auto max-w-2xl"
        />

        {/* Horizontal rail rather than a wrapping block: 19 industries would be
            four stacked rows of chips on a phone otherwise. */}
        <div
          role="tablist"
          aria-label="Filter work by industry"
          className="no-scrollbar mt-9 flex gap-2 overflow-x-auto pb-1"
        >
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              type="button"
              aria-selected={active === f}
              onClick={() => setActive(f)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-[12.5px] font-semibold transition-colors",
                active === f
                  ? "bg-brand-gradient border-transparent text-white"
                  : "border-mist-200 bg-white text-slate-body hover:border-brand-violet/40 hover:text-slate-heading",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((g, i) => (
            <Reveal key={g.name} delay={Math.min(i, 5) * 0.06}>
              <article className="group overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(16,16,48,0.04),0_8px_24px_-12px_rgba(16,16,48,0.1)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={g.image}
                    alt={`${g.industry} website design`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <h3 className="text-[13.5px] font-bold text-slate-heading">{g.name}</h3>
                  <span className="shrink-0 rounded-full bg-violet-100 px-2.5 py-1 text-[10.5px] font-bold text-brand-violet">
                    {g.industry}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
