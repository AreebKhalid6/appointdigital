import type { Metadata } from "next";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { WhatWeOffer } from "@/components/sections/WhatWeOffer";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { TechStack } from "@/components/sections/TechStack";
import { ServicePackages } from "@/components/sections/ServicePackages";
import { WebsiteReviews } from "@/components/sections/WebsiteReviews";
import { Faqs } from "@/components/sections/Faqs";
import { SoftwareArt } from "@/components/sections/heroArt";
import { StatsCta } from "@/components/sections/StatsCta";
import { softwarePage } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Custom Software Development",
  description:
    "Powerful, scalable, and secure custom software tailored to your business needs, built to drive efficiency, innovation, and growth.",
};

/**
 * Laid out to image/custom software.png. Every service page runs the same nine bands in the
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
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.55), rgba(168,85,247,0.25) 45%, transparent 70%)" }}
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
          crumb="Custom Software Development"
          title={[{ plain: "Custom Software" }, { accent: "Development" }]}
          body={softwarePage.hero.body}
          highlights={softwarePage.hero.highlights.map((label) => ({ label }))}
          art={SoftwareArt}
        />
        <WhatWeOffer offer={softwarePage.offer} variant="outline" light />
        <HowWeWork
          variant="outline"
          heading={softwarePage.process.heading}
          steps={softwarePage.process.steps}
          light
        />
        <WhyChoose content={softwarePage.whyChoose} />
        <TechStack tech={softwarePage.tech} light />
        <ServicePackages packages={softwarePage.packages} light />
        <WebsiteReviews reviews={softwarePage.reviews} />
        <Faqs
          items={softwarePage.faqs.items}
          title={softwarePage.faqs.title}
          accent={softwarePage.faqs.accent}
          body={softwarePage.faqs.body}
          viewAll={softwarePage.faqs.viewAll}
        />
        <StatsCta cta={softwarePage.cta} />
      </div>
    </div>
  );
}
