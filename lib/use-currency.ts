"use client";

import { useEffect, useState } from "react";
import { BASE_CURRENCY, CURRENCY_COOKIE, isCurrencyCode, type CurrencyCode } from "./currency";

/** Fired on `window` when the visitor picks a currency, so every reader updates. */
export const CURRENCY_EVENT = "appointdigital:currency";

/**
 * The currency this visitor is being quoted in.
 *
 * Only for places that can hold text but not markup — an `<option>` label, a
 * hidden input, the summary sent with an order. Anything that renders as
 * markup should use `<Money>`, which is correct before JavaScript runs.
 *
 * Starts on pounds so the server and the first client render agree, then
 * settles after mount. Nothing this hook feeds is visible on load, so there is
 * nothing to flash.
 */
export function useCurrency(): CurrencyCode {
  const [code, setCode] = useState<CurrencyCode>(BASE_CURRENCY);

  useEffect(() => {
    const read = () => {
      const v = document.documentElement.dataset.currency;
      setCode(isCurrencyCode(v) ? v : BASE_CURRENCY);
    };
    read();
    window.addEventListener(CURRENCY_EVENT, read);
    return () => window.removeEventListener(CURRENCY_EVENT, read);
  }, []);

  return code;
}

/** Record the visitor's choice and tell the page about it. */
export function setCurrency(code: CurrencyCode) {
  document.documentElement.dataset.currency = code;
  // A year, and site-wide, so the choice survives navigation and return visits
  // — and so the edge stops guessing for this visitor.
  document.cookie = `${CURRENCY_COOKIE}=${code};path=/;max-age=31536000;samesite=lax`;
  window.dispatchEvent(new Event(CURRENCY_EVENT));
}
