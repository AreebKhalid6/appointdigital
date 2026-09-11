import { NextResponse, type NextRequest } from "next/server";
import { CURRENCY_COOKIE, currencyForCountry, isCurrencyCode } from "@/lib/currency";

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

  const chosen = request.cookies.get(CURRENCY_COOKIE)?.value;
  if (isCurrencyCode(chosen)) return response;

  // No country means this did not run behind Vercel's edge — local development,
  // or another host. Leave the cookie unset rather than writing a guess into
  // it: the head script then falls back to the browser's own region, which is
  // a better signal than none.
  const country = request.headers.get("x-vercel-ip-country");
  if (!country) return response;

  response.cookies.set(CURRENCY_COOKIE, currencyForCountry(country), {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return response;
}

export const config = {
  // Pages only. Running this on every image and script would be pure overhead:
  // the currency is a property of the document, not of its assets.
  matcher: ["/((?!api|_next/static|_next/image|images|.*\\..*).*)"],
};
