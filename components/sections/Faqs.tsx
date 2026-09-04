"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { Money } from "@/components/ui/Money";

/**
 * Accordion FAQ. Built on buttons and `hidden` panels rather than <details>,
 * so only one answer is open at a time and the animation is ours to control.
 *
 * `dark` swaps it onto the ink pages, where the heading is a plain two-tone
 * line with a solid accent rather than the eyebrow + gradient the light
 * sections use — pass `accent` to get that form.
 */
export function Faqs({
  items,
  eyebrow = "FAQS",
  title = "Frequently asked",
  titleGradient = "questions",
  accent,
  body = "Answers before you start.",
  viewAll,
  dark = false,
}: {
  items: { q: string; a: string }[];
  eyebrow?: string;
  title?: string;
  titleGradient?: string;
  accent?: string;
  body?: string;
  viewAll?: { label: string; href: string };
  dark?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={dark ? "relative py-16 sm:py-20" : "bg-mist-50 py-16 sm:py-20"}>
      <Container>
        {accent ? (
          <div className="mx-auto max-w-2xl text-center">
            {/* The accent heading used to hardcode white, which was fine while
                this branch only ever ran on ink. It runs on the light service
                bands now, where white on white is invisible. */}
            <h2
              className={cn(
                "text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]",
                dark ? "text-white" : "text-slate-heading",
              )}
            >
              {title}{" "}
              <span className={dark ? "text-[#a855f7]" : "text-brand-violet"}>{accent}</span>
            </h2>
            <p
              className={cn(
                "mx-auto mt-4 max-w-lg text-[15px] leading-relaxed",
                dark ? "text-white/55" : "text-slate-body",
              )}
            >
              {body}
            </p>
          </div>
        ) : (
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            gradient={titleGradient}
            body={body}
            dark={dark}
            center
            className="mx-auto max-w-2xl"
          />
        )}

        <ul className="mx-auto mt-10 max-w-3xl space-y-3">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={Math.min(i, 4) * 0.05}>
                <li
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors",
                    dark
                      ? isOpen
                        ? "border-brand-violet/70 bg-[#0b0b1e]"
                        : "border-white/[0.08] bg-[#08081a] hover:border-white/20"
                      : isOpen
                        ? "border-brand-violet bg-white"
                        : "border-mist-200 bg-mist-50",
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left"
                    >
                      <span
                        className={cn(
                          "flex-1 text-[14px] font-bold",
                          dark ? "text-white" : "text-slate-heading",
                        )}
                      >
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "grid size-7 shrink-0 place-items-center rounded-full transition-colors",
                          isOpen
                            ? "bg-brand-gradient text-white"
                            : dark
                              ? "bg-white/10 text-white/70"
                              : "bg-white text-slate-body shadow-sm",
                        )}
                      >
                        {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                      </span>
                    </button>
                  </h3>

                  <div id={`faq-panel-${i}`} hidden={!isOpen}>
                    <p
                      className={cn(
                        "px-5 pb-5 text-left text-[13px] leading-relaxed",
                        dark ? "text-white/55" : "text-slate-body",
                      )}
                    >
                      <Money>{f.a}</Money>
                    </p>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ul>

        {viewAll && (
          <div className="mt-8 flex justify-center">
            <Link
              href={viewAll.href}
              className={cn(
                "inline-flex items-center gap-2 text-[14px] font-bold transition-all hover:gap-3.5",
                dark ? "text-[#a78bfa]" : "text-brand-violet",
              )}
            >
              {viewAll.label}
              <ArrowRight className="size-4" strokeWidth={2.5} />
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
