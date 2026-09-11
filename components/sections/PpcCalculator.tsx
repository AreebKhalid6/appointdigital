"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ppcPage } from "@/lib/pages";
import { cn } from "@/lib/utils";
import { Money } from "@/components/ui/Money";
import { convertText } from "@/lib/currency";
import { useCurrency } from "@/lib/use-currency";

type Band = (typeof ppcPage.calculator.bands)[number];

/**
 * Pick a monthly ad budget, see the management fee that goes with it.
 *
 * Modelled on the cost calculator the client pointed at. One difference on
 * purpose: theirs hides the answer behind a name-and-email form. Ours does not.
 * The pricing page two clicks away already promises "no toggles, no small
 * print, no surprises at the end", and a calculator that will not tell you the
 * number until you hand over an address makes a liar of it.
 *
 * The bands are keyed to the plans in the same file, so the fee quoted here and
 * the fee on the card below it cannot drift apart.
 */
export function PpcCalculator({ copy = ppcPage.calculator }: { copy?: typeof ppcPage.calculator }) {
  const [band, setBand] = useState<Band | null>(null);
  // An <option> holds text, not markup, so the band labels are converted in
  // JavaScript rather than through <Money> like the fee below them.
  const currency = useCurrency();

  return (
    <section className="relative bg-mist-50 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-mist-200 bg-white px-3.5 py-1.5 text-[12px] font-bold text-brand-violet">
            <Calculator className="size-3.5" />
            {copy.eyebrow}
          </p>
          <h2 className="mt-5 text-[30px] font-extrabold leading-tight tracking-[-0.02em] text-slate-heading sm:text-[40px]">
            {copy.title} <span className="text-brand-violet">{copy.accent}</span>
          </h2>
          <p className="mx-auto mt-4 text-[15px] leading-relaxed text-slate-body">{copy.body}</p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-[0_20px_60px_-40px_rgba(16,16,48,0.5)]">
          <div className="p-6 sm:p-8">
            <label
              htmlFor="ppc-spend"
              className="mb-2 block text-[12px] font-bold uppercase tracking-[0.12em] text-slate-body"
            >
              {copy.label}
            </label>

            {/* The arrow is drawn beside a native select rather than replacing
                it, so the control keeps its own keyboard and mobile behaviour. */}
            <div className="relative">
              <select
                id="ppc-spend"
                value={band?.id ?? ""}
                onChange={(e) =>
                  setBand(copy.bands.find((b) => b.id === e.target.value) ?? null)
                }
                className="h-14 w-full appearance-none rounded-2xl border border-mist-200 bg-mist-50 pl-4 pr-12 text-[15px] font-semibold text-slate-heading outline-none transition-colors focus:border-brand-violet focus:bg-white"
              >
                <option value="">{copy.placeholder}</option>
                {copy.bands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {convertText(b.label, currency)}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-slate-body"
              />
            </div>

            {/*
              The result is announced rather than silently swapped in — a
              visitor using a screen reader picks an option and would otherwise
              get no indication that anything happened.
            */}
            <div aria-live="polite" className="mt-6">
              {band ? (
                <div className="rounded-2xl border border-brand-violet/25 bg-violet-50/60 p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                    <div>
                      <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-brand-violet">
                        {band.plan} · {band.channels}
                      </p>
                      <p className="mt-2 text-[42px] font-extrabold leading-none tracking-[-0.03em] text-slate-heading">
                        <Money>{band.price}</Money>
                        <span className="ml-1.5 text-[15px] font-semibold text-slate-body">
                          / month
                        </span>
                      </p>
                    </div>

                    <Link
                      href={copy.cta.href}
                      className="bg-brand-gradient inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13px] font-bold text-white transition-transform hover:-translate-y-0.5"
                    >
                      {copy.cta.label}
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>

                  <p className="mt-4 text-[13px] leading-relaxed text-slate-body">{band.blurb}</p>
                </div>
              ) : (
                <div
                  className={cn(
                    "rounded-2xl border border-dashed border-mist-300 p-6 text-center",
                    "text-[13px] text-slate-body/70",
                  )}
                >
                  Choose a budget above and the fee appears here — no form, no waiting.
                </div>
              )}
            </div>
          </div>

          <p className="border-t border-mist-200 bg-mist-50 px-6 py-4 text-[12px] text-slate-body sm:px-8">
            {copy.note}
          </p>
        </div>
      </Container>
    </section>
  );
}
