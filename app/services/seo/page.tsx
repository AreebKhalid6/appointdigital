import type { Metadata } from "next";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { WhatWeOffer } from "@/components/sections/WhatWeOffer";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { TechStack } from "@/components/sections/TechStack";
import { ServicePackages } from "@/components/sections/ServicePackages";
import { WebsiteReviews } from "@/components/sections/WebsiteReviews";
import { Faqs } from "@/components/sections/Faqs";
import { MarketingArt } from "@/components/sections/heroArt";
import { StatsCta } from "@/components/sections/StatsCta";
import { seoPage } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Search Engine Optimisation (SEO)",
  description:
    "Search optimisation that puts you in front of people already looking for what you sell — technical fixes, content and rankings you can measure.",
};

/**
 * Laid out to image/digital marketing.png. Every service page runs the same nine bands in the
 * same order, so a visitor moving between them is never hunting for a section
 * that was there a moment ago.
 *
 * As on every service page the ink surface and the ambient glows live here,
 * so the light carries across the section boundaries instead of each section
 * clipping its own and drawing a seam.
 */
export default function Page() {
  return (
    <div className="relative overflow-hidden bg-ink-950 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[700px] w-[860px] translate-x-1/4 rounded-full opacity-45 blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.55), rgba(34,211,238,0.2) 45%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-52 top-24 size-[520px] rounded-full bg-brand-purple/12 blur-[150px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[620px] h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-[150px]"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.5), transparent 70%)" }}
      />

      <div className="relative">
        <ServiceHero
          crumb="Search Engine Optimisation"
          title={[
            { plain: "Search Optimisation" },
            { plain: "That Wins", accent: "Real Rankings" },
          ]}
          body={seoPage.hero.body}
          bodyWidth="27rem"
          highlights={seoPage.hero.highlights}
          art={MarketingArt}
        />
        <WhatWeOffer offer={seoPage.offer} variant="outline" light />
        <HowWeWork
          variant="outline"
          heading={seoPage.process.heading}
          steps={seoPage.process.steps}
          light
        />
        <WhyChoose content={seoPage.whyChoose} />
        <TechStack tech={seoPage.tech} light />
        <ServicePackages packages={seoPage.packages} light />
        <WebsiteReviews reviews={seoPage.reviews} />
        <Faqs
          items={seoPage.faqs.items}
          title={seoPage.faqs.title}
          accent={seoPage.faqs.accent}
          body={seoPage.faqs.body}
          viewAll={seoPage.faqs.viewAll}
        />
        <StatsCta cta={seoPage.results} />
      </div>
    </div>
  );
}
