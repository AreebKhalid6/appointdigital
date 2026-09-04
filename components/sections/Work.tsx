"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { work } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Our work.
 *
 * Six projects across the full width gave each one about 180px, so the
 * screenshots — the entire point of a portfolio — were thumbnails with a
 * caption under them. Three across now, and the caption sits on the image
 * rather than beneath it, so the card is the work.
 *
 * The filter rail stays: it does a real job, and with nineteen industries on
 * /our-work this is the short version of the same control.
 */
export function Work() {
  const [active, setActive] = useState("All");
  const visible =
    active === "All" ? work.items : work.items.filter((p) => p.filter === active);

  return (
    <section id="work" className="relative overflow-hidden bg-ink-950 py-16 text-white sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 rounded-full bg-brand-violet/20 blur-[120px]"
      />

      <Container className="relative">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="lg:max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-bold text-brand-magenta">
              <span aria-hidden className="size-1.5 rounded-full bg-brand-magenta" />
              {work.eyebrow}
            </p>
            <h2 className="mt-5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[46px]">
              {work.title}
            </h2>
          </div>

          {/* Filter rail */}
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:justify-end lg:px-0">
            {work.filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                aria-pressed={active === f}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-300",
                  active === f
                    ? "bg-brand-violet text-white"
                    : "border border-white/15 text-white/60 hover:border-white/35 hover:text-white",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <Link
                  href="/our-work"
                  className="relative block aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-ink-900 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-violet/50"
                >
                  <Image
                    src={p.image}
                    alt={`${p.title} — ${p.category}`}
                    fill
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />

                  {/*
                    A permanent scrim, not a hover reveal. The caption is the
                    only thing naming the project — hiding it until hover means
                    a phone, where there is no hover, never sees it at all.
                  */}
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent"
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                    {p.filter}
                  </span>

                  <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/15 bg-ink-950/60 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-transparent group-hover:bg-white group-hover:text-ink-950">
                    <ArrowUpRight className="size-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-[18px] font-bold leading-snug">{p.title}</h3>
                    <p className="mt-1 text-[12.5px] text-white/60">{p.category}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Button href={work.cta.href} variant="outline-dark" arrow>
            {work.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
