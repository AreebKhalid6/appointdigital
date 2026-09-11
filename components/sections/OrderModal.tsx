"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ModalBrandPanel } from "@/components/ui/ModalBrandPanel";
import { Icon, tints } from "@/components/ui/Icon";
import { orderForm, type Plan } from "@/lib/site";
import {
  BASE_CURRENCY,
  convertText,
  convertWas,
  format,
  parsePrices,
  type CurrencyCode,
} from "@/lib/currency";
import { useCurrency } from "@/lib/use-currency";
import { Money, MoneyWas } from "@/components/ui/Money";

const fieldBase =
  "w-full rounded-xl border border-mist-200 bg-mist-50 px-3.5 text-[13px] text-slate-heading outline-none transition-colors placeholder:text-slate-body/45 focus:border-brand-violet focus:bg-white";

const labelBase = "mb-1.5 block text-[12px] font-semibold text-slate-heading";

/**
 * Everything the prefilled "Package details" says is derived here, from the
 * plan that was clicked — there is no second copy of the pricing to fall out
 * of step with the card.
 *
 * It is quoted in the currency the visitor has been reading all along, so the
 * enquiry that lands in the inbox says the same number they were looking at
 * when they clicked.
 */
export function packageSummary(plan: Plan, currency: CurrencyCode = BASE_CURRENCY) {
  const includes = plan.features.slice(0, 3).join(", ");
  const summary = `${plan.tagline}. ${plan.price} (was ${wasText(plan, currency)}). Includes: ${includes}.`;
  return convertText(summary, currency);
}

/**
 * The struck-through price as text, converted alongside the selling price so
 * the emailed summary quotes the same discount the card did. Left in pounds
 * for `convertText` to pick up when the plan has no parseable price.
 */
function wasText(plan: Plan, currency: CurrencyCode): string {
  if (currency === BASE_CURRENCY) return plan.was;

  const from = parsePrices(plan.price).find((p) => typeof p !== "string");
  const to = parsePrices(plan.was).find((p) => typeof p !== "string");
  if (typeof from === "string" || typeof to === "string" || !from || !to) return plan.was;

  return format(convertWas(from.pounds, to.pounds, currency), currency);
}

/**
 * The package order form. Same split shell as the timed meeting invite, so the
 * two dialogs read as one family.
 */
export function OrderModal({ plan, onClose }: { plan: Plan | null; onClose: () => void }) {
  const [state, setState] = useState<"idle" | "sending">("idle");
  const currency = useCurrency();
  const router = useRouter();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    // Wire this up to your CRM / email endpoint.
    await new Promise((r) => setTimeout(r, 700));
    // Dismiss first: the confirmation is a page now, and a dialog left open
    // over it would hide the calendar it exists to show.
    onClose();
    router.push("/thank-you?from=order");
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
                <Money>{plan.price}</Money>
              </span>
              <span className="text-[13px] font-semibold text-slate-body/60 line-through">
                <MoneyWas price={plan.price} was={plan.was} />
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-600">
                {plan.discount}
              </span>
            </div>

            <p className="mt-2 text-[13px] text-slate-body">{plan.tagline}</p>

            <form onSubmit={onSubmit} className="mt-5">
              {/* Carries the choice into the submitted form data. */}
              <input type="hidden" name="package" value={plan.name} />
              <input type="hidden" name="price" value={convertText(plan.price, currency)} />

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
                    defaultValue={packageSummary(plan, currency)}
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
          </div>
        </div>
      )}
    </Modal>
  );
}
