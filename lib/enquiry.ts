/**
 * Posting a form to the studio.
 *
 * Every form on the site calls this rather than each one growing its own
 * fetch: the shape the API expects is decided here, and a form that is added
 * later cannot quietly forget to send.
 *
 * It never throws. A visitor who has filled in a form has done their part, and
 * an alert about our mail provider is not a useful reply — the route logs what
 * it could not send, and they go to the thank-you page either way.
 */
export async function sendEnquiry(form: string, data: FormData | Record<string, string>) {
  const fields =
    data instanceof FormData
      ? Object.fromEntries([...data.entries()].map(([k, v]) => [k, String(v)]))
      : data;

  try {
    await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        form,
        fields,
        page: typeof window === "undefined" ? "" : window.location.pathname,
      }),
    });
  } catch (error) {
    console.error("[enquiry] could not reach /api/enquiry", error);
  }
}
