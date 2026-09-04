import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, accents } from "@/components/ui/Icon";
import { TechLogo } from "@/components/ui/TechLogos";
import { webDesignPage } from "@/lib/pages";
import { cn } from "@/lib/utils";

type OfferCard = {
  icon: string;
  accent: string;
  title: string;
  body: string;
  /** A brand mark from TechLogos, used instead of `icon` where one exists. */
  logo?: string;
};

type Offer = {
  title: string;
  accent: string;
  /** Words after the accent, for headings that colour a phrase mid-sentence. */
  trail?: string;
  /** Optional: some designs run this heading with no supporting line. */
  body?: string;
  cards: readonly OfferCard[];
};

/**
 * What a service covers.
 *
 * Six cards used to run on one row at desktop, which gave each of them about
 * 180px: every title broke mid-phrase and the copy underneath ran to five very
 * short lines. Three across now, so a card is wide enough for its own title.
 *
 * The index in the corner is the same device the service cards use, which is
 * what ties the two together — these are the parts of the service whose card
 * the visitor just clicked.
 *
 * Shared by the website-design, ecommerce, branding and mobile-app pages,
 * which run the same grid under different headings.
 */
export function WhatWeOffer({
  offer = webDesignPage.offer,
  variant = "tile",
  light = false,
}: {
  offer?: Offer;
  /**
   * `tile` fills the mark's square with its accent; `outline` rings it and
   * tints the mark instead, which is how the mobile-app design draws cards
   * carrying platform logos.
   */
  variant?: "tile" | "outline";
  /**
   * Puts the band on the light ground. The service pages are ink end to end,
   * and the sections carrying no artwork are the ones that can take a lighter
   * surface without losing anything — this is one of them.
   */
  light?: boolean;
}) {
  const outline = variant === "outline";
  return (
    <section className={cn("relative py-16 sm:py-20", light && "bg-mist-50")}>
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className={cn(
              "text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]",
              light && "text-slate-heading",
            )}
          >
            {offer.title}
            {offer.accent && (
              <span className={light ? "text-brand-violet" : "text-[#a855f7]"}>
                {" "}
                {offer.accent}
              </span>
            )}
            {offer.trail ? ` ${offer.trail}` : ""}
          </h2>
          {offer.body && (
            <p
              className={cn(
                "mx-auto mt-4 max-w-lg text-[15px] leading-relaxed",
                light ? "text-slate-body" : "text-white/55",
              )}
            >
              {offer.body}
            </p>
          )}
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offer.cards.map((c, i) => {
            const a = accents[c.accent];
            return (
              <Reveal key={c.title} delay={i * 0.05}>
                <article
                  className={cn(
                    "group relative h-full overflow-hidden rounded-2xl border p-6 text-left sm:p-7 transition-all duration-300 hover:-translate-y-1.5",
                    light
                      ? "border-mist-200 bg-white shadow-[0_1px_2px_rgba(16,16,48,0.04)] hover:border-brand-violet/30 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.3)]"
                      : "border-white/[0.08] bg-[#08081a] hover:border-white/20",
                  )}
                >
                  {/* The bloom is a dark-surface device — on white it reads as
                      a stain rather than light, so the light card goes without. */}
                  {!light && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -left-8 -top-12 size-44 rounded-full opacity-70 blur-[45px] transition-opacity duration-500 group-hover:opacity-100"
                      style={{ background: `radial-gradient(circle, ${a.glow}, transparent 70%)` }}
                    />
                  )}

                  <div className="relative flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "grid size-12 place-items-center rounded-2xl",
                      light
                        ? "border border-mist-200 bg-mist-50"
                        : outline
                          ? "border border-white/15 bg-white/[0.04]"
                          : `bg-gradient-to-br ${a.grad} ${a.shadow}`,
                    )}
                  >
                    {c.logo ? (
                      <TechLogo name={c.logo} className="block size-6" />
                    ) : (
                      <Icon
                        name={c.icon}
                        className={cn("size-6", light || outline ? a.text : "text-white")}
                        strokeWidth={1.7}
                      />
                    )}
                  </span>

                  <span
                    className={cn(
                      "text-[12px] font-semibold tabular-nums",
                      light ? "text-slate-body/45" : "text-white/35",
                    )}
                  >
                    ({String(i + 1).padStart(2, "0")})
                  </span>
                  </div>

                  <h3
                    className={cn(
                      "relative mt-6 text-[17px] font-bold leading-snug",
                      light ? "text-slate-heading" : "text-white",
                    )}
                  >
                    {c.title}
                  </h3>
                  <p
                    className={cn(
                      "relative mt-2.5 text-[13px] leading-relaxed",
                      light ? "text-slate-body" : "text-white/50",
                    )}
                  >
                    {c.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
