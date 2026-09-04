import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { ServicePackages } from "@/components/sections/ServicePackages";
import { PpcCalculator } from "@/components/sections/PpcCalculator";
import { Faqs } from "@/components/sections/Faqs";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { getServicePricing, servicePricing } from "@/lib/pages";

/**
 * One pricing page per service, at /services/<slug>/pricing.
 *
 * Every service already sold its own packages, but only part-way down its own
 * page — someone comparing costs had to scroll eight pages to find eight
 * prices. These are one route rather than eight files because the only thing
 * that differs is which packages object gets rendered.
 *
 * The packages themselves come from the same objects the service pages render,
 * so a price cannot be right on one page and stale on the other.
 */
export function generateStaticParams() {
  return servicePricing.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePricing(slug);
  if (!service) return {};

  return {
    title: `${service.name} Pricing`,
    description: service.blurb,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServicePricing(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${service.name.toUpperCase()} PRICING`}
        title={service.question}
        titleGradient=""
        body={service.blurb}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Pricing", href: "/pricing" },
          { label: service.name },
        ]}
        primaryCta={{ label: "Request a custom quote", href: "/contact" }}
      />

      {/* PPC is the one service whose price follows the ad budget rather than
          the scope, so its page leads with the calculator. */}
      {slug === "ppc" && <PpcCalculator />}

      <ServicePackages packages={service.packages} light />

      {/*
        Faqs in its dark form paints no ground of its own — it is built to sit
        on the service pages, which are ink from top to bottom. This page is
        light, so it brings its own.
      */}
      <div className="bg-ink-950">
        <Faqs
          items={service.faqs.items}
          title={service.faqs.title}
          accent={service.faqs.accent}
          body={service.faqs.body}
          viewAll={service.faqs.viewAll}
          dark
        />
      </div>

      <UrgentBanner padTop="pt-16" />
    </>
  );
}
