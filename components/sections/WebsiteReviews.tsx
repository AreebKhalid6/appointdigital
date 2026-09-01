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
 * Client quotes in the dark treatment. Shared by the website-design and
 * digital-marketing pages, which run the same cards under different headings.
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
            <p className="mx-auto mt-4 max-w-lg text-[14.5px] leading-relaxed text-white/55">
              {reviews.body}
            </p>
          )}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.items.map((t, i) => (
            <Reveal key={t.name} delay={Math.min(i, 5) * 0.06}>
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#08081a] p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -left-10 -top-14 size-56 rounded-full opacity-60 blur-[50px] transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: "radial-gradient(circle, rgba(139,92,246,0.42), transparent 70%)",
                  }}
                />

                <Quote className="relative size-6 shrink-0 fill-[#a78bfa] text-[#a78bfa]" />

                <blockquote className="relative mt-4 flex-1 text-[13px] leading-relaxed text-white/60">
                  {t.quote}
                </blockquote>

                {reviews.stars && (
                  <div className="relative mt-4 flex gap-1" aria-label="Rated five out of five">
                    {Array.from({ length: 5 }).map((_, n) => (
                      <Star key={n} className="size-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                )}

                <figcaption className="relative mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-violet to-brand-blue text-[13px] font-bold text-white"
                    aria-hidden
                  >
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-[13.5px] font-bold text-white">{t.name}</span>
                    <span className="block text-[11.5px] text-white/45">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
