"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ctaBanner, quoteForm } from "@/lib/site";

const field =
  "h-11 w-full rounded-full border border-white/25 bg-white/95 px-4 text-[13px] text-slate-heading outline-none transition-shadow placeholder:text-slate-body/55 focus:ring-2 focus:ring-white";

export function CtaBanner() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    await new Promise((r) => setTimeout(r, 900));
    setState("sent");
  }

  return (
    <section className="bg-mist-50 pb-16 sm:pb-24">
      <Container>
        <div className="relative rounded-[28px] bg-gradient-to-r from-brand-violet via-brand-purple to-brand-blue px-6 py-10 sm:px-12 sm:py-12">
          {/* Decorative glow, clipped to the card so it can't bleed past the corners */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
          >
            <div className="absolute -left-24 -top-24 size-72 rounded-full bg-white/15 blur-3xl" />
          </div>

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.6fr_0.6fr]">
            <div>
              <h2 className="text-[24px] font-extrabold leading-tight text-white sm:text-[32px]">
                {ctaBanner.title}
              </h2>
              <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-white/75">
                {ctaBanner.body}
              </p>

              {state === "sent" ? (
                <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur">
                  <CheckCircle2 className="size-5" />
                  Thanks — we&apos;ll be in touch shortly.
                </p>
              ) : (
                <form
                  onSubmit={onSubmit}
                  className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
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

                  <label className="sr-only" htmlFor="cta-service">
                    Select service
                  </label>
                  <select
                    id="cta-service"
                    name="service"
                    required
                    defaultValue=""
                    className={`${field} appearance-none`}
                  >
                    <option value="" disabled>
                      Select Service
                    </option>
                    {quoteForm.services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>

                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink-900 px-6 text-[13px] font-bold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-70"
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
              )}

              <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
                {ctaBanner.assurances.map((a) => (
                  <li
                    key={a}
                    className="flex items-center justify-center gap-1.5 text-[11.5px] font-medium text-white/80"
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
                src="/images/mascot.png"
                alt=""
                aria-hidden
                width={445}
                height={407}
                sizes="(min-width: 1280px) 21rem, (min-width: 1024px) 20rem, 12rem"
                className="w-44 object-contain drop-shadow-2xl sm:w-52 lg:w-[20rem] xl:w-[21rem]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
