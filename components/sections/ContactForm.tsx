"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { contactPage } from "@/lib/pages";

const fieldBase =
  "w-full rounded-xl border border-mist-200 bg-mist-50 px-3.5 text-[13px] text-slate-heading outline-none transition-colors placeholder:text-slate-body/45 focus:border-brand-violet focus:bg-white";

const labelBase = "mb-1.5 block text-[11.5px] font-semibold text-slate-heading";

// The arrow is drawn in CSS rather than added as an element, so the native
// select keeps its own keyboard behaviour.
const selectArrow =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"12\" height=\"8\" fill=\"none\"><path d=\"M1 1l5 5 5-5\" stroke=\"%235b5b76\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    // Wire this up to your CRM / email endpoint.
    await new Promise((r) => setTimeout(r, 900));
    setState("sent");
  }

  if (state === "sent") {
    return (
      <div className="card-light flex flex-col items-center gap-3 rounded-3xl px-6 py-16 text-center">
        <CheckCircle2 className="size-10 text-emerald-500" />
        <p className="text-[17px] font-bold text-slate-heading">{contactPage.form.sent.title}</p>
        <p className="max-w-sm text-[13px] text-slate-body">{contactPage.form.sent.body}</p>
      </div>
    );
  }

  return (
    <div className="card-light rounded-3xl p-6 sm:p-8">
      <h2 className="text-[20px] font-extrabold text-slate-heading">{contactPage.form.title}</h2>
      <p className="mt-2 text-[12.5px] leading-relaxed text-slate-body">{contactPage.form.body}</p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label className={labelBase} htmlFor="cf-name">
            Name *
          </label>
          <input
            id="cf-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={`${fieldBase} h-11`}
          />
        </div>

        <div>
          <label className={labelBase} htmlFor="cf-email">
            Email *
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={`${fieldBase} h-11`}
          />
        </div>

        <div>
          <label className={labelBase} htmlFor="cf-help">
            How can we help? *
          </label>
          <select
            id="cf-help"
            name="help"
            required
            defaultValue=""
            className={`${fieldBase} ${selectArrow} h-11`}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {contactPage.form.helpOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelBase} htmlFor="cf-region">
            Region *
          </label>
          <select
            id="cf-region"
            name="region"
            required
            defaultValue=""
            className={`${fieldBase} ${selectArrow} h-11`}
          >
            <option value="" disabled>
              Choose your region
            </option>
            {contactPage.form.regions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={labelBase}>Preferred contact method</legend>
          <div className="flex flex-wrap gap-2">
            {contactPage.form.contactMethods.map((m, i) => (
              <label
                key={m}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-mist-200 bg-mist-50 px-3.5 py-2 text-[12.5px] font-semibold text-slate-body transition-colors has-[:checked]:border-brand-violet has-[:checked]:bg-violet-100 has-[:checked]:text-brand-violet"
              >
                <input
                  type="radio"
                  name="method"
                  value={m}
                  defaultChecked={i === 0}
                  className="size-3.5 accent-[var(--color-brand-violet)]"
                />
                {m}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <label className={labelBase} htmlFor="cf-message">
            Message
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={4}
            placeholder="Tell us about the project, your timeline and roughly what you have budgeted."
            className={`${fieldBase} resize-none py-2.5`}
          />
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-left text-[12px] leading-relaxed text-slate-body sm:col-span-2">
          <input
            type="checkbox"
            name="updates"
            className="mt-0.5 size-4 shrink-0 rounded accent-[var(--color-brand-violet)]"
          />
          {contactPage.form.consent}
        </label>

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
              {contactPage.form.submit}
              <ArrowRight className="size-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
