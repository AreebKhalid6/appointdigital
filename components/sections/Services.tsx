import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, tints } from "@/components/ui/Icon";
import { services } from "@/lib/site";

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
          />
          <Button href={services.cta.href} variant="outline" arrow className="shrink-0">
            {services.cta.label}
          </Button>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {services.items.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <article className="card-light group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-violet/30 hover:shadow-[0_20px_50px_-24px_rgba(124,58,237,0.45)]">
                <div className="flex items-center justify-center lg:justify-between">
                  <span
                    className={`grid size-11 place-items-center rounded-xl ${tints[s.tint]}`}
                  >
                    <Icon name={s.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <ArrowRight className="hidden size-4 -translate-x-1 text-brand-violet opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 lg:block" />
                </div>

                <h3 className="mt-5 text-[15px] font-bold leading-snug text-slate-heading">
                  {s.title}
                </h3>

                <ul className="mt-4 flex-1 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start justify-center gap-2 text-[12.5px] text-slate-body lg:justify-start">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand-violet" strokeWidth={3} />
                      {p}
                    </li>
                  ))}
                </ul>

                <Link
                  href={s.href}
                  className="mt-5 inline-flex items-center justify-center gap-1.5 text-[12.5px] font-bold text-slate-heading transition-colors hover:text-brand-violet lg:justify-start"
                >
                  Learn More
                  <ArrowRight className="size-3.5 text-brand-magenta" strokeWidth={2.5} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
