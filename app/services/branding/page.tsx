import type { Metadata } from "next";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { WhatWeOffer } from "@/components/sections/WhatWeOffer";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { TechStack } from "@/components/sections/TechStack";
import { ServicePackages } from "@/components/sections/ServicePackages";
import { WebsiteReviews } from "@/components/sections/WebsiteReviews";
import { Faqs } from "@/components/sections/Faqs";
import { BrandArt } from "@/components/sections/heroArt";
import { StationeryArt } from "@/components/sections/whyChooseArt";
import { ProjectCta } from "@/components/sections/ProjectCta";
import { brandingPage } from "@/lib/pages";

/** The mascot render this page closes on, with its own orbit geometry. */
const CTA_ART = {
  id: "brand-cta",
  src: "/images/brand-cta.png",
  w: 1411,
  h: 1114,
  rings: [{ cx: 700, cy: 700, rx: 598, ry: 252, tilt: -6, dur: 10 }],
  sparks: [
    { x: 200, y: 250, r: 5, dur: 3.6 },
    { x: 1245, y: 285, r: 4.5, dur: 4.4 },
    { x: 1300, y: 620, r: 4, dur: 3.2 },
    { x: 140, y: 560, r: 4.5, dur: 5 },
  ],
};

export const metadata: Metadata = {
  title: "Brand Identity & Logo Design",
  description:
    "We craft unique brand identities and timeless logos that connect, communicate, and leave a lasting impression.",
};

/**
 * Laid out to image/brandinng.png. Every service page runs the same nine bands in the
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
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.6), rgba(217,70,239,0.22) 45%, transparent 70%)" }}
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
          crumb="Brand Identity & Logo Design"
          title={[{ plain: "Brand Identity &" }, { accent: "Logo Design" }]}
          body={brandingPage.hero.body}
          bodyWidth="28rem"
          highlights={brandingPage.hero.highlights.map((label) => ({ label }))}
          art={BrandArt}
        />
        <WhatWeOffer offer={brandingPage.offer} variant="outline" light />
        <HowWeWork
          variant="outline"
          heading={brandingPage.process.heading}
          steps={brandingPage.process.steps}
          light
        />
        <WhyChoose content={brandingPage.whyChoose} art={StationeryArt} />
        <TechStack tech={brandingPage.tech} light />
        <ServicePackages packages={brandingPage.packages} light />
        <WebsiteReviews reviews={brandingPage.reviews} />
        <Faqs
          items={brandingPage.faqs.items}
          title={brandingPage.faqs.title}
          accent={brandingPage.faqs.accent}
          body={brandingPage.faqs.body}
          viewAll={brandingPage.faqs.viewAll}
        />
        <ProjectCta cta={brandingPage.cta} art={CTA_ART} />
      </div>
    </div>
  );
}
