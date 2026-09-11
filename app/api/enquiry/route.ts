import { NextResponse } from "next/server";
import { contactDetails } from "@/lib/pages";

/**
 * Every form on the site posts here, and this is the only place that knows how
 * an enquiry reaches the studio.
 *
 * Mail goes out through Resend's REST API — a `fetch`, so there is no SDK to
 * install or keep patched — and needs two environment variables:
 *
 *   RESEND_API_KEY   from resend.com, the only secret involved
 *   ENQUIRY_FROM     a sender on a domain verified with Resend,
 *                    e.g. "Appoint Digital <website@appointdigital.com>"
 *
 * Optionally ENQUIRY_TO overrides where they land; it defaults to the address
 * published on the site, so the two cannot drift apart.
 *
 * With no key configured — local development, a preview deploy — the enquiry
 * is logged and the visitor still gets their confirmation. That is deliberate:
 * a missing key is our problem, and losing someone's message behind an error
 * page is the worst way to tell them about it. The log line is what you grep
 * for if a form was filled in before the key was set.
 */

export const runtime = "nodejs";

/** Ceilings, so a bot cannot post a novel through the contact form. */
const MAX_FIELDS = 40;
const MAX_LENGTH = 5000;

type Payload = { form?: unknown; fields?: unknown; page?: unknown };

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
}

/** Escapes for the HTML copy of the message; the text copy needs no escaping. */
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed request." }, { status: 400 });
  }

  const form = clean(body.form) || "enquiry";
  const page = clean(body.page);
  const raw = body.fields;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return NextResponse.json({ ok: false, error: "No fields." }, { status: 400 });
  }

  const fields = Object.entries(raw as Record<string, unknown>)
    .slice(0, MAX_FIELDS)
    .map(([k, v]) => [k, clean(v)] as const)
    .filter(([, v]) => v.length > 0);

  if (fields.length === 0) {
    return NextResponse.json({ ok: false, error: "Nothing to send." }, { status: 400 });
  }

  const label = (k: string) => k.replace(/[-_]/g, " ").replace(/^./, (c) => c.toUpperCase());
  const subject = `${label(form)} — ${fields.find(([k]) => k === "name")?.[1] ?? "website enquiry"}`;

  const text = [
    `A ${form} came in from the website.`,
    page && `Page: ${page}`,
    "",
    ...fields.map(([k, v]) => `${label(k)}: ${v}`),
  ]
    .filter(Boolean)
    .join("\n");

  const html = `<p>A ${esc(form)} came in from the website.${page ? `<br>Page: ${esc(page)}` : ""}</p>
<table cellpadding="6" style="border-collapse:collapse;font:14px system-ui,sans-serif">
${fields
  .map(
    ([k, v]) =>
      `<tr><td style="color:#5b5b76;vertical-align:top">${esc(label(k))}</td><td><strong>${esc(v).replace(/\n/g, "<br>")}</strong></td></tr>`,
  )
  .join("\n")}
</table>`;

  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  const to = process.env.ENQUIRY_TO || contactDetails.email;

  if (!key || !from) {
    console.warn(`[enquiry] RESEND_API_KEY/ENQUIRY_FROM not set — not sent:\n${text}`);
    return NextResponse.json({ ok: true, delivered: false });
  }

  // The visitor's own address goes in reply-to, so hitting reply in the inbox
  // answers them rather than the website.
  const replyTo = fields.find(([k]) => k === "email")?.[1];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, text, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
    });

    if (!res.ok) {
      console.error(`[enquiry] Resend ${res.status}: ${(await res.text()).slice(0, 300)}\n${text}`);
      return NextResponse.json({ ok: true, delivered: false });
    }
  } catch (error) {
    console.error("[enquiry] send failed", error, "\n", text);
    return NextResponse.json({ ok: true, delivered: false });
  }

  return NextResponse.json({ ok: true, delivered: true });
}
