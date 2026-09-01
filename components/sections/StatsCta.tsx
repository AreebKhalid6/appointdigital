import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { softwarePage } from "@/lib/pages";
import { cn } from "@/lib/utils";

type Copy = {
  title: string;
  /** Coloured words after the title, where a design splits the line. */
  accent?: string;
  titleLine2?: string;
  body: string;
  button: { label: string; href: string };
  stats: readonly { icon: string; value: string; label: string }[];
};

/**
 * A band that closes on figures rather than a mascot: copy on the left, stat
 * tiles on the right. Shared by the custom-software and digital-marketing
 * pages, which run it under different headings.
 */
export function StatsCta({ cta = softwarePage.cta }: { cta?: Copy }) {
  return (
    <section className="pb-16 pt-8 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-r from-[#1a1348] via-[#150f3a] to-[#0d0a24] px-6 py-10 sm:px-10 sm:py-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-10 top-0 size-[460px] rounded-full opacity-70 blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(168,85,247,0.5), rgba(99,102,241,0.2) 55%, transparent 72%)",
            }}
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <h2 className="text-[26px] font-extrabold leading-tight text-white sm:text-[34px]">
                {cta.title}
                {cta.accent && <span className="text-gradient-magenta"> {cta.accent}</span>}
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-white/60 lg:mx-0">
                {cta.body}
              </p>
              <div className="mt-8 flex justify-center lg:justify-start">
                <Button href={cta.button.href} size="lg" arrow>
                  {cta.button.label}
                </Button>
              </div>
            </div>

            <dl className={cn("grid gap-4 sm:grid-cols-2", cta.stats.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3")}>
              {cta.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.06}>
                  <div className="h-full rounded-[18px] border border-brand-violet/35 bg-white/[0.03] p-5 text-center transition-colors duration-300 hover:border-brand-violet/70">
                    <span className="mx-auto grid size-10 place-items-center rounded-xl border border-white/12 bg-white/[0.05] text-[#c084fc]">
                      <Icon name={s.icon} className="size-5" strokeWidth={1.8} />
                    </span>
                    <dt className="mt-4 text-[26px] font-extrabold leading-none text-white">
                      {s.value}
                    </dt>
                    <dd className="mt-2 text-[11.5px] leading-tight text-white/50">{s.label}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
