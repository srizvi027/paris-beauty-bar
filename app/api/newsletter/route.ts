import { NextResponse } from "next/server";

/**
 * Newsletter endpoint — integration-ready.
 * Set NEWSLETTER_WEBHOOK_URL to any service that accepts POST { email } (Zapier, Make, a Mailchimp/Klaviyo proxy …).
 * Until it is set we return 501 and the UI honestly reports that nothing was saved.
 */
export async function POST(req: Request) {
  let email = "";
  try {
    const body = await req.json();
    email = String(body?.email ?? "").trim();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const hook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ error: "not_configured" }, { status: 501 });

  try {
    const r = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "paris-beauty-bar-site" }),
    });
    if (!r.ok) return NextResponse.json({ error: "upstream_failed" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "upstream_unreachable" }, { status: 502 });
  }
}
