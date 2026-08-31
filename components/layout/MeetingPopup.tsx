"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, CalendarCheck, CheckCircle2, Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ModalBrandPanel } from "@/components/ui/ModalBrandPanel";
import { Icon } from "@/components/ui/Icon";
import { meetingPopup } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Marks the invite as spent so it shows once per browsing session, not once per page. */
const SEEN_KEY = "ad-meeting-popup-seen";

const fieldBase =
  "w-full rounded-xl border border-mist-200 bg-mist-50 px-3.5 text-[13px] text-slate-heading outline-none transition-colors placeholder:text-slate-body/45 focus:border-brand-violet focus:bg-white";

const labelBase = "mb-1.5 block text-[11.5px] font-semibold text-slate-heading";

/**
 * Timed "Schedule a meeting" modal. Split panel from the design: the brand side
 * carries the mascot, the form side takes the booking.
 */
export function MeetingPopup() {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const close = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private browsing or blocked storage — the invite simply may return.
    }
  }, []);

  // Open on a timer, and only for a visitor who hasn't already seen it.
  useEffect(() => {
    // ?meeting=now opens it straight away and ignores the once-per-session
    // flag, so the invite can be checked without clearing storage or sitting
    // through the delay.
    if (new URLSearchParams(window.location.search).get("meeting") === "now") {
      setOpen(true);
      return;
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;

    const id = window.setTimeout(() => setOpen(true), meetingPopup.delayMs);
    return () => window.clearTimeout(id);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    // Wire this up to your CRM / email endpoint.
    await new Promise((r) => setTimeout(r, 900));
    setState("sent");
  }

  return (
    <Modal
      open={open}
      onClose={close}
      labelledBy="meeting-popup-title"
      panelClassName="max-w-[56rem]"
      // The banner sits behind the button below lg, so it needs to stay light there.
      closeClassName="bg-white/90 lg:bg-mist-100"
    >
      <div className="grid lg:grid-cols-[0.82fr_1fr]">
        <ModalBrandPanel
          title={meetingPopup.aside.title}
          body={meetingPopup.aside.body}
          points={meetingPopup.aside.points}
        />

        {/* Form panel */}
        <div className="px-6 py-7 lg:px-8 lg:py-9">
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-violet">
            <CalendarCheck className="size-3.5" />
            {meetingPopup.eyebrow}
          </p>
          <h2
            id="meeting-popup-title"
            className="mt-2 text-[22px] font-extrabold leading-tight text-slate-heading"
          >
            {meetingPopup.title}
          </h2>
          <p className="mt-2 text-[12.5px] leading-relaxed text-slate-body">
            {meetingPopup.subtitle}
          </p>

          {state === "sent" ? (
            <div className="mt-7 flex flex-col items-center gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-50 px-5 py-10 text-center">
              <CheckCircle2 className="size-9 text-emerald-500" />
              <p className="text-sm font-bold text-slate-heading">
                {meetingPopup.sent.title}
              </p>
              <p className="text-[12.5px] text-slate-body">{meetingPopup.sent.body}</p>
              <button
                type="button"
                onClick={close}
                className="mt-1 text-[12px] font-bold text-brand-violet hover:underline"
              >
                Back to the site
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-5">
              <fieldset>
                <legend className={labelBase}>{meetingPopup.fields.service}</legend>
                <div className="flex flex-wrap gap-1.5">
                  {meetingPopup.services.map((s) => {
                    const active = service === s.label;
                    return (
                      <button
                        key={s.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setService(active ? null : s.label)}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors",
                          active
                            ? "bg-brand-gradient border-transparent text-white"
                            : "border-mist-200 bg-mist-50 text-slate-body hover:border-brand-violet/40 hover:text-slate-heading",
                        )}
                      >
                        <Icon name={s.icon} className="size-3.5" strokeWidth={2} />
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              {/* Carries the chip choice into the submitted form data. */}
              <input type="hidden" name="service" value={service ?? ""} />

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelBase} htmlFor="mp-name">
                    {meetingPopup.fields.name.label}
                  </label>
                  <input
                    id="mp-name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder={meetingPopup.fields.name.placeholder}
                    className={`${fieldBase} h-11`}
                  />
                </div>

                <div>
                  <label className={labelBase} htmlFor="mp-email">
                    {meetingPopup.fields.email.label}
                  </label>
                  <input
                    id="mp-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={meetingPopup.fields.email.placeholder}
                    className={`${fieldBase} h-11`}
                  />
                </div>

                <div>
                  <label className={labelBase} htmlFor="mp-phone">
                    {meetingPopup.fields.phone.label}
                  </label>
                  <input
                    id="mp-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder={meetingPopup.fields.phone.placeholder}
                    className={`${fieldBase} h-11`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelBase} htmlFor="mp-message">
                    {meetingPopup.fields.message.label}
                  </label>
                  <textarea
                    id="mp-message"
                    name="message"
                    rows={3}
                    placeholder={meetingPopup.fields.message.placeholder}
                    className={`${fieldBase} resize-none py-2.5`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={state === "sending"}
                className="bg-brand-gradient mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.8)] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
              >
                {state === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    {meetingPopup.submit}
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </Modal>
  );
}
