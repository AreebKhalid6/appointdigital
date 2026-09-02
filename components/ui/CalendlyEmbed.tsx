"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarClock, ExternalLink, Loader2 } from "lucide-react";
import { calendly } from "@/lib/site";
import { cn } from "@/lib/utils";

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";
const CSS_HREF = "https://assets.calendly.com/assets/external/widget.css";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

/** Adds a <link>/<script> to <head> once, however many embeds are on the page. */
function loadOnce(tag: "link" | "script", attrs: Record<string, string>) {
  const selector = tag === "script" ? `script[src="${attrs.src}"]` : `link[href="${attrs.href}"]`;
  const existing = document.head.querySelector<HTMLElement>(selector);
  if (existing) return existing;
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  document.head.appendChild(el);
  return el;
}

/**
 * The Calendly booking calendar.
 *
 * Calendly's widget script auto-scans for `.calendly-inline-widget` when it
 * first loads, which covers a hard page load but not a client-side navigation
 * — by then the script is already in the document and will never scan again.
 * So the widget is always initialised by hand here, and the marker class is
 * left off the container to stop the two racing to fill the same element.
 *
 * If the script is blocked (an ad blocker, a strict network) nothing at all
 * would render, so the plain link underneath is always there as the way out.
 */
export function CalendlyEmbed({
  url = calendly.url,
  className,
}: {
  url?: string;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;

    loadOnce("link", { rel: "stylesheet", href: CSS_HREF });

    function mount() {
      if (cancelled || !el || !window.Calendly) return;
      // A second init would stack a duplicate iframe inside the same element.
      if (el.childElementCount === 0) {
        window.Calendly.initInlineWidget({ url, parentElement: el });
      }
      setState("ready");
    }

    if (window.Calendly) {
      mount();
    } else {
      const script = loadOnce("script", { src: SCRIPT_SRC, async: "true" });
      script.addEventListener("load", mount);
      script.addEventListener("error", () => !cancelled && setState("failed"));
      // The script never firing at all is the common blocked case — it errors
      // silently or simply hangs, so fall back on a timer as well.
      const timer = window.setTimeout(() => {
        if (!cancelled && !window.Calendly) setState("failed");
      }, 8000);
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
        script.removeEventListener("load", mount);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <div className={cn("w-full", className)}>
      <div className="relative overflow-hidden rounded-3xl border border-mist-200 bg-white">
        {/* Calendly sizes its own iframe to 100% of this box, so the height
            lives here: taller on a phone, where the month view stacks. */}
        <div ref={host} className="h-[1000px] w-full sm:h-[820px] lg:h-[700px]" />

        {state !== "ready" && (
          <div className="absolute inset-0 grid place-items-center bg-white px-6 text-center">
            {state === "loading" ? (
              <p className="flex items-center gap-2 text-[13px] font-semibold text-slate-body">
                <Loader2 className="size-4 animate-spin text-brand-violet" />
                Loading the calendar…
              </p>
            ) : (
              <div className="max-w-sm">
                <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-violet-100 text-brand-violet">
                  <CalendarClock className="size-5" />
                </span>
                <p className="mt-4 text-[15px] font-bold text-slate-heading">
                  The calendar could not load here.
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-body">
                  An ad blocker or your network is most likely blocking it. Booking still
                  works in a new tab.
                </p>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-gradient mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[13px] font-bold text-white"
                >
                  Open the booking calendar
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      <p className="mt-3 text-center text-[12px] text-slate-body">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-brand-violet hover:underline"
        >
          {calendly.fallback}
          <ExternalLink className="size-3" />
        </a>
      </p>
    </div>
  );
}
