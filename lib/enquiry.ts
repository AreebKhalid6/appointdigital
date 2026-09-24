/**
 * Posting a form to the studio.
 *
 * Every form on the site calls this rather than each one growing its own
 * fetch: the shape the API expects is decided here, and a form that is added
 * later cannot quietly forget to send.
 *
 * It returns straight away and never throws. The route sends two emails before
 * it answers, which took seconds on a phone, and the visitor was left staring
 * at "Sending…" for a reply they never see — they go to the thank-you page
 * either way, and the route logs anything it could not send. `keepalive` lets
 * the request finish even if the page it started on is gone by then.
 */
export function sendEnquiry(form: string, data: FormData | Record<string, string>) {
  const fields =
    data instanceof FormData
      ? Object.fromEntries([...data.entries()].map(([k, v]) => [k, String(v)]))
      : data;

  const body = JSON.stringify({
    form,
    fields,
    page: typeof window === "undefined" ? "" : window.location.pathname,
  });

  fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    // Browsers refuse a keepalive request over 64KB. A message that long is
    // sent the ordinary way instead of not at all.
    keepalive: body.length < 60_000,
  }).catch((error) => {
    console.error("[enquiry] could not reach /api/enquiry", error);
  });
}
