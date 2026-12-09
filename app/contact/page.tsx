import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, accents } from "@/components/ui/Icon";
import { ContactForm } from "@/components/sections/ContactForm";
import { BookingSection } from "@/components/sections/BookingSection";
import { OfficeMap } from "@/components/sections/OfficeMap";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { contactDetails, contactPage } from "@/lib/pages";
import { PhoneLink } from "@/components/ui/Phone";
import { LiveChatButton } from "@/components/ui/LiveChatButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Appoint Digital about your website, ecommerce store or app. Offices in Dublin, Croydon and Menlo Park — replies within one business hour.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        titleGradient={contactPage.titleGradient}
        body={contactPage.body}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        primaryCta={{ label: "Book a meeting", href: "#book" }}
      />

      {/*
        Channels. A light band here put a white strip between the dark hero and
        the dark form section below — a stripe too short to read as a section of
        its own, and it broke the run of ink the page opens with. It now carries
        the hero's background down to the form.
      */}
      <section className="relative overflow-hidden bg-ink-950 py-10 text-white sm:py-12">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-40 w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[110px]"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.5), transparent 70%)",
          }}
        />

        <Container className="relative">
          <div className="grid gap-4 sm:grid-cols-3">
            {contactPage.channels.map((c, i) => {
              const card = (value: string, note: string) => (
                <>
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white transition-transform duration-300 group-hover:scale-110 ${accents[c.tint].grad}`}
                  >
                    <Icon name={c.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">
                      {c.label}
                    </p>
                    <p className="mt-1.5 truncate text-[15px] font-bold">{value}</p>
                    <p className="mt-0.5 text-[12px] text-white/45">{note}</p>
                  </div>
                </>
              );
              const cls =
                "group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left backdrop-blur-sm transition-colors duration-300 hover:border-brand-violet/50 hover:bg-white/[0.055]";

              return (
                <Reveal key={c.label} delay={i * 0.06}>
                  {/* The call card quotes whichever office is local to the
                      visitor, so its number and its hours come from the
                      region rather than from the copy. */}
                  {c.regional ? (
                    <PhoneLink className={cls}>
                      {(phone) => card(phone.number, `${phone.office} office, ${phone.hours}`)}
                    </PhoneLink>
                  ) : "chat" in c && c.chat ? (
                    <LiveChatButton className={cls} aria-label={c.label}>
                      {card(c.value, c.note)}
                    </LiveChatButton>
                  ) : (
                    <a href={c.href} className={cls}>
                      {card(c.value, c.note)}
                    </a>
                  )}
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Form + offices */}
      <section id="enquiry" className="scroll-mt-24 bg-ink-950 py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <ContactForm />

            <div className="text-left">
              <SectionHeading
                eyebrow={contactPage.officesHeading.eyebrow}
                title={contactPage.officesHeading.title}
                gradient={contactPage.officesHeading.titleGradient}
                dark
              />

              <ul className="mt-8 space-y-4">
                {contactDetails.offices.map((o, i) => (
                  <Reveal key={o.city} delay={i * 0.06}>
                    <li className="card-light rounded-2xl p-5">
                      <div className="flex items-center gap-2.5">
                        <span aria-hidden className="text-[18px] leading-none">
                          {o.flag}
                        </span>
                        <h3 className="text-[15px] font-bold text-slate-heading">{o.city}</h3>
                        <span className="ml-auto shrink-0 rounded-full bg-violet-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-violet">
                          {o.label}
                        </span>
                      </div>

                      <address className="mt-3 flex gap-2.5 not-italic">
                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-brand-violet" />
                        <span className="text-[13px] leading-relaxed text-slate-body">
                          {o.lines.map((l) => (
                            <span key={l} className="block">
                              {l}
                            </span>
                          ))}
                        </span>
                      </address>

                      {/* The local numbers, under the address they belong to. */}
                      <ul className="mt-3 space-y-1.5">
                        {o.phones.map((t) => (
                          <li key={t.value} className="flex gap-2.5">
                            <Phone className="mt-0.5 size-3.5 shrink-0 text-brand-violet" />
                            <a
                              href={t.href}
                              className="text-[13px] font-semibold text-slate-heading transition-colors hover:text-brand-violet"
                            >
                              {t.value}
                              <span className="ml-1.5 font-medium text-slate-body">{t.label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* The offices on a map, under the addresses they belong to. */}
      <OfficeMap />

      {/* Booking. Sending the form is one way in; picking a slot is the other,
          and this one puts a time in the diary without waiting on a reply. */}
      <BookingSection />

      <UrgentBanner />
    </>
  );
}
