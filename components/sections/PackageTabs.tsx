"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MonitorSmartphone, ShoppingBag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageGrid } from "@/components/sections/PackageGrid";
import { ecommercePricing, pricing, pricingPage, type Plan } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The two package families, behind one switch.
 *
 * They used to be stacked, which meant scrolling past eight promotional
 * packages to reach the first ecommerce one — and comparing the two families
 * was impossible, because you could never see both headline prices at once.
 * A visitor arrives already knowing which of the two they want, so the choice
 * belongs at the top, before any cards.
 *
 * The tab bar is the pattern from the reference build. Video animation is not
 * on it: we do not sell it.
 */

type Family = {
  id: string;
  label: string;
  icon: typeof MonitorSmartphone;
  copy: { eyebrow: string; title: string; titleGradient: string; body: string };
  plans: readonly Plan[];
  columns: 3 | 4;
};

const FAMILIES: Family[] = [
  {
    id: "promotional-websites",
    label: "Promotional Website",
    icon: MonitorSmartphone,
    copy: pricingPage.website,
    plans: pricing.plans,
    columns: 4,
  },
  {
    id: "ecommerce-websites",
    label: "Ecommerce Website",
    icon: ShoppingBag,
    copy: ecommercePricing,
    plans: ecommercePricing.plans,
    columns: 3,
  },
];

export function PackageTabs() {
  const [active, setActive] = useState(0);
  const still = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  /**
   * The footer, the sitemap and the service pages all link straight at one
   * family — /pricing#ecommerce-websites and friends. Those links predate the
   * tabs and have to keep working, so the hash picks the tab.
   *
   * Only the tab, though. The scrolling is left to the browser, which has both
   * anchor targets in the server-rendered HTML and is far better than we are
   * at keeping a landing steady while the images above it finish sizing.
   */
  useEffect(() => {
    const fromHash = () => {
      const i = FAMILIES.findIndex((f) => f.id === window.location.hash.slice(1));
      if (i >= 0) setActive(i);
    };

    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const choose = useCallback((i: number) => {
    setActive(i);
    // Leaves the URL shareable without adding a history entry per tab press,
    // which would turn Back into "undo my last click".
    window.history.replaceState(null, "", `#${FAMILIES[i].id}`);
  }, []);

  // Left/right arrows move between tabs, which is what a tablist is expected
  // to do once it has focus.
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + FAMILIES.length) % FAMILIES.length;
    choose(next);
    tabs.current[next]?.focus();
  };

  const family = FAMILIES[active];

  return (
    <section className="bg-mist-50 py-16 sm:py-20">
      {/*
        Both anchors exist whichever tab is showing, so either deep link still
        lands — and they are in the server-rendered HTML, so the browser can
        make the jump itself on a cold load. The margin clears the header.
      */}
      {FAMILIES.map((f) => (
        <span key={f.id} id={f.id} className="block scroll-mt-28" />
      ))}

      <Container>
        <div
          role="tablist"
          aria-label="Package type"
          onKeyDown={onKeyDown}
          className="mx-auto flex w-full max-w-xl gap-1 rounded-full border border-mist-200 bg-white p-1.5 shadow-[0_1px_2px_rgba(16,16,48,0.04)]"
        >
          {FAMILIES.map((f, i) => {
            const on = i === active;
            return (
              <button
                key={f.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                type="button"
                id={`tab-${f.id}`}
                aria-selected={on}
                aria-controls={`panel-${f.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(i)}
                className={cn(
                  "relative flex flex-1 items-center justify-center gap-2 rounded-full px-2 py-3 text-[13px] font-bold transition-colors sm:px-3 sm:text-[14px]",
                  on ? "text-white" : "text-slate-body hover:text-slate-heading",
                )}
              >
                {/* One element slides between the tabs rather than two fading
                    in and out, so the movement reads as a single switch. */}
                {on && (
                  <motion.span
                    layoutId="package-tab"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-slate-heading"
                    transition={
                      still ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }
                    }
                  />
                )}
                {/* The icon goes on a phone: the pill is only wide enough for one of
                    the two, and the label is the half that says something. */}
                <f.icon aria-hidden className="relative hidden size-4 shrink-0 sm:block" strokeWidth={2} />
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${family.id}`}
          aria-labelledby={`tab-${family.id}`}
          tabIndex={-1}
        >
          <SectionHeading
            eyebrow={family.copy.eyebrow}
            title={family.copy.title}
            gradient={family.copy.titleGradient}
            body={family.copy.body}
            center
            className="mx-auto mt-12 max-w-2xl"
          />

          {/* Keyed on the family so the cards re-run their reveal on a switch —
              without it the new prices swap in under a static grid and the
              change is easy to miss. */}
          <div key={family.id} className="mt-12">
            <PackageGrid plans={family.plans} columns={family.columns} detailsHref={null} />
          </div>
        </div>
      </Container>
    </section>
  );
}
