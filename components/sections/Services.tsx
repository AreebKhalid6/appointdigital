import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site";

/**
 * What we do.
 *
 * Cards, but the artwork leads them. Earlier passes put a stock line icon at
 * the top of six near-identical boxes; there is a full render for every
 * service sitting in public/images and it does the job an icon was failing to
 * do. The image is the top two-thirds of the card and the copy sits under it,
 * so the grid reads as six pieces of work rather than six list items.
 *
 * Server component: nothing here needs state, and the whole card is one link.
 */
export function Services() {
  return (
    <section id="services" className="bg-mist-50 py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={services.eyebrow}
            title={services.title}
            gradient={services.titleGradient}
            body={services.body}
            className="md:max-w-2xl"
          />
          <Button href={services.cta.href} variant="outline" arrow className="shrink-0">
            {services.cta.label}
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i, 5) * 0.06}>
              <Link
                href={s.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-violet/30 hover:shadow-[0_28px_60px_-32px_rgba(16,16,48,0.45)]"
              >
                {/* Artwork. The renders are dark, so the panel keeps its own ink
                    ground and the card's white starts below it. */}
                <div className="relative aspect-[16/11] overflow-hidden bg-ink-950">
                  <Image
                    src={s.image}
                    alt={`${s.title} — Appoint Digital`}
                    fill
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />

                  {/* Index, top-left. The order is the one the services run in
                      everywhere else on the site. */}
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 text-[11px] font-bold tabular-nums text-white/80 backdrop-blur-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/15 bg-ink-950/60 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-transparent group-hover:bg-white group-hover:text-ink-950">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[17px] font-bold leading-snug text-slate-heading">
                    {s.title}
                  </h3>

                  {/* Tags rather than a tick list — four capabilities on two
                      lines instead of four, and they read as scope rather than
                      as promises. `mt-auto` pins them to the base so cards with
                      a one-line title still line up with cards with two. */}
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="rounded-full bg-mist-100 px-2.5 py-1 text-[12px] font-medium text-slate-body transition-colors duration-300 group-hover:bg-violet-50 group-hover:text-brand-violet"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
