"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { PlanCard } from "@/components/ui/PlanCard";
import { OrderModal } from "./OrderModal";
import { pricing, type Plan } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The package cards plus the order dialog they open. Shared by the home page
 * (which shows three), /pricing (which shows both families in full) and
 * /packages, so a change to the card lands everywhere at once.
 *
 * The card itself is components/ui/PlanCard, which the service pages use too.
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
            <PlanCard
              plan={p}
              chrome={{
                orderCta: pricing.orderCta,
                detailsCta: detailsHref
                  ? { label: pricing.detailsCta.label, href: detailsHref }
                  : null,
                rushNote: pricing.rushNote,
                chat: pricing.chat,
                phone: pricing.phone,
              }}
              onOrder={() => setOrdering(p)}
            />
          </Reveal>
        ))}
      </div>

      <OrderModal plan={ordering} onClose={() => setOrdering(null)} />
    </>
  );
}
