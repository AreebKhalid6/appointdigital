"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  value: string;
  /** Plain text: what the button shows, and what type-ahead matches on. */
  label: string;
  /** Optional richer row for the list — columns, a flag, a hint. */
  node?: React.ReactNode;
};

/**
 * A select whose open list is ours.
 *
 * A native `<select>` gets its popup from the operating system: on a Mac in
 * dark mode it is a dark panel with system type in it, on Windows a grey one,
 * and no amount of CSS reaches inside either. Matching the design means
 * drawing the list, so this is a listbox — a button, a panel, and a hidden
 * input that carries the value into the form exactly as the select did.
 *
 * Everything the native control gave away for free is put back: arrow keys,
 * Home/End, Enter and Space to commit, Escape to abandon, type-ahead on a
 * letter, a click outside to dismiss, and `aria-activedescendant` so a screen
 * reader follows the highlight rather than the focus.
 */
export function Select({
  id,
  name,
  value,
  onChange,
  options,
  placeholder,
  required,
  invalid,
  dark,
  renderValue,
  buttonHeight = "h-11",
  className,
  buttonClassName,
  panelClassName,
}: {
  id?: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  required?: boolean;
  /** Paints the control as failed validation; the form owns when that is. */
  invalid?: boolean;
  /** For the forms that sit on ink rather than on a card. */
  dark?: boolean;
  /** Draws the chosen option in the button — a flag beside a dial code, say. */
  renderValue?: (option: SelectOption | undefined) => React.ReactNode;
  /**
   * The button's height, as its own slot rather than something a caller
   * smuggles in through `buttonClassName` — two height utilities on one
   * element is a coin toss over which one the stylesheet emits last.
   */
  buttonHeight?: string;
  /**
   * The wrapper. A control sharing a shell with another — the dial code beside
   * a phone number — passes `flex` here so its button can stretch to the
   * shell's height; `h-full` on the button cannot, because a percentage height
   * has nothing to resolve against inside a flex-stretched box.
   */
  className?: string;
  buttonClassName?: string;
  panelClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const listId = useId();

  const selected = useMemo(() => options.find((o) => o.value === value), [options, value]);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);

  // Keep the highlighted row in view when the keyboard is driving.
  useEffect(() => {
    if (!open) return;
    list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function openAt() {
    const i = options.findIndex((o) => o.value === value);
    setActive(i < 0 ? 0 : i);
    setOpen(true);
  }

  function commit(i: number) {
    const option = options[i];
    if (!option) return;
    onChange(option.value);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        openAt();
      }
      return;
    }

    switch (e.key) {
      case "Escape":
        e.preventDefault();
        setOpen(false);
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        commit(active);
        return;
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(i + 1, options.length - 1));
        return;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
        return;
      case "Home":
        e.preventDefault();
        setActive(0);
        return;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        return;
    }

    // Type-ahead: letters typed within a second of each other build a prefix.
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const now = Date.now();
      typed.current.text = now - typed.current.at > 1000 ? e.key : typed.current.text + e.key;
      typed.current.at = now;
      const prefix = typed.current.text.toLowerCase();
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(prefix));
      if (i >= 0) setActive(i);
    }
  }

  return (
    <div ref={wrap} className={cn("relative", className)}>
      {/* What the form actually submits. */}
      <input type="hidden" name={name} value={value} />

      <button
        id={id}
        type="button"
        onClick={() => (open ? setOpen(false) : openAt())}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-required={required}
        aria-invalid={invalid || undefined}
        className={cn(
          "flex w-full items-center gap-2 rounded-xl border px-3.5 text-left text-[13px] outline-none transition-colors",
          buttonHeight,
          dark
            ? "border-white/12 bg-white/[0.04] text-white hover:border-white/25"
            : "border-mist-200 bg-mist-50 text-slate-heading hover:border-mist-300",
          open && (dark ? "border-brand-violet bg-white/[0.07]" : "border-brand-violet bg-white"),
          invalid && "border-rose-400",
          buttonClassName,
        )}
      >
        <span
          className={cn(
            "min-w-0 flex-1 truncate",
            !selected && (dark ? "text-white/40" : "text-slate-body/45"),
          )}
        >
          {renderValue ? renderValue(selected) : (selected?.label ?? placeholder)}
        </span>
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 transition-transform duration-200",
            dark ? "text-white/45" : "text-slate-body/60",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <ul
          ref={list}
          id={listId}
          role="listbox"
          aria-activedescendant={`${listId}-${active}`}
          tabIndex={-1}
          className={cn(
            // Ours on every platform and in either OS theme — which is the
            // whole reason this is not a native select.
            //
            // And in the form's own colour, not white regardless: a white
            // panel dropping out of a control on a dark card was the one part
            // of the listbox that still looked borrowed from somewhere else.
            // It is opaque either way — a translucent panel lets the text it
            // covers show through the options.
            //
            // `min-w-full` rather than `w-full`: a caller that needs a wider
            // panel than its button — the dial code, whose list carries the
            // country name — sets `w-*` in `panelClassName`, and two width
            // utilities on one element is a coin toss over which one wins.
            "absolute z-40 mt-2 max-h-64 min-w-full overflow-y-auto rounded-xl border p-1.5",
            dark
              ? "border-ink-600/60 bg-ink-800 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]"
              : "border-mist-200 bg-white shadow-[0_24px_60px_-20px_rgba(16,16,48,0.35)]",
            panelClassName,
          )}
        >
          {options.map((o, i) => {
            const isSelected = o.value === value;
            return (
              <li
                key={o.value}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => commit(i)}
                className={cn(
                  "flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-[13px]",
                  dark ? "text-white/85" : "text-slate-heading",
                  i === active && (dark ? "bg-white/[0.08]" : "bg-mist-100"),
                  isSelected && "font-semibold",
                )}
              >
                <span className="min-w-0 flex-1 truncate">{o.node ?? o.label}</span>
                {isSelected && (
                  <Check
                    className={cn(
                      "size-3.5 shrink-0",
                      dark ? "text-brand-magenta" : "text-brand-violet",
                    )}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
