"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, PhoneCall } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ModalBrandPanel } from "@/components/ui/ModalBrandPanel";
import { callbackForm } from "@/lib/site";

const fieldBase =
  "w-full rounded-xl border border-mist-200 bg-mist-50 px-3.5 text-[13px] text-slate-heading outline-none transition-colors placeholder:text-slate-body/45 focus:border-brand-violet focus:bg-white";

const labelBase = "mb-1.5 block text-[12px] font-semibold text-slate-heading";

// Drawn in CSS rather than as an element, so the native select keeps its own
// keyboard behaviour.
const selectArrow =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"12\" height=\"8\" fill=\"none\"><path d=\"M1 1l5 5 5-5\" stroke=\"%235b5b76\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10";

/**
 * "Request a call back", opened from the floating rail. Same split shell as
 * the meeting invite and the order form, so the three dialogs read as one
 * family — a number and a time is all it asks for.
 */
export function CallbackModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [state, setState] = useState<"idle" | "sending">("idle");
  const router = useRouter();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    // Wire this up to your CRM / email endpoint.
    await new Promise((r) => setTimeout(r, 700));
    // The rail lives in the root layout and survives the navigation, so the
    // dialog has to be dismissed by hand before the confirmation page shows.
    onClose();
    setState("idle");
    router.push("/thank-you?from=callback");
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="callback-modal-title"
      panelClassName="max-w-[50rem]"
      // The banner sits behind the button below lg, so it needs to stay light there.
      closeClassName="bg-white/90 lg:bg-mist-100"
    >
      <div className="grid lg:grid-cols-[0.82fr_1fr]">
        <ModalBrandPanel
          title={callbackForm.aside.title}
          body={callbackForm.aside.body}
          points={callbackForm.aside.points}
        />

        <div className="px-6 py-7 lg:px-8 lg:py-9">
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-violet">
            <PhoneCall className="size-3.5" />
            {callbackForm.eyebrow}
          </p>

          <h2
            id="callback-modal-title"
            className="mt-2 text-[22px] font-extrabold leading-tight text-slate-heading"
          >
            {callbackForm.title}
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-body">
            {callbackForm.subtitle}
          </p>

          <form onSubmit={onSubmit} className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelBase} htmlFor="cb-name">
                {callbackForm.fields.name.label}
              </label>
              <input
                id="cb-name"
                name="name"
                required
                autoComplete="name"
                placeholder={callbackForm.fields.name.placeholder}
                className={`${fieldBase} h-11`}
              />
            </div>

            <div>
              <label className={labelBase} htmlFor="cb-phone">
                {callbackForm.fields.phone.label}
              </label>
              <input
                id="cb-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder={callbackForm.fields.phone.placeholder}
                className={`${fieldBase} h-11`}
              />
            </div>

            <div>
              <label className={labelBase} htmlFor="cb-time">
                {callbackForm.fields.time.label}
              </label>
              <select
                id="cb-time"
                name="time"
                defaultValue={callbackForm.times[0]}
                className={`${fieldBase} ${selectArrow} h-11`}
              >
                {callbackForm.times.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={labelBase} htmlFor="cb-message">
                {callbackForm.fields.message.label}
              </label>
              <textarea
                id="cb-message"
                name="message"
                rows={3}
                placeholder={callbackForm.fields.message.placeholder}
                className={`${fieldBase} resize-none py-2.5`}
              />
            </div>

            <button
              type="submit"
              disabled={state === "sending"}
              className="bg-brand-gradient mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.8)] transition-transform hover:-translate-y-0.5 disabled:opacity-70 sm:col-span-2"
            >
              {state === "sending" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  {callbackForm.submit}
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
}
