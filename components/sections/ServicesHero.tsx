import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MascotOrbit } from "@/components/ui/MascotOrbit";
import { servicesShowcase } from "@/lib/pages";

const { hero } = servicesShowcase;

/**
 * The services hero from the design: plain magenta eyebrow (no pill), a
 * two-line headline whose second half carries the pink→blue gradient, and the
 * same pair of CTAs every service page below it opens with.
 */
export function ServicesHero() {
  return (
    // Background and ambient light belong to the page, not to this section.
    <section className="relative pt-[72px]">
      <Container className="relative">
        <div className="grid items-center gap-8 py-12 lg:grid-cols-[1fr_1fr] lg:py-16">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center justify-center gap-1.5 text-[12px] text-white/40 lg:justify-start">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li className="text-white/70">Services</li>
              </ol>
            </nav>

            <p className="mt-8 text-[13px] font-bold uppercase tracking-[0.2em] text-brand-magenta">
              {hero.eyebrow}
            </p>

            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-[46px]">
              <span className="block">{hero.titleLine1}</span>
              <span className="block">
                {hero.titleLead}{" "}
                <span className="text-gradient-magenta">{hero.titleGradient}</span>
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-[26.5rem] text-[15px] leading-relaxed text-white/55 lg:mx-0">
              {hero.body}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Button href={hero.primaryCta.href} size="lg" arrow>
                {hero.primaryCta.label}
              </Button>
              <Button href="/our-work" size="lg" variant="outline-dark" arrow>
                See Our Projects
              </Button>
            </div>
          </div>

          <MascotOrbit className="lg:max-w-[38rem] xl:max-w-[42rem]" />
        </div>
      </Container>

    </section>
  );
}
