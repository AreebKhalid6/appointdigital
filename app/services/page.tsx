import type { Metadata } from "next";
import { ServicesHero } from "@/components/sections/ServicesHero";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { ProjectCta } from "@/components/sections/ProjectCta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, ecommerce, mobile apps, custom software, branding and digital marketing — end-to-end digital solutions from Appoint Digital.",
};

/**
 * Laid out to image/services.png.
 *
 * The ink background and every ambient glow live here rather than on the
 * sections. Each section clipping its own glow left a visible seam at the
 * boundaries — the design is one unbroken dark surface from the breadcrumb to
 * the footer, so the light has to be painted across the whole page and the
 * sections have to stay transparent.
 */
export default function ServicesPage() {
  return (
    <div className="relative overflow-hidden bg-ink-950 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[680px] w-[820px] translate-x-1/4 rounded-full opacity-45 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.6), rgba(217,70,239,0.22) 45%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-52 top-24 size-[520px] rounded-full bg-brand-purple/12 blur-[150px]"
      />
      {/* Sits behind the "What We Do" heading and bleeds up into the hero. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[560px] h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-35 blur-[150px]"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.5), transparent 70%)" }}
      />

      <div className="relative">
        <ServicesHero />
        <ServiceGrid />
        <HowWeWork />
        <StatsStrip />
        <ProjectCta />
      </div>
    </div>
  );
}
