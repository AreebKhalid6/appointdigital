import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { CurrencySwitcher } from "@/components/ui/CurrencySwitcher";
import { NewsletterForm } from "./NewsletterForm";
import { footer } from "@/lib/site";
import { contactDetails } from "@/lib/pages";

/**
 * The footer, built to the supplied reference.
 *
 * It is a light card floating on the page's own mist ground rather than the
 * full-bleed ink slab it used to be. That reads as the end of the document
 * instead of a second dark section stacked under the CTA banner — which,
 * because the banner is already a dark block on mist, is exactly the
 * arrangement the reference uses.
 *
 * Everything is our own content. Only the arrangement and the colour come
 * from the reference: mark plus a text wordmark, muted monochrome links,
 * a hairline above the bottom bar, and the oversized wordmark bleeding off
 * the base.
 */
export function Footer() {
  return (
    <footer className="bg-mist-50 pb-8 pt-4">
      <Container>
        <div className="card-light overflow-hidden rounded-[28px] px-6 py-10 sm:px-10 sm:py-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-8">
            {/* Brand */}
            <div>
              {/*
                The full logo cannot go on a light card — its "APPOINT DIGITAL"
                wordmark is white and would vanish. The mark is its own asset
                and the words are set in type, which is also what the reference
                does.
              */}
              <Link href="/" aria-label="Appoint Digital — home" className="flex items-center justify-center gap-2.5 lg:justify-start">
                <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-ink-950">
                  <Image
                    src="/images/logo-mark.png"
                    alt=""
                    aria-hidden
                    width={552}
                    height={336}
                    className="h-[15px] w-auto object-contain"
                  />
                </span>
                <span className="text-[17px] font-extrabold tracking-[-0.01em] text-slate-heading">
                  Appoint Digital
                </span>
              </Link>

              <p className="mx-auto mt-5 max-w-xs text-[13px] leading-relaxed text-slate-body lg:mx-0">
                {footer.blurb}
              </p>

              <div className="mt-6 flex justify-center gap-2 lg:justify-start">
                {footer.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="grid size-8 place-items-center rounded-lg text-slate-body/70 transition-colors hover:bg-mist-100 hover:text-slate-heading"
                  >
                    <Icon name={s.icon} className="size-[17px]" />
                  </a>
                ))}
              </div>

              <div className="mx-auto mt-8 max-w-xs lg:mx-0">
                <h3 className="text-[13px] font-bold text-slate-heading">
                  {footer.newsletter.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-body">
                  {footer.newsletter.body}
                </p>
                <NewsletterForm className="mt-3.5" />
              </div>
            </div>

            {/* Link columns */}
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h3 className="mb-4 text-[13px] font-bold text-slate-heading">{col.title}</h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13px] leading-snug text-slate-body transition-colors hover:text-slate-heading"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/*
            The three offices. They live here as well as on /contact because a
            visitor deciding whether to enquire wants to know there is someone
            in their own country before they go looking for a contact page.
          */}
          <div className="mt-12 grid gap-8 border-t border-mist-200 pt-9 sm:grid-cols-3">
            {contactDetails.offices.map((o) => (
              <div key={o.city}>
                <h3 className="flex items-center gap-2 text-[13px] font-bold text-slate-heading">
                  <span aria-hidden className="text-[15px] leading-none">
                    {o.flag}
                  </span>
                  {o.city}
                  <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-violet">
                    {o.label}
                  </span>
                </h3>

                <address className="mt-3 flex gap-2 not-italic">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-brand-violet" />
                  <span className="text-[12px] leading-relaxed text-slate-body">
                    {o.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </address>

                <ul className="mt-2.5 space-y-1">
                  {o.phones.map((t) => (
                    <li key={t.value} className="flex gap-2">
                      <Phone className="mt-0.5 size-3.5 shrink-0 text-brand-violet" />
                      <a
                        href={t.href}
                        className="text-[12px] font-semibold text-slate-heading transition-colors hover:text-brand-violet"
                      >
                        {t.value}
                        <span className="ml-1.5 font-medium text-slate-body">{t.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-center gap-4 border-t border-mist-200 pt-7 text-[12px] text-slate-body md:flex-row md:justify-between">
            <p>{footer.copyright}</p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {/*
                Prices are quoted in the visitor's own currency, picked from
                where they are. This is the correction for the times that is
                wrong — a VPN, a trip, a UK client buying for a US office.
              */}
              <CurrencySwitcher />
              <p className="flex items-center gap-2.5">
                {footer.regions.map((r, i) => (
                  <span key={r} className="flex items-center gap-2.5">
                    {i > 0 && <span className="text-mist-300">|</span>}
                    {r}
                  </span>
                ))}
              </p>
              <a
                href={`tel:${footer.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 font-semibold text-slate-heading transition-colors hover:text-brand-violet"
              >
                <Phone className="size-3.5" />
                {footer.phone}
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/*
        The oversized wordmark, clipped by its own box so it bleeds off the
        base of the page. `select-none` and aria-hidden because it is a texture,
        not a heading — a screen reader announcing the company name a second
        time here helps nobody.
      */}
      {/* No Container: the wordmark is meant to bleed off both edges evenly,
          and a clamped, padded box would push it right. */}
      <div aria-hidden className="mt-2 overflow-hidden px-4">
        <p className="select-none whitespace-nowrap text-center text-[clamp(3rem,15vw,13rem)] font-extrabold leading-[0.78] tracking-[-0.04em] text-slate-heading/[0.035]">
          Appoint Digital
        </p>
      </div>
    </footer>
  );
}
