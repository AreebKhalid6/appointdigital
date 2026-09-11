/**
 * Which office a visitor should be ringing.
 *
 * The agency has three numbers and the site used to print the London one on
 * every page, which asks a caller in Dublin or California to dial
 * internationally to reach a team that has a local line for them.
 *
 * The region is decided the same way the currency is — from the country at the
 * edge, falling back to the browser's own region — and for the same reason it
 * has to be: the pages are static and built long before anyone visits, so
 * every number is in the HTML and CSS reveals one. See `Phone.tsx` and the
 * `data-region` rules in globals.css.
 *
 * Only three countries have a local line, so everyone else — and anyone whose
 * country we could not resolve at all — is given Dublin. It is the head
 * office, it answers in the widest business hours of the three, and its number
 * takes WhatsApp, which makes it the right number to be wrong with.
 */

export type Region = "GB" | "IE" | "US";

/** The order the variants are written in. */
export const REGIONS: readonly Region[] = ["GB", "IE", "US"];

/**
 * The fallback. The HTML ships with Dublin visible, so a visitor with
 * JavaScript off, an unresolvable IP or a country we have no office in still
 * sees a number that reaches a person.
 */
export const BASE_REGION: Region = "IE";

export const REGION_COOKIE = "ad_region";

export const isRegion = (v: unknown): v is Region =>
  v === "GB" || v === "IE" || v === "US";

/** Two-letter country to the office that should take the call. */
export const regionForCountry = (country: string): Region => {
  const c = country.toUpperCase();
  return c === "GB" || c === "IE" || c === "US" ? c : BASE_REGION;
};

/**
 * The number each region rings, and the office that answers it. Dublin is the
 * mobile rather than the landline because it is the number the Dublin office
 * gives out, and it takes WhatsApp.
 */
export const REGION_PHONE: Record<
  Region,
  { number: string; tel: string; office: string; hours: string }
> = {
  GB: {
    number: "+44 20 3633 3784",
    tel: "tel:+442036333784",
    office: "Croydon",
    hours: "Mon–Fri 9am–6pm",
  },
  IE: {
    number: "+353 (87) 211-0291",
    tel: "tel:+353872110291",
    office: "Dublin",
    hours: "Mon–Fri 9am–6pm",
  },
  US: {
    number: "+1 (620) 383-9514",
    tel: "tel:+16203839514",
    office: "Menlo Park",
    hours: "Mon–Fri 9am–6pm PT",
  },
};

/**
 * Dial codes for the contact form's number field. The three offices lead,
 * then the markets the enquiries actually come from, so the common answer is
 * never more than a short scroll away.
 */
export const DIAL_CODES: readonly { code: string; dial: string; flag: string; label: string }[] = [
  { code: "GB", dial: "+44", flag: "🇬🇧", label: "United Kingdom" },
  { code: "IE", dial: "+353", flag: "🇮🇪", label: "Ireland" },
  { code: "US", dial: "+1", flag: "🇺🇸", label: "United States" },
  { code: "CA", dial: "+1", flag: "🇨🇦", label: "Canada" },
  { code: "AU", dial: "+61", flag: "🇦🇺", label: "Australia" },
  { code: "NZ", dial: "+64", flag: "🇳🇿", label: "New Zealand" },
  { code: "DE", dial: "+49", flag: "🇩🇪", label: "Germany" },
  { code: "FR", dial: "+33", flag: "🇫🇷", label: "France" },
  { code: "ES", dial: "+34", flag: "🇪🇸", label: "Spain" },
  { code: "IT", dial: "+39", flag: "🇮🇹", label: "Italy" },
  { code: "NL", dial: "+31", flag: "🇳🇱", label: "Netherlands" },
  { code: "BE", dial: "+32", flag: "🇧🇪", label: "Belgium" },
  { code: "PT", dial: "+351", flag: "🇵🇹", label: "Portugal" },
  { code: "SE", dial: "+46", flag: "🇸🇪", label: "Sweden" },
  { code: "PL", dial: "+48", flag: "🇵🇱", label: "Poland" },
  { code: "AE", dial: "+971", flag: "🇦🇪", label: "United Arab Emirates" },
  { code: "SA", dial: "+966", flag: "🇸🇦", label: "Saudi Arabia" },
  { code: "ZA", dial: "+27", flag: "🇿🇦", label: "South Africa" },
  { code: "IN", dial: "+91", flag: "🇮🇳", label: "India" },
  { code: "PK", dial: "+92", flag: "🇵🇰", label: "Pakistan" },
  { code: "SG", dial: "+65", flag: "🇸🇬", label: "Singapore" },
];
