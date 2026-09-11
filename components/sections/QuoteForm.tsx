"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { quoteForm } from "@/lib/site";
import { convertText } from "@/lib/currency";
import { useCurrency } from "@/lib/use-currency";
import { Select } from "@/components/ui/Select";
import { sendEnquiry } from "@/lib/enquiry";

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 text-[13px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-brand-violet focus:bg-white/8";

export function QuoteForm() {
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  // The listbox draws its own panel, so the form checks the two choices
  // itself — but only once it has been submitted.
  const [tried, setTried] = useState(false);
  // The budget bands are quoted in the visitor's currency too — asking a New
  // York client to place themselves in a pounds bracket is a needless bit of
  // homework. An <option> cannot hold markup, so this converts in JavaScript.
  const currency = useCurrency();
  const router = useRouter();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTried(true);
    if (!service || !budget) return;
    setState("sending");
    await sendEnquiry("quote request", new FormData(e.currentTarget));
    // The confirmation is a page of its own now, so the visitor lands
    // somewhere with a calendar rather than on a panel they have to leave.
    router.push("/thank-you?from=quote");
  }

  return (
    <div className="card-dark rounded-3xl p-6 sm:p-7">
      <h2 className="text-[22px] font-extrabold leading-tight text-white">
        {quoteForm.titleTop}
        <span className="block text-gradient">{quoteForm.titleGradient}</span>
      </h2>
      <p className="mt-2.5 text-[13px] leading-relaxed text-white/50">
        {quoteForm.subtitle}
      </p>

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
        <Select
          id="qf-service"
          name="service"
          required
          dark
          value={service}
          onChange={setService}
          invalid={tried && !service}
          placeholder="Select Service"
          options={quoteForm.services.map((s) => ({ value: s, label: s }))}
        />

        <label className="sr-only" htmlFor="qf-budget">
          Budget range
        </label>
        <Select
          id="qf-budget"
          name="budget"
          required
          dark
          value={budget}
          onChange={setBudget}
          invalid={tried && !budget}
          placeholder="Budget Range"
          options={quoteForm.budgets.map((b) => ({
            value: b,
            label: convertText(b, currency),
          }))}
        />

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
