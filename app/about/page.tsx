import type { Metadata } from "next";
import Image from "next/image";
import { Check, Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, tints } from "@/components/ui/Icon";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { aboutPage, keyFeatures } from "@/lib/pages";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Since 2010 Appoint Digital has delivered more than 5000 projects — unconventional design paired with custom functionality for businesses that want to grow online.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutPage.eyebrow}
        title={aboutPage.title}
        titleGradient={aboutPage.titleGradient}
        body={aboutPage.body}
        image={aboutPage.image}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        primaryCta={{ label: "Talk to our experts", href: "/contact" }}
      />

      {/* Stats */}
      <section className="bg-white py-12 sm:py-14">
        <Container>
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {aboutPage.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="flex flex-col items-center gap-1.5 text-center lg:flex-row lg:gap-3 lg:text-left">
                  <span className="bg-brand-gradient-soft grid size-11 shrink-0 place-items-center rounded-2xl text-brand-violet">
                    <Icon name={s.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <div>
                    <dt className="text-[24px] font-extrabold leading-none text-slate-heading">
                      {s.value}
                    </dt>
                    <dd className="mt-1 text-[12px] text-slate-body">{s.label}</dd>
                  </div>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* Who we are */}
      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_30px_80px_-40px_rgba(16,16,48,0.6)]">
                  <Image
                    src="/images/studio/hero/creative-desk.jpg"
                    alt=""
                    aria-hidden
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {/* Overlapping badge, the way the home hero stacks its layers. */}
                <div className="bg-brand-gradient absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl px-5 py-3 text-white shadow-lg lg:left-8 lg:translate-x-0">
                  <Star className="size-4 fill-current" />
                  <span className="text-[13px] font-bold">4.8 average rating</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionHeading
                eyebrow={aboutPage.intro.eyebrow}
                title={aboutPage.intro.title}
                gradient={aboutPage.intro.titleGradient}
                body={aboutPage.intro.body}
              />

              <ul className="mt-7 space-y-3">
                {aboutPage.intro.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start justify-center gap-3 text-[13.5px] text-slate-body lg:justify-start"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-violet-100 text-brand-violet">
                      <Check className="size-3" strokeWidth={3.5} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={aboutPage.valuesHeading.eyebrow}
            title={aboutPage.valuesHeading.title}
            gradient={aboutPage.valuesHeading.titleGradient}
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {keyFeatures.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06}>
                <article className="card-light h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.35)]">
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

            {/* Fills the sixth cell so the 3-column grid closes cleanly. */}
            <Reveal delay={0.36}>
              <article className="bg-brand-gradient flex h-full flex-col justify-center rounded-2xl p-6 text-white">
                <Quote className="size-7 opacity-70" />
                <p className="mt-3 text-[13.5px] leading-relaxed">{aboutPage.quote.text}</p>
                <p className="mt-4 text-[13px] font-bold">{aboutPage.quote.name}</p>
                <p className="text-[11.5px] text-white/70">{aboutPage.quote.role}</p>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      <ProcessStrip
        eyebrow={aboutPage.processHeading.eyebrow}
        title={aboutPage.processHeading.title}
        titleGradient={aboutPage.processHeading.titleGradient}
        body={aboutPage.processHeading.body}
      />

      <UrgentBanner />
    </>
  );
}
