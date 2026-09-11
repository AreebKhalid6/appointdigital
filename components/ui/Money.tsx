import { Fragment } from "react";
import {
  BASE_CURRENCY,
  CURRENCY_CODES,
  convertWas,
  format,
  parsePrices,
  renderToken,
} from "@/lib/currency";

/**
 * Text with its prices shown in the visitor's currency.
 *
 * Every currency is rendered into the HTML and CSS reveals one of them, keyed
 * off `data-currency` on <html>. That is deliberate, and it buys three things
 * a JavaScript swap could not:
 *
 *   - No flash. The correct price is painted on the first frame, rather than
 *     £499 appearing and turning into $629 once React has hydrated.
 *   - No dynamic rendering. Converting on the server would make every page
 *     depend on the request, and this site's speed comes from those pages
 *     being static.
 *   - It still works with JavaScript off, showing pounds.
 *
 * The hidden copies cost nothing to a screen reader either: `display: none`
 * keeps them out of the accessibility tree, so only the visible price is
 * announced.
 *
 * Takes a whole string rather than a number because prices are not only in
 * `price` fields — they turn up inside feature bullets and FAQ answers too.
 */
export function Money({ children }: { children: string }) {
  const parts = parsePrices(children);

  // Nothing to convert: emit the string as-is rather than a pile of spans.
  if (parts.every((p) => typeof p === "string")) return <>{children}</>;

  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <Fragment key={i}>
            {CURRENCY_CODES.map((code) => (
              <span key={code} data-money={code}>
                {renderToken(part, code)}
              </span>
            ))}
          </Fragment>
        ),
      )}
    </>
  );
}

/**
 * The struck-through price on a package card.
 *
 * It needs the selling price beside it, which is why it is not just another
 * `<Money>`: the two figures have to convert together or the discount on the
 * badge stops being true. See `convertWas`.
 *
 * Falls back to a plain `<Money>` if either string has no price in it, so a
 * package quoted as "On request" cannot break the card.
 */
export function MoneyWas({ price, was }: { price: string; was: string }) {
  const from = parsePrices(price).find((p) => typeof p !== "string");
  const to = parsePrices(was).find((p) => typeof p !== "string");

  if (typeof from === "string" || typeof to === "string" || !from || !to) {
    return <Money>{was}</Money>;
  }

  return (
    <>
      {CURRENCY_CODES.map((code) => (
        <span key={code} data-money={code}>
          {code === BASE_CURRENCY
            ? to.source
            : format(convertWas(from.pounds, to.pounds, code), code)}
        </span>
      ))}
    </>
  );
}
