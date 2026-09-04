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
}: {
  children: React.ReactNode;
  className?: string;
  /** Tightened where the band above is already light and would double up. */
  padTop?: string;
}) {
  return (
    <section className={cn("bg-mist-50 pb-16 sm:pb-24", padTop, className)}>
      <Container>
        <div className="bg-brand-gradient relative overflow-hidden rounded-[28px] px-6 py-10 sm:px-12 sm:py-14">
          {/* Clipped to the card so it cannot bleed past the corners. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-white/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -right-20 size-80 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative">{children}</div>
        </div>
      </Container>
    </section>
  );
}
