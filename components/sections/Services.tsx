import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/lib/site";

/** Icon colour per service. The tiles are neutral; only the glyph carries the
 *  hue, which keeps six services distinguishable without six pastel blocks. */
const glyph: Record<string, string> = {
  violet: "text-violet-600",
  blue: "text-blue-600",
  emerald: "text-emerald-600",
  rose: "text-rose-500",
  purple: "text-purple-600",
  pink: "text-pink-500",
};

/**
 * What we do.
 *
 * This was six equal columns across the full width. At that size each card was
 * about 180px wide, so every title broke mid-phrase ("Website Design & /
 * Development"), the four-item checklists ran to different heights and left the
 * "Learn more" links on a ragged line, and the whole thing read as one squat
 * band of near-identical boxes.
 *
 * It is now an asymmetric split: the heading holds the left column and sticks
 * while the services scroll past it on the right, one to a row. A row can be as
 * wide as its title needs, the capability tags sit inline instead of stacking
 * into a column of ticks, and the eye gets a single strong left edge to run
 * down rather than six competing ones.
 */
export function Services() {
  return (
    <section id="services" className="bg-mist-50 py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          {/* Heading */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow={services.eyebrow}
              title={services.title}
              gradient={services.titleGradient}
              body={services.body}
            />
            <Button
              href={services.cta.href}
              variant="outline"
              arrow
              className="mt-8 w-full sm:w-auto"
            >
              {services.cta.label}
            </Button>
          </div>

          {/* Services */}
          <ul className="flex flex-col">
            {services.items.map((s, i) => (
              <Reveal key={s.title} delay={Math.min(i, 5) * 0.05}>
                <li>
                  <Link
                    href={s.href}
                    className="group relative flex flex-col items-center gap-4 border-t border-mist-200 py-7 text-center transition-colors duration-300 lg:flex-row lg:items-start lg:gap-6 lg:px-4 lg:text-left lg:hover:bg-white"
                  >
                    {/*
                      A hairline that grows from the left on hover, rather than a
                      background swap alone — it marks which row you are on
                      without the row moving.
                    */}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-[-1px] hidden h-px origin-left scale-x-0 bg-brand-violet transition-transform duration-500 group-hover:scale-x-100 lg:block"
                    />

                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-mist-200 bg-white transition-colors duration-300 group-hover:border-brand-violet/30">
                      <Icon
                        name={s.icon}
                        className={`size-[22px] ${glyph[s.tint] ?? "text-brand-violet"}`}
                        strokeWidth={1.9}
                      />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-[17px] font-bold leading-snug text-slate-heading">
                        {s.title}
                      </h3>

                      {/* Tags rather than a tick list: four capabilities sit on
                          one line here instead of four, and they stop reading
                          as promises the way ticks do. */}
                      <ul className="mt-3 flex flex-wrap justify-center gap-1.5 lg:justify-start">
                        {s.points.map((p) => (
                          <li
                            key={p}
                            className="rounded-full border border-mist-200 bg-white px-2.5 py-1 text-[12px] font-medium text-slate-body transition-colors duration-300 group-hover:border-mist-300"
                          >
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <span className="mt-1 hidden size-9 shrink-0 place-items-center rounded-full border border-mist-200 text-slate-body transition-all duration-300 group-hover:border-transparent group-hover:bg-brand-violet group-hover:text-white lg:grid">
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
