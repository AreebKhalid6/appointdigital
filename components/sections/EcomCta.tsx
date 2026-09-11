import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArtStage } from "@/components/ui/ArtStage";
import { Icon } from "@/components/ui/Icon";
import { ecommercePage } from "@/lib/pages";

const { cta } = ecommercePage;

// The orbit the render sweeps around him, plus the pool of light he stands in.
const RINGS = [
  { cx: 665, cy: 560, rx: 600, ry: 330, tilt: -8, dur: 13 },
  { cx: 660, cy: 962, rx: 560, ry: 62, dur: 9 },
];
const SPARKS = [
  { x: 195, y: 235, r: 5, dur: 3.6 },
  { x: 1120, y: 180, r: 4.5, dur: 4.4 },
  { x: 1235, y: 545, r: 4, dur: 3.2 },
  { x: 120, y: 640, r: 4.5, dur: 5 },
];

/**
 * The closing band. The mascot leads on the left, which is how the design has
 * it — the reverse of the other pages, so the two do not read as the same
 * block twice.
 */
export function EcomCta() {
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

          <div className="relative grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <ArtStage
              id="ecom-cta"
              src="/images/ecom-cta.png"
              alt=""
              w={1341}
              h={1173}
              rings={RINGS}
              sparks={SPARKS}
              mask="radial"
              floatSeconds={11}
              sizes="(min-width: 1024px) 26rem, 60vw"
              className="mx-auto max-w-[18rem] sm:max-w-[22rem] lg:max-w-none"
            />

            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-brand-magenta">
                {cta.eyebrow}
              </p>

              <h2 className="mt-4 text-[26px] font-extrabold leading-tight text-white sm:text-[34px]">
                <span className="block">{cta.title}</span>
                <span className="block">{cta.titleLine2}</span>
              </h2>

              <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <p className="mx-auto max-w-md text-[14px] leading-relaxed text-white/60 lg:mx-0">
                  {cta.body}
                </p>
                <div className="flex justify-center lg:justify-start">
                  <Button href={cta.button.href} size="lg" arrow className="shrink-0">
                    {cta.button.label}
                  </Button>
                </div>
              </div>

              <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 lg:justify-start">
                {cta.assurances.map((a) => (
                  <li key={a.label} className="flex items-center gap-2.5 text-[13px] text-white/70">
                    <Icon name={a.icon} className="size-4 shrink-0 text-[#c084fc]" strokeWidth={2} />
                    {a.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
