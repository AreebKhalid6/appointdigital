"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { CtaShell } from "@/components/ui/CtaShell";
import { ctaBanner, quoteForm } from "@/lib/site";
import { Select } from "@/components/ui/Select";
import { PhoneField } from "@/components/ui/PhoneField";
import { sendEnquiry } from "@/lib/enquiry";

const field =
  "h-11 w-full rounded-full border border-white/25 bg-white/95 px-4 text-[13px] text-slate-heading outline-none transition-shadow placeholder:text-slate-body/55 focus:ring-2 focus:ring-white";

// The banner's fields are pills on a colour wash, so the service listbox takes
// the same shape rather than the rounded rectangle it wears on a white card.
const ctaSelect =
  "rounded-full border-white/25 bg-white/95 px-4 text-slate-heading hover:border-white/60";

// The number field is the same two-part control as every other form's, wearing
// the banner's pill instead of the rounded rectangle it uses on a white card.
const ctaPhone = "rounded-full border-white/25 bg-white/95 focus-within:border-white";

export function CtaBanner() {
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [service, setService] = useState("");
  const [tried, setTried] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTried(true);
    if (!service) return;
    setState("sending");
    await sendEnquiry("quote request", new FormData(e.currentTarget));
    router.push("/thank-you?from=quote");
  }

  return (
    <CtaShell>
      <div className="grid items-center gap-8 lg:grid-cols-[1.6fr_0.6fr]">
            <div>
              <h2 className="text-[24px] font-extrabold leading-tight text-white sm:text-[32px]">
                {ctaBanner.title}
              </h2>
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/75">
                {ctaBanner.body}
              </p>

              <form
                onSubmit={onSubmit}
                // Four fields and a button will not sit on one line inside
                // this column — the number is a two-part control, and at five
                // across the name and email were cut to "Your Na". Three up,
                // two under.
                className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              >
                <label className="sr-only" htmlFor="cta-name">
                  Your name
                </label>
                <input id="cta-name" name="name" required placeholder="Your Name" className={field} />

                <label className="sr-only" htmlFor="cta-email">
                  Email address
                </label>
                <input
                  id="cta-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Email Address"
                  className={field}
                />

                <label className="sr-only" htmlFor="cta-phone">
                  Phone number
                </label>
                <PhoneField
                  id="cta-phone"
                  placeholder="20 3633 3784"
                  className={ctaPhone}
                  buttonClassName="rounded-l-full"
                />

                <label className="sr-only" htmlFor="cta-service">
                  Select service
                </label>
                <Select
                  id="cta-service"
                  name="service"
                  required
                  value={service}
                  onChange={setService}
                  invalid={tried && !service}
                  placeholder="Select Service"
                  options={quoteForm.services.map((s) => ({ value: s, label: s }))}
                  buttonClassName={ctaSelect}
                />

                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink-900 px-6 text-[13px] font-bold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-70 sm:col-span-2"
                >
                  {state === "sending" ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <>
                      {ctaBanner.submit}
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </button>
              </form>

              <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
                {ctaBanner.assurances.map((a) => (
                  <li
                    key={a}
                    className="flex items-center justify-center gap-1.5 text-[12px] font-medium text-white/80"
                  >
                    <span className="size-1.5 rounded-full bg-white/70" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            {/*
              Mascot. Centred under the copy on a stacked layout, and on wide
              screens it sits at the right and lifts past the card's top edge
              the way the design has it.
            */}
            <div className="justify-self-center lg:pointer-events-none lg:absolute lg:bottom-0 lg:right-2 xl:right-8">
              <Image
                src="/images/mascot.webp"
                alt=""
                aria-hidden
                width={445}
                height={407}
                sizes="(min-width: 1280px) 21rem, (min-width: 1024px) 20rem, 12rem"
                className="w-44 object-contain drop-shadow-2xl sm:w-52 lg:w-[20rem] xl:w-[21rem]"
              />
            </div>
      </div>
    </CtaShell>
  );
}
