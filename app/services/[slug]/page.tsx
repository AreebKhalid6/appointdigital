import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { MascotOrbit } from "@/components/ui/MascotOrbit";
import { LiveImage } from "@/components/ui/LiveImage";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, tints } from "@/components/ui/Icon";
import { Faqs } from "@/components/sections/Faqs";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { getServicePage, servicePages } from "@/lib/pages";

// Every service now has its own bespoke route, so this template renders
// nothing — a slug listed here would have both routes claiming the same path.
// The file is kept only because `servicePages` still holds the per-service
// deliverables and FAQs; delete both together when that copy is retired.
const BESPOKE = [
  "website-design",
  "ecommerce",
  "branding",
  "mobile-apps",
  "software",
  "marketing",
];

/** Prerenders nothing while every slug is bespoke; anything else 404s. */
export function generateStaticParams() {
  return servicePages.filter((s) => !BESPOKE.includes(s.slug)).map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};
  return { title: service.name, description: service.body };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  const others = servicePages.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        titleGradient={service.titleGradient}
        body={service.body}
        image={service.image}
        art={<MascotOrbit />}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
        primaryCta={{ label: "Get a free quote", href: "/contact" }}
      />

      {/* Overview */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <SectionHeading
                eyebrow="OVERVIEW"
                title={service.overview.title}
                gradient={service.overview.titleGradient}
                body={service.overview.body}
              />

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {service.overview.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start justify-center gap-2.5 text-[13px] text-slate-body lg:justify-start"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-violet-100 text-brand-violet">
                      <Check className="size-3" strokeWidth={3.5} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            <LiveImage src={service.overview.image} />
          </div>
        </Container>
      </section>

      {/* Deliverables */}
      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="WHAT YOU GET"
            title="Everything included in"
            gradient={service.name.toLowerCase()}
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.06}>
                <article className="card-light h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.35)]">
                  <span
                    className={`grid size-11 place-items-center rounded-2xl ${tints[d.tint]} mx-auto lg:mx-0`}
                  >
                    <Icon name={d.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-[15.5px] font-bold text-slate-heading">{d.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-body">{d.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ProcessStrip />

      <Faqs items={service.faqs} />

      {/* Other services */}
      <section className="bg-mist-50 pb-4 pt-16 sm:pt-20">
        <Container>
          <SectionHeading
            eyebrow="KEEP EXPLORING"
            title="Other things"
            gradient="we do well"
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.06}>
                <Link
                  href={`/services/${o.slug}`}
                  className="card-light group flex h-full flex-col rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1.5"
                >
                  <span className={`grid size-10 place-items-center rounded-xl ${tints[o.tint]}`}>
                    <Icon name={o.icon} className="size-4" strokeWidth={2} />
                  </span>
                  <h3 className="mt-3.5 flex-1 text-[14.5px] font-bold text-slate-heading">
                    {o.name}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-brand-violet transition-all group-hover:gap-2.5">
                    View
                    <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <UrgentBanner />
    </>
  );
}
