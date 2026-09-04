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
import { smmPage } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Social Media Marketing",
  description:
    "Content, community and paid social run as one team, so the audience you build is one that actually buys.",
};

/**
 * Every service page runs the same nine bands in the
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
        style={{ background: "radial-gradient(circle, rgba(217,70,239,0.5), rgba(139,92,246,0.22) 45%, transparent 70%)" }}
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
          crumb="Social Media Marketing"
          title={[
            { plain: "Social Presence," },
            { plain: "Powerful", accent: "Impact" },
          ]}
          body={smmPage.hero.body}
          bodyWidth="27rem"
          highlights={smmPage.hero.highlights}
          art={MarketingArt}
        />
        <WhatWeOffer offer={smmPage.offer} variant="outline" light />
        <HowWeWork
          variant="outline"
          heading={smmPage.process.heading}
          steps={smmPage.process.steps}
          light
        />
        <WhyChoose content={smmPage.whyChoose} />
        <TechStack tech={smmPage.tech} light />
        <ServicePackages packages={smmPage.packages} light />
        <WebsiteReviews reviews={smmPage.reviews} />
        <Faqs
          items={smmPage.faqs.items}
          title={smmPage.faqs.title}
          accent={smmPage.faqs.accent}
          body={smmPage.faqs.body}
          viewAll={smmPage.faqs.viewAll}
        />
        <StatsCta cta={smmPage.results} />
      </div>
    </div>
  );
}
