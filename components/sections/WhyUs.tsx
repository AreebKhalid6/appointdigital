import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { why } from "@/lib/site";

/**
 * Why choose Appoint Digital.
 *
 * Was three unequal columns holding three unrelated things — copy, a 2x2 of
 * pillars, and a dark metrics panel. The panel stretched to match the pillars
 * beside it, so half of it was empty, and the headline was squeezed into a
 * 0.9fr column that broke it across four lines.
 *
 * Two things now: the argument and its pillars on one row, and the numbers
 * that back it as a band of their own underneath, where they get the width to
 * be read as evidence rather than as filler in a leftover column.
 */
export function WhyUs() {
  return (
    <section id="why" className="bg-mist-50 pb-16 pt-14 sm:pb-20 sm:pt-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          {/* Argument */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-mist-200 bg-white px-3.5 py-1.5 text-[12px] font-bold text-brand-violet">
              <span aria-hidden className="size-1.5 rounded-full bg-brand-violet" />
              {why.eyebrow}
            </p>

            <h2 className="mt-5 text-[30px] font-extrabold leading-[1.12] tracking-[-0.025em] text-slate-heading sm:text-[38px]">
              {why.titleTop}
              <br />
              {why.titleBottomBefore}
              <span className="text-gradient">{why.titleBottomGradient}</span>
              {why.titleBottomAfter}
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-slate-body">
              {why.body}
            </p>

            <Button href={why.cta.href} arrow className="mt-8">
              {why.cta.label}
            </Button>
          </div>

          {/* Pillars */}
          <div className="grid gap-4 sm:grid-cols-2">
            {why.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-mist-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-violet/30 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.3)]">
                  <span className="grid size-11 place-items-center rounded-2xl bg-violet-50 text-brand-violet transition-transform duration-300 group-hover:scale-110">
                    <Icon name={p.icon} className="size-5" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-5 text-[16px] font-bold text-slate-heading">{p.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-body">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/*
          The numbers, full width. Dividers hang off each cell's left edge and
          are suppressed at the start of every row, so none dangles at the
          panel's edge.
        */}
        <Reveal delay={0.1}>
          <div className="relative mt-6 overflow-hidden rounded-3xl bg-ink-950 px-4 py-8 text-white sm:px-8 sm:py-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full opacity-60 blur-[110px]"
              style={{
                background: "radial-gradient(circle, rgba(124,58,237,0.55), transparent 70%)",
              }}
            />

            <dl className="relative grid grid-cols-2 gap-y-8 lg:grid-cols-4">
              {why.metrics.map((m, i) => (
                <div
                  key={m.label}
                  className={`border-white/10 px-4 text-center ${
                    i % 2 === 0 ? "border-l-0" : "border-l"
                  } ${i % 4 === 0 ? "lg:border-l-0" : "lg:border-l"}`}
                >
                  <dt className="text-[28px] font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[34px]">
                    {m.value}
                  </dt>
                  <dd className="mx-auto mt-2.5 max-w-[18ch] text-[11px] font-semibold uppercase leading-tight tracking-[0.13em] text-white/45">
                    {m.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
