import type { Metadata } from "next";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { WhatWeOffer } from "@/components/sections/WhatWeOffer";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { TechStack } from "@/components/sections/TechStack";
import { ServicePackages } from "@/components/sections/ServicePackages";
import { WebsiteReviews } from "@/components/sections/WebsiteReviews";
import { Faqs } from "@/components/sections/Faqs";
import { EcomArt } from "@/components/sections/heroArt";
import { StoreArt } from "@/components/sections/whyChooseArt";
import { EcomCta } from "@/components/sections/EcomCta";
import { ecommercePage } from "@/lib/pages";

export const metadata: Metadata = {
  title: "eCommerce Development",
  description:
    "High-performance eCommerce websites and apps that are secure, scalable, and designed to deliver seamless shopping experiences and higher conversions.",
};

/**
 * Laid out to image/epage.png. Every service page runs the same nine bands in the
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
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.55), rgba(217,70,239,0.22) 45%, transparent 70%)" }}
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
          crumb="eCommerce Development"
          eyebrow={ecommercePage.hero.eyebrow}
          title={[
            { plain: "Build Your" },
            { accent: "Online Store" },
            { plain: "for Greater Growth." },
          ]}
          body={ecommercePage.hero.body}
          bodyWidth="30rem"
          highlights={ecommercePage.hero.highlights.map((h) => ({
            icon: h.icon,
            label: `${h.label} ${h.sub}`,
          }))}
          art={EcomArt}
        />
        <WhatWeOffer offer={ecommercePage.offer} variant="outline" light />
        <HowWeWork
          variant="outline"
          heading={ecommercePage.process.heading}
          steps={ecommercePage.process.steps}
          light
        />
        <WhyChoose content={ecommercePage.whyChoose} art={StoreArt} />
        <TechStack tech={ecommercePage.tech} light />
        <ServicePackages packages={ecommercePage.packages} light />
        <WebsiteReviews reviews={ecommercePage.reviews} />
        <Faqs
          items={ecommercePage.faqs.items}
          title={ecommercePage.faqs.title}
          accent={ecommercePage.faqs.accent}
          body={ecommercePage.faqs.body}
          viewAll={ecommercePage.faqs.viewAll}
        />
        <EcomCta />
      </div>
    </div>
  );
}
