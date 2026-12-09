"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, MessagesSquare, Phone, PhoneCall, X } from "lucide-react";
import { CallbackModal } from "@/components/sections/CallbackModal";
import { contactDetails } from "@/lib/pages";
import { PhoneLink } from "@/components/ui/Phone";
import { LiveChatButton } from "@/components/ui/LiveChatButton";
import { cn } from "@/lib/utils";

/**
 * The rail's three contacts, top to bottom.
 *
 * There is deliberately no "call us now" among them: on a desktop a phone
 * number is something you copy, not something you tap, so the call channel
 * here is the call *back* — we ring them. The tap-to-dial version is the
 * mobile button below, where it is actually a phone.
 *
 * "Request a call back" opens the dialog rather than following a link, so it
 * carries no `href`.
 */
const actions = [
  { label: "Request a callback", icon: PhoneCall, kind: "callback" as const },
  { label: "Live chat", icon: MessagesSquare, kind: "chat" as const },
  { label: "WhatsApp", icon: MessageCircle, kind: "link" as const, href: contactDetails.whatsappHref },
];

/**
 * The left-edge contact rail plus the scroll-to-top button and the "We're
 * Online!" chat bubble from the design.
 *
 * Below xl the rail is replaced by a single "Call Now" button. A phone has
 * neither the width for a rail nor much use for one — the one thing someone
 * reaches for on a phone is the phone, so that is all it offers, and one tap
 * dials.
 */
export function FloatingRail() {
  const [showTop, setShowTop] = useState(false);
  const [bubble, setBubble] = useState(true);
  const [callback, setCallback] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/*
       * Every floating control lives on the right-hand edge, so the rail sits
       * in the margin the Container's clamp and gutter leave there rather than
       * on top of the content.
       *
       * It travels over ink sections and mist ones alike, so it carries its
       * own border and a blurred backdrop rather than a flat white fill: on a
       * light section a plain white panel has no edge and the icons read as
       * loose marks floating in the margin.
       */}
      <div className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <ul className="flex flex-col gap-1 rounded-l-2xl border border-r-0 border-mist-200 bg-white/90 py-2.5 pl-2 pr-1.5 shadow-[0_10px_44px_-12px_rgba(16,16,48,0.32)] backdrop-blur-md 2xl:pl-2.5 2xl:pr-2">
          {actions.map((action) => {
            const { label, icon: I } = action;
            const inner = (
              <>
                <span
                  className={cn(
                    "grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover/r:scale-110",
                    action.kind === "callback"
                      ? "bg-brand-gradient text-white shadow-[0_6px_16px_-6px_rgba(124,58,237,0.9)]"
                      : "bg-violet-100 text-brand-violet",
                  )}
                >
                  <I className="size-4" />
                </span>
                {/* Labels only once the gutter is wide enough to hold them
                    without the rail creeping over the content. */}
                <span className="hidden text-[10px] font-semibold leading-[1.2] text-slate-body 2xl:block">
                  {label}
                </span>
              </>
            );
            const shell =
              "group/r flex w-11 flex-col items-center gap-1.5 rounded-xl px-1 py-2 text-center transition-colors hover:bg-mist-100 2xl:w-[68px] 2xl:py-2.5";

            return (
              <li key={label}>
                {action.kind === "callback" ? (
                  <button
                    type="button"
                    onClick={() => setCallback(true)}
                    title={label}
                    aria-label={label}
                    className={shell}
                  >
                    {inner}
                  </button>
                ) : action.kind === "chat" ? (
                  <LiveChatButton title={label} aria-label={label} className={shell}>
                    {inner}
                  </LiveChatButton>
                ) : (
                  <a href={action.href} title={label} aria-label={label} className={shell}>
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/*
       * Everything else stacks in one column in the bottom-right corner, so
       * the floating controls occupy a single edge instead of pinning a
       * different one at each breakpoint. Bottom-up, in reach order: WhatsApp
       * under the thumb, then the call, then back-to-top furthest away.
       */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="bg-brand-gradient grid size-11 place-items-center rounded-full text-white shadow-lg transition-transform hover:-translate-y-1"
          >
            <ArrowUp className="size-5" />
          </button>
        )}

        {/* Phones and tablets: tap to dial, and it says so. The rail carries
            the call back on wider screens, so this is the only place the two
            do not overlap. */}
        <PhoneLink
          label={(phone) => `Call our ${phone.office} office on ${phone.number}`}
          className="bg-brand-gradient relative inline-flex h-12 items-center gap-2 rounded-full pl-2 pr-4 text-[13px] font-bold text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,0.9)] transition-transform hover:scale-105 xl:hidden"
        >
          {() => (
            <>
              {/* The halo pulses out from behind the pill rather than growing
                  it, so the tap target never moves under a thumb already on
                  its way down. */}
              <span
                aria-hidden
                className="animate-call-pulse absolute inset-0 -z-10 rounded-full bg-brand-violet/45"
              />
              <span className="grid size-8 place-items-center rounded-full bg-white/20">
                <Phone className="size-4" />
              </span>
              Call now
            </>
          )}
        </PhoneLink>

        <div className="flex items-end gap-3">
          {/*
            Hidden on the narrowest screens: the column above it already says
            "Call Now" in words, and a speech bubble beside that is two pieces
            of chrome competing for the same corner of a phone.
          */}
          {bubble && (
            <div className="relative hidden sm:block">
              <LiveChatButton
                aria-label="We're online — open live chat"
                className="rounded-2xl rounded-br-sm bg-white px-4 py-3 text-left shadow-[0_8px_32px_-8px_rgba(16,16,48,0.28)]"
              >
                <p className="text-[13px] font-bold text-slate-heading">We&apos;re Online!</p>
                <p className="text-[12px] text-slate-body">How can we help you?</p>
              </LiveChatButton>
              <button
                type="button"
                onClick={() => setBubble(false)}
                aria-label="Dismiss"
                className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-mist-200 text-slate-body hover:bg-mist-300"
              >
                <X className="size-3" />
              </button>
            </div>
          )}
          <LiveChatButton
            aria-label="Open live chat"
            className="bg-brand-gradient grid size-12 shrink-0 place-items-center rounded-full text-white shadow-lg transition-transform hover:scale-105"
          >
            <MessageCircle className="size-6" />
          </LiveChatButton>
        </div>
      </div>

      <CallbackModal open={callback} onClose={() => setCallback(false)} />
    </>
  );
}
