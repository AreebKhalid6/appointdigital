"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Scroll-in fade/slide used across sections.
 *
 * The animation itself is CSS — see the `.reveal` rules in globals.css. All
 * this does is tell the element when it has been seen.
 */

/**
 * The longest a card will ever wait its turn.
 *
 * Call sites stagger a grid by passing `i * 0.06`, which is right when a row
 * of three comes in together. On a phone every one of those grids is a single
 * column, so the cards arrive one at a time and each one pays its whole index
 * as dead time — the 26th item on /our-work waited a second and a half after
 * it was already on screen. Capping here fixes every call site at once, and
 * leaves the ones that already cap themselves where they are.
 */
const MAX_DELAY = 0.24;

let shared: IntersectionObserver | null = null;

function observer() {
  if (shared) return shared;
  shared = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.shown = "true";
        shared?.unobserve(entry.target);
      }
    },
    /*
      Start the fade while the element is still below the fold so it has
      finished by the time it is properly on screen. The old margin did the
      opposite — it held the reveal back until the element was 80px *past* the
      edge, which costs a phone far more of its short screen than a desktop.
    */
    { rootMargin: "0px 0px 15% 0px" },
  );
  return shared;
}

export function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No observer means no way to know when it is seen; show it rather than
    // leave it hidden.
    if (typeof IntersectionObserver === "undefined") {
      el.dataset.shown = "true";
      return;
    }

    const io = observer();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className={className ? `reveal ${className}` : "reveal"}
      style={
        {
          "--reveal-delay": `${Math.min(delay, MAX_DELAY)}s`,
          "--reveal-y": `${y}px`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
