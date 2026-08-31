import type { Metadata } from "next";
import { BadgeCheck, Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { reviewsPage } from "@/lib/pages";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Verified reviews from UK businesses across London, Manchester, Birmingham, Leeds, Bristol and beyond who built with Appoint Digital.",
};

/** Five stars with the first `filled` of them lit. */
function Stars({ filled, className }: { filled: number; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} aria-label={`${filled} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(
            "size-3.5",
            i <= filled ? "fill-amber-400 text-amber-400" : "fill-mist-200 text-mist-200",
          )}
        />
      ))}
    </span>
  );
}

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow={reviewsPage.eyebrow}
        title={reviewsPage.title}
        titleGradient={reviewsPage.titleGradient}
        body={reviewsPage.body}
        image={reviewsPage.image}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
        primaryCta={{ label: "Start your project", href: "/contact" }}
      />

      {/* Rating summary */}
      <section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="card-light grid gap-8 rounded-3xl p-7 sm:p-9 lg:grid-cols-[auto_1fr] lg:gap-14">
            <div className="text-center lg:text-left">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-brand-violet">
                {reviewsPage.summary.verdict}
              </p>
              <p className="mt-2 text-[52px] font-extrabold leading-none text-slate-heading">
                {reviewsPage.summary.score}
                <span className="text-[22px] text-slate-body/50">
                  /{reviewsPage.summary.outOf}
                </span>
              </p>
              <Stars filled={5} className="mt-3 justify-center lg:justify-start" />
              <p className="mt-2.5 text-[12.5px] text-slate-body">{reviewsPage.summary.count}</p>
            </div>

            {/* Distribution */}
            <ul className="flex flex-col justify-center gap-2.5">
              {reviewsPage.breakdown.map((b) => (
                <li key={b.stars} className="flex items-center gap-3">
                  <span className="w-12 shrink-0 text-[12px] font-semibold text-slate-body">
                    {b.stars} star
                  </span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-mist-200">
                    <span
                      className="bg-brand-gradient block h-full rounded-full"
                      style={{ width: `${b.percent}%` }}
                    />
                  </span>
                  <span className="w-9 shrink-0 text-right text-[12px] font-semibold text-slate-heading">
                    {b.percent}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Reviews */}
      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviewsPage.items.map((r, i) => (
              <Reveal key={r.name} delay={Math.min(i, 5) * 0.06}>
                <article className="card-light flex h-full flex-col rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.35)]">
                  <div className="flex items-center justify-between gap-3">
                    <Stars filled={r.stars} />
                    <Quote className="size-5 shrink-0 text-mist-300" />
                  </div>

                  <h3 className="mt-4 text-[15px] font-bold text-slate-heading">{r.title}</h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-body">
                    {r.body}
                  </p>

                  <div className="mt-5 flex items-center gap-3 border-t border-mist-200 pt-4">
                    {/* Initials rather than a stock avatar — a fake face on a real
                        review reads worse than no face at all. */}
                    <span className="bg-brand-gradient grid size-9 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white">
                      {r.name
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-[13px] font-bold text-slate-heading">
                        {r.name}
                        <BadgeCheck className="size-3.5 shrink-0 text-brand-violet" />
                      </p>
                      <p className="truncate text-[11.5px] text-slate-body">
                        {r.city} · {r.date}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <UrgentBanner />
    </>
  );
}
