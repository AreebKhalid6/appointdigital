import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { workPage } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Websites, ecommerce stores and web apps built by Appoint Digital — including live client builds you can open and click today.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow={workPage.eyebrow}
        title={workPage.title}
        titleGradient={workPage.titleGradient}
        body={workPage.body}
        image={workPage.image}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
        primaryCta={{ label: "Start a project", href: "/contact" }}
      />

      {/* Stats */}
      <section className="bg-white py-12 sm:py-14">
        <Container>
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {workPage.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="text-center">
                  <dt className="text-[28px] font-extrabold leading-none">
                    <span className="text-gradient">{s.value}</span>
                  </dt>
                  <dd className="mt-1.5 text-[12px] text-slate-body">{s.label}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* Live builds */}
      <section className="bg-ink-950 py-16 text-white sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={workPage.liveHeading.eyebrow}
            title={workPage.liveHeading.title}
            gradient={workPage.liveHeading.titleGradient}
            body={workPage.liveHeading.body}
            dark
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {workPage.live.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}>
                {/*
                  The whole card is the link. `target=_blank` because these are
                  other people's production sites — sending a visitor away from
                  the portfolio with no way back would be a strange reward for
                  showing interest.
                */}
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-brand-violet/60"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={`${p.name} website`}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wide backdrop-blur-sm">
                      {p.industry}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[18px] font-extrabold">{p.name}</h3>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/15 text-white/50 transition-colors group-hover:border-transparent group-hover:bg-brand-violet group-hover:text-white">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>

                    <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-white/55">
                      {p.body}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] font-semibold text-white/65"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-[11.5px] font-bold text-brand-magenta">
                      Visit live site
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <WorkGallery />

      <UrgentBanner />
    </>
  );
}
