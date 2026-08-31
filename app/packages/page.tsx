import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { PackageGrid } from "@/components/sections/PackageGrid";
import { Faqs } from "@/components/sections/Faqs";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { pricing } from "@/lib/site";

export const metadata: Metadata = {
  title: "Packages & Pricing",
  description:
    "Website packages from $175 to $1599 — every one with unlimited revisions, a dedicated account manager and a 100% money back guarantee.",
};

const faqs = [
  {
    q: "What is included in the discount?",
    a: "The listed price is what you pay. The struck-through figure is our standard rate, and the launch discount is applied automatically at checkout — there is no code to hunt for.",
  },
  {
    q: "What does rush delivery cover?",
    a: "Rush delivery is $500 on any package and moves your project to the front of the queue with a dedicated team, typically halving the turnaround quoted on the card.",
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

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="PACKAGES & PRICING"
        title="Simple, transparent &"
        titleGradient="flexible pricing."
        body="Eight website packages, from a single landing page to an unlimited custom build. Every one includes a dedicated account manager and a 100% money back guarantee."
        image="/images/studio/hero/creative-desk.jpg"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Packages" }]}
        primaryCta={{ label: "Request a custom quote", href: "/contact" }}
      />

      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <PackageGrid plans={pricing.plans} columns={4} />

          <div className="bg-brand-gradient-soft mt-8 rounded-2xl px-6 py-6 text-center">
            <p className="text-[14px] font-medium text-slate-heading">{pricing.footnote}</p>
          </div>
        </Container>
      </section>

      <Faqs items={faqs} title="Package" titleGradient="questions" body="The things people ask before ordering." />

      <UrgentBanner />
    </>
  );
}
