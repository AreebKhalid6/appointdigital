import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/ui/LegalPage";
import { contactDetails } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms you agree to when you commission work from Appoint Digital — scope, payment, revisions, ownership, the money back guarantee and cancellation.",
};

const sections: LegalSection[] = [
  {
    heading: "These terms",
    paras: [
      "These terms apply to every project Appoint Digital carries out unless we have signed something different with you. Placing an order, paying a deposit or approving a quote means you accept them.",
    ],
  },
  {
    heading: "What you are buying",
    paras: [
      "The package you order, as described on the pricing page on the day you order it. The feature list on the card is the scope. Anything not on that list is extra work, and we will quote it before we start rather than adding it to an invoice afterwards.",
      "Page counts mean unique page designs. Turnaround times are working days and start from the day we have your content, not the day you pay.",
    ],
  },
  {
    heading: "What we need from you",
    paras: [
      "Projects stall on content far more often than on code. To hit the turnaround quoted you need to give us your text, images, logins and feedback when we ask for them.",
      "You confirm that anything you send us — copy, images, logos, fonts — is yours to use, or that you have permission to use it. We are not liable for third-party claims arising from material you supply.",
    ],
  },
  {
    heading: "Payment",
    paras: [
      "Fifty per cent is due before work starts and the balance on completion, before the site goes live on your domain. Prices on the site are in pounds sterling and exclude VAT where it applies.",
      "Rush delivery is £500 on any package and moves your project to the front of the queue.",
    ],
  },
  {
    heading: "Revisions",
    paras: [
      "Revisions cover changes within the agreed scope — wording, colours, layout adjustments, image swaps. They do not cover a change of direction after a design has been approved, additional pages, or new functionality. Where a request goes beyond scope we will say so and quote it.",
    ],
  },
  {
    heading: "The money back guarantee",
    paras: [
      "If you are not satisfied with the initial design concept and tell us before development begins, we refund what you have paid in full. Once development has started the guarantee no longer applies, because the work has been done.",
      "The guarantee covers our design work. It does not cover third-party costs already incurred on your behalf — domains, hosting, licensed images, paid plugins.",
    ],
  },
  {
    heading: "Ownership",
    paras: [
      "On final payment, the finished site and its designs are yours outright, including the source files. Until final payment they remain ours.",
      "Third-party components — themes, plugins, stock images, fonts — stay under their own licences, which transfer to you where the licence permits. We keep the right to show the finished work in our portfolio unless you ask us in writing not to.",
    ],
  },
  {
    heading: "Cancellation",
    paras: [
      "You can cancel at any time. If you cancel before development starts, the money back guarantee above applies. If you cancel during development, you pay for the work completed to that point and we hand it over.",
      "There is no contract term and no monthly tie-in on any package.",
    ],
  },
  {
    heading: "Liability",
    paras: [
      "We are liable for the work we do. Our total liability for any project is limited to the amount you paid us for it. We are not liable for indirect losses — lost profit, lost data, lost business — arising from the site or from any delay.",
      "Nothing in these terms limits liability for death, personal injury or fraud, which cannot be limited by law.",
    ],
  },
  {
    heading: "Governing law",
    paras: [
      `These terms are governed by the law of England and Wales, and the courts of England and Wales have jurisdiction. Questions go to ${contactDetails.email} or ${contactDetails.phone}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="TERMS"
      title="The terms behind"
      titleGradient="every project."
      body="Scope, payment, revisions, ownership and the money back guarantee — written to be read rather than to be got past."
      breadcrumbLabel="Terms & Conditions"
      updated="4 September 2026"
      sections={sections}
      footnote={
        <>
          <strong className="text-slate-heading">A note before this goes live.</strong>{" "}
          These terms reflect how the packages on this site are actually sold, but
          they are not legal advice and have not been reviewed by a solicitor. Have
          yours check them against your registered company details, your VAT
          position and your insurance before you rely on them.{" "}
          <Link href="/contact" className="font-semibold text-brand-violet hover:underline">
            Ask us anything
          </Link>{" "}
          you are unsure about.
        </>
      }
    />
  );
}
