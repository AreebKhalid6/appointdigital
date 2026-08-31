import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/pages";

/**
 * The six delivery stages. Dark band so it separates the light sections either
 * side of it on both the about page and every service page.
 */
export function ProcessStrip({
  eyebrow = "HOW WE WORK",
  title = "A simplified process that lets you focus on",
  titleGradient = "what matters.",
  body = "Six clear stages from research to launch, so you always know what comes next.",
}: {
  eyebrow?: string;
  title?: string;
  titleGradient?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-16 text-white sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-0 size-[420px] rounded-full opacity-50 blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.6), transparent 70%)",
        }}
      />

      <Container className="relative">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          gradient={titleGradient}
          body={body}
          dark
          center
          className="mx-auto max-w-3xl"
        />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <li className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-brand-violet/50">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={s.image}
                    alt=""
                    aria-hidden
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent"
                  />
                  <span className="bg-brand-gradient absolute left-4 top-4 grid size-9 place-items-center rounded-xl text-[13px] font-extrabold">
                    {s.n}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-[16px] font-bold">{s.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-white/55">{s.body}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
