"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { quoteForm } from "@/lib/site";

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 text-[13px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-brand-violet focus:bg-white/8";

export function QuoteForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    // Wire this up to your CRM / email endpoint.
    await new Promise((r) => setTimeout(r, 900));
    setState("sent");
  }

  return (
    <div className="card-dark rounded-3xl p-6 sm:p-7">
      <h2 className="text-[21px] font-extrabold leading-tight text-white">
        {quoteForm.titleTop}
        <span className="block text-gradient">{quoteForm.titleGradient}</span>
      </h2>
      <p className="mt-2.5 text-[12.5px] leading-relaxed text-white/50">
        {quoteForm.subtitle}
      </p>

      {state === "sent" ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-5 py-10 text-center">
          <CheckCircle2 className="size-9 text-emerald-400" />
          <p className="text-sm font-bold text-white">Thanks — request received.</p>
          <p className="text-[12.5px] text-white/55">
            One of our strategists will be in touch within 1 business hour.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <label className="sr-only" htmlFor="qf-name">
            Your name
          </label>
          <input
            id="qf-name"
            name="name"
            required
            placeholder="Your Name"
            className={`${fieldBase} h-11`}
          />

          <label className="sr-only" htmlFor="qf-email">
            Email address
          </label>
          <input
            id="qf-email"
            name="email"
            type="email"
            required
            placeholder="Email Address"
            className={`${fieldBase} h-11`}
          />

          <label className="sr-only" htmlFor="qf-service">
            Select service
          </label>
          <select
            id="qf-service"
            name="service"
            required
            defaultValue=""
            className={`${fieldBase} h-11 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" fill="none"><path d="M1 1l5 5 5-5" stroke="white" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled className="bg-ink-800">
              Select Service
            </option>
            {quoteForm.services.map((s) => (
              <option key={s} value={s} className="bg-ink-800">
                {s}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="qf-budget">
            Budget range
          </label>
          <select
            id="qf-budget"
            name="budget"
            required
            defaultValue=""
            className={`${fieldBase} h-11 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" fill="none"><path d="M1 1l5 5 5-5" stroke="white" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled className="bg-ink-800">
              Budget Range
            </option>
            {quoteForm.budgets.map((b) => (
              <option key={b} value={b} className="bg-ink-800">
                {b}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="qf-message">
            Project details
          </label>
          <textarea
            id="qf-message"
            name="message"
            rows={3}
            placeholder="Tell us about your project."
            className={`${fieldBase} resize-none py-3`}
          />

          <button
            type="submit"
            disabled={state === "sending"}
            className="bg-brand-gradient flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.8)] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
          >
            {state === "sending" ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <>
                {quoteForm.submit}
                <ArrowRight className="size-4" />
              </>
            )}
          </button>
        </form>
      )}

      <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        {quoteForm.assurances.map((a) => (
          <li key={a} className="flex items-center gap-1.5 text-[11px] text-white/45">
            <ShieldCheck className="size-3.5 text-brand-magenta" />
            {a}
          </li>
        ))}
      </ul>
    </div>
  );
}
