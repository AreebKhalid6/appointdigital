import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, tints } from "@/components/ui/Icon";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { keyFeatures, servicePages, servicesPage } from "@/lib/pages";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, ecommerce, mobile apps, custom software, branding and digital marketing — end-to-end digital solutions from Appoint Digital.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesPage.eyebrow}
        title={servicesPage.title}
        titleGradient={servicesPage.titleGradient}
        body={servicesPage.body}
        image={servicesPage.image}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
        primaryCta={{ label: "Talk to our experts", href: "/contact" }}
      />

      {/* Service cards */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={services.eyebrow}
            title={services.title}
            gradient={services.titleGradient}
            body={services.body}
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06}>
                <Link
                  href={`/services/${s.slug}`}
                  className="card-light group flex h-full flex-col rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.35)]"
                >
                  <span className={`grid size-11 place-items-center rounded-2xl ${tints[s.tint]}`}>
                    <Icon name={s.icon} className="size-5" strokeWidth={2} />
                  </span>

                  <h3 className="mt-4 text-[16px] font-bold text-slate-heading">{s.name}</h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-body">
                    {s.body}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {s.deliverables.slice(0, 3).map((d) => (
                      <li
                        key={d.title}
                        className="flex items-center gap-2 text-[12.5px] text-slate-body"
                      >
                        <Check className="size-3.5 shrink-0 text-brand-violet" strokeWidth={3} />
                        {d.title}
                      </li>
                    ))}
                  </ul>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-brand-violet transition-all group-hover:gap-2.5">
                    Explore service
                    <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={servicesPage.industriesHeading.eyebrow}
            title={servicesPage.industriesHeading.title}
            gradient={servicesPage.industriesHeading.titleGradient}
            center
            className="mx-auto max-w-2xl"
          />

          <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
            {servicesPage.industries.map((n) => (
              <li
                key={n}
                className="rounded-full border border-mist-200 bg-white px-4 py-2 text-[12.5px] font-semibold text-slate-body transition-colors hover:border-brand-violet/50 hover:text-brand-violet"
              >
                {n}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Key features */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="KEY FEATURES"
            title="What every engagement"
            gradient="includes"
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {keyFeatures.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06}>
                <article className="card-light h-full rounded-2xl p-6">
                  <span
                    className={`grid size-11 place-items-center rounded-2xl ${tints[f.tint]} mx-auto lg:mx-0`}
                  >
                    <Icon name={f.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-[15.5px] font-bold text-slate-heading">{f.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-body">{f.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ProcessStrip />

      <UrgentBanner />
    </>
  );
}
