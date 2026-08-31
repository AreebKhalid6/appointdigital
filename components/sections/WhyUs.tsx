import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { why } from "@/lib/site";

export function WhyUs() {
  return (
    <section id="why" className="bg-mist-50 pb-16 pt-14 sm:pb-20 sm:pt-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr_0.85fr] lg:gap-6">
          {/* Copy */}
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand-violet">
              {why.eyebrow}
            </p>
            <h2 className="text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-slate-heading sm:text-[32px]">
              {why.titleTop}
              <br />
              {why.titleBottomBefore}
              <span className="text-gradient">{why.titleBottomGradient}</span>
              {why.titleBottomAfter}
            </h2>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-slate-body">
              {why.body}
            </p>
            <Button href={why.cta.href} arrow className="mt-7">
              {why.cta.label}
            </Button>
          </div>

          {/* Pillars — 2x2 */}
          <div className="grid gap-4 sm:grid-cols-2">
            {why.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <article className="card-light h-full rounded-2xl p-5 transition-shadow hover:shadow-[0_18px_44px_-24px_rgba(16,16,48,0.28)]">
                  <span className="mx-auto grid size-10 place-items-center rounded-xl bg-violet-100 text-brand-violet lg:mx-0">
                    <Icon name={p.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold text-slate-heading">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-slate-body">
                    {p.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Metrics panel */}
          <Reveal delay={0.15}>
            <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl bg-ink-900 p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand-violet/25 blur-3xl"
              />
              <dl className="relative grid grid-cols-2 gap-x-4 gap-y-8">
                {why.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="text-[22px] font-extrabold leading-none text-white">
                      {m.value}
                    </dt>
                    <dd className="mt-2 text-[11px] leading-tight text-white/45">
                      {m.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
