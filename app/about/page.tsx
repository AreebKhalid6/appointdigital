import type { Metadata } from "next";
import Image from "next/image";
import { Check, Quote } from "lucide-react";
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
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        primaryCta={{ label: "Talk to our experts", href: "/contact" }}
      />

      {/*
        Stats. Carried down onto the hero's ink rather than opening a white band
        the moment the headline ends — the page used to run three light sections
        back to back from here, which read as one undifferentiated stretch.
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
          {/* Dividers hang off each cell's left edge, suppressed at the start of
              every row so none dangles at the grid's edge. */}
          <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
            {aboutPage.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div
                  className={`flex flex-col items-center gap-2.5 border-white/10 px-4 text-center sm:flex-row sm:justify-center sm:gap-3.5 sm:text-left ${
                    i % 2 === 0 ? "border-l-0" : "border-l"
                  } ${i % 4 === 0 ? "lg:border-l-0" : "lg:border-l"}`}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-brand-magenta">
                    <Icon name={s.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <div>
                    <dt className="text-[26px] font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[30px]">
                      {s.value}
                    </dt>
                    <dd className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-white/45">
                      {s.label}
                    </dd>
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
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              {/* One frame, lit from behind. The bloom is the only decoration —
                  it ties the image to the hero's treatment without stacking
                  anything on top of the photograph. */}
              <div className="relative">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-70 blur-[90px]"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(124,58,237,0.35), rgba(33,150,243,0.18) 55%, transparent 75%)",
                  }}
                />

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
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionHeading
                eyebrow={aboutPage.intro.eyebrow}
                title={aboutPage.intro.title}
                gradient={aboutPage.intro.titleGradient}
                body={aboutPage.intro.body}
              />

              <ul className="mt-7 space-y-2.5">
                {aboutPage.intro.points.map((p) => (
                  <li
                    key={p}
                    className="card-light flex items-start gap-3 rounded-xl px-4 py-3 text-[14px] leading-relaxed text-slate-body"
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

      {/*
        The client quote. It used to be the sixth tile of the values grid, where
        a testimonial sat in a corner reading as one more feature card. Given a
        dark band of its own it both carries proper weight and breaks up what
        was an unbroken run of light sections.
      */}
      <section className="relative overflow-hidden bg-ink-950 py-16 text-white sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-1/2 size-[440px] -translate-y-1/2 rounded-full opacity-50 blur-[130px]"
          style={{
            background: "radial-gradient(circle, rgba(217,70,239,0.45), transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-0 size-[440px] rounded-full opacity-40 blur-[130px]"
          style={{
            background: "radial-gradient(circle, rgba(33,150,243,0.45), transparent 70%)",
          }}
        />

        <Container className="relative">
          <Reveal>
            <figure className="mx-auto max-w-3xl text-center">
              <Quote aria-hidden className="mx-auto size-9 text-brand-magenta" />

              <blockquote className="mt-6 text-[20px] font-semibold leading-[1.55] tracking-[-0.01em] text-white/85 sm:text-[24px]">
                {aboutPage.quote.text}
              </blockquote>

              <figcaption className="mt-7 flex items-center justify-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-[13px] font-bold text-white/85">
                  {aboutPage.quote.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <span className="text-left">
                  <span className="block text-[14px] font-bold">{aboutPage.quote.name}</span>
                  <span className="block text-[12px] text-white/45">{aboutPage.quote.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/*
        Values. Five cards do not fill a three-column grid, which is why a quote
        was wedged into the sixth cell. The heading takes that cell instead: the
        grid closes, and the section stops looking like every other centred
        heading on the site.
      */}
      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Reveal className="sm:col-span-2 lg:col-span-1">
              <div className="flex h-full flex-col justify-center">
                <SectionHeading
                  eyebrow={aboutPage.valuesHeading.eyebrow}
                  title={aboutPage.valuesHeading.title}
                  gradient={aboutPage.valuesHeading.titleGradient}
                />
                <p className="mt-4 text-[14px] leading-relaxed text-slate-body">
                  Five things we commit to on day one and are still holding to at
                  launch — the reasons clients come back with their next build.
                </p>
              </div>
            </Reveal>

            {keyFeatures.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06}>
                <article className="card-light group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.35)]">
                  <span
                    className={`grid size-11 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${tints[f.tint]}`}
                  >
                    <Icon name={f.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-[16px] font-bold text-slate-heading">{f.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-body">{f.body}</p>
                </article>
              </Reveal>
            ))}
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
