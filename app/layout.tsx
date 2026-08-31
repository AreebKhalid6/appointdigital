import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingRail } from "@/components/layout/FloatingRail";
import { MeetingPopup } from "@/components/layout/MeetingPopup";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://appointdigital.com"),
  title: {
    default: "Appoint Digital — We Transform Ideas Into Digital Experiences",
    template: "%s | Appoint Digital",
  },
  description:
    "Appoint Digital designs, develops and delivers high-performing websites, eCommerce platforms, mobile apps and digital marketing that drive real business growth.",
  keywords: [
    "web design agency",
    "eCommerce development",
    "mobile app development",
    "custom software",
    "digital marketing",
    "logo design",
  ],
  openGraph: {
    title: "Appoint Digital — Digital Experiences That Drive Growth",
    description:
      "Websites, eCommerce, mobile apps, custom software and marketing that grow ambitious brands.",
    url: "/",
    siteName: "Appoint Digital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Appoint Digital",
    description: "Digital experiences that drive growth.",
  },
  icons: { icon: "/images/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#05050c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      {/*
        Grammarly, ColorZilla and friends stamp their own attributes onto
        <body> before React hydrates, which React then reports as a mismatch.
        Nothing we render here differs between server and client, so the
        warning is suppressed for this one element only.
      */}
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-heading"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingRail />
        <MeetingPopup />
      </body>
    </html>
  );
}
