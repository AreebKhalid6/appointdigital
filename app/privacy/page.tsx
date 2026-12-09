import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/ui/LegalPage";
import { contactDetails } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Appoint Digital collects, uses and stores the information you give us through this website, and the rights you have over it.",
};

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paras: [
      "Appoint Digital is a web design and development studio with its headquarters in Dublin, Ireland, and further offices in Croydon, England and Menlo Park, California. When this policy says “we” or “us”, it means Appoint Digital acting as the data controller for the information described below.",
      `If you want to talk to someone about your data, email ${contactDetails.email} or call ${contactDetails.phone}.`,
    ],
  },
  {
    heading: "What we collect",
    paras: [
      "We only collect what you choose to give us. There is no account to create and nothing on this site requires you to identify yourself in order to read it.",
    ],
    bullets: [
      "Enquiry details — your name, email address, the service you are interested in, your region, your preferred way of being contacted and anything you write in the message box.",
      "Callback and meeting requests — your name, phone number and the time of day that suits you.",
      "Newsletter sign-ups — your email address, and nothing else.",
      "Booking details — if you book a consultation, the calendar is provided by Calendly and the details you enter go to them as well as to us.",
      "Live chat — if you use the chat widget, the conversation is provided by Tawk.to.",
    ],
  },
  {
    heading: "Why we use it",
    paras: [
      "To reply to you. An enquiry is used to answer your enquiry, a callback request to call you back, a booking to hold the appointment. Where you have asked for our newsletter, we use your address to send it.",
      "We do not sell your information, we do not share it with advertisers, and we do not use it to build a profile of you.",
    ],
  },
  {
    heading: "How long we keep it",
    paras: [
      "Enquiries that do not become projects are deleted after twelve months. Records relating to work we have actually carried out are kept for six years, because tax and contract law require it. Newsletter subscriptions are kept until you unsubscribe, which you can do from the footer of any email we send.",
    ],
  },
  {
    heading: "Cookies and measurement",
    paras: [
      "This site sets no advertising or tracking cookies of its own. Third parties may set cookies when their features load: Calendly, for the booking calendar on the contact and thank-you pages; Tawk.to, for the live chat widget; and Vercel, which hosts the site and records anonymous performance data.",
      "You can block cookies in your browser settings. The site will still work — the booking calendar may not.",
    ],
  },
  {
    heading: "Who else sees your data",
    paras: [
      "Only the suppliers we need to run the studio, and only the parts they need:",
    ],
    bullets: [
      "Calendly — booking and appointment details.",
      "Tawk.to — live chat messages.",
      "Our email provider — anything you send us by email or through a form.",
      "Vercel — hosting and site performance data.",
      "HM Revenue & Customs and our accountants, where the law requires records of work we have invoiced.",
    ],
  },
  {
    heading: "Your rights",
    paras: [
      "Under UK and EU data protection law you can ask us for a copy of what we hold about you, ask us to correct it, ask us to delete it, or object to us using it. Write to the address below and we will respond within one month.",
      "If you are not satisfied with our response you can complain to the Information Commissioner's Office at ico.org.uk, or to the Data Protection Commission in Ireland.",
    ],
  },
  {
    heading: "Changes to this policy",
    paras: [
      "If we change how we handle your information we will update this page and change the date at the top of it. Material changes will be sent to newsletter subscribers by email.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="PRIVACY"
      title="How we handle"
      titleGradient="your information."
      body="What we collect when you contact us, why we have it, how long we keep it and what you can ask us to do with it."
      breadcrumbLabel="Privacy Policy"
      updated="4 September 2026"
      sections={sections}
      footnote={
        <>
          <strong className="text-slate-heading">A note before this goes live.</strong>{" "}
          This policy describes how the site actually behaves, but it has not been
          reviewed by a solicitor. Have your legal adviser check it against your
          registered company details, your ICO registration number and your real
          supplier list before you publish.{" "}
          <Link href="/contact" className="font-semibold text-brand-violet hover:underline">
            Questions about your data
          </Link>{" "}
          go to the contact page.
        </>
      }
    />
  );
}
