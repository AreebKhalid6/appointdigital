import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArtStage } from "@/components/ui/ArtStage";
import { servicesShowcase } from "@/lib/pages";

type Copy = {
  lead: string;
  accent: string;
  trail: string;
  body: string;
  button: { label: string; href: string };
};

/*
 * The default artwork: the CTA mascot render, with the orbit ring measured off
 * its own pixel grid so the travelling light rides the ring the render already
 * draws. Pages with their own render pass `art` instead.
 */
const DEFAULT_ART = {
  src: "/images/cta-mascot.png",
  w: 1376,
  h: 1143,
  rings: [{ cx: 690, cy: 786, rx: 552, ry: 236, tilt: -10, dur: 9 }],
  sparks: [
    { x: 205, y: 175, r: 5, dur: 3.4 },
    { x: 1195, y: 215, r: 4, dur: 4.2 },
    { x: 145, y: 700, r: 4.5, dur: 3.8 },
    { x: 1240, y: 830, r: 5, dur: 4.6 },
    { x: 1060, y: 275, r: 4, dur: 3.1 },
    { x: 250, y: 470, r: 4, dur: 5 },
  ],
};

type Art = typeof DEFAULT_ART & { id?: string };

/**
 * The closing band. Copy and mascot are one centred pair rather than a left
 * block and a right-anchored figure: this band runs edge to edge, so anchoring
 * him to the card's right left a wide dead gap in the middle. `gap-14` is now
 * the whole distance between them.
 */
export function ProjectCta({
  cta = servicesShowcase.cta,
  art = DEFAULT_ART,
}: {
  cta?: Copy;
  art?: Art;
}) {

  return (
    /* The band is light and the card inside it is not — the same arrangement
       UrgentBanner uses to close every other page, so the service pages now
       end the way the rest of the site does rather than on more ink. */
    <section className="bg-mist-50 pb-16 pt-14 sm:pb-24 sm:pt-16">
      <Container>
        <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-br from-[#1a1348] via-[#140f38] to-[#0d0a24] px-6 py-10 sm:px-12 sm:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute right-[8%] top-0 size-[460px] rounded-full opacity-70 blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(168,85,247,0.55), rgba(34,211,238,0.18) 55%, transparent 72%)",
            }}
          />

          <div className="relative flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-14">
            <div className="lg:max-w-[46rem]">
              <h2 className="text-[26px] font-extrabold leading-tight text-white sm:text-[34px] lg:text-[38px]">
                {cta.lead} <span className="text-gradient-magenta">{cta.accent}</span> {cta.trail}
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-white/60 lg:mx-0">
                {cta.body}
              </p>
              <div className="mt-8 flex justify-center lg:justify-start">
                <Button href={cta.button.href} size="lg" arrow>
                  {cta.button.label}
                </Button>
              </div>
            </div>

            {/*
              The supplied render, which already carries its own orbit. It
              blends with `screen` and fades radially, because this card's
              indigo is far lighter than the near-black it was rendered
              against — see ArtStage.
            */}
            <ArtStage
              id={art.id ?? "project-cta"}
              src={art.src}
              alt=""
              w={art.w}
              h={art.h}
              rings={art.rings}
              sparks={art.sparks}
              mask="radial"
              floatSeconds={9}
              sizes="(min-width: 1280px) 30rem, (min-width: 1024px) 26rem, 18rem"
              className="w-60 shrink-0 sm:w-72 lg:w-[26rem] xl:w-[30rem]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
