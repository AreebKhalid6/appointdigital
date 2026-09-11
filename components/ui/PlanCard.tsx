import Link from "next/link";
import { CircleCheck, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Money, MoneyWas } from "@/components/ui/Money";
import { cn } from "@/lib/utils";

export type PlanCardData = {
  name: string;
  tagline: string;
  price: string;
  was: string;
  discount: string;
  badge?: string | null;
  popular?: boolean;
  features: readonly string[];
};

export type PlanCardChrome = {
  orderCta: string;
  detailsCta: { label: string; href: string } | null;
  rushNote: string;
  chat: { label: string; href: string };
  phone: string;
};

/**
 * One package, as a card.
 *
 * Shared so a package looks the same wherever it is sold — the home page,
 * /pricing and every service page were drawing three different cards from the
 * same shaped data, and only one of them put the price where a visitor looks
 * for it.
 *
 * Order is the point: name and badge, the price at display size, a line of
 * copy, then the call to action — and only after all of that, a rule and the
 * features. Putting eleven ticks between the name and the price buries the one
 * number anybody is comparing.
 *
 * `dark` only swaps the palette; the anatomy and spacing are identical.
 */
export function PlanCard({
  plan,
  chrome,
  dark = false,
  onOrder,
}: {
  plan: PlanCardData;
  chrome: PlanCardChrome;
  dark?: boolean;
  onOrder: () => void;
}) {
  const featured = Boolean(plan.popular);

  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300",
        dark
          ? featured
            ? "border-brand-violet/60 bg-[#08081a] shadow-[0_28px_70px_-30px_rgba(124,58,237,0.8)] lg:-my-4 lg:py-4"
            : "border-white/[0.08] bg-[#08081a] hover:-translate-y-1.5 hover:border-white/20"
          : featured
            ? "border-brand-violet/25 bg-white shadow-[0_28px_70px_-30px_rgba(124,58,237,0.45)] lg:-my-4 lg:py-4"
            : "border-mist-200 bg-white shadow-[0_1px_2px_rgba(16,16,48,0.04)] hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.3)]",
      )}
    >
      {featured && (
        <span
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-70 blur-2xl"
          style={{
            background: dark
              ? "radial-gradient(circle, rgba(124,58,237,0.55), rgba(99,102,241,0.22) 55%, transparent 72%)"
              : "radial-gradient(circle, rgba(124,58,237,0.30), rgba(99,102,241,0.14) 55%, transparent 72%)",
          }}
        />
      )}

      {/* pb larger than the other sides: the contact row is the lightest thing
          on the card, and matching padding under it reads as the content having
          been cut off rather than finished. */}
      <div className="relative flex flex-1 flex-col p-6 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className={cn("text-[14px] font-semibold", dark ? "text-white" : "text-slate-heading")}>
            {plan.name}
          </h3>
          {plan.badge && (
            <span
              className={cn(
                "rounded-md px-2 py-0.5 text-[11px] font-semibold",
                dark ? "bg-brand-violet/20 text-[#c4b5fd]" : "bg-violet-100 text-brand-violet",
              )}
            >
              {plan.badge}
            </span>
          )}
        </div>

        {/* Prices go through <Money>, which shows them in the visitor's own
            currency. The features carry them too — "up to £5k spend" is a
            price as much as the headline number is. */}
        <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span
            className={cn(
              "text-[42px] font-extrabold leading-none tracking-[-0.03em]",
              dark ? "text-white" : "text-slate-heading",
            )}
          >
            <Money>{plan.price}</Money>
          </span>
          <span
            className={cn(
              "text-[14px] font-medium line-through",
              dark ? "text-white/35" : "text-slate-body/60",
            )}
          >
            <MoneyWas price={plan.price} was={plan.was} />
          </span>
          <span
            className={cn(
              "rounded-md px-2 py-0.5 text-[11px] font-semibold",
              dark ? "bg-emerald-500/15 text-emerald-400" : "bg-emerald-50 text-emerald-600",
            )}
          >
            {plan.discount}
          </span>
        </div>

        <p
          className={cn(
            "mt-3 text-[13px] leading-relaxed",
            dark ? "text-white/55" : "text-slate-body",
          )}
        >
          {plan.tagline}
        </p>

        <Button
          size="md"
          variant={featured ? "gradient" : dark ? "outline-dark" : "soft"}
          className="mt-5 w-full"
          onClick={onOrder}
        >
          {chrome.orderCta}
        </Button>

        {chrome.detailsCta && (
          <Link
            href={chrome.detailsCta.href}
            className={cn(
              "mt-3 self-center text-[12px] font-semibold transition-colors",
              dark ? "text-white/55 hover:text-white" : "text-slate-body hover:text-brand-violet",
            )}
          >
            {chrome.detailsCta.label}
          </Link>
        )}

        <div className={cn("mt-6 border-t pt-5", dark ? "border-white/10" : "border-mist-200")}>
          <p
            className={cn(
              "text-[11px] font-bold uppercase tracking-[0.12em]",
              dark ? "text-white/70" : "text-slate-heading",
            )}
          >
            Features
          </p>

          <ul className="mt-4 flex flex-col gap-2.5">
            {plan.features.map((f) => (
              <li
                key={f}
                className={cn(
                  "flex items-start gap-2.5 text-[13px]",
                  dark ? "text-white/70" : "text-slate-body",
                )}
              >
                <CircleCheck
                  aria-hidden
                  className={cn(
                    "mt-[1px] size-4 shrink-0",
                    dark ? "text-[#a78bfa]" : "text-brand-violet",
                  )}
                  strokeWidth={1.9}
                />
                <Money>{f}</Money>
              </li>
            ))}
          </ul>
        </div>

        <p className={cn("mt-5 text-[11px]", dark ? "text-white/40" : "text-slate-body/70")}>
          <Money>{chrome.rushNote}</Money>
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-5">
          <Link
            href={chrome.chat.href}
            className={cn(
              "flex items-center gap-1.5 text-[12px] font-semibold hover:underline",
              dark ? "text-[#a78bfa]" : "text-brand-violet",
            )}
          >
            <MessageCircle className="size-3.5" />
            {chrome.chat.label}
          </Link>
          <a
            href={`tel:${chrome.phone.replace(/\s/g, "")}`}
            className={cn(
              "flex items-center gap-1.5 text-[12px] font-semibold transition-colors",
              dark ? "text-white/55 hover:text-white" : "text-slate-body hover:text-slate-heading",
            )}
          >
            <Phone className="size-3.5" />
            {chrome.phone}
          </a>
        </div>
      </div>
    </article>
  );
}
