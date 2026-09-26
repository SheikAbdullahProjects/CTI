import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let payload: Payload;

  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "Malformed request body." } }, { status: 400 });
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const message = payload.message?.trim() ?? "";
  const errors: Record<string, string> = {};

  if (name.length < 2) errors.name = "Please tell us your name.";
  if (!EMAIL_PATTERN.test(email)) errors.email = "A valid work email helps us reply.";
  if (message.length < 10) errors.message = "A little more detail, please.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // TODO: forward the enquiry to email/CRM (Resend, HubSpot, Slack webhook, …).
  console.info("[contact] new enquiry", {
    name,
    email,
    company: payload.company?.trim(),
    service: payload.service,
    budget: payload.budget,
    messagePreview: message.slice(0, 140),
  });

  return NextResponse.json({ ok: true, receivedAt: new Date().toISOString() });
}
