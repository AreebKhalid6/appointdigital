import { NextResponse, type NextRequest } from "next/server";
import { CURRENCY_COOKIE, currencyForCountry, isCurrencyCode } from "@/lib/currency";
import { REGION_COOKIE, isRegion, regionForCountry } from "@/lib/region";

/**
 * Work out which currency to quote this visitor in, at the edge.
 *
 * Vercel resolves the country from the IP and puts it on every request, which
 * is the only place the country is known — the pages themselves are static and
 * are built long before anybody visits. So the country is turned into a
 * currency here and left in a cookie, which the small script in the document
 * head reads before the first paint.
 *
 * A cookie that is already set is left alone. That is what makes the footer's
 * currency picker stick: once a visitor has chosen, the edge stops guessing at
 * them on every request.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  const currency = request.cookies.get(CURRENCY_COOKIE)?.value;
  const region = request.cookies.get(REGION_COOKIE)?.value;
  if (isCurrencyCode(currency) && isRegion(region)) return response;

  // No country means this did not run behind Vercel's edge — local development,
  // or another host. Leave the cookies unset rather than writing a guess into
  // them: the head script then falls back to the browser's own region, which is
  // a better signal than none.
  const country = request.headers.get("x-vercel-ip-country");
  if (!country) return response;

  const year = { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" } as const;

  if (!isCurrencyCode(currency)) {
    response.cookies.set(CURRENCY_COOKIE, currencyForCountry(country), year);
  }

  // Which office takes the call. Resolved from the country rather than from
  // the currency: the two answer different questions, and only three countries
  // have a local line while every country has a currency.
  if (!isRegion(region)) {
    response.cookies.set(REGION_COOKIE, regionForCountry(country), year);
  }

  return response;
}

export const config = {
  // Pages only. Running this on every image and script would be pure overhead:
  // the currency is a property of the document, not of its assets.
  matcher: ["/((?!api|_next/static|_next/image|images|.*\\..*).*)"],
};
