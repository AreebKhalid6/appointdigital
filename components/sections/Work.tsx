"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { work } from "@/lib/site";
import { cn } from "@/lib/utils";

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
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:max-w-md">
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand-magenta">
              {work.eyebrow}
            </p>
            <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[34px]">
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
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-[12.5px] font-medium transition-all",
                  active === f
                    ? "bg-brand-gradient text-white"
                    : "border border-white/15 text-white/60 hover:border-white/35 hover:text-white",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-900 ring-1 ring-white/10">
                  <Image
                    src={p.image}
                    alt={`${p.title} — ${p.category}`}
                    fill
                    sizes="(min-width: 1280px) 16vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  {/* Category chip rides in on hover, over a scrim so it stays legible */}
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink-950/70 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium backdrop-blur">
                      {p.filter}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 text-[14px] font-bold text-white">{p.title}</h3>
                <p className="text-[12px] text-white/45">{p.category}</p>
                <Link
                  href="/our-work"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-magenta transition-colors hover:text-white"
                >
                  View Case Study
                  <ArrowRight className="size-3.5" strokeWidth={2.5} />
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
