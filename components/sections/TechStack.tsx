import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TechLogo } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";
import { webDesignPage } from "@/lib/pages";

type Tech = {
  title: string;
  accent: string;
  /** Words after the accent, for headings that colour a phrase mid-sentence. */
  trail?: string;
  /** Optional: some designs run this heading with no supporting line. */
  body?: string;
  items: readonly { logo: string; label: string; tint: string }[];
};

/**
 * The stack rail. Each pill lights up in its own brand colour on hover.
 * Shared by the website-design and ecommerce pages.
 */
export function TechStack({
  tech = webDesignPage.tech,
  light = false,
}: {
  tech?: Tech;
  /** Puts the band on the light ground — see WhatWeOffer for why. */
  light?: boolean;
}) {
  return (
    <section className={cn("relative py-16 sm:py-20", light && "bg-mist-50")}>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className={cn(
              "text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]",
              light && "text-slate-heading",
            )}
          >
            {tech.title}
            {tech.accent && <span className={light ? "text-brand-violet" : "text-[#a855f7]"}> {tech.accent}</span>}
            {tech.trail ? ` ${tech.trail}` : ""}
          </h2>
          {tech.body && (
            <p
              className={cn(
                "mx-auto mt-4 max-w-lg text-[15px] leading-relaxed",
                light ? "text-slate-body" : "text-white/55",
              )}
            >
              {tech.body}
            </p>
          )}
        </div>

        {/*
          A centred wrap, not a grid. On a grid a list that does not divide by
          the column count leaves its last row hard against the left edge; here
          every row centres, including a short one. The minimum width keeps the
          pills even without truncating the longer platform names.
        */}
        <ul className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3 sm:gap-4">
          {tech.items.map((t, i) => (
            <li key={t.label} style={{ "--tint": t.tint } as React.CSSProperties}>
              <Reveal
                delay={i * 0.05}
                /* The pill borrows the framework's own colour on hover. */
                className={cn(
                  "flex h-full min-w-[9.5rem] items-center justify-center gap-3 rounded-2xl border px-4 py-3.5 transition-all duration-300 hover:-translate-y-1 sm:min-w-[10.5rem]",
                  "border-[color-mix(in_oklab,var(--tint)_26%,transparent)] hover:border-[color-mix(in_oklab,var(--tint)_75%,transparent)]",
                  light
                    ? // A glow around a pill only reads on ink; on the light band
                      // the pill takes a shadow and a wash of its own colour.
                      "bg-white hover:bg-[color-mix(in_oklab,var(--tint)_6%,white)] hover:shadow-[0_14px_34px_-18px_var(--tint)]"
                    : "bg-[#08081a] hover:shadow-[0_0_26px_-8px_var(--tint)]",
                )}
              >
                <TechLogo name={t.logo} className="block size-6 shrink-0" />
                <span
                  className={cn(
                    "whitespace-nowrap text-[14px] font-semibold",
                    light ? "text-slate-heading" : "text-white/85",
                  )}
                >
                  {t.label}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
