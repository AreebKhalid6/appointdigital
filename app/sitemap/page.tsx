import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { UrgentBanner } from "@/components/sections/UrgentBanner";
import { servicePages, servicePricing } from "@/lib/pages";
import { postsByDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Sitemap",
  description:
    "Every page on the Appoint Digital website in one list — services, pricing, work, reviews, blog posts and policies.",
};

/*
 * The service and blog columns are generated from the same data that builds
 * those routes, so a new service page appears here without anyone remembering
 * to add it. Only the hand-written groups are listed literally.
 */
const groups: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Main pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Our Work", href: "/our-work" },
      { label: "Reviews", href: "/reviews" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "All services", href: "/services" },
      ...servicePages.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
    ],
  },
  {
    title: "Pricing",
    links: [
      { label: "All packages", href: "/pricing" },
      ...servicePricing.map((s) => ({
        label: `${s.name} pricing`,
        href: `/services/${s.slug}/pricing`,
      })),
      { label: "Promotional websites", href: "/pricing#promotional-websites" },
      { label: "Ecommerce packages", href: "/pricing#ecommerce-websites" },
      { label: "Add-ons", href: "/pricing#add-ons" },
      { label: "Book a consultation", href: "/contact#book" },
    ],
  },
  {
    title: "Blog posts",
    links: postsByDate.map((p) => ({ label: p.title, href: `/blog/${p.slug}` })),
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "FAQs", href: "/faqs" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];

export default function SitemapPage() {
  const total = groups.reduce((n, g) => n + g.links.length, 0);

  return (
    <>
      <PageHero
        eyebrow="SITEMAP"
        title="Every page,"
        titleGradient="in one list."
        body={`All ${total} links on this site, grouped by what they are for.`}
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Sitemap" }]}
        primaryCta={{ label: "Start a project", href: "/contact" }}
      />

      <section className="bg-mist-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((g, i) => (
              <Reveal key={g.title} delay={Math.min(i, 5) * 0.05}>
                <div className="card-light h-full rounded-2xl p-6">
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-violet">
                    {g.title}
                  </h2>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {g.links.map((l) => (
                      <li key={l.href + l.label}>
                        <Link
                          href={l.href}
                          className="text-[14px] leading-snug text-slate-body transition-colors hover:text-brand-violet"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <UrgentBanner />
    </>
  );
}
