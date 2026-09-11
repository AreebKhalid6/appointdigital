import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contactDetails } from "@/lib/pages";

/**
 * The 404. It replaces Next's bare default, which rendered black text on white
 * with no header, no nav and no way back into the site.
 *
 * The links are the four places a lost visitor actually wants, not a sitemap
 * dump — anyone who wants the full list can follow the last one.
 */
const routes = [
  { label: "Our services", href: "/services", body: "Websites, stores, apps and branding." },
  { label: "Pricing", href: "/pricing", body: "Every package and what it costs." },
  { label: "Our work", href: "/our-work", body: "Live client builds and the design gallery." },
  { label: "Full sitemap", href: "/sitemap", body: "Every page on the site in one list." },
];

export default function NotFound() {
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

      <Container className="relative">
        <div className="mx-auto max-w-2xl py-20 text-center sm:py-24">
          <span className="mx-auto grid size-16 place-items-center rounded-3xl border border-white/10 bg-white/[0.04] text-brand-magenta">
            <Compass className="size-7" />
          </span>

          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
            Error 404
          </p>

          <h1 className="mt-3 text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] sm:text-[42px]">
            That page isn&apos;t here.
          </h1>

          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-white/60">
            The link may be old, or the address may have a typo in it. Nothing is
            broken on your end — here is the way back in.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href="/" size="lg" arrow>
              Back to home
            </Button>
            <a
              href={contactDetails.phoneHref}
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-[15px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
            >
              {contactDetails.phone}
            </a>
          </div>

          <ul className="mt-12 grid gap-3 text-left sm:grid-cols-2">
            {routes.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex h-full items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-brand-violet/50 hover:bg-white/[0.055]"
                >
                  <ArrowLeft className="mt-0.5 size-4 shrink-0 rotate-[135deg] text-white/35 transition-colors group-hover:text-brand-violet" />
                  <span>
                    <span className="block text-[14px] font-bold">{r.label}</span>
                    <span className="mt-0.5 block text-[12px] text-white/45">{r.body}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
