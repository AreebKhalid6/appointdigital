"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, tints } from "@/components/ui/Icon";
import { OrderModal } from "./OrderModal";
import { pricing, type Plan } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The package cards plus the order dialog they open. Shared by the home page
 * (which shows three), /pricing (which shows both families in full) and every
 * service page, so a change to the card lands everywhere at once.
 *
 * `detailsHref` is `null` on /pricing itself: "View details" there would point
 * at the page the card is already on, so the card drops it and gives the whole
 * row to "Order now".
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
          "grid gap-5 sm:grid-cols-2",
          columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-3 xl:grid-cols-4",
        )}
      >
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={Math.min(i, 5) * 0.07}>
            <article
              className={cn(
                "relative flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5",
                p.popular
                  ? "border-2 border-brand-violet bg-white shadow-[0_24px_60px_-28px_rgba(124,58,237,0.5)]"
                  : "card-light hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.3)]",
              )}
            >
              {p.badge && (
                <span className="bg-brand-gradient absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {p.badge}
                </span>
              )}

              <div className="flex items-center justify-center gap-2.5 lg:justify-start">
                <span className={`grid size-9 place-items-center rounded-xl ${tints[p.tint]}`}>
                  <Icon name={p.icon} className="size-4" strokeWidth={2} />
                </span>
                <h3 className="text-[15px] font-bold text-slate-heading">{p.name}</h3>
              </div>

              <p className="mt-3 border-b border-mist-200 pb-4 text-[13px] text-slate-body">
                {p.tagline}
              </p>

              <ul className="mt-4 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start justify-center gap-2 text-[13px] text-slate-body lg:justify-start"
                  >
                    <Check className="mt-0.5 size-3.5 shrink-0 text-brand-violet" strokeWidth={3} />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 lg:justify-start">
                {/* The symbol is read off the price rather than hardcoded, so
                    the currency lives in one place in the data. It used to be a
                    literal "$" with the "$" stripped from the string beside it,
                    which printed the symbol twice the moment prices moved to
                    sterling. */}
                <span className="text-[30px] font-extrabold leading-none text-slate-heading">
                  <span className="text-brand-violet">{p.price.slice(0, 1)}</span>
                  {p.price.slice(1)}
                </span>
                <span className="text-[15px] font-semibold text-slate-body/55 line-through">
                  {p.was}
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-600">
                  {p.discount}
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Button
                  size="sm"
                  variant={p.popular ? "gradient" : "dark"}
                  className="flex-1"
                  onClick={() => setOrdering(p)}
                >
                  {pricing.orderCta}
                </Button>
                {detailsHref && (
                  <Button href={detailsHref} size="sm" variant="outline" className="flex-1">
                    {pricing.detailsCta.label}
                  </Button>
                )}
              </div>

              <p className="mt-3 text-center text-[11px] text-slate-body/70 lg:text-left">
                {pricing.rushNote}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-mist-200 pt-3 lg:justify-start">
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
            </article>
          </Reveal>
        ))}
      </div>

      <OrderModal plan={ordering} onClose={() => setOrdering(null)} />
    </>
  );
}
