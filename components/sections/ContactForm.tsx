"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { contactPage } from "@/lib/pages";
import { DIAL_CODES } from "@/lib/region";
import { Select } from "@/components/ui/Select";

const fieldBase =
  "w-full rounded-xl border border-mist-200 bg-mist-50 px-3.5 text-[13px] text-slate-heading outline-none transition-colors placeholder:text-slate-body/45 focus:border-brand-violet focus:bg-white";

const labelBase = "mb-1.5 block text-[12px] font-semibold text-slate-heading";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [dial, setDial] = useState(DIAL_CODES[0].code);
  const [help, setHelp] = useState("");
  const [region, setRegion] = useState("");
  // A custom listbox cannot lean on the browser's own "please choose an item"
  // bubble, so the form says it itself — but only once something has been
  // submitted, never while the visitor is still filling it in.
  const [tried, setTried] = useState(false);
  const router = useRouter();

  /*
   * Preselect the caller's own country code.
   *
   * `data-region` is stamped on <html> before the first paint from the
   * visitor's country (see app/layout.tsx), but this field has to start on the
   * same value the server rendered or React reports a mismatch — so it starts
   * on the UK and corrects itself once mounted. Nothing moves on screen except
   * the flag in a select nobody has opened yet.
   */
  useEffect(() => {
    const region = document.documentElement.dataset.region;
    if (region && DIAL_CODES.some((d) => d.code === region)) setDial(region);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTried(true);
    if (!help || !region) return;
    setState("sending");
    // Wire this up to your CRM / email endpoint.
    await new Promise((r) => setTimeout(r, 700));
    // The confirmation lives on /thank-you, where the booking calendar is —
    // so the reply is a slot they can take rather than a wait.
    router.push("/thank-you?from=contact");
  }

  return (
    <div className="card-light rounded-3xl p-6 sm:p-8">
      <h2 className="text-[20px] font-extrabold text-slate-heading">{contactPage.form.title}</h2>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-body">{contactPage.form.body}</p>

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

        {/*
          Phone number, with the dial code as its own control.
          Splitting the code off means the number that reaches us is
          unambiguous — "020 3633 3784" from an Irish visitor is not the same
          number as it is from a British one — and the flag saves the caller
          typing a prefix they would otherwise have to look up.
        */}
        <div>
          <label className={labelBase} htmlFor="cf-phone">
            {contactPage.form.phone.label}
          </label>
          {/*
            The code and the number share one field's footprint: a single
            rounded shell with a hairline between the two, so the row matches
            the inputs either side of it instead of reading as two controls
            that happen to sit together. The widths are set on the wrappers —
            `fieldBase` carries `w-full`, and a second width utility on the
            same element is a coin toss over which one the stylesheet emits
            last.
          */}
          <div className="flex h-11 items-stretch rounded-xl border border-mist-200 bg-mist-50 transition-colors focus-within:border-brand-violet focus-within:bg-white">
            <div className="flex w-[7.25rem] shrink-0 border-r border-mist-200">
              <Select
                name="dial"
                value={dial}
                onChange={setDial}
                options={DIAL_CODES.map((d) => ({
                  value: d.code,
                  label: `${d.label} ${d.dial}`,
                  // Three columns rather than one run-on string: the codes are
                  // two to four characters, so left-aligned text alone leaves
                  // the country names in a ragged stack.
                  node: (
                    <span className="flex items-center gap-2.5">
                      <span aria-hidden className="w-4 shrink-0 text-[13px] leading-none">
                        {d.flag}
                      </span>
                      <span className="w-10 shrink-0 font-semibold tabular-nums">{d.dial}</span>
                      <span className="min-w-0 flex-1 truncate text-slate-body">{d.label}</span>
                    </span>
                  ),
                }))}
                // The button shows the flag and the code; the list adds the
                // country, which is what you scan for when you are looking.
                renderValue={() => {
                  const d = DIAL_CODES.find((x) => x.code === dial);
                  return d ? `${d.flag} ${d.dial}` : "";
                }}
                className="flex flex-1"
                buttonHeight="h-auto"
                buttonClassName="w-full self-stretch gap-1.5 rounded-l-xl rounded-r-none border-0 bg-transparent px-3 hover:border-0"
                panelClassName="w-[19rem]"
              />
            </div>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder={contactPage.form.phone.placeholder}
              className="h-full min-w-0 flex-1 rounded-r-xl bg-transparent px-3.5 text-[13px] text-slate-heading outline-none placeholder:text-slate-body/45"
            />
          </div>
        </div>

        <div>
          <label className={labelBase} htmlFor="cf-region">
            Region *
          </label>
          <Select
            id="cf-region"
            name="region"
            required
            value={region}
            onChange={setRegion}
            invalid={tried && !region}
            placeholder="Choose your region"
            options={contactPage.form.regions.map((o) => ({ value: o, label: o }))}
          />
          {tried && !region && (
            <p className="mt-1.5 text-[12px] font-semibold text-rose-500">
              Choose your region so we know who picks this up.
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className={labelBase} htmlFor="cf-help">
            How can we help? *
          </label>
          <Select
            id="cf-help"
            name="help"
            required
            value={help}
            onChange={setHelp}
            invalid={tried && !help}
            placeholder="Choose a service"
            options={contactPage.form.helpOptions.map((o) => ({ value: o, label: o }))}
          />
          {tried && !help && (
            <p className="mt-1.5 text-[12px] font-semibold text-rose-500">
              Tell us which service this is about.
            </p>
          )}
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={labelBase}>Preferred contact method</legend>
          <div className="flex flex-wrap gap-2">
            {contactPage.form.contactMethods.map((m, i) => (
              <label
                key={m}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-mist-200 bg-mist-50 px-3.5 py-2 text-[13px] font-semibold text-slate-body transition-colors has-[:checked]:border-brand-violet has-[:checked]:bg-violet-100 has-[:checked]:text-brand-violet"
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
