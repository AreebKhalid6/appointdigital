import type { Metadata } from "next";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { WhatWeOffer } from "@/components/sections/WhatWeOffer";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { TechStack } from "@/components/sections/TechStack";
import { ServicePackages } from "@/components/sections/ServicePackages";
import { WebsiteReviews } from "@/components/sections/WebsiteReviews";
import { Faqs } from "@/components/sections/Faqs";
import { MobileArt } from "@/components/sections/heroArt";
import { ProjectCta } from "@/components/sections/ProjectCta";
import { mobileAppsPage } from "@/lib/pages";

/** The phone render this page closes on, with its own orbit geometry. */
const CTA_ART = {
  id: "mobile-cta",
  src: "/images/mobile-cta.png",
  w: 1536,
  h: 1024,
  rings: [
    { cx: 760, cy: 490, rx: 700, ry: 330, tilt: -15, dur: 14 },
    { cx: 760, cy: 500, rx: 556, ry: 250, tilt: -12, dur: 10 },
  ],
  sparks: [
    { x: 470, y: 200, r: 5, dur: 3.6 },
    { x: 1330, y: 300, r: 4.5, dur: 4.4 },
    { x: 1400, y: 640, r: 4, dur: 3.2 },
    { x: 120, y: 830, r: 4.5, dur: 5 },
  ],
};

export const metadata: Metadata = {
  title: "Mobile App Development",
  description:
    "Powerful, user-friendly, and scalable mobile apps that bring your ideas to life and drive real business results.",
};

/**
 * Laid out to image/mobile app.png. Every service page runs the same nine bands in the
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
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.6), rgba(217,70,239,0.2) 45%, transparent 70%)" }}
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
          crumb="Mobile App Development"
          title={[{ plain: "Mobile App" }, { accent: "Development" }]}
          body={mobileAppsPage.hero.body}
          highlights={mobileAppsPage.hero.highlights.map((label) => ({ label }))}
          art={MobileArt}
        />
        <WhatWeOffer offer={mobileAppsPage.offer} variant="outline" light />
        <HowWeWork
          variant="outline"
          heading={mobileAppsPage.process.heading}
          steps={mobileAppsPage.process.steps}
          light
        />
        <WhyChoose content={mobileAppsPage.whyChoose} />
        <TechStack tech={mobileAppsPage.tech} light />
        <ServicePackages packages={mobileAppsPage.packages} light />
        <WebsiteReviews reviews={mobileAppsPage.reviews} />
        <Faqs
          items={mobileAppsPage.faqs.items}
          title={mobileAppsPage.faqs.title}
          accent={mobileAppsPage.faqs.accent}
          body={mobileAppsPage.faqs.body}
          viewAll={mobileAppsPage.faqs.viewAll}
        />
        <ProjectCta cta={mobileAppsPage.cta} art={CTA_ART} />
      </div>
    </div>
  );
}
