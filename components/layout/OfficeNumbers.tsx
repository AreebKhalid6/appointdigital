"use client";

import { REGIONS, REGION_PHONE, type Region } from "@/lib/region";
import { cn } from "@/lib/utils";

/**
 * All three offices in the bar, each behind its own flag.
 *
 * One number with the other two folded into a dropdown was the tidier answer
 * to the width problem, but it hides two thirds of the ways to reach the
 * company behind a click — so all three are on show, and the width comes back
 * from the flags: a 20px roundel carries the country faster than the words
 * "Croydon" or "Dublin" ever did, which leaves the number itself as the only
 * text in each chip.
 *
 * The live dot stays on the office local to the visitor (picked before the
 * first paint — see app/layout.tsx), because "someone is at this desk right
 * now" is only worth saying about the desk they would actually ring.
 */
const FLAG: Record<Region, string> = { GB: "🇬🇧", IE: "🇮🇪", US: "🇺🇸" };

export function OfficeNumbers({ officeOpen }: { officeOpen: boolean | null }) {
  return (
    <div className="hidden items-center gap-1 xl:flex">
      {REGIONS.map((r) => {
        const phone = REGION_PHONE[r];
        return (
          <a
            key={r}
            href={phone.tel}
            title={`Call our ${phone.office} office`}
            className="group flex items-center gap-2 rounded-full px-2 py-1.5 transition-colors hover:bg-white/[0.07]"
          >
            <span className="relative shrink-0">
              <span
                aria-hidden
                className="grid size-[22px] place-items-center overflow-hidden rounded-full bg-white/10 text-[12px] leading-none ring-1 ring-white/15"
              >
                {FLAG[r]}
              </span>

              {/*
                The dot sits on the roundel rather than beside it: in a row of
                three chips a free-standing dot reads as belonging to whichever
                number it happens to be nearest.
              */}
              <span data-phone={r} className="absolute -bottom-0.5 -right-0.5">
                <span
                  className={cn(
                    "block size-2 rounded-full ring-2 ring-ink-950",
                    officeOpen === null ? "bg-white/30" : officeOpen ? "bg-emerald-400" : "bg-amber-400",
                  )}
                />
                {officeOpen && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
                )}
              </span>
            </span>

            <span className="whitespace-nowrap text-[12.5px] font-semibold text-white/80 transition-colors group-hover:text-white">
              {phone.number}
            </span>
          </a>
        );
      })}
    </div>
  );
}
