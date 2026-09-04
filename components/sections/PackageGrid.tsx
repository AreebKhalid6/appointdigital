"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleCheck, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { OrderModal } from "./OrderModal";
import { pricing, type Plan } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The package cards plus the order dialog they open. Shared by the home page
 * (which shows three), /pricing (which shows both families in full) and every
 * service page, so a change to the card lands everywhere at once.
 *
 * Built to the reference the client supplied: name and badge on one line, the
 * price at display size, a line of copy, then the call to action — and only
 * after all of that, a rule and the feature list. The order matters. The old
 * card put eleven ticks between the plan name and its price, so the thing a
 * visitor is actually comparing sat below the fold of the card.
 *
 * `detailsHref` is `null` on /pricing itself: "View details" there would point
 * at the page the card is already on, so the card drops it.
 */
export function PackageGrid({
  plans,
  columns = 3,
  detailsHref = pricing.detailsCta.href,
}: {
  plans: readonly Plan[];
  columns?: 3 | 4;
  detailsHref?: string | null;
}) {
  // The plan itself, not an index — the modal reads its copy straight off this
  // object, so the summary can only ever describe the card that was clicked.
  const [ordering, setOrdering] = useState<Plan | null>(null);

  return (
    <>
      <div
        className={cn(
          "grid gap-5 sm:grid-cols-2 lg:items-start",
          columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-3 xl:grid-cols-4",
        )}
      >
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={Math.min(i, 5) * 0.07} className="h-full">
            <article
              className={cn(
                "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-300",
                p.popular
                  ? "border-brand-violet/25 shadow-[0_28px_70px_-30px_rgba(124,58,237,0.45)] lg:-my-4 lg:py-4"
                  : "border-mist-200 shadow-[0_1px_2px_rgba(16,16,48,0.04)] hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.3)]",
              )}
            >
              {/* The featured card's corner wash, as in the reference. */}
              {p.popular && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-70 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(124,58,237,0.30), rgba(99,102,241,0.14) 55%, transparent 72%)",
                  }}
                />
              )}

              {/* pb larger than the other sides: the contact row is the lightest thing
                  on the card, and 24px under it read as the content having been
                  cut off rather than finished. */}
              <div className="relative flex flex-1 flex-col p-6 pb-8">
                {/* Name + badge */}
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[14px] font-semibold text-slate-heading">{p.name}</h3>
                  {p.badge && (
                    <span className="rounded-md bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-brand-violet">
                      {p.badge}
                    </span>
                  )}
                </div>

                {/* Price. The symbol is read off the price string rather than
                    hardcoded, so the currency lives in one place in the data. */}
                <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="text-[42px] font-extrabold leading-none tracking-[-0.03em] text-slate-heading">
                    {p.price}
                  </span>
                  <span className="text-[14px] font-medium text-slate-body/60 line-through">
                    {p.was}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">
                    {p.discount}
                  </span>
                </div>

                <p className="mt-3 text-[13px] leading-relaxed text-slate-body">{p.tagline}</p>

                {/* Call to action, above the fold of the card. */}
                <Button
                  size="md"
                  variant={p.popular ? "gradient" : "soft"}
                  className="mt-5 w-full"
                  onClick={() => setOrdering(p)}
                >
                  {pricing.orderCta}
                </Button>

                {detailsHref && (
                  <Link
                    href={detailsHref}
                    className="mt-3 self-center text-[12px] font-semibold text-slate-body transition-colors hover:text-brand-violet"
                  >
                    {pricing.detailsCta.label}
                  </Link>
                )}

                {/* Features */}
                <div className="mt-6 border-t border-mist-200 pt-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-heading">
                    Features
                  </p>

                  <ul className="mt-4 flex flex-col gap-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[13px] text-slate-body">
                        <CircleCheck
                          aria-hidden
                          className="mt-[1px] size-4 shrink-0 text-brand-violet"
                          strokeWidth={1.9}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-[11px] text-slate-body/70">{pricing.rushNote}</p>

                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-5">
                  <Link
                    href={pricing.chat.href}
                    className="flex items-center gap-1.5 text-[12px] font-semibold text-brand-violet hover:underline"
                  >
                    <MessageCircle className="size-3.5" />
                    {pricing.chat.label}
                  </Link>
                  <a
                    href={`tel:${pricing.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-body hover:text-slate-heading"
                  >
                    <Phone className="size-3.5" />
                    {pricing.phone}
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <OrderModal plan={ordering} onClose={() => setOrdering(null)} />
    </>
  );
}
