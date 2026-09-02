import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Item = { quote: string; name: string; role: string };

/**
 * A wall of client quotes. Masonry columns rather than a grid: the quotes run
 * from two lines to eight, and a grid would pad every card out to the tallest
 * one in its row. Below sm it is a single column, so the layout never depends
 * on the column balance to stay readable.
 */
export function ClientQuotes({
  items,
  eyebrow,
  title,
  titleGradient,
  body,
  className,
}: {
  items: readonly Item[];
  eyebrow?: string;
  title: string;
  titleGradient?: string;
  body?: string;
  className?: string;
}) {
  return (
    <section className={cn("bg-mist-50 py-16 sm:py-20", className)}>
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          gradient={titleGradient}
          body={body}
          center
          className="mx-auto max-w-2xl"
        />

        <div className="mt-12 gap-5 sm:columns-2 lg:columns-3">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={Math.min(i, 5) * 0.06} className="mb-5 break-inside-avoid">
              <figure className="card-light rounded-2xl p-5">
                <div className="flex items-center justify-center gap-2 lg:justify-start">
                  <Quote className="size-5 shrink-0 fill-rose-400 text-rose-400" />
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                <blockquote className="mt-4 text-[13px] leading-relaxed text-slate-body">
                  {t.quote}
                </blockquote>

                <figcaption className="mt-4 border-t border-mist-200 pt-4">
                  <p className="text-[13.5px] font-bold text-slate-heading">{t.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-slate-body">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
