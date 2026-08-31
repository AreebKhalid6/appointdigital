import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/site";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-mist-50 pb-16 pt-14 sm:pb-20 sm:pt-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.75fr_2.25fr] lg:gap-10">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand-magenta">
              {testimonials.eyebrow}
            </p>
            <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-slate-heading sm:text-[34px]">
              {testimonials.title}{" "}
              <span className="text-gradient">{testimonials.titleGradient}</span>
            </h2>

            <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
              <span className="text-[32px] font-extrabold leading-none text-slate-heading">
                {testimonials.rating}
              </span>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <p className="mt-2.5 text-[12.5px] font-medium text-brand-violet">
              {testimonials.reviewCount}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.items.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <figure className="card-light flex h-full flex-col rounded-2xl p-5">
                  <Quote className="mx-auto size-6 shrink-0 fill-rose-400 text-rose-400 lg:mx-0" />
                  <blockquote className="mt-4 flex-1 text-[13px] leading-relaxed text-slate-body">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-5 flex items-center justify-center gap-3 border-t border-mist-200 pt-4 lg:justify-start">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-blue-400 text-[13px] font-bold text-white"
                      aria-hidden
                    >
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                    <span>
                      <span className="block text-[13px] font-bold text-slate-heading">
                        {t.name}
                      </span>
                      <span className="block text-[11.5px] text-slate-body">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
