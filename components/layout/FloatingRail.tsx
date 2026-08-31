"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, MessagesSquare, Phone, X } from "lucide-react";

const actions = [
  { label: "Live Chat", icon: MessagesSquare, href: "#chat" },
  { label: "WhatsApp", icon: MessageCircle, href: "https://wa.me/" },
  { label: "Request a Call", icon: Phone, href: "tel:+442012345678" },
];

/**
 * The right-edge contact rail plus the scroll-to-top button and the
 * "We're Online!" chat bubble from the design.
 */
export function FloatingRail() {
  const [showTop, setShowTop] = useState(false);
  const [bubble, setBubble] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/*
       * Contact rail. The page is full-bleed, so the rail has to live inside
       * the Container's side gutter or it lands on top of the hero form. The
       * gutter is 64px at xl and 96px at 2xl, so the rail runs icon-only until
       * 2xl and only then unfurls its labels.
       */}
      <div className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <ul className="flex flex-col gap-1 rounded-l-2xl bg-white py-2 pl-2 pr-1.5 shadow-[0_8px_40px_-12px_rgba(16,16,48,0.25)] 2xl:py-3 2xl:pl-2.5 2xl:pr-2">
          {actions.map(({ label, icon: I, href }) => (
            <li key={label}>
              <a
                href={href}
                title={label}
                aria-label={label}
                className="flex w-10 flex-col items-center gap-1 rounded-xl px-1 py-2 text-center transition-colors hover:bg-mist-100 2xl:w-16 2xl:py-2.5"
              >
                <span className="grid size-8 place-items-center rounded-full bg-violet-100 text-brand-violet">
                  <I className="size-4" />
                </span>
                <span className="hidden text-[9.5px] font-medium leading-tight text-slate-body 2xl:block">
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Scroll to top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="bg-brand-gradient fixed bottom-24 right-5 z-40 grid size-11 place-items-center rounded-full text-white shadow-lg transition-transform hover:-translate-y-1"
        >
          <ArrowUp className="size-5" />
        </button>
      )}

      {/* Chat bubble */}
      <div className="fixed bottom-5 right-5 z-40 flex items-end gap-3">
        {bubble && (
          <div className="relative rounded-2xl rounded-br-sm bg-white px-4 py-3 shadow-[0_8px_32px_-8px_rgba(16,16,48,0.28)]">
            <button
              type="button"
              onClick={() => setBubble(false)}
              aria-label="Dismiss"
              className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-mist-200 text-slate-body hover:bg-mist-300"
            >
              <X className="size-3" />
            </button>
            <p className="text-[13px] font-bold text-slate-heading">We&apos;re Online!</p>
            <p className="text-[12px] text-slate-body">How can we help you?</p>
          </div>
        )}
        <a
          href="https://wa.me/"
          aria-label="Chat on WhatsApp"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="size-6" />
        </a>
      </div>
    </>
  );
}
