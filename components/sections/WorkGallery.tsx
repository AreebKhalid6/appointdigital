import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { workPage } from "@/lib/pages";

/**
 * The industry showcase grid — every design, in one run.
 *
 * There is no filter rail: nineteen industries made a row of toggles longer
 * than the work it was filtering, and with eighteen designs total the grid is
 * quicker to scan than it is to narrow. Each card carries its industry as a
 * badge instead, which is the only thing the filter was really telling anyone.
 */
export function WorkGallery() {
  return (
    <section className="bg-mist-50 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={workPage.galleryHeading.eyebrow}
          title={workPage.galleryHeading.title}
          gradient={workPage.galleryHeading.titleGradient}
          body={workPage.galleryHeading.body}
          center
          className="mx-auto max-w-2xl"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {workPage.gallery.map((g, i) => (
            <Reveal key={g.name} delay={Math.min(i, 5) * 0.06}>
              <article className="group overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(16,16,48,0.04),0_8px_24px_-12px_rgba(16,16,48,0.1)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={g.image}
                    alt={`${g.industry} website design`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <h3 className="text-[13.5px] font-bold text-slate-heading">{g.name}</h3>
                  <span className="shrink-0 rounded-full bg-violet-100 px-2.5 py-1 text-[10.5px] font-bold text-brand-violet">
                    {g.industry}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
