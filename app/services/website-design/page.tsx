import type { Metadata } from "next";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { WhatWeOffer } from "@/components/sections/WhatWeOffer";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { TechStack } from "@/components/sections/TechStack";
import { ServicePackages } from "@/components/sections/ServicePackages";
import { WebsiteReviews } from "@/components/sections/WebsiteReviews";
import { Faqs } from "@/components/sections/Faqs";
import { WebDesignArt } from "@/components/sections/heroArt";
import { GlobeCard } from "@/components/sections/whyChooseArt";
import { ProjectCta } from "@/components/sections/ProjectCta";
import { webDesignPage } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Website Design & Development",
  description:
    "We design and develop stunning, high-performing websites that are responsive, user-friendly, and built to convert.",
};

/**
 * Laid out to image/web develpme t.png. Every service page runs the same nine bands in the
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
          crumb="Website Design & Development"
          title={[{ plain: "Website Design &" }, { accent: "Development" }]}
          body={webDesignPage.hero.body}
          bodyWidth="28rem"
          highlights={webDesignPage.hero.highlights.map((label) => ({ label }))}
          art={WebDesignArt}
        />
        <WhatWeOffer offer={webDesignPage.offer} variant="outline" light />
        <HowWeWork
          variant="outline"
          heading={webDesignPage.process.heading}
          steps={webDesignPage.process.steps}
          light
        />
        <WhyChoose content={webDesignPage.whyChoose} art={GlobeCard} />
        <TechStack tech={webDesignPage.tech} light />
        <ServicePackages packages={webDesignPage.packages} light />
        <WebsiteReviews reviews={webDesignPage.reviews} />
        <Faqs
          items={webDesignPage.faqs.items}
          title={webDesignPage.faqs.title}
          accent={webDesignPage.faqs.accent}
          body={webDesignPage.faqs.body}
          viewAll={webDesignPage.faqs.viewAll}
        />
        <ProjectCta cta={webDesignPage.cta} />
      </div>
    </div>
  );
}
