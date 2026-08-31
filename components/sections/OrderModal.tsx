"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ModalBrandPanel } from "@/components/ui/ModalBrandPanel";
import { Icon, tints } from "@/components/ui/Icon";
import { orderForm, pricing } from "@/lib/site";

type Plan = (typeof pricing.plans)[number];

const fieldBase =
  "w-full rounded-xl border border-mist-200 bg-mist-50 px-3.5 text-[13px] text-slate-heading outline-none transition-colors placeholder:text-slate-body/45 focus:border-brand-violet focus:bg-white";

const labelBase = "mb-1.5 block text-[11.5px] font-semibold text-slate-heading";

/**
 * Everything the prefilled "Package details" says is derived here, from the
 * plan that was clicked — there is no second copy of the pricing to fall out
 * of step with the card.
 */
export function packageSummary(plan: Plan) {
  const includes = plan.features.slice(0, 3).join(", ");
  return `${plan.tagline}. ${plan.price} (was ${plan.was}). Includes: ${includes}.`;
}

/**
 * The package order form. Same split shell as the timed meeting invite, so the
 * two dialogs read as one family.
 */
export function OrderModal({ plan, onClose }: { plan: Plan | null; onClose: () => void }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    // Wire this up to your CRM / email endpoint.
    await new Promise((r) => setTimeout(r, 900));
    setState("sent");
  }

  function close() {
    onClose();
    // Reset after the exit animation so the form doesn't visibly flip back to
    // its empty state on the way out.
    window.setTimeout(() => setState("idle"), 400);
  }

  return (
    <Modal
      open={plan !== null}
      onClose={close}
      labelledBy="order-modal-title"
      panelClassName="max-w-[54rem]"
      // The banner sits behind the button below lg, so it needs to stay light there.
      closeClassName="bg-white/90 lg:bg-mist-100"
    >
      {plan && (
        <div className="grid lg:grid-cols-[0.82fr_1fr]">
          <ModalBrandPanel
            title={orderForm.aside.title}
            body={orderForm.aside.body}
            points={orderForm.aside.points}
          />

          {/* Centred, because the mascot makes the brand column the taller of the two. */}
          <div className="flex flex-col justify-center px-6 py-7 lg:px-8 lg:py-9">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-violet">
              {orderForm.eyebrow}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-xl ${tints[plan.tint]}`}
              >
                <Icon name={plan.icon} className="size-4" strokeWidth={2} />
              </span>
              <h2
                id="order-modal-title"
                className="text-[20px] font-extrabold leading-none text-slate-heading"
              >
                {plan.name}
              </h2>
              <span className="text-gradient text-[20px] font-extrabold leading-none">
                {plan.price}
              </span>
              <span className="text-[13px] font-semibold text-slate-body/60 line-through">
                {plan.was}
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-600">
                {plan.discount}
              </span>
            </div>

            <p className="mt-2 text-[12.5px] text-slate-body">{plan.tagline}</p>

            {state === "sent" ? (
              <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-50 px-5 py-10 text-center">
                <CheckCircle2 className="size-9 text-emerald-500" />
                <p className="text-sm font-bold text-slate-heading">{orderForm.sent.title}</p>
                <p className="text-[12.5px] text-slate-body">{orderForm.sent.body}</p>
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
                {/* Carries the choice into the submitted form data. */}
                <input type="hidden" name="package" value={plan.name} />
                <input type="hidden" name="price" value={plan.price} />

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelBase} htmlFor="of-name">
                      {orderForm.fields.name.label}
                    </label>
                    <input
                      id="of-name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder={orderForm.fields.name.placeholder}
                      className={`${fieldBase} h-11`}
                    />
                  </div>

                  <div>
                    <label className={labelBase} htmlFor="of-email">
                      {orderForm.fields.email.label}
                    </label>
                    <input
                      id="of-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={orderForm.fields.email.placeholder}
                      className={`${fieldBase} h-11`}
                    />
                  </div>

                  <div>
                    <label className={labelBase} htmlFor="of-phone">
                      {orderForm.fields.phone.label}
                    </label>
                    <input
                      id="of-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder={orderForm.fields.phone.placeholder}
                      className={`${fieldBase} h-11`}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelBase} htmlFor="of-details">
                      {orderForm.fields.details.label}
                    </label>
                    {/*
                      `key` on the plan so switching packages without unmounting
                      the dialog rebuilds the field with the new default instead
                      of holding the previous package's text.
                    */}
                    <textarea
                      key={plan.name}
                      id="of-details"
                      name="details"
                      rows={3}
                      defaultValue={packageSummary(plan)}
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
                      {orderForm.submit}
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
