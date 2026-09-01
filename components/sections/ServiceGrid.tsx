import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, accents } from "@/components/ui/Icon";
import { servicesShowcase } from "@/lib/pages";

const { whatWeDo, cards } = servicesShowcase;

/**
 * "What We Do" — the six services as dark cards, each lit by its own accent.
 * The bloom behind the icon is what stops six near-black tiles reading as a
 * flat grid; it brightens on hover so the whole card responds, not just the
 * link at the bottom.
 */
export function ServiceGrid() {
  return (
    <section className="relative py-16 sm:py-20">
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]">
            {whatWeDo.title} <span className="text-[#a855f7]">{whatWeDo.accent}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[14.5px] leading-relaxed text-white/55">
            {whatWeDo.body}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => {
            const a = accents[c.accent];
            return (
              <Reveal key={c.slug} delay={i * 0.06}>
                <Link
                  href={`/services/${c.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#08081a] p-7 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -left-12 -top-16 size-64 rounded-full opacity-80 blur-[52px] transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle, ${a.glow}, transparent 70%)` }}
                  />

                  <span
                    className={`relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${a.grad} ${a.shadow}`}
                  >
                    <Icon name={c.icon} className="size-7 text-white" strokeWidth={1.7} />
                  </span>

                  <h3 className="relative mt-6 text-[19px] font-bold leading-snug text-white">
                    {c.name}
                  </h3>
                  <p className="relative mt-3 text-[13.5px] leading-relaxed text-white/50">
                    {c.body}
                  </p>

                  <ul className="relative mt-5 flex-1 space-y-2.5">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-[13px] text-white/70">
                        <CircleCheck className={`size-4 shrink-0 ${a.text}`} strokeWidth={2} />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <span
                    className={`relative mt-7 inline-flex items-center gap-2 text-[13.5px] font-bold ${a.text} transition-all group-hover:gap-3.5`}
                  >
                    Learn More
                    <ArrowRight className="size-4" strokeWidth={2.5} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
