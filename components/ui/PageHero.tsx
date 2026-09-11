import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contactDetails } from "@/lib/pages";
import { cn } from "@/lib/utils";

/**
 * The dark banner every inner page opens with. Same ink/bloom treatment as the
 * home hero so the pages read as one site.
 *
 * Artwork is optional and most pages go without: with nothing beside it the
 * banner drops the second column entirely and runs as one centred block, which
 * gives the headline the full width and leans on the bloom for interest rather
 * than on a stock photo. Pass `art` for a page that has real artwork to show
 * (see MascotOrbit), or `image` for a photo.
 */
export function PageHero({
  eyebrow,
  title,
  titleGradient,
  body,
  image,
  art,
  breadcrumb,
  primaryCta = { label: "Start your project", href: "/contact" },
}: {
  eyebrow: string;
  title: string;
  titleGradient: string;
  body: string;
  image?: string;
  art?: React.ReactNode;
  breadcrumb: { label: string; href?: string }[];
  primaryCta?: { label: string; href: string };
}) {
  const stage =
    art ??
    (image ? (
      /* The frame is the glow; the photo sits inside it at full bleed. */
      <div className="glow-violet relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
        <Image
          src={image}
          alt=""
          aria-hidden
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
          priority
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-tr from-ink-950/70 via-ink-950/10 to-transparent"
        />
      </div>
    ) : null);

  // ReactNode covers numbers, so `stage && …` could hand `cn` a 0 rather than
  // a class name. Narrow it once here instead of guarding at each use.
  const hasStage = Boolean(stage);

  return (
    <section className="relative overflow-hidden bg-ink-950 pt-[72px] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[880px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.55), rgba(33,150,243,0.25) 45%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-40 size-[420px] rounded-full bg-brand-purple/20 blur-[130px]"
      />

      <Container className="relative">
        <div
          className={cn(
            hasStage
              ? "grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16"
              : "mx-auto max-w-3xl py-16 text-center lg:py-24",
          )}
        >
          <div>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb">
              <ol
                className={cn(
                  "flex flex-wrap items-center justify-center gap-1 text-[12px] text-white/40",
                  hasStage && "lg:justify-start",
                )}
              >
                {breadcrumb.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-1">
                    {i > 0 && <ChevronRight className="size-3 shrink-0" />}
                    {c.href ? (
                      <Link href={c.href} className="transition-colors hover:text-white">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="text-white/70">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">
              <Sparkles className="size-3 text-brand-magenta" />
              {eyebrow}
            </p>

            <h1 className="mt-4 text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-[42px]">
              {title} <span className="text-gradient">{titleGradient}</span>
            </h1>

            <p
              className={cn(
                "mt-4 text-[15px] leading-relaxed text-white/60",
                hasStage ? "max-w-xl" : "mx-auto max-w-2xl",
              )}
            >
              {body}
            </p>

            <div
              className={cn(
                "mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center",
                hasStage && "lg:justify-start",
              )}
            >
              <Button href={primaryCta.href} size="lg" arrow>
                {primaryCta.label}
              </Button>
              <a
                href={contactDetails.phoneHref}
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-[15px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
              >
                {contactDetails.phone}
              </a>
            </div>
          </div>

          {hasStage && <div className="relative">{stage}</div>}
        </div>
      </Container>
    </section>
  );
}
