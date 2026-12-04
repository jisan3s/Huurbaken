import { NextResponse } from "next/server";
import { leadSchema, type Lead } from "@/lib/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Very small in-memory rate limit (per server instance) to blunt basic spam.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

async function saveToSupabase(lead: Lead) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  const { website: _honeypot, consent: _consent, ...row } = lead;
  void _honeypot; void _consent;
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/leads`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({
      name: row.name,
      email: row.email,
      phone: row.phone,
      city: row.city,
      address: row.address,
      property_type: row.propertyType,
      units: row.units ? Number(row.units) : null,
      message: row.message,
      locale: row.locale,
    }),
  });
  if (!res.ok) throw new Error(`Supabase insert failed: ${res.status}`);
}

async function sendEmail(lead: Lead) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_TO_EMAIL;
  if (!key || !to) return;
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
  const html = `<h2>New Huurbaken lead</h2><table cellpadding="6">${[
    ["Name", lead.name], ["Email", lead.email], ["Phone", lead.phone], ["City", lead.city], ["Address", lead.address],
    ["Type", lead.propertyType], ["Units", lead.units], ["Message", lead.message], ["Language", lead.locale],
  ].map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(String(v || "-"))}</td></tr>`).join("")}</table>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEADS_FROM_EMAIL ?? "Huurbaken <onboarding@resend.dev>",
      to: [to],
      reply_to: lead.email,
      subject: `New lead: ${lead.name} (${lead.city})`,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Resend failed: ${res.status}`);
}

// Netlify Forms: the default delivery channel on Netlify. Leads appear under Forms in the
// Netlify dashboard and can be emailed via Forms → Notifications. Requires form detection
// to be enabled once (Netlify UI → Forms → Enable form detection) and public/__forms.html.
// Returns false when it does not apply (local dev or switched off with NETLIFY_FORMS=off).
async function sendToNetlifyForms(lead: Lead, origin: string): Promise<boolean> {
  if (process.env.NETLIFY_FORMS === "off" || /localhost|127\.0\.0\.1|\[::1\]/.test(origin)) return false;
  const body = new URLSearchParams({
    "form-name": "lead",
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    city: lead.city,
    address: lead.address,
    propertyType: lead.propertyType,
    units: lead.units,
    message: lead.message,
    consent: "yes",
    locale: lead.locale,
  });
  const res = await fetch(`${origin}/__forms.html`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    redirect: "manual",
  });
  if (res.status >= 400) throw new Error(`Netlify Forms failed: ${res.status}`);
  return true;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't learn anything.
  if (typeof body === "object" && body && "website" in body && (body as { website?: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation", fields: parsed.error.issues.map((i) => ({ field: i.path.join("."), code: i.message })) },
      { status: 422 }
    );
  }

  const lead = parsed.data;
  console.log("[lead]", JSON.stringify({ at: new Date().toISOString(), ...lead, consent: true }));

  const origin = new URL(req.url).origin;
  const channels: { name: string; active: boolean; run: () => Promise<unknown> }[] = [
    { name: "netlify-forms", active: true, run: () => sendToNetlifyForms(lead, origin) },
    { name: "supabase", active: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY), run: () => saveToSupabase(lead) },
    { name: "resend", active: Boolean(process.env.RESEND_API_KEY && process.env.LEADS_TO_EMAIL), run: () => sendEmail(lead) },
  ];
  const results = await Promise.allSettled(channels.map((c) => c.run()));

  let delivered = 0;
  results.forEach((r, i) => {
    const c = channels[i];
    if (r.status === "rejected") console.error(`[lead] ${c.name} failed:`, r.reason);
    // Netlify Forms resolves false when it does not apply (local dev).
    else if (c.active && r.value !== false) delivered++;
  });

  // Never tell the owner "received" unless the lead reached the business somewhere.
  // Local development (no channel applies) is the only case that succeeds on the log line alone.
  const isLocal = /localhost|127\.0\.0\.1|\[::1\]/.test(origin);
  if (delivered === 0 && !isLocal) {
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
