import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { servicesShowcase } from "@/lib/pages";

const { whatWeDo, cards } = servicesShowcase;

/**
 * "What We Do" — the six services on the services page.
 *
 * The card is the shared ServiceCard, the same one the home page rail uses, in
 * its dark variant. These were two hand-written cards from two datasets before:
 * the same six services rendered twice in unrelated designs, so moving between
 * the two pages felt like moving between two sites.
 */
export function ServiceGrid() {
  return (
    <section className="relative py-16 sm:py-20">
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[40px]">
            {whatWeDo.title} <span className="text-[#a855f7]">{whatWeDo.accent}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-white/55">
            {whatWeDo.body}
          </p>
        </div>

        <div className="mt-14 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.slug} delay={Math.min(i, 5) * 0.06} className="h-full">
              <ServiceCard
                service={{
                  href: `/services/${c.slug}`,
                  icon: c.icon,
                  title: c.name,
                  body: c.body,
                  points: c.points,
                }}
                index={i}
                dark
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
