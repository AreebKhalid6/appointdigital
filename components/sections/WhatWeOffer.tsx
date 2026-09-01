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
 * Six narrow cards on one row at desktop. Unlike the services grid these carry
 * no checklist or link — just the mark, the title and a line of copy — so they
 * stay legible at a sixth of the width.
 *
 * Shared by the website-design, ecommerce, branding and mobile-app pages,
 * which run the same grid under different headings.
 */
export function WhatWeOffer({
  offer = webDesignPage.offer,
  variant = "tile",
}: {
  offer?: Offer;
  /**
   * `tile` fills the mark's square with its accent; `outline` rings it and
   * tints the mark instead, which is how the mobile-app design draws cards
   * carrying platform logos.
   */
  variant?: "tile" | "outline";
}) {
  const outline = variant === "outline";
  return (
    <section className="relative py-16 sm:py-20">
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]">
            {offer.title}
            {offer.accent && <span className="text-[#a855f7]"> {offer.accent}</span>}
            {offer.trail ? ` ${offer.trail}` : ""}
          </h2>
          {offer.body && (
            <p className="mx-auto mt-4 max-w-lg text-[14.5px] leading-relaxed text-white/55">
              {offer.body}
            </p>
          )}
        </div>

        {/* The widest column count divides the list exactly, so the last row
            is never left with a gap beside it. */}
        <div
          className={cn(
            "mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
            offer.cards.length % 6 === 0 ? "xl:grid-cols-6" : "lg:grid-cols-5",
          )}
        >
          {offer.cards.map((c, i) => {
            const a = accents[c.accent];
            return (
              <Reveal key={c.title} delay={i * 0.05}>
                <article className="group relative h-full overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#08081a] p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -left-8 -top-12 size-44 rounded-full opacity-70 blur-[45px] transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle, ${a.glow}, transparent 70%)` }}
                  />

                  <span
                    className={cn(
                      "relative grid size-12 place-items-center rounded-xl",
                      outline
                        ? "border border-white/15 bg-white/[0.04]"
                        : `bg-gradient-to-br ${a.grad} ${a.shadow}`,
                    )}
                  >
                    {c.logo ? (
                      <TechLogo name={c.logo} className="block size-6" />
                    ) : (
                      <Icon
                        name={c.icon}
                        className={cn("size-6", outline ? a.text : "text-white")}
                        strokeWidth={1.7}
                      />
                    )}
                  </span>

                  <h3 className="relative mt-5 text-[16.5px] font-bold leading-snug text-white">
                    {c.title}
                  </h3>
                  <p className="relative mt-3 text-[12.5px] leading-relaxed text-white/50">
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
