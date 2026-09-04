import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { webDesignPage } from "@/lib/pages";

type Reviews = {
  title: string;
  accent: string;
  /** Words after the accent, for headings that colour a phrase mid-sentence. */
  trail?: string;
  /** Optional: some designs run this heading with no supporting line. */
  body?: string;
  /** Whether each card carries a five-star row, as the marketing design does. */
  stars?: boolean;
  items: readonly { quote: string; name: string; role: string }[];
};

/**
 * Client quotes, in the dark treatment.
 *
 * The quote leads now instead of a decorative mark: it is set at reading size
 * with a watermark behind it, rather than at 13px under a violet glyph that
 * was the largest thing on the card. Stars sit with the attribution, where a
 * rating belongs — beside the person giving it.
 *
 * Shared by the website-design and digital-marketing pages, which run the same
 * cards under different headings.
 */
export function WebsiteReviews({ reviews = webDesignPage.reviews }: { reviews?: Reviews }) {
  return (
    <section className="relative py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]">
            {reviews.title} <span className="text-[#a855f7]">{reviews.accent}</span>
            {reviews.trail ? ` ${reviews.trail}` : ""}
          </h2>
          {reviews.body && (
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-white/55">
              {reviews.body}
            </p>
          )}
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.items.map((t, i) => (
            <Reveal key={t.name} delay={Math.min(i, 5) * 0.06} className="h-full">
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 text-left backdrop-blur-sm transition-colors duration-300 hover:border-brand-violet/50 hover:bg-white/[0.055]">
                {/* A watermark, not a bullet: it sits behind the words rather
                    than above them, so the quote is the first thing read. */}
                <Quote
                  aria-hidden
                  className="pointer-events-none absolute -right-3 -top-3 size-24 text-white/[0.05]"
                />

                <blockquote className="relative flex-1 text-[15px] leading-relaxed text-white/75">
                  {t.quote}
                </blockquote>

                <figcaption className="relative mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-[13px] font-bold text-white/85"
                    aria-hidden
                  >
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-bold text-white">{t.name}</span>
                    <span className="block truncate text-[12px] text-white/45">{t.role}</span>
                  </span>

                  {reviews.stars && (
                    <span className="flex shrink-0 gap-0.5" aria-label="Rated five out of five">
                      {Array.from({ length: 5 }).map((_, n) => (
                        <Star key={n} className="size-3 fill-amber-400 text-amber-400" />
                      ))}
                    </span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
