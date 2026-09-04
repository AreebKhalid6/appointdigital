import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, accents } from "@/components/ui/Icon";
import { servicesShowcase } from "@/lib/pages";
import { cn } from "@/lib/utils";

type Step = { n: string; icon: string; accent: string; title: string; body: string };

/**
 * The five delivery stages as one connected run. The dashed rule is a single
 * element spanning the row behind the discs rather than five per-step
 * segments: the discs are opaque, so they mask it into the gaps the design
 * shows, and it can never fall out of step with the column widths.
 *
 * Shared by the services page and the website-design page, which run the same
 * strip under different headings.
 */
export function HowWeWork({
  heading = servicesShowcase.howWeWork,
  steps = servicesShowcase.steps,
  variant = "solid",
  light = false,
}: {
  heading?: { title: string; accent: string; body?: string; trail?: string };
  steps?: readonly Step[];
  /**
   * `solid` fills each disc with its accent and sets the number above it;
   * `outline` rings the disc instead and drops the number below, which is how
   * the ecommerce design draws the same strip.
   */
  variant?: "solid" | "outline";
  /** Puts the band on the light ground — see WhatWeOffer for why. */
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
            {heading.title}
            {heading.accent && <span className={light ? "text-brand-violet" : "text-[#a855f7]"}> {heading.accent}</span>}
            {heading.trail ? ` ${heading.trail}` : ""}
          </h2>
          {heading.body && (
            <p
              className={cn(
                "mx-auto mt-4 max-w-md text-[15px] leading-relaxed",
                light ? "text-slate-body" : "text-white/55",
              )}
            >
              {heading.body}
            </p>
          )}
        </div>

        {/*
          The column count and the rule's inset both follow the number of
          steps, so a five- and a six-step run each come out evenly spaced.
          They go through custom properties because Tailwind cannot build a
          class name from a runtime value.
        */}
        <ol
          className="relative mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))] lg:gap-4"
          style={
            {
              "--steps": steps.length,
              "--edge": `${100 / (2 * steps.length)}%`,
            } as React.CSSProperties
          }
        >
          {/*
            Runs disc-centre to disc-centre: with five equal columns those sit
            at 10% and 90% of the row. `top` is the number badge (2.25rem) plus
            its gap (1rem) plus half a disc (3.25rem).
          */}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute hidden border-t border-dashed lg:left-[var(--edge)] lg:right-[var(--edge)] lg:block",
              outline ? "top-[3.25rem]" : "top-[6.5rem]",
              light ? "border-mist-300" : outline ? "border-brand-violet/45" : "border-white/20",
            )}
          />

          {steps.map((s, i) => {
            const a = accents[s.accent];
            return (
              <li key={s.n} className="relative z-10">
                <Reveal delay={i * 0.08} className="flex flex-col items-center text-center">
                  {!outline && (
                    <span
                      className={cn(
                        "grid size-9 place-items-center rounded-full border text-[12px] font-bold",
                        light
                          ? "border-mist-200 bg-white text-slate-body"
                          : "border-white/20 bg-ink-950 text-white/70",
                      )}
                    >
                      {s.n}
                    </span>
                  )}

                  <span className={cn("relative block", !outline && "mt-4")}>
                    {/* The bloom only works behind a disc on ink. On the light
                        band it is a smudge, so the disc carries a soft ring of
                        its own accent instead. */}
                    {!light && (
                      <span
                        aria-hidden
                        className="absolute -inset-2 rounded-full blur-[30px]"
                        style={{ background: a.glow }}
                      />
                    )}
                    <span
                      className={cn(
                        "relative grid size-[6.5rem] place-items-center rounded-full transition-transform duration-300",
                        light
                          ? "border border-mist-200 bg-white shadow-[0_10px_40px_-18px_rgba(16,16,48,0.35)]"
                          : outline
                            ? "border-2 border-brand-violet bg-ink-950 shadow-[0_0_30px_-4px_rgba(124,58,237,0.95)]"
                            : `bg-gradient-to-br ${a.grad}`,
                      )}
                    >
                      <Icon
                        name={s.icon}
                        className={cn("size-10", light ? a.text : "text-white")}
                        strokeWidth={1.5}
                      />
                    </span>
                  </span>

                  {outline && (
                    <span
                      className={cn(
                        "mt-4 text-[14px] font-bold",
                        light ? "text-brand-violet" : "text-[#c084fc]",
                      )}
                    >
                      {s.n}
                    </span>
                  )}

                  <h3
                    className={cn(
                      "text-[20px] font-bold",
                      light ? "text-slate-heading" : "text-white",
                      outline ? "mt-1.5" : "mt-5",
                    )}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={cn(
                      "mx-auto mt-2 max-w-[15rem] text-[13px] leading-relaxed",
                      light ? "text-slate-body" : "text-white/50",
                    )}
                  >
                    {s.body}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
