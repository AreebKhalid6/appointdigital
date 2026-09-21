import { NextResponse } from "next/server";
import { contactDetails } from "@/lib/pages";
import { thankYou } from "@/lib/site";

/**
 * Every form on the site posts here, and this is the only place that knows how
 * an enquiry reaches the studio.
 *
 * Two mails go out per submission: the enquiry itself to the studio, and a
 * confirmation back to whoever filled the form in. The second one is not a
 * courtesy — /thank-you tells them "a confirmation is on its way", so the
 * promise is already made by the time we get here.
 *
 * Mail goes out through Resend's REST API — a `fetch`, so there is no SDK to
 * install or keep patched — and needs two environment variables:
 *
 *   RESEND_API_KEY   from resend.com, the only secret involved
 *   ENQUIRY_FROM     a sender on a domain verified with Resend,
 *                    e.g. "Appoint Digital <website@appointdigital.com>"
 *
 * Optionally ENQUIRY_TO overrides where they land — a comma separated list if
 * it is more than one address. Left unset, they go to STUDIO_INBOXES below.
 *
 * With no key configured — local development, a preview deploy — the enquiry
 * is logged and the visitor still gets their confirmation page. That is
 * deliberate: a missing key is our problem, and losing someone's message
 * behind an error page is the worst way to tell them about it. The log line is
 * what you grep for if a form was filled in before the key was set.
 */

export const runtime = "nodejs";

/**
 * Who gets the enquiry itself. The address published on the site, so the two
 * cannot drift apart, plus the personal inbox that reads them in practice — an
 * enquiry should not sit waiting for someone to open the shared mailbox.
 */
const STUDIO_INBOXES = [contactDetails.email, "fahadansari91@gmail.com"];

/** Ceilings, so a bot cannot post a novel through the contact form. */
const MAX_FIELDS = 40;
const MAX_LENGTH = 5000;

/**
 * Which confirmation each form gets back. The keys are the `form` names the
 * components post; the values are the variants /thank-you already renders, so
 * the page someone lands on and the mail that follows it say the same thing
 * rather than drifting into two different promises.
 */
const CONFIRMATION: Record<string, keyof typeof thankYou.variants> = {
  "contact form": "contact",
  "quote request": "quote",
  "callback request": "callback",
  "meeting request": "meeting",
  "package order": "order",
  "newsletter sign-up": "newsletter",
};

/**
 * Not echoed back in the confirmation. Reading someone their own consent
 * checkbox back to them is noise, not reassurance.
 */
const PRIVATE_FIELDS = new Set(["updates"]);

type Payload = { form?: unknown; fields?: unknown; page?: unknown };

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
}

/** Escapes for the HTML copy of the message; the text copy needs no escaping. */
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const label = (k: string) => k.replace(/[-_]/g, " ").replace(/^./, (c) => c.toUpperCase());

/** Rows for either mail, as a table an email client will actually honour. */
const rows = (fields: (readonly [string, string])[]) =>
  fields
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#5b5b76;vertical-align:top;white-space:nowrap">${esc(label(k))}</td><td style="padding:6px 0"><strong style="color:#0f0f2d">${esc(v).replace(/\n/g, "<br>")}</strong></td></tr>`,
    )
    .join("\n");

/**
 * One send. Returns whether it left, and never throws: a confirmation that
 * bounces must not take the enquiry down with it.
 */
async function send(key: string, mail: Record<string, unknown>, what: string, fallbackLog: string) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(mail),
    });

    if (!res.ok) {
      console.error(`[enquiry] ${what}: Resend ${res.status}: ${(await res.text()).slice(0, 300)}\n${fallbackLog}`);
      return false;
    }
  } catch (error) {
    console.error(`[enquiry] ${what}: send failed`, error, "\n", fallbackLog);
    return false;
  }

  return true;
}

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

  const name = fields.find(([k]) => k === "name")?.[1];
  const subject = `${label(form)} — ${name ?? "website enquiry"}`;

  const text = [
    `A ${form} came in from the website.`,
    page && `Page: ${page}`,
    "",
    ...fields.map(([k, v]) => `${label(k)}: ${v}`),
  ]
    .filter(Boolean)
    .join("\n");

  const html = `<p>A ${esc(form)} came in from the website.${page ? `<br>Page: ${esc(page)}` : ""}</p>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;font:14px system-ui,sans-serif">
${rows(fields)}
</table>`;

  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  const override = (process.env.ENQUIRY_TO ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  const to = override.length > 0 ? override : STUDIO_INBOXES;

  if (!key || !from) {
    console.warn(`[enquiry] RESEND_API_KEY/ENQUIRY_FROM not set — not sent:\n${text}`);
    return NextResponse.json({ ok: true, delivered: false, confirmed: false });
  }

  // The visitor's own address goes in reply-to, so hitting reply in the inbox
  // answers them rather than the website.
  const replyTo = fields.find(([k]) => k === "email")?.[1];

  const delivered = await send(
    key,
    { from, to, subject, text, html, ...(replyTo ? { reply_to: replyTo } : {}) },
    "enquiry to studio",
    text,
  );

  // And the confirmation back. Not every form asks for an address — the call
  // back dialog wants a number and a time, nothing else — and there is nowhere
  // to send it in that case, which is fine rather than an error.
  let confirmed = false;
  if (replyTo && replyTo.includes("@")) {
    const copy = thankYou.variants[CONFIRMATION[form]] ?? thankYou.fallback;
    const shown = fields.filter(([k]) => !PRIVATE_FIELDS.has(k));

    const confirmationText = [
      name ? `Hi ${name},` : "Hi,",
      "",
      copy.body,
      "",
      "Here is what you sent us:",
      ...shown.map(([k, v]) => `  ${label(k)}: ${v}`),
      "",
      `If anything above is wrong, just reply to this email and we will fix it.`,
      "",
      `${contactDetails.phone} · ${contactDetails.email}`,
      "Appoint Digital",
    ].join("\n");

    // Tables and inline styles throughout: an email client is not a browser,
    // and half of them will throw away anything cleverer than this.
    const confirmationHtml = `<div style="margin:0;padding:24px 12px;background:#f5f5fa">
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;font:15px/1.6 system-ui,-apple-system,Segoe UI,sans-serif;color:#5b5b76">
  <tr><td style="height:4px;background:#7c3aed;line-height:4px;font-size:0">&nbsp;</td></tr>
  <tr><td style="padding:28px 28px 8px">
    <p style="margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:.16em;color:#7c3aed">${esc(thankYou.eyebrow)}</p>
    <h1 style="margin:0;font-size:22px;line-height:1.25;color:#0f0f2d">${esc(copy.title)}</h1>
    <p style="margin:12px 0 0">${name ? `Hi ${esc(name)} — ` : ""}${esc(copy.body)}</p>
  </td></tr>
  <tr><td style="padding:20px 28px 4px">
    <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.08em;color:#0f0f2d">WHAT YOU SENT US</p>
    <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;font:14px/1.5 system-ui,sans-serif">
${rows(shown)}
    </table>
  </td></tr>
  <tr><td style="padding:20px 28px 28px">
    <p style="margin:0 0 16px;font-size:13px">If anything above is wrong, just reply to this email and we will fix it.</p>
    <p style="margin:0;padding-top:16px;border-top:1px solid #e8e8f0;font-size:13px">
      <a href="${esc(contactDetails.phoneHref)}" style="color:#7c3aed;text-decoration:none">${esc(contactDetails.phone)}</a>
      &nbsp;·&nbsp;
      <a href="mailto:${esc(contactDetails.email)}" style="color:#7c3aed;text-decoration:none">${esc(contactDetails.email)}</a>
      <br><strong style="color:#0f0f2d">Appoint Digital</strong>
    </p>
  </td></tr>
</table>
</div>`;

    confirmed = await send(
      key,
      {
        from,
        to: replyTo,
        subject: copy.title,
        text: confirmationText,
        html: confirmationHtml,
        // Replies to a confirmation belong in the studio inbox, and always at
        // the published address — ENQUIRY_TO may be pointed somewhere else.
        reply_to: contactDetails.email,
      },
      "confirmation to visitor",
      confirmationText,
    );
  }

  return NextResponse.json({ ok: true, delivered, confirmed });
}
