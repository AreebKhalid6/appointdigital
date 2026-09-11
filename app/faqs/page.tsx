import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Faqs } from "@/components/sections/Faqs";
import { BookingSection } from "@/components/sections/BookingSection";
import { UrgentBanner } from "@/components/sections/UrgentBanner";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to the questions we are asked most — pricing, timelines, revisions, ownership, hosting and what happens after your site goes live.",
};

/*
 * Grouped rather than one long list: someone worrying about money and someone
 * worrying about what happens after launch are looking for different pages,
 * and a single thirty-item accordion makes both of them scroll past the other.
 */
const money = [
  {
    q: "How much does a website cost?",
    a: "Promotional websites start at £175 for a single page and run to £1599 for an unlimited custom build. Ecommerce stores start at £699. Every price on the pricing page is the price you pay — the struck-through figure is our standard rate before the launch discount.",
  },
  {
    q: "When do I pay?",
    a: "Fifty per cent before we start and the balance on completion, before the site goes live on your domain. There is no contract and no monthly tie-in.",
  },
  {
    q: "Is there a money back guarantee?",
    a: "Yes. If you are not satisfied with the initial design concept and tell us before development begins, we refund what you have paid in full. Once development has started the work has been done, so the guarantee no longer applies.",
  },
  {
    q: "What does rush delivery cover?",
    a: "Rush delivery is £500 on any package. It moves your project to the front of the queue with a dedicated team, which typically halves the turnaround quoted on the card.",
  },
  {
    q: "Can I upgrade my package later?",
    a: "Yes. If you outgrow a package mid-project we credit what you have already paid against the larger one, so you are never charged twice for the same pages.",
  },
];

const project = [
  {
    q: "How long will it take?",
    a: "Five to seven working days for most website packages, longer for ecommerce and custom software. The clock starts when we have your content, not when you pay — content is what delays projects, almost every time.",
  },
  {
    q: "What do you need from me?",
    a: "Your text, your images and your logo if you have one, plus someone who can give feedback and approve designs. If you do not have copy, we can write it — that is a separate quote.",
  },
  {
    q: "How many revisions do I get?",
    a: "Revisions within the agreed scope are unlimited on most packages — wording, colours, layout, image swaps. A change of direction after a design has been approved is new work, and we will quote it rather than quietly add it to the bill.",
  },
  {
    q: "Will it work on phones?",
    a: "Every site we build is responsive and is tested on real phones and tablets before it goes live, not just resized in a browser.",
  },
  {
    q: "Do you use templates?",
    a: "No. Designs are drawn from scratch for your business. We build on WordPress and other established platforms, but the design on top of them is yours alone.",
  },
];

const after = [
  {
    q: "Who owns the site when it is finished?",
    a: "You do, outright, on final payment — including the source files. Third-party components like plugins and stock images stay under their own licences, which transfer to you where the licence allows.",
  },
  {
    q: "Can I update the site myself?",
    a: "Yes. Packages from Budget upwards include a CMS backend and secure admin tools, and we walk you through it before handover. Most clients are editing their own pages within an afternoon.",
  },
  {
    q: "Do you do hosting and domains?",
    a: "The Enterprise packages include domain and hosting. On smaller packages you keep your own, and we deploy to it — we are happy to advise on what to buy.",
  },
  {
    q: "What happens if something breaks after launch?",
    a: "Tell us. Anything that is our error we fix at no charge. Ongoing maintenance — updates, backups and a steady hand on the site — is available from £99 a month.",
  },
  {
    q: "Do you do SEO?",
    a: "Search foundations are built into every site: clean structure, fast pages, proper titles. Ongoing SEO campaigns are a separate service, starting at £499.",
  },
];

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQS"
        title="Answers before"
        titleGradient="you start."
        body="The questions we are asked most, grouped by when they tend to come up. If yours is not here, ask us — a strategist replies within one business hour."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
        primaryCta={{ label: "Ask us a question", href: "/contact" }}
      />

      <Faqs
        items={money}
        eyebrow="COST & PAYMENT"
        title="What it costs, and"
        titleGradient="when you pay."
        body="Pricing, deposits, the guarantee and what happens if you outgrow a package."
        viewAll={{ label: "See all packages", href: "/pricing" }}
      />

      <Faqs
        items={project}
        eyebrow="DURING THE PROJECT"
        title="How the work"
        accent="actually runs."
        body="Timelines, what we need from you, revisions and how we build."
        dark
      />

      <Faqs
        items={after}
        eyebrow="AFTER LAUNCH"
        title="What happens once"
        titleGradient="it is live."
        body="Ownership, editing your own pages, hosting and support."
      />

      <BookingSection />

      <UrgentBanner />
    </>
  );
}
