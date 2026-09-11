import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PackageGrid } from "./PackageGrid";
import { pricing } from "@/lib/site";

/**
 * Home-page pricing. Only the first three packages appear here — the full
 * range lives on /packages so the home page stays scannable.
 */
export function Pricing() {
  return (
    <section id="pricing" className="bg-mist-50 pb-16 pt-14 sm:pb-20 sm:pt-16">
      <Container>
        <SectionHeading
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          gradient={pricing.titleGradient}
        />

        <div className="mt-12">
          <PackageGrid plans={pricing.plans.slice(0, 3)} />
        </div>

        {/* Custom-quote strip */}
        <div className="bg-brand-gradient-soft mt-8 flex flex-col items-center gap-4 rounded-2xl px-6 py-6 text-center sm:flex-row sm:justify-center sm:text-left">
          <p className="text-[14px] font-medium text-slate-heading">{pricing.footnote}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/pricing" size="sm" variant="outline" className="shrink-0">
              See all packages
            </Button>
            <Button href={pricing.footnoteCta.href} size="sm" arrow className="shrink-0">
              {pricing.footnoteCta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
