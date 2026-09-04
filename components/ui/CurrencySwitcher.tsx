"use client";

import { useEffect, useState } from "react";
import { CURRENCIES, CURRENCY_CODES, BASE_CURRENCY, isCurrencyCode, type CurrencyCode } from "@/lib/currency";
import { setCurrency } from "@/lib/use-currency";
import { cn } from "@/lib/utils";

/**
 * Change the currency prices are quoted in.
 *
 * The currency is picked from the visitor's country automatically, and that is
 * right nearly all of the time — but not for someone on a VPN, travelling, or
 * a UK client buying for a US office. This is how they correct it, and the
 * choice then sticks for a year.
 *
 * Nothing here fetches or reloads: every currency is already in the page, so
 * flipping the attribute repaints the prices in the same frame.
 */
export function CurrencySwitcher({ className }: { className?: string }) {
  const [active, setActive] = useState<CurrencyCode>(BASE_CURRENCY);

  // Read after mount: the value lives on <html>, put there by the head script,
  // and the server has no way to know it.
  useEffect(() => {
    const v = document.documentElement.dataset.currency;
    if (isCurrencyCode(v)) setActive(v);
  }, []);

  return (
    <div
      className={cn("flex items-center gap-0.5 rounded-full border border-mist-200 bg-white p-0.5", className)}
      role="group"
      aria-label="Currency"
    >
      {CURRENCY_CODES.map((code) => {
        const on = code === active;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={on}
            onClick={() => {
              setCurrency(code);
              setActive(code);
            }}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums transition-colors",
              on
                ? "bg-slate-heading text-white"
                : "text-slate-body hover:bg-mist-100 hover:text-slate-heading",
            )}
          >
            {CURRENCIES[code].symbol} {code}
          </button>
        );
      })}
    </div>
  );
}
