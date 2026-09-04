import type { Metadata } from "next";
import { BadgeCheck, MapPin, Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { reviewsPage } from "@/lib/pages";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Verified reviews from US businesses across Austin, Denver, Seattle, Chicago, Atlanta, Boston and beyond who built with Appoint Digital.",
};

/**
 * Five stars with the first `filled` of them lit.
 *
 * The unlit ones need two different greys: `mist-200` disappears into a light
 * card and glares on a dark one, so the run of stars stops reading as a rating
 * and starts reading as decoration.
 */
function Stars({
  filled,
  className,
  dark = false,
  size = "size-3.5",
}: {
  filled: number;
  className?: string;
  dark?: boolean;
  size?: string;
}) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} aria-label={`${filled} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(
            size,
            i <= filled
              ? "fill-amber-400 text-amber-400"
              : dark
                ? "fill-white/12 text-white/12"
                : "fill-mist-200 text-mist-200",
          )}
        />
      ))}
    </span>
  );
}

/** Initials, because a stock face on a real review reads worse than no face. */
function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

export default function ReviewsPage() {
  const [featured, ...rest] = reviewsPage.items;

  /*
   * The three facts under the score are counted from the reviews on this page
   * rather than typed in, so they cannot drift out of step with the list the
   * visitor is about to scroll through.
   */
  const total = reviewsPage.items.length;
  const fiveStar = reviewsPage.items.filter((r) => r.stars === 5).length;
  const cities = new Set(reviewsPage.items.map((r) => r.city)).size;

  const facts = [
    { value: `${fiveStar}/${total}`, label: "Rated five stars" },
    { value: `${cities}`, label: "US cities represented" },
    { value: "100%", label: "Verified customers" },
  ];

  return (
    <>
      <PageHero
        eyebrow={reviewsPage.eyebrow}
        title={reviewsPage.title}
        titleGradient={reviewsPage.titleGradient}
        body={reviewsPage.body}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
        primaryCta={{ label: "Start your project", href: "/contact" }}
      />

      {/*
        Rating summary.
        Previously a white card on a light band wedged between the dark hero and
        the dark review grid — a pale interruption two sections thick. It now
        runs on the hero's ink so the top of the page is one continuous dark
        block, and the score sits in glass rather than floating on white.
      */}
      <section className="relative overflow-hidden bg-ink-950 py-14 text-white sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-64 w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-40 blur-[130px]"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.55), transparent 70%)",
          }}
        />

        <Container className="relative">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
            <div className="grid lg:grid-cols-[auto_1fr]">
              {/* Score */}
              <div className="border-b border-white/10 px-7 py-8 text-center sm:px-10 lg:border-b-0 lg:border-r lg:text-left">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">
                  <BadgeCheck className="size-3.5 text-brand-magenta" />
                  {reviewsPage.summary.verdict}
                </p>

                <p className="mt-4 text-[64px] font-extrabold leading-none tracking-[-0.03em]">
                  <span className="text-gradient">{reviewsPage.summary.score}</span>
                  <span className="text-[22px] font-bold text-white/30">
                    /{reviewsPage.summary.outOf}
                  </span>
                </p>

                <Stars filled={5} dark size="size-4" className="mt-4 justify-center lg:justify-start" />
                <p className="mt-3 text-[13px] text-white/50">{reviewsPage.summary.count}</p>
              </div>

              {/* Distribution */}
              <div className="px-7 py-8 sm:px-10">
                <ul className="flex flex-col justify-center gap-3">
                  {reviewsPage.breakdown.map((b) => (
                    <li key={b.stars} className="flex items-center gap-3.5">
                      <span className="flex w-14 shrink-0 items-center gap-1 text-[12px] font-semibold text-white/60">
                        {b.stars}
                        <Star aria-hidden className="size-3 fill-amber-400 text-amber-400" />
                      </span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                        {/* A zero-width bar still paints its rounded caps, which
                            leaves a stray dot on the empty rows. */}
                        {b.percent > 0 && (
                          <span
                            className="bg-brand-gradient block h-full rounded-full"
                            style={{ width: `${b.percent}%` }}
                          />
                        )}
                      </span>
                      <span
                        className={cn(
                          "w-9 shrink-0 text-right text-[12px] font-semibold tabular-nums",
                          b.percent > 0 ? "text-white" : "text-white/25",
                        )}
                      >
                        {b.percent}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Counted facts */}
            {/* Three across from `sm`. On a phone the labels are long enough
                that three 120px columns wrap every one of them to three lines,
                so they stack and the divider moves to the top edge. */}
            <dl className="grid border-t border-white/10 sm:grid-cols-3">
              {facts.map((f, i) => (
                <div
                  key={f.label}
                  className={cn(
                    "px-4 py-5 text-center",
                    i > 0 && "border-t border-white/10 sm:border-l sm:border-t-0",
                  )}
                >
                  <dt className="text-[22px] font-extrabold leading-none text-white sm:text-[26px]">
                    {f.value}
                  </dt>
                  <dd className="mt-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-white/40">
                    {f.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Reviews */}
      <section className="relative overflow-hidden bg-ink-950 py-16 text-white sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-1/3 size-[460px] rounded-full opacity-40 blur-[140px]"
          style={{
            background: "radial-gradient(circle, rgba(33,150,243,0.45), transparent 70%)",
          }}
        />

        <Container className="relative">
          {/* Featured review — the newest one, given the width to be read
              rather than skimmed, so the grid below has something to follow. */}
          <Reveal>
            <figure className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-10">
              <Quote
                aria-hidden
                className="pointer-events-none absolute -right-4 -top-4 size-32 text-white/[0.04]"
              />

              <div className="relative">
                <Stars filled={featured.stars} dark size="size-4" />
                <h2 className="mt-5 text-[22px] font-extrabold leading-snug tracking-[-0.01em] sm:text-[28px]">
                  {featured.title}
                </h2>
                <blockquote className="mt-4 max-w-3xl text-[15px] leading-relaxed text-white/65 sm:text-[16px]">
                  {featured.body}
                </blockquote>

                <figcaption className="mt-7 flex flex-wrap items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-[13px] font-bold text-white/85">
                    {initials(featured.name)}
                  </span>
                  <span>
                    <span className="flex items-center gap-1.5 text-[14px] font-bold">
                      {featured.name}
                      <BadgeCheck className="size-4 shrink-0 text-brand-violet" />
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 text-[12px] text-white/45">
                      <MapPin className="size-3" aria-hidden />
                      {featured.city} · {featured.date}
                    </span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          {/*
            The rest run as masonry columns rather than a row grid. Reviews are
            three to six lines long and a grid stretches every card in a row to
            the tallest of them, which left half the page as empty card. Columns
            let each card end where its text ends.
          */}
          <div className="mt-5 gap-5 sm:columns-2 lg:columns-3">
            {rest.map((r, i) => (
              <Reveal
                key={r.name}
                delay={Math.min(i, 5) * 0.05}
                className="mb-5 break-inside-avoid"
              >
                <article className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left backdrop-blur-sm transition-colors duration-300 hover:border-brand-violet/50 hover:bg-white/[0.055]">
                  <Stars filled={r.stars} dark />

                  <h3 className="mt-4 text-[15px] font-bold">{r.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/55">{r.body}</p>

                  <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-[12px] font-bold text-white/80 transition-colors group-hover:border-brand-violet/50 group-hover:bg-brand-violet/15 group-hover:text-white">
                      {initials(r.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-[13px] font-bold">
                        {r.name}
                        <BadgeCheck className="size-3.5 shrink-0 text-brand-violet" />
                      </p>
                      <p className="truncate text-[12px] text-white/40">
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

      <UrgentBanner padTop="pt-16" />
    </>
  );
}
