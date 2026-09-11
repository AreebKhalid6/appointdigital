import type { ReactNode } from "react";
import { REGIONS, REGION_PHONE, type Region } from "@/lib/region";

/**
 * The office number for wherever the visitor is.
 *
 * Every region's number is rendered and CSS reveals one, keyed off
 * `data-region` on <html> — the same trick `Money` uses for prices, and for
 * the same reasons: the correct number is painted on the first frame, the
 * pages stay static, and it still works with JavaScript off (showing the UK
 * number). The hidden copies are `display: none`, so a screen reader only ever
 * announces the one on screen.
 *
 * A link has to be duplicated rather than have its text swapped, because the
 * `tel:` href changes with the number and CSS cannot rewrite an attribute.
 */
export function PhoneNumber() {
  return (
    <>
      {REGIONS.map((r) => (
        <span key={r} data-phone={r}>
          {REGION_PHONE[r].number}
        </span>
      ))}
    </>
  );
}

/**
 * A `tel:` link to that number.
 *
 * `children` is a function so a caller can wrap the number in its own markup —
 * a status dot, an icon, a label — and still get one copy per region.
 */
export function PhoneLink({
  className,
  children,
  label,
}: {
  className?: string;
  children?: (phone: (typeof REGION_PHONE)[Region]) => ReactNode;
  /** Overrides the accessible name, which otherwise reads as the number. */
  label?: (phone: (typeof REGION_PHONE)[Region]) => string;
}) {
  return (
    <>
      {REGIONS.map((r) => {
        const phone = REGION_PHONE[r];
        return (
          <a
            key={r}
            data-phone={r}
            href={phone.tel}
            className={className}
            aria-label={label?.(phone)}
          >
            {children ? children(phone) : phone.number}
          </a>
        );
      })}
    </>
  );
}
