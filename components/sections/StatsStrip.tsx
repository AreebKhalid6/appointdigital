import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { servicesShowcase } from "@/lib/pages";

const { stats } = servicesShowcase;

/** The four-figure band between the process and the closing CTA. */
export function StatsStrip() {
  return (
    <section className="pb-6 pt-4">
      <Container>
        <dl className="grid gap-8 rounded-[24px] border border-white/[0.09] bg-gradient-to-r from-[#150a33] via-[#0b0a1e] to-[#150a33] px-6 py-9 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center justify-center gap-4 lg:px-4">
              <Icon
                name={s.icon}
                className="size-9 shrink-0 text-[#c084fc] drop-shadow-[0_0_12px_rgba(192,132,252,0.85)]"
                strokeWidth={1.5}
              />
              <div className="text-left">
                <dt className="text-[27px] font-extrabold leading-none text-white">{s.value}</dt>
                <dd className="mt-1.5 text-[12.5px] text-white/50">{s.label}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
