/**
 * Prices in the visitor's own currency.
 *
 * Everything on the site is authored in pounds — that is the agency's actual
 * currency and the one number a client is eventually invoiced in. This module
 * is the only place that turns those pounds into anything else, so a rate can
 * never be right on the pricing page and stale on a service page.
 *
 * Two rules shape the conversion:
 *
 *   1. Rates are pinned here, not fetched. A live FX feed would make the
 *      package prices twitch by a few pounds every morning, which is no way to
 *      run a price list — and a feed that goes down would take the prices with
 *      it. Review these by hand when they drift.
 *
 *   2. The result is rounded to a price a human would actually write. A
 *      straight multiplication gives £499 -> $633.73, which reads as a
 *      conversion rather than a price. See `round` below.
 */

export type CurrencyCode = "GBP" | "USD" | "EUR";

/**
 * The currency the site is authored in. It is also the safe fallback: the HTML
 * ships with pounds visible, so a visitor whose region we cannot work out sees
 * a correct price rather than a blank.
 */
export const BASE_CURRENCY: CurrencyCode = "GBP";

export const CURRENCIES: Record<
  CurrencyCode,
  { code: CurrencyCode; symbol: string; label: string; rate: number }
> = {
  // rate = how many units one pound buys. Last reviewed September 2026.
  GBP: { code: "GBP", symbol: "£", label: "GBP", rate: 1 },
  USD: { code: "USD", symbol: "$", label: "USD", rate: 1.27 },
  EUR: { code: "EUR", symbol: "€", label: "EUR", rate: 1.17 },
};

export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];

export const isCurrencyCode = (v: unknown): v is CurrencyCode =>
  typeof v === "string" && v in CURRENCIES;

/** The cookie both the edge and the browser read, so they cannot disagree. */
export const CURRENCY_COOKIE = "ad_currency";

/**
 * Countries billed in euros: the euro area itself, then the rest of the EU and
 * the EEA. Poland and Sweden do not spend euros at home, but a Warsaw client
 * comparing agencies would still rather see € than $ — and the brief was
 * "Europe gets euros", not "the euro area gets euros".
 */
export const EURO_HINT = [
  // euro area
  "AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV",
  "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES",
  // rest of the EU
  "BG", "CZ", "DK", "HU", "PL", "RO", "SE",
  // EEA, Switzerland and the micro-states that use the euro outright
  "IS", "LI", "NO", "CH", "AD", "MC", "SM", "VA", "ME", "XK",
] as const;

const EURO_COUNTRIES = new Set<string>(EURO_HINT);

/**
 * An ISO country code to the currency we quote it in.
 *
 * Anywhere outside the UK and Europe gets dollars, which is what an
 * international client expects to compare against.
 */
export function currencyForCountry(country?: string | null): CurrencyCode {
  const cc = (country ?? "").trim().toUpperCase();
  if (!cc) return BASE_CURRENCY;
  if (cc === "GB" || cc === "UK" || cc === "IM" || cc === "JE" || cc === "GG") return "GBP";
  if (EURO_COUNTRIES.has(cc)) return "EUR";
  return "USD";
}

/**
 * Round a converted amount to a number that reads as a price rather than as
 * arithmetic.
 *
 * Prices that were already price-shaped in pounds (£499, £2999) come out
 * price-shaped: they land on a 9. Round pounds — the £5,000 in "ad spend up to
 * £5,000 a month" — stay round, because those are thresholds, and a threshold
 * of $6,299 would look like a typo. Two significant figures keeps them tidy at
 * every size.
 */
function round(amount: number, sourceWasRound: boolean): number {
  if (amount < 1) return Math.round(amount);

  if (sourceWasRound) {
    const step = Math.max(1, 10 ** (Math.floor(Math.log10(amount)) - 1));
    return Math.round(amount / step) * step;
  }

  if (amount < 100) return Math.max(9, Math.round(amount / 10) * 10 - 1);
  if (amount < 1_000) return Math.round(amount / 10) * 10 - 1;
  if (amount < 10_000) return Math.round(amount / 100) * 100 - 1;
  return Math.round(amount / 1_000) * 1_000 - 1;
}

/** Pounds to `code`, rounded to a sensible price point. */
export function convert(pounds: number, code: CurrencyCode): number {
  if (code === BASE_CURRENCY) return pounds;
  return round(pounds * CURRENCIES[code].rate, pounds % 100 === 0);
}

/**
 * The smallest price-shaped figure at or above `amount`.
 *
 * `round` above rounds to the *nearest* price point, which is right for a
 * price someone pays. A struck-through price is different: it carries a claim
 * ("20% off!") that the two numbers either honour or do not, so this one only
 * ever rounds up. The saving a visitor works out is then always at least the
 * one on the badge.
 */
function pricePointAtLeast(amount: number): number {
  const step = amount < 1_000 ? 10 : amount < 10_000 ? 100 : 1_000;
  // Within a step, a price reads naturally on its half mark or its top mark:
  // 245 or 249, then 3,149 or 3,199, then 18,499 or 18,999.
  const offsets = step === 10 ? [5, 9] : [step / 2 - 1, step - 1];

  for (let base = Math.floor(amount / step) * step; ; base += step) {
    for (const offset of offsets) {
      const candidate = base + offset;
      if (candidate >= amount) return candidate;
    }
  }
}

/**
 * The struck-through price, in `code`, derived from the *converted* selling
 * price rather than converted on its own.
 *
 * Converting the two numbers independently is what breaks the offer. Each one
 * lands on its own nearest price point, the gap between them drifts, and a
 * card that reads "£899 was £1,125 — 20% off!" turns into "€1,099 was €1,299 —
 * 20% off!", which is 15%. Here the ratio the pounds were authored with is
 * applied to the converted price, so the discount on the badge survives the
 * trip into dollars and euros.
 */
export function convertWas(
  poundsPrice: number,
  poundsWas: number,
  code: CurrencyCode,
): number {
  if (code === BASE_CURRENCY) return poundsWas;
  return pricePointAtLeast(convert(poundsPrice, code) * (poundsWas / poundsPrice));
}

export function format(amount: number, code: CurrencyCode): string {
  return CURRENCIES[code].symbol + amount.toLocaleString("en-GB");
}

/**
 * Every price token in a string: "£499", "£1,500", "£5k", the "£99" of
 * "£99/mo". Kept deliberately narrow so a stray pound sign in prose is left
 * alone.
 */
/*
 * A price is either grouped thousands — £1,200 — or a plain run of digits.
 * `[\d,]*` was swallowing any comma that followed a price, so "£350, setup
 * included" tokenised as "£350," and the comma vanished from the converted
 * copies: dollars read "$439 setup included".
 */
const PRICE = /£(\d{1,3}(?:,\d{3})+|\d+)(k\b)?/gi;

/** One `£…` found in a string, and what it becomes in each currency. */
export type PriceToken = { source: string; pounds: number };

/**
 * Split a string into plain text and price tokens, in order.
 *
 * Strings are the unit rather than numbers because prices are not only in
 * `price` fields — they are inside feature bullets, FAQ answers and the rush
 * note. Parsing them out means those convert too, without rewriting sixty
 * sentences into templates.
 */
export function parsePrices(text: string): (string | PriceToken)[] {
  const parts: (string | PriceToken)[] = [];
  let last = 0;

  for (const m of text.matchAll(PRICE)) {
    const at = m.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));

    const digits = Number(m[1].replace(/,/g, ""));
    parts.push({
      source: m[0],
      pounds: m[2] ? digits * 1_000 : digits,
    });
    last = at + m[0].length;
  }

  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** What one token reads as in a given currency. */
export function renderToken(token: PriceToken, code: CurrencyCode): string {
  // Pounds keep their authored form — "£3495" stays "£3495", not "£3,495" —
  // so a UK visitor sees exactly the page that was signed off.
  return code === BASE_CURRENCY ? token.source : format(convert(token.pounds, code), code);
}

/**
 * A whole string converted, for the places that can only hold text: an
 * `<option>` label, a hidden form value, the summary posted with an order.
 * Anything that renders as markup should use `<Money>` instead, which needs no
 * JavaScript to be correct.
 */
export function convertText(text: string, code: CurrencyCode): string {
  if (code === BASE_CURRENCY) return text;
  return parsePrices(text)
    .map((p) => (typeof p === "string" ? p : renderToken(p, code)))
    .join("");
}
