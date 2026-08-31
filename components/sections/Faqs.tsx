"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/**
 * Accordion FAQ. Built on buttons and `hidden` panels rather than <details>,
 * so only one answer is open at a time and the animation is ours to control.
 */
export function Faqs({
  items,
  eyebrow = "FAQS",
  title = "Frequently asked",
  titleGradient = "questions",
  body = "Answers before you start.",
}: {
  items: { q: string; a: string }[];
  eyebrow?: string;
  title?: string;
  titleGradient?: string;
  body?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          gradient={titleGradient}
          body={body}
          center
          className="mx-auto max-w-2xl"
        />

        <ul className="mx-auto mt-10 max-w-3xl space-y-3">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={Math.min(i, 4) * 0.05}>
                <li
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors",
                    isOpen ? "border-brand-violet bg-white" : "border-mist-200 bg-mist-50",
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
                      <span className="flex-1 text-[14px] font-bold text-slate-heading">
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "grid size-7 shrink-0 place-items-center rounded-full transition-colors",
                          isOpen
                            ? "bg-brand-gradient text-white"
                            : "bg-white text-slate-body shadow-sm",
                        )}
                      >
                        {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                      </span>
                    </button>
                  </h3>

                  <div id={`faq-panel-${i}`} hidden={!isOpen}>
                    <p className="px-5 pb-5 text-left text-[13px] leading-relaxed text-slate-body">
                      {f.a}
                    </p>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
