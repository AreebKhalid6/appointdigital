"use client";

import { useEffect, useState } from "react";
import { Select } from "@/components/ui/Select";
import { DIAL_CODES } from "@/lib/region";
import { cn } from "@/lib/utils";

/**
 * A phone number and the code it belongs to, as one field.
 *
 * The code is its own control because the number that reaches us has to be
 * unambiguous — "020 3633 3784" from an Irish caller is not the same number as
 * it is from a British one — and the flag saves them typing a prefix they
 * would otherwise have to look up. They share one rounded shell with a
 * hairline between, so the row matches the plain inputs either side of it
 * rather than reading as two controls that happen to sit together.
 *
 * It preselects the caller's own country from `data-region`, which is stamped
 * on <html> before the first paint (see app/layout.tsx). The field has to
 * start on the same value the server rendered or React reports a mismatch, so
 * it corrects itself on mount — nothing moves on screen except a flag in a
 * list nobody has opened.
 */
export function PhoneField({
  id = "phone",
  name = "phone",
  dialName = "dial",
  placeholder = "20 3633 3784",
  required,
  dark,
  className,
  buttonClassName,
}: {
  id?: string;
  name?: string;
  dialName?: string;
  placeholder?: string;
  required?: boolean;
  /** For the forms that sit on ink rather than on a card. */
  dark?: boolean;
  /** The shell, for forms whose fields are a different shape — the CTA
      banner's are pills on a colour wash rather than rounded rectangles. */
  className?: string;
  /** Passed through to the dial listbox's button, to match. */
  buttonClassName?: string;
}) {
  const [dial, setDial] = useState(DIAL_CODES[0].code);

  useEffect(() => {
    const region = document.documentElement.dataset.region;
    if (region && DIAL_CODES.some((d) => d.code === region)) setDial(region);
  }, []);

  return (
    <div
      className={cn(
        "flex h-11 items-stretch rounded-xl border transition-colors",
        dark
          ? "border-white/12 bg-white/[0.04] focus-within:border-brand-violet focus-within:bg-white/[0.07]"
          : "border-mist-200 bg-mist-50 focus-within:border-brand-violet focus-within:bg-white",
        className,
      )}
    >
      {/*
        Wide enough for "🇮🇪 +353" and no wider: this field turns up in half a
        modal column as well as across a form, and every pixel the code takes
        is one the number does not get.
      */}
      <div className={cn("flex w-[6.5rem] shrink-0 border-r", dark ? "border-white/12" : "border-mist-200")}>
        <Select
          name={dialName}
          dark={dark}
          value={dial}
          onChange={setDial}
          options={DIAL_CODES.map((d) => ({
            value: d.code,
            label: `${d.label} ${d.dial}`,
            // Three columns rather than one run-on string: the codes are two
            // to four characters, so left-aligned text alone leaves the
            // country names in a ragged stack.
            node: (
              <span className="flex items-center gap-2.5">
                <span aria-hidden className="w-4 shrink-0 text-[13px] leading-none">
                  {d.flag}
                </span>
                <span className="w-10 shrink-0 font-semibold tabular-nums">{d.dial}</span>
                <span className={cn("min-w-0 flex-1 truncate", dark ? "text-white/50" : "text-slate-body")}>
                  {d.label}
                </span>
              </span>
            ),
          }))}
          // The button shows the flag and the code; the list adds the country,
          // which is what you scan for when you are looking.
          renderValue={() => {
            const d = DIAL_CODES.find((x) => x.code === dial);
            return d ? `${d.flag} ${d.dial}` : "";
          }}
          className="flex flex-1"
          buttonHeight="h-auto"
          buttonClassName={cn(
            "w-full self-stretch gap-1.5 rounded-l-xl rounded-r-none border-0 bg-transparent px-3 hover:border-0",
            buttonClassName,
          )}
          panelClassName="w-[19rem]"
        />
      </div>

      <input
        id={id}
        name={name}
        type="tel"
        inputMode="tel"
        required={required}
        autoComplete="tel-national"
        placeholder={placeholder}
        className={cn(
          "h-full min-w-0 flex-1 rounded-r-[inherit] bg-transparent px-3.5 text-[13px] outline-none",
          dark ? "text-white placeholder:text-white/40" : "text-slate-heading placeholder:text-slate-body/45",
        )}
      />
    </div>
  );
}
