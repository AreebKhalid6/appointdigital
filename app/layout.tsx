import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingRail } from "@/components/layout/FloatingRail";
import { MeetingPopup } from "@/components/layout/MeetingPopup";
import { TawkChat } from "@/components/layout/TawkChat";
import { EURO_HINT } from "@/lib/currency";
import "./globals.css";

/**
 * The currency and the office number, decided before the first paint.
 *
 * Prices for all three currencies are in the HTML and CSS shows one of them,
 * so this attribute is what picks. It has to be set before the body is painted
 * or a visitor would watch the prices change under them — which is why it is
 * an inline script in the head rather than anything React does.
 *
 * The cookie is set at the edge from the visitor's country (see middleware.ts)
 * or by the footer's picker. The browser's own region is the fallback for
 * anywhere the edge did not run, local development included.
 *
 * `data-region` picks which of the three office numbers shows, and is resolved
 * separately from the currency: every country has a currency, but only three
 * have a local line. Anyone else gets Dublin — see lib/region.ts.
 *
 * It also marks the document as scripted, which is what lets the scroll reveal
 * hide anything at all: the sections are visible in the HTML and only the `js`
 * class makes them start hidden, so a visitor whose bundle never arrives reads
 * the page instead of a column of blank space. See `.reveal` in globals.css.
 */
const localeScript = `(function(){try{
document.documentElement.className+=" js";
var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";
var r=(l.split("-")[1]||"").toUpperCase();

var m=document.cookie.match(/(?:^|; )ad_currency=([^;]*)/);
var c=m?decodeURIComponent(m[1]):"";
if(c!=="GBP"&&c!=="USD"&&c!=="EUR"){
c=r==="GB"?"GBP":${JSON.stringify(EURO_HINT)}.indexOf(r)>-1?"EUR":r?"USD":"GBP";
}
document.documentElement.setAttribute("data-currency",c);

var rm=document.cookie.match(/(?:^|; )ad_region=([^;]*)/);
var g=rm?decodeURIComponent(rm[1]):"";
if(g!=="GB"&&g!=="IE"&&g!=="US"){g=(r==="GB"||r==="IE"||r==="US")?r:"IE";}
document.documentElement.setAttribute("data-region",g);
}catch(e){}})();`;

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
  icons: { icon: "/images/logo.webp" },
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
    <html lang="en" className={jakarta.variable} data-currency="GBP" data-region="IE" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeScript }} />
      </head>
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
        <TawkChat />
      </body>
    </html>
  );
}
