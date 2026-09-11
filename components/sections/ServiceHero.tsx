import Link from "next/link";
import { ChevronRight, CircleCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/**
 * The opening band every service page shares.
 *
 * The six pages differ only in their copy, their proof points and their
 * artwork, so they hand those in rather than each keeping a copy of the
 * breadcrumb, the heading rhythm and the two CTAs — which is what let the old
 * per-page heroes drift apart.
 */

/**
 * One line of the headline. `plain` renders white, `accent` renders in the
 * brand gradient, and a line may carry either or both — which covers "Mobile
 * App / *Development*" as well as "That Drives *Real Results*".
 */
type TitleLine = { plain?: string; accent?: string };

/** A proof point. Without an icon it falls back to a check, as most pages use. */
type Highlight = { label: string; icon?: string };

export function ServiceHero({
  crumb,
  eyebrow = "OUR SERVICE",
  title,
  body,
  bodyWidth = "26rem",
  highlights,
  art,
}: {
  crumb: string;
  eyebrow?: string;
  title: TitleLine[];
  body: string;
  /** Where the body wraps, so each page's copy breaks where its design does. */
  bodyWidth?: string;
  highlights: Highlight[];
  art: React.ReactNode;
}) {
  return (
    <section className="relative pt-[72px]">
      <Container className="relative">
        <div className="grid items-center gap-8 py-12 lg:grid-cols-[1fr_1.05fr] lg:py-16">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center justify-center gap-1.5 text-[12px] text-white/40 lg:justify-start">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5 shrink-0" />
                </li>
                <li>
                  <Link href="/services" className="transition-colors hover:text-white">
                    Services
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5 shrink-0" />
                </li>
                <li className="text-white/70">{crumb}</li>
              </ol>
            </nav>

            <p className="mt-8 text-[13px] font-bold uppercase tracking-[0.2em] text-brand-magenta">
              {eyebrow}
            </p>

            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[46px]">
              {title.map((line, i) => (
                <span key={i} className="block">
                  {line.plain}
                  {line.plain && line.accent ? " " : ""}
                  {line.accent && <span className="text-gradient-magenta">{line.accent}</span>}
                </span>
              ))}
            </h1>

            <p
              className="mx-auto mt-5 text-[15px] leading-relaxed text-white/55 lg:mx-0"
              style={{ maxWidth: bodyWidth }}
            >
              {body}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Button href="/contact" size="lg" arrow>
                Get Free Consultation
              </Button>
              <Button href="/our-work" size="lg" variant="outline-dark" arrow>
                See Our Projects
              </Button>
            </div>

            <ul className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-3 lg:justify-start">
              {highlights.map((h) => (
                <li key={h.label} className="flex items-center gap-2 text-[14px] text-white/70">
                  {h.icon ? (
                    <Icon
                      name={h.icon}
                      className="size-[18px] shrink-0 text-[#a78bfa]"
                      strokeWidth={1.9}
                    />
                  ) : (
                    <CircleCheck className="size-4 shrink-0 text-[#a78bfa]" strokeWidth={2} />
                  )}
                  {h.label}
                </li>
              ))}
            </ul>
          </div>

          {art}
        </div>
      </Container>
    </section>
  );
}
