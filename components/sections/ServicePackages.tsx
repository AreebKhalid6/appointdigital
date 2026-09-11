"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PlanCard } from "@/components/ui/PlanCard";
import { OrderModal } from "./OrderModal";
import { webDesignPage } from "@/lib/pages";
import { cn } from "@/lib/utils";

type Plan = (typeof webDesignPage.packages.plans)[number];

type Packages = {
  title: string;
  accent: string;
  body: string;
  rushNote: string;
  chat: { label: string; href: string };
  phone: string;
  orderCta: string;
  detailsCta: { label: string; href: string };
  footnote: string;
  footnoteCta: { label: string; href: string };
  plans: readonly Plan[];
};

/**
 * The three packages a service sells.
 *
 * The card is components/ui/PlanCard in its dark variant — the same card the
 * home page and /pricing use. These were three different cards from the same
 * shaped data before, and only one of them put the price where a visitor looks
 * for it.
 *
 * They open the same OrderModal too, so the brief a visitor sees is generated
 * from the plan they clicked — there is no second copy of the pricing to fall
 * out of step with the card.
 */
export function ServicePackages({
  packages = webDesignPage.packages,
  light = false,
  eyebrow,
}: {
  packages?: Packages;
  /** Puts the band on the light ground — see WhatWeOffer for why. */
  light?: boolean;
  /**
   * Names the block. Only worth setting when a page stacks more than one, and
   * the reader needs to know which family of packages they are looking at.
   */
  eyebrow?: string;
}) {
  // The plan itself, not an index: the modal reads its copy straight off this
  // object, so the summary can only ever describe the card that was clicked.
  const [ordering, setOrdering] = useState<Plan | null>(null);

  return (
    <section className={cn("relative py-16 sm:py-20", light && "bg-mist-50")}>
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <p
              className={cn(
                "mb-3 text-xs font-bold tracking-[0.18em]",
                light ? "text-brand-violet" : "text-[#a855f7]",
              )}
            >
              {eyebrow}
            </p>
          )}
          <h2
            className={cn(
              "text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]",
              light && "text-slate-heading",
            )}
          >
            {packages.title}{" "}
            <span className={light ? "text-brand-violet" : "text-[#a855f7]"}>
              {packages.accent}
            </span>
          </h2>
          <p
            className={cn(
              "mx-auto mt-4 max-w-xl text-[15px] leading-relaxed",
              light ? "text-slate-body" : "text-white/55",
            )}
          >
            {packages.body}
          </p>
        </div>

        <div
          className={cn(
            "mt-14 grid gap-6 lg:items-start",
            // The count picks the shape: four go two-up before they go four-up,
            // eight go straight to three then four, and three stay three.
            packages.plans.length === 4
              ? "lg:grid-cols-2 xl:grid-cols-4"
              : packages.plans.length > 6
                ? "lg:grid-cols-3 xl:grid-cols-4"
                : "lg:grid-cols-3",
          )}
        >
          {packages.plans.map((p, i) => (
            <Reveal key={p.name} delay={Math.min(i, 5) * 0.08} className="h-full">
              <PlanCard
                plan={p}
                chrome={{
                  orderCta: packages.orderCta,
                  detailsCta: packages.detailsCta,
                  rushNote: packages.rushNote,
                  chat: packages.chat,
                  phone: packages.phone,
                }}
                dark={!light}
                onOrder={() => setOrdering(p)}
              />
            </Reveal>
          ))}
        </div>

        {/* Custom-quote strip */}
        <div
          className={cn(
            "mt-8 flex flex-col items-center justify-center gap-4 rounded-2xl border px-6 py-6 text-center sm:flex-row",
            light ? "border-mist-200 bg-white" : "border-white/[0.08] bg-white/[0.03]",
          )}
        >
          <p
            className={cn(
              "text-[14px] font-medium",
              light ? "text-slate-body" : "text-white/75",
            )}
          >
            {packages.footnote}
          </p>
          <Button href={packages.footnoteCta.href} size="sm" arrow className="shrink-0">
            {packages.footnoteCta.label}
          </Button>
        </div>
      </Container>

      <OrderModal plan={ordering} onClose={() => setOrdering(null)} />
    </section>
  );
}
