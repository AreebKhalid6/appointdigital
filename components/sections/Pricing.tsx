"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, tints } from "@/components/ui/Icon";
import { pricing } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [mode, setMode] = useState(pricing.toggle[0]);

  return (
    <section id="pricing" className="bg-mist-50 pb-16 pt-14 sm:pb-20 sm:pt-16">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={pricing.eyebrow}
            title={pricing.title}
            gradient={pricing.titleGradient}
          />

          {/* Billing toggle */}
          <div
            role="tablist"
            aria-label="Billing period"
            className="mx-auto flex shrink-0 rounded-full border border-mist-200 bg-white p-1 lg:mx-0"
          >
            {pricing.toggle.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={mode === t}
                type="button"
                onClick={() => setMode(t)}
                className={cn(
                  "rounded-full px-5 py-2 text-[12.5px] font-semibold transition-all",
                  mode === t
                    ? "bg-brand-gradient text-white"
                    : "text-slate-body hover:text-slate-heading",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {pricing.plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.07}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5",
                  p.popular
                    ? "border-2 border-brand-violet bg-white shadow-[0_24px_60px_-28px_rgba(124,58,237,0.5)]"
                    : "card-light hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.3)]",
                )}
              >
                {p.popular && (
                  <span className="bg-brand-gradient absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1 text-[9.5px] font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center justify-center gap-2.5 lg:justify-start">
                  <span className={`grid size-9 place-items-center rounded-xl ${tints[p.tint]}`}>
                    <Icon name={p.icon} className="size-4" strokeWidth={2} />
                  </span>
                  <h3 className="text-[13.5px] font-semibold text-slate-heading">
                    {p.name}
                  </h3>
                </div>

                <p className="mt-5 text-[30px] font-extrabold leading-none text-slate-heading">
                  <span className="text-gradient">$</span>
                  {p.price.replace("$", "")}
                </p>
                <p className="mt-1.5 text-[12px] text-slate-body">
                  {p.note}
                  {mode === pricing.toggle[0] ? "" : " (one-time)"}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start justify-center gap-2 text-[12.5px] text-slate-body lg:justify-start">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand-violet" strokeWidth={3} />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  href="/contact"
                  size="sm"
                  variant={p.popular ? "gradient" : "dark"}
                  className="mt-6 w-full"
                >
                  Get Started
                </Button>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Custom-quote strip */}
        <div className="bg-brand-gradient-soft mt-8 flex flex-col items-center gap-4 rounded-2xl px-6 py-6 text-center sm:flex-row sm:justify-center sm:text-left">
          <p className="text-[14px] font-medium text-slate-heading">
            {pricing.footnote}
          </p>
          <Button href={pricing.footnoteCta.href} size="sm" arrow className="shrink-0">
            {pricing.footnoteCta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
