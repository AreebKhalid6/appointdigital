import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { Money } from "@/components/ui/Money";

export type LegalSection = { heading: string; paras?: string[]; bullets?: string[] };

/**
 * The shared shell for the policy pages.
 *
 * They are read, not scanned, so the column is clamped to a comfortable
 * measure and the sections are plain headed prose rather than cards — a
 * privacy policy broken into tiles reads as marketing, which is the opposite
 * of what it is for.
 */
export function LegalPage({
  eyebrow,
  title,
  titleGradient,
  body,
  breadcrumbLabel,
  updated,
  sections,
  footnote,
}: {
  eyebrow: string;
  title: string;
  titleGradient: string;
  body: string;
  breadcrumbLabel: string;
  updated: string;
  sections: LegalSection[];
  footnote?: ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        titleGradient={titleGradient}
        body={body}
        breadcrumb={[{ label: "Home", href: "/" }, { label: breadcrumbLabel }]}
        primaryCta={{ label: "Talk to our experts", href: "/contact" }}
      />

      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-[68ch]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-body/70">
              Last updated {updated}
            </p>

            <div className="mt-8 flex flex-col gap-9">
              {sections.map((s, i) => (
                <div key={s.heading}>
                  <h2 className="flex gap-3 text-[18px] font-bold text-slate-heading">
                    {/* The numbering is real: policy sections get referred to by
                        number in correspondence, so they carry one. */}
                    <span className="shrink-0 text-brand-violet tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.heading}
                  </h2>

                  <div className="mt-3 flex flex-col gap-3 pl-[calc(2ch+0.75rem)]">
                    {s.paras?.map((p) => (
                      <p key={p} className="text-[14px] leading-relaxed text-slate-body">
                        <Money>{p}</Money>
                      </p>
                    ))}
                    {s.bullets && (
                      <ul className="flex flex-col gap-2">
                        {s.bullets.map((b) => (
                          <li
                            key={b}
                            className="relative pl-5 text-[14px] leading-relaxed text-slate-body before:absolute before:left-0 before:top-[0.6em] before:size-1.5 before:rounded-full before:bg-brand-violet/45"
                          >
                            <Money>{b}</Money>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {footnote && (
              <div className="card-light mt-10 rounded-2xl p-5 text-[13px] leading-relaxed text-slate-body">
                {footnote}
              </div>
            )}
          </div>
        </Container>
      </section>

      <UrgentBanner />
    </>
  );
}
