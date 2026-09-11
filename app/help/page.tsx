import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, tints } from "@/components/ui/Icon";
import { BookingSection } from "@/components/sections/BookingSection";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { PhoneLink } from "@/components/ui/Phone";
import { contactDetails } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "Reach a person at Appoint Digital, or jump straight to the page that answers your question — pricing, packages, our work and what happens after launch.",
};

/*
 * A help centre for a studio this size is not a knowledge base — there is no
 * article library to search. What someone arriving here actually wants is a
 * person, so the channels come first and the reading comes second.
 */
const channels = [
  {
    // The local office's number, filled in at render. See lib/region.ts.
    regional: true,
    icon: "PhoneCall",
    tint: "violet",
    label: "Call us",
    value: contactDetails.phone,
    note: "Toll free, Mon–Fri 9am–6pm",
    href: contactDetails.phoneHref,
  },
  {
    icon: "Mail",
    tint: "blue",
    label: "Email us",
    value: contactDetails.email,
    note: "A strategist replies within 1 business hour",
    href: `mailto:${contactDetails.email}`,
  },
  {
    icon: "MessageCircle",
    tint: "emerald",
    label: "WhatsApp",
    value: "Chat with the team",
    note: "Online now",
    href: contactDetails.whatsappHref,
  },
];

const answers = [
  { icon: "CircleDollarSign", tint: "violet", title: "What it costs", body: "Every package, what is in it and what you pay.", href: "/services/website-design/pricing" },
  { icon: "MessageSquareText", tint: "blue", title: "Common questions", body: "Timelines, revisions, ownership, hosting and support.", href: "/faqs" },
  { icon: "LayoutGrid", tint: "emerald", title: "What we do", body: "Websites, stores, apps, branding, software and marketing.", href: "/services" },
  { icon: "Images", tint: "orange", title: "Work we have done", body: "Live client sites you can open, plus the full design gallery.", href: "/our-work" },
  { icon: "Star", tint: "rose", title: "What clients say", body: "Verified reviews with the rating breakdown behind them.", href: "/reviews" },
  { icon: "FileText", tint: "purple", title: "Terms and privacy", body: "How we sell the work, and how we handle your data.", href: "/terms" },
];

export default function HelpPage() {
  return (
    <>
      <PageHero
        eyebrow="HELP CENTER"
        title="Stuck on something?"
        titleGradient="Talk to a person."
        body="No ticket queue and no auto-responder. Pick a channel below and you reach a strategist — usually within the hour."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Help Center" }]}
        primaryCta={{ label: "Send us a message", href: "/contact" }}
      />

      {/* Channels — carried on the hero's ink so the page opens as one block. */}
      <section className="relative overflow-hidden bg-ink-950 py-12 text-white sm:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-40 w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.5), transparent 70%)" }}
        />
        <Container className="relative">
          <div className="grid gap-4 sm:grid-cols-3">
            {channels.map((c, i) => {
              const card = (value: string, note: string) => (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-magenta transition-transform duration-300 group-hover:scale-110">
                    <Icon name={c.icon} className="size-5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">{c.label}</p>
                    <p className="mt-1.5 truncate text-[15px] font-bold">{value}</p>
                    <p className="mt-0.5 text-[12px] text-white/45">{note}</p>
                  </div>
                </>
              );
              const cls =
                "group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition-colors duration-300 hover:border-brand-violet/50 hover:bg-white/[0.055]";

              return (
                <Reveal key={c.label} delay={i * 0.06}>
                  {c.regional ? (
                    <PhoneLink className={cls}>
                      {(phone) => card(phone.number, `${phone.office} office, ${phone.hours}`)}
                    </PhoneLink>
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

      {/* Where the answer lives */}
      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="FIND IT YOURSELF"
            title="Or jump straight to"
            gradient="the answer."
            body="The six pages that between them cover almost everything people write in to ask."
            center
            className="mx-auto max-w-2xl"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {answers.map((a, i) => (
              <Reveal key={a.href} delay={Math.min(i, 5) * 0.05}>
                <Link
                  href={a.href}
                  className="card-light group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-28px_rgba(16,16,48,0.35)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${tints[a.tint]}`}>
                      <Icon name={a.icon} className="size-5" strokeWidth={2} />
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-slate-body/35 transition-colors group-hover:text-brand-violet" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold text-slate-heading">{a.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-body">{a.body}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <BookingSection />

      <UrgentBanner />
    </>
  );
}
