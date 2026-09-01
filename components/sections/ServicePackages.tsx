"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, accents } from "@/components/ui/Icon";
import { OrderModal } from "./OrderModal";
import { webDesignPage } from "@/lib/pages";
import { cn } from "@/lib/utils";

type Plan = (typeof webDesignPage.packages.plans)[number];

type Packages = {
  title: string;
  accent: string;
  body: string;
  rushNote: string;
  chat: { label: string; href: string };
  phone: string;
  orderCta: string;
  detailsCta: { label: string; href: string };
  footnote: string;
  footnoteCta: { label: string; href: string };
  plans: readonly Plan[];
};

/**
 * The three packages a service sells, in the dark treatment every service page
 * shares.
 *
 * The cards open the same OrderModal the home page and /packages use, so the
 * brief a visitor sees is generated from the plan they clicked — there is no
 * second copy of the pricing to fall out of step with the card.
 */
export function ServicePackages({
  packages = webDesignPage.packages,
}: {
  packages?: Packages;
}) {
  // The plan itself, not an index: the modal reads its copy straight off this
  // object, so the summary can only ever describe the card that was clicked.
  const [ordering, setOrdering] = useState<Plan | null>(null);

  return (
    <section className="relative py-16 sm:py-20">
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]">
            {packages.title} <span className="text-[#a855f7]">{packages.accent}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-relaxed text-white/55">
            {packages.body}
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {packages.plans.map((p, i) => {
            const a = accents[p.tint];
            return (
              <Reveal key={p.name} delay={i * 0.08}>
                <article
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[22px] border bg-[#08081a] p-6 text-left transition-all duration-300 hover:-translate-y-1.5",
                    p.popular
                      ? "border-brand-violet/70 shadow-[0_24px_70px_-30px_rgba(124,58,237,0.9)]"
                      : "border-white/[0.08] hover:border-white/20",
                  )}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -left-12 -top-16 size-64 rounded-full opacity-70 blur-[52px] transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle, ${a.glow}, transparent 70%)` }}
                  />

                  {p.badge && (
                    <span className="bg-brand-gradient absolute right-5 top-5 whitespace-nowrap rounded-full px-3 py-1 text-[9.5px] font-bold uppercase tracking-wider text-white">
                      {p.badge}
                    </span>
                  )}

                  <div className="relative flex items-center gap-3">
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${a.grad} ${a.shadow}`}
                    >
                      <Icon name={p.icon} className="size-5 text-white" strokeWidth={1.8} />
                    </span>
                    <h3 className="text-[17px] font-bold text-white">{p.name}</h3>
                  </div>

                  <p className="relative mt-4 border-b border-white/10 pb-5 text-[13px] text-white/50">
                    {p.tagline}
                  </p>

                  <ul className="relative mt-5 flex-1 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[13px] text-white/70">
                        <Check
                          className={`mt-[3px] size-3.5 shrink-0 ${a.text}`}
                          strokeWidth={3}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-[32px] font-extrabold leading-none text-white">
                      {p.price}
                    </span>
                    <span className="text-[16px] font-semibold text-white/35 line-through">
                      {p.was}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-400">
                      {p.discount}
                    </span>
                  </div>

                  <div className="relative mt-5 flex flex-col gap-2.5 sm:flex-row">
                    <Button
                      size="sm"
                      variant={p.popular ? "gradient" : "outline-dark"}
                      className="flex-1"
                      onClick={() => setOrdering(p)}
                    >
                      {packages.orderCta}
                    </Button>
                    <Button
                      href={packages.detailsCta.href}
                      size="sm"
                      variant="outline-dark"
                      className="flex-1"
                    >
                      {packages.detailsCta.label}
                    </Button>
                  </div>

                  <p className="relative mt-3.5 text-[11px] text-white/40">{packages.rushNote}</p>

                  <div className="relative mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-3.5">
                    <Link
                      href={packages.chat.href}
                      className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#a78bfa] hover:underline"
                    >
                      <MessageCircle className="size-3.5" />
                      {packages.chat.label}
                    </Link>
                    <a
                      href={`tel:${packages.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-1.5 text-[11.5px] font-semibold text-white/55 transition-colors hover:text-white"
                    >
                      <Phone className="size-3.5" />
                      {packages.phone}
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Custom-quote strip */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-6 py-6 text-center sm:flex-row">
          <p className="text-[14px] font-medium text-white/75">{packages.footnote}</p>
          <Button href={packages.footnoteCta.href} size="sm" arrow className="shrink-0">
            {packages.footnoteCta.label}
          </Button>
        </div>
      </Container>

      <OrderModal plan={ordering} onClose={() => setOrdering(null)} />
    </section>
  );
}
