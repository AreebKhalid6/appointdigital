import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, tints } from "@/components/ui/Icon";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { ClientQuotes } from "@/components/sections/ClientQuotes";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { clientReviews, workPage } from "@/lib/pages";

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
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
        primaryCta={{ label: "Start a project", href: "/contact" }}
      />

      {/*
        Stats. This used to be a light band, which put a white sliver between
        the dark hero and the dark live-builds section — a stripe too short to
        read as its own section. It now carries the hero's ink straight down
        into the work, separated only by a hairline and the counters themselves.
      */}
      <section className="relative overflow-hidden bg-ink-950 py-10 text-white sm:py-12">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-40 w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[110px]"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.5), transparent 70%)",
          }}
        />

        <Container className="relative">
          {/* Dividers hang off each cell's left edge and are suppressed at the
              start of every row, so they never dangle at the grid's edge. */}
          <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
            {workPage.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div
                  className={`border-white/10 px-4 text-center ${
                    i % 2 === 0 ? "border-l-0" : "border-l"
                  } ${i % 4 === 0 ? "lg:border-l-0" : "lg:border-l"}`}
                >
                  <dt className="text-[34px] font-extrabold leading-none tracking-[-0.02em] sm:text-[40px] text-white">
                    {s.value}
                  </dt>
                  <dd className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
                    {s.label}
                  </dd>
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
                    <span className="absolute left-4 top-4 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide backdrop-blur-sm">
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
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-white/65"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-[12px] font-bold text-brand-magenta">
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

      {/* Industries. The gallery above it is the same mist band, so a hairline
          keeps the two from reading as one endless stretch of light page. */}
      <section className="border-t border-mist-200 bg-mist-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={workPage.industriesHeading.eyebrow}
            title={workPage.industriesHeading.title}
            gradient={workPage.industriesHeading.titleGradient}
            body={workPage.industriesHeading.body}
            center
            className="mx-auto max-w-2xl"
          />

          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workPage.industries.map((s, i) => (
              <Reveal key={s.label} delay={Math.min(i, 5) * 0.05}>
                <li className="card-light flex h-full flex-col items-center rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.35)] lg:items-start lg:text-left">
                  <span className={`grid size-11 place-items-center rounded-2xl ${tints[s.tint]}`}>
                    <Icon name={s.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold text-slate-heading">{s.label}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-body">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden bg-ink-950 py-16 text-white sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-10 size-[420px] rounded-full opacity-50 blur-[130px]"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.6), transparent 70%)",
          }}
        />

        <Container className="relative">
          <SectionHeading
            eyebrow={workPage.processHeading.eyebrow}
            title={workPage.processHeading.title}
            gradient={workPage.processHeading.titleGradient}
            body={workPage.processHeading.body}
            dark
            center
            className="mx-auto max-w-2xl"
          />

          {/*
            One dashed rule spanning the row behind the numbers rather than a
            segment per step: the discs are opaque, so they mask it into the
            gaps, and it can never fall out of step with the column widths. It
            only appears once the steps are actually side by side.
          */}
          <div className="relative mt-12">
            <div
              aria-hidden
              className="absolute left-0 right-0 top-6 hidden border-t border-dashed border-white/15 lg:block"
            />

            <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {workPage.process.map((step, i) => (
                <Reveal key={step.n} delay={Math.min(i, 5) * 0.07}>
                  <li className="flex h-full flex-col items-center text-center lg:items-start lg:text-left">
                    <span className="bg-brand-gradient grid size-12 shrink-0 place-items-center rounded-full text-[15px] font-extrabold text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,0.9)]">
                      {step.n}
                    </span>
                    <h3 className="mt-5 text-[16px] font-bold">{step.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/55">{step.body}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <ClientQuotes
        items={clientReviews}
        eyebrow={workPage.quotesHeading.eyebrow}
        title={workPage.quotesHeading.title}
        titleGradient={workPage.quotesHeading.titleGradient}
        body={workPage.quotesHeading.body}
      />

      <UrgentBanner />
    </>
  );
}
