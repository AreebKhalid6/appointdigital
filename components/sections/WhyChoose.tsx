import { CircleCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * The case for hiring us, in the dark treatment every service page shares.
 *
 * Pages that ship a second render hand it in as `art` and get the design's
 * three-column split — proof points, artwork, figures. Pages without one fall
 * back to two columns and give the figures a wider tile each, so the band
 * still carries its side of the page rather than looking half-built.
 */
type Content = {
  title: string;
  accent: string;
  body?: string;
  points: readonly string[];
  stats: readonly { icon?: string; value: string; label: string }[];
};

export function WhyChoose({ content, art }: { content: Content; art?: React.ReactNode }) {
  return (
    <section className="relative py-16 sm:py-20">
      <Container>
        <div
          className={cn(
            "grid items-center gap-10 lg:gap-8",
            art ? "lg:grid-cols-[0.9fr_1.15fr_0.72fr]" : "lg:grid-cols-[1fr_0.95fr] lg:gap-14",
          )}
        >
          <Reveal>
            <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[34px]">
              {content.title} <span className="text-gradient-magenta">{content.accent}</span>
            </h2>

            {content.body && (
              <p className="mx-auto mt-4 max-w-md text-[14.5px] leading-relaxed text-white/55 lg:mx-0">
                {content.body}
              </p>
            )}

            <ul className="mt-7 space-y-3.5">
              {content.points.map((p) => (
                <li
                  key={p}
                  className="flex items-start justify-center gap-3 text-[13.5px] leading-snug text-white/75 lg:justify-start"
                >
                  <CircleCheck
                    className="mt-px size-[18px] shrink-0 text-[#a78bfa]"
                    strokeWidth={2}
                  />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          {art && <Reveal delay={0.08}>{art}</Reveal>}

          <Reveal delay={art ? 0.16 : 0.08}>
            <dl
              className={cn(
                "grid rounded-[22px] border border-white/[0.09] bg-[#08081a] p-6",
                art ? "gap-6" : "gap-6 sm:grid-cols-2 sm:p-7",
              )}
            >
              {content.stats.map((s) => (
                <div key={s.label} className="flex items-center gap-3.5">
                  {s.icon && (
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand-violet/40 bg-brand-violet/10 text-[#c084fc]">
                      <Icon name={s.icon} className="size-5" strokeWidth={1.8} />
                    </span>
                  )}
                  <div className="text-left">
                    <dt className="text-[22px] font-extrabold leading-none text-white">
                      {s.value}
                    </dt>
                    <dd className="mt-1.5 text-[11.5px] leading-tight text-white/50">{s.label}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
