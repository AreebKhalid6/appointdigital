import type { ReactNode } from "react";
import { REGION_PHONE } from "@/lib/region";

/**
 * The one number the site shows wherever it only has room for one: the US
 * office's, for every visitor.
 *
 * This used to follow the visitor's region, but the country behind that comes
 * from Vercel's edge and the site is hosted elsewhere, so it fell back to a
 * guess from the browser's language. One number that always reaches a person
 * is better than three that are right only some of the time.
 *
 * The header is the exception and does not use this: it lists all three
 * offices (see components/layout/OfficeNumbers.tsx).
 */
export const SITE_PHONE = REGION_PHONE.US;

export function PhoneNumber() {
  return <>{SITE_PHONE.number}</>;
}

/**
 * A `tel:` link to that number.
 *
 * `children` is a function so a caller can wrap the number in its own markup —
 * a status dot, an icon, a label.
 */
export function PhoneLink({
  className,
  children,
  label,
}: {
  className?: string;
  children?: (phone: typeof SITE_PHONE) => ReactNode;
  /** Overrides the accessible name, which otherwise reads as the number. */
  label?: (phone: typeof SITE_PHONE) => string;
}) {
  return (
    <a href={SITE_PHONE.tel} className={className} aria-label={label?.(SITE_PHONE)}>
      {children ? children(SITE_PHONE) : SITE_PHONE.number}
    </a>
  );
}
