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

  const results = await Promise.allSettled([saveToSupabase(lead), sendEmail(lead)]);
  for (const r of results) if (r.status === "rejected") console.error("[lead] delivery error:", r.reason);

  // Only fail the request if a configured delivery channel failed AND nothing else succeeded.
  const configured = [process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY, process.env.RESEND_API_KEY && process.env.LEADS_TO_EMAIL].filter(Boolean).length;
  const failed = results.filter((r) => r.status === "rejected").length;
  if (configured > 0 && failed === configured) {
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
