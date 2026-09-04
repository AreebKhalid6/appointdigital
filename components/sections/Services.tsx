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
 * Typography carries these cards. Earlier passes leaned on a stock line icon
 * and then on the service renders; the icons were generic and the renders were
 * a megabyte each doing a job the layout should be doing itself. There is no
 * graphic here at all — the index is the graphic.
 *
 * The numbers are not decoration: this is the order the services run in on the
 * services page, in the nav dropdown and in the footer.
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

        {/*
          One hairline grid rather than six bordered cards. The gaps are the
          negative margins on the cells, so the rules meet at the corners and
          the block reads as a single table of services — six separate boxes
          floating on the same ground is what made the old version busy.
        */}
        <div className="svc-grid mt-14 grid border-t border-mist-200 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i, 5) * 0.05} className="h-full">
              <Link
                href={s.href}
                className="group relative flex h-full flex-col px-0 py-8 transition-colors duration-300 sm:px-7 lg:px-8 lg:py-10"
              >
                {/* Wash that fades up behind the card on hover. Kept off the
                    border so the grid lines never shift. */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white to-white/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <span className="text-[46px] font-extrabold leading-none tracking-[-0.04em] tabular-nums text-mist-300 transition-colors duration-300 group-hover:text-brand-violet sm:text-[54px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-mist-200 text-slate-body transition-all duration-300 group-hover:border-transparent group-hover:bg-brand-violet group-hover:text-white">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>

                <h3 className="relative mt-7 text-[19px] font-bold leading-snug tracking-[-0.01em] text-slate-heading sm:text-[20px]">
                  {s.title}
                </h3>

                {/*
                  The capabilities read down rather than as pills. A row of
                  chips under a big number is two visual systems in one card;
                  a plain list lets the number and the title do the work.
                  `mt-auto` keeps the lists on a common baseline whatever the
                  title wraps to.
                */}
                <ul className="relative mt-auto flex flex-col gap-2 pt-7">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2.5 text-[13px] text-slate-body"
                    >
                      <span
                        aria-hidden
                        className="size-1 shrink-0 rounded-full bg-mist-300 transition-colors duration-300 group-hover:bg-brand-violet"
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
