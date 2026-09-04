import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/**
 * The closing call to action's shell — the light band and the gradient card
 * inside it.
 *
 * Every page ended on a different one of these: the home page on a gradient
 * card, the service pages on a dark card with a mascot, everything else on an
 * ink card with a phone number. Three shells for one job, so the last thing a
 * visitor saw changed depending on how they got there.
 *
 * The shell is fixed; what goes in it is not. Each page still writes its own
 * copy and its own artwork.
 */
export function CtaShell({
  children,
  className,
  padTop = "pt-14 sm:pt-16",
  tone = "gradient",
}: {
  children: React.ReactNode;
  className?: string;
  /** Tightened where the band above is already light and would double up. */
  padTop?: string;
  /**
   * `ink` for the cards carrying the mascot render. That PNG is opaque with a
   * near-black ground and is screened onto the card, which only works when the
   * card is dark — on the gradient it washes out and the render's own square
   * starts to show. The band around it stays light either way, so the two
   * still read as the same component.
   */
  tone?: "gradient" | "ink";
}) {
  const ink = tone === "ink";
  return (
    <section className={cn("bg-mist-50 pb-16 sm:pb-24", padTop, className)}>
      <Container>
        {/*
          The card itself does not clip. The home page's mascot is positioned to
          rise past the card's top edge, and an `overflow-hidden` here beheads
          it — so the glows get their own clipped layer instead and the card
          stays open.
        */}
        <div
          className={cn(
            "relative rounded-[28px] px-6 py-10 sm:px-12 sm:py-14",
            ink
              ? "border border-white/[0.08] bg-gradient-to-br from-[#1a1348] via-[#140f38] to-[#0d0a24]"
              : "bg-brand-gradient",
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
          >
            <div
              className="absolute -left-24 -top-24 size-72 rounded-full blur-3xl"
              style={{
                background: ink ? "rgba(168,85,247,0.35)" : "rgba(255,255,255,0.15)",
              }}
            />
            <div
              className="absolute -bottom-28 -right-20 size-80 rounded-full blur-3xl"
              style={{
                background: ink ? "rgba(33,150,243,0.28)" : "rgba(255,255,255,0.10)",
              }}
            />
          </div>

          <div className="relative">{children}</div>
        </div>
      </Container>
    </section>
  );
}
