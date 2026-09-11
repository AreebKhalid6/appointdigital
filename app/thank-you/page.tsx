import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { BookingSection } from "@/components/sections/BookingSection";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { thankYou } from "@/lib/site";
import { contactDetails } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your request has reached us. Book a 30-minute consultation while you are here.",
  // A confirmation page has nothing to offer a search result, and indexing it
  // would put people on it without ever having sent anything.
  robots: { index: false, follow: true },
};

type Variant = keyof typeof thankYou.variants;

export default async function ThankYouPage({
  searchParams,
}: {
  // Every form redirects here with `?from=`, which only picks the wording —
  // an unknown or missing value falls back rather than failing.
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const copy =
    (from && thankYou.variants[from as Variant]) || thankYou.fallback;

  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pt-[72px] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[880px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.55), rgba(33,150,243,0.25) 45%, transparent 70%)",
          }}
        />

        <Container className="relative">
          <div className="mx-auto max-w-2xl py-16 text-center sm:py-20">
            <span className="mx-auto grid size-16 place-items-center rounded-3xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
              <CheckCircle2 className="size-8" />
            </span>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">
              <Sparkles className="size-3 text-brand-magenta" />
              {thankYou.eyebrow}
            </p>

            <h1 className="mt-4 text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-[42px]">
              {copy.title}
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-white/60">
              {copy.body}
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href="#book"
                className="bg-brand-gradient inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-7 text-[15px] font-bold text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.8)] transition-transform hover:-translate-y-0.5"
              >
                Book a time now
              </a>
              <a
                href={contactDetails.phoneHref}
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-[15px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
              >
                {contactDetails.phone}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* What happens next */}
      <section className="bg-mist-50 py-14 sm:py-16">
        <Container>
          <ol className="grid gap-5 sm:grid-cols-3">
            {thankYou.next.map((n, i) => (
              <Reveal key={n.title} delay={i * 0.07}>
                <li className="card-light flex h-full flex-col items-center gap-3 rounded-2xl p-6 text-center lg:items-start lg:text-left">
                  <span className="grid size-11 place-items-center rounded-2xl bg-violet-100 text-brand-violet">
                    <Icon name={n.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-body/60">
                      Step {i + 1}
                    </p>
                    <h2 className="mt-1 text-[16px] font-bold text-slate-heading">{n.title}</h2>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-body">{n.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <BookingSection />

      <section className="bg-mist-50 pb-4">
        <Container>
          <p className="text-center">
            <Link
              href={thankYou.cta.href}
              className="inline-flex items-center gap-2 text-[13px] font-bold text-brand-violet hover:underline"
            >
              <ArrowLeft className="size-4" />
              {thankYou.cta.label}
            </Link>
          </p>
        </Container>
      </section>

      <UrgentBanner />
    </>
  );
}
