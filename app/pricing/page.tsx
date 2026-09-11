import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, tints } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { PackageGrid } from "@/components/sections/PackageGrid";
import { Faqs } from "@/components/sections/Faqs";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { ecommercePricing, pricing, pricingPage } from "@/lib/site";
import { Money } from "@/components/ui/Money";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Promotional website packages from £175 and ecommerce stores from £699 — fixed scope, 20% off, a dedicated account manager and a money back guarantee.",
};

const faqs = [
  {
    q: "What is included in the discount?",
    a: "The listed price is what you pay. The struck-through figure is our standard rate, and the launch discount is applied automatically at checkout — there is no code to hunt for.",
  },
  {
    q: "What is the difference between a promotional website and an ecommerce store?",
    a: "A promotional website sells you — pages, forms and content that turn visitors into enquiries. An ecommerce store sells your products: catalogue, cart, payments, shipping and order management. If you need to take money on the site, you want the ecommerce packages.",
  },
  {
    q: "What does rush delivery cover?",
    a: "Rush delivery is £500 on any package and moves your project to the front of the queue with a dedicated team, typically halving the turnaround quoted on the card.",
  },
  {
    q: "Can I upgrade my package later?",
    a: "Yes. If you outgrow a package mid-project we credit what you have already paid against the larger one, so you are never charged twice for the same pages.",
  },
  {
    q: "Is there a contract?",
    a: "No. Every package is a one-off fee with no contract and no monthly tie-in — cancel any time before development starts and the money-back guarantee applies.",
  },
  {
    q: "What if none of these fit?",
    a: "Tell us what you need and we will quote it. Most of our larger projects start as a custom brief rather than a package off this page.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow={pricingPage.eyebrow}
        title={pricingPage.title}
        titleGradient={pricingPage.titleGradient}
        body={pricingPage.body}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        primaryCta={{ label: "Request a custom quote", href: "/contact" }}
      />

      {/* Terms — the three things every package on the page shares. */}
      <section className="bg-mist-50 py-10 sm:py-12">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-3">
            {pricingPage.terms.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.06}>
                <li className="card-light flex h-full flex-col items-center gap-3 rounded-2xl p-5 text-center sm:flex-row sm:items-start sm:text-left">
                  <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-violet-100 text-brand-violet">
                    <Icon name={t.icon} className="size-[18px]" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-slate-heading">{t.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-body">{t.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 1 — Promotional websites */}
      <section id="promotional-websites" className="scroll-mt-24 bg-mist-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={pricingPage.website.eyebrow}
            title={pricingPage.website.title}
            gradient={pricingPage.website.titleGradient}
            body={pricingPage.website.body}
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-12">
            <PackageGrid plans={pricing.plans} columns={4} detailsHref={null} />
          </div>
        </Container>
      </section>

      {/* 2 — Ecommerce stores */}
      <section id="ecommerce-websites" className="scroll-mt-24 bg-ink-950 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={ecommercePricing.eyebrow}
            title={ecommercePricing.title}
            gradient={ecommercePricing.titleGradient}
            body={ecommercePricing.body}
            dark
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-12">
            <PackageGrid plans={ecommercePricing.plans} detailsHref={null} />
          </div>
        </Container>
      </section>

      {/* Add-ons */}
      <section id="add-ons" className="scroll-mt-24 bg-mist-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={pricingPage.addOns.eyebrow}
            title={pricingPage.addOns.title}
            gradient={pricingPage.addOns.titleGradient}
            body={pricingPage.addOns.body}
            center
            className="mx-auto max-w-2xl"
          />

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pricingPage.addOns.items.map((a, i) => (
              <Reveal key={a.name} delay={Math.min(i, 5) * 0.07}>
                <li className="card-light flex h-full flex-col items-center rounded-2xl p-5 text-center lg:items-start lg:text-left">
                  <span className={`grid size-11 place-items-center rounded-2xl ${tints[a.tint]}`}>
                    <Icon name={a.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold text-slate-heading">{a.name}</h3>
                  <p className="text-gradient mt-1 text-[15px] font-extrabold"><Money>{a.price}</Money></p>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-body">
                    {a.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>

          <div className="bg-brand-gradient-soft mt-8 flex flex-col items-center gap-4 rounded-2xl px-6 py-6 text-center sm:flex-row sm:justify-center sm:text-left">
            <p className="text-[14px] font-medium text-slate-heading">{pricing.footnote}</p>
            <Button href={pricing.footnoteCta.href} size="sm" arrow className="shrink-0">
              {pricing.footnoteCta.label}
            </Button>
          </div>
        </Container>
      </section>

      <Faqs
        items={faqs}
        title="Pricing"
        titleGradient="questions"
        body="The things people ask before ordering."
      />

      <UrgentBanner />
    </>
  );
}
