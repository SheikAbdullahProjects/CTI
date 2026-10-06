import { NextResponse } from "next/server";
import { company } from "@/lib/content";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
  /** Honeypot. Hidden from humans; bots fill it in and get silently dropped. */
  website?: string;
};

/** The normalised enquiry — exactly the columns the Sheet row receives. */
type Enquiry = {
  submittedAt: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

type Delivery = { channel: "sheet" | "email"; ok: boolean; error?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, email: 254, company: 160, service: 80, budget: 80, message: 5000 };
/**
 * Apps Script cold starts are slow: the first invocation after an idle period
 * has been measured at ~18s (writing the row and sending the Gmail alert are
 * both synchronous). A budget below that aborts deliveries that actually
 * succeeded, showing the visitor a failure for an enquiry that was saved and
 * emailed — so this must stay comfortably above the worst cold start. Keep it
 * under MAX_DURATION_MS below, which caps how long the host will wait.
 */
const DELIVERY_TIMEOUT_MS = 45_000;

/**
 * Host-side ceiling for this route (Vercel reads `maxDuration`). Must exceed
 * DELIVERY_TIMEOUT_MS, otherwise the platform kills the function first and the
 * visitor never receives the JSON answer.
 */
export const maxDuration = 60;

/**
 * Delivery targets are read per-request (not at module scope) so the route
 * works the same on a long-lived server and a fresh serverless invocation.
 *
 *   CONTACT_SHEET_WEBHOOK_URL    Google Apps Script /exec URL — appends the row
 *                                to the Sheet and emails the team (the default,
 *                                see docs/contact-form-setup.md)
 *   CONTACT_SHEET_WEBHOOK_SECRET optional shared secret, checked by the script
 *   RESEND_API_KEY               optional alternative/additional mailer
 *   CONTACT_TO_EMAIL             where Resend delivers
 *   CONTACT_FROM_EMAIL           verified Resend sender
 */
function deliveryConfig() {
  return {
    sheetUrl: process.env.CONTACT_SHEET_WEBHOOK_URL?.trim() || "",
    sheetSecret: process.env.CONTACT_SHEET_WEBHOOK_SECRET?.trim() || "",
    resendKey: process.env.RESEND_API_KEY?.trim() || "",
    mailTo: process.env.CONTACT_TO_EMAIL?.trim() || "",
    mailFrom: process.env.CONTACT_FROM_EMAIL?.trim() || "Cloudive Website <onboarding@resend.dev>",
  };
}

/** POST JSON, follow redirects (Apps Script 302s to its output host) and fail loudly. */
async function postJson(url: string, body: unknown, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
    cache: "no-store",
  });

  const text = await response.text();
  if (!response.ok) {
    // Google answers an unshared Apps Script deployment with an HTML "You need
    // access" page instead of the script's JSON, which is otherwise cryptic in
    // the logs — say what to change instead of pasting the page.
    if (/^\s*<!doctype html|<html/i.test(text)) {
      throw new Error(
        `HTTP ${response.status} with an HTML body — the Apps Script URL is not public. ` +
          'Set Deploy ▸ Manage deployments ▸ Who has access: "Anyone", then re-deploy.',
      );
    }
    throw new Error(`HTTP ${response.status} — ${text.slice(0, 200)}`);
  }
  if (/^\s*<!doctype html|<html/i.test(text)) {
    // A 200 that is HTML means the URL resolved to something that is not the script.
    throw new Error('the webhook answered with HTML instead of JSON — check the /exec URL');
  }

  // Resend answers with the message id; Apps Script answers `{ ok: true }`.
  // Only the script gets to signal a rejection through a 200 response.
  try {
    const parsed = JSON.parse(text) as { ok?: boolean; error?: string };
    if (parsed?.ok === false) {
      throw new Error(
        parsed.error === "unauthorized"
          ? "unauthorized — CONTACT_SHEET_WEBHOOK_SECRET does not match CONFIG.secret in the Apps Script"
          : parsed.error || "rejected by the webhook",
      );
    }
  } catch (error) {
    if (error instanceof SyntaxError) return text; // not JSON — fine for non-script targets
    throw error;
  }

  return text;
}

/** Append the enquiry as a row in the Google Sheet, then let the script email it. */
async function deliverToSheet(enquiry: Enquiry, secret: string): Promise<Delivery> {
  const { sheetUrl } = deliveryConfig();
  try {
    await postJson(sheetUrl, secret ? { ...enquiry, secret } : enquiry);
    return { channel: "sheet", ok: true };
  } catch (error) {
    return { channel: "sheet", ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

function emailBodies(enquiry: Enquiry) {
  const rows: [string, string][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Company / product", enquiry.company || "—"],
    ["Needs", enquiry.service || "—"],
    ["Budget", enquiry.budget || "—"],
    ["Received", enquiry.submittedAt],
  ];

  const text = [
    "New enquiry from the Cloudive website",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Brief",
    "-----",
    enquiry.message,
  ].join("\n");

  const html = [
    '<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:14px;color:#0f172a">',
    '<h2 style="margin:0 0 4px;font-size:18px">New enquiry from the website</h2>',
    `<p style="margin:0 0 16px;color:#64748b">${enquiry.submittedAt}</p>`,
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">',
    ...rows.map(
      ([label, value]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#64748b;white-space:nowrap">${label}</td><td style="padding:4px 0;font-weight:600">${escapeHtml(
          value,
        )}</td></tr>`,
    ),
    "</table>",
    `<p style="margin:20px 0 6px;color:#64748b;text-transform:uppercase;font-size:11px;letter-spacing:.08em">Brief</p>`,
    `<p style="margin:0;white-space:pre-wrap;line-height:1.6">${escapeHtml(enquiry.message)}</p>`,
    "</div>",
  ].join("");

  return { text, html };
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] as string,
  );
}

/** Optional direct mail path (Resend). The Sheet row stays the system of record. */
async function deliverByEmail(enquiry: Enquiry, apiKey: string, to: string, from: string): Promise<Delivery> {
  const { text, html } = emailBodies(enquiry);
  try {
    await postJson(
      "https://api.resend.com/emails",
      {
        from,
        to: [to],
        reply_to: enquiry.email,
        subject: `New enquiry — ${enquiry.name}${enquiry.company ? ` (${enquiry.company})` : ""}`,
        text,
        html,
      },
      { Authorization: `Bearer ${apiKey}` },
    );
    return { channel: "email", ok: true };
  } catch (error) {
    return { channel: "email", ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function POST(request: Request) {
  let payload: Payload;

  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "Malformed request body." } }, { status: 400 });
  }

  // Honeypot tripped: answer like a success so the bot moves on, store nothing.
  if (payload.website?.trim()) {
    return NextResponse.json({ ok: true, receivedAt: new Date().toISOString() });
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const companyField = payload.company?.trim() ?? "";
  const service = payload.service?.trim() ?? "";
  const budget = payload.budget?.trim() ?? "";
  const message = payload.message?.trim() ?? "";
  const errors: Record<string, string> = {};

  if (name.length < 2) errors.name = "Please tell us your name.";
  else if (name.length > LIMITS.name) errors.name = "That name is longer than we can store.";
  if (!EMAIL_PATTERN.test(email) || email.length > LIMITS.email)
    errors.email = "A valid work email helps us reply.";
  if (companyField.length > LIMITS.company) errors.company = "Please shorten the company name.";
  if (message.length < 10) errors.message = "A little more detail, please.";
  else if (message.length > LIMITS.message) errors.message = "That brief is too long — email it to us instead.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const enquiry: Enquiry = {
    submittedAt: new Date().toISOString(),
    name,
    email,
    company: companyField,
    service,
    budget,
    message,
  };

  const config = deliveryConfig();
  const deliveries: Promise<Delivery>[] = [];

  if (config.sheetUrl) deliveries.push(deliverToSheet(enquiry, config.sheetSecret));
  if (config.resendKey && config.mailTo)
    deliveries.push(deliverByEmail(enquiry, config.resendKey, config.mailTo, config.mailFrom));

  if (deliveries.length === 0) {
    console.warn(
      "[contact] no delivery target configured (CONTACT_SHEET_WEBHOOK_URL / RESEND_API_KEY) — enquiry only logged",
    );
    console.info("[contact] enquiry", { ...enquiry, message: message.slice(0, 140) });
    return NextResponse.json({ ok: true, receivedAt: enquiry.submittedAt, stored: false });
  }

  const results = await Promise.all(deliveries);
  const stored = results.some((result) => result.channel === "sheet" && result.ok);

  for (const result of results) {
    if (result.ok) continue;
    // A failed email is recoverable (the row exists); a failed row is not.
    const level = result.channel === "sheet" ? "error" : "warn";
    console[level](`[contact] ${result.channel} delivery failed: ${result.error}`);
  }

  const sheetFailed = results.some((result) => result.channel === "sheet" && !result.ok);
  if (sheetFailed && !stored) {
    return NextResponse.json(
      {
        ok: false,
        errors: {
          form: `We couldn't save your brief just now. Please email ${company.email} or WhatsApp ${company.phoneDisplay} and we'll pick it up straight away.`,
        },
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, receivedAt: enquiry.submittedAt, stored });
}
