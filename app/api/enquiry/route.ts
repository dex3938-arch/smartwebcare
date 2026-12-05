import { NextResponse, type NextRequest } from "next/server";
import { cleanEnquiry, composeEnquiry, validateEnquiry, type EnquiryResponse } from "@/lib/enquiry";
import { SITE } from "@/lib/site";

/*
  POST /api/enquiry — saves a website enquiry.

  1. Validates with the same rules as the form, and screens out bots (hidden honeypot
     field + minimum fill time + a best-effort per-IP rate limit).
  2. Inserts the row into Supabase (table `enquiries`, see supabase/schema.sql) over the
     REST API. Uses SUPABASE_SERVICE_ROLE_KEY when set (server-only, never sent to the
     browser), otherwise the public anon key, which the schema allows to INSERT only.
  3. Optionally notifies the team: ENQUIRY_WEBHOOK_URL (Zapier / Make / Slack / Sheets)
     and/or an email through Resend (RESEND_API_KEY + ENQUIRY_TO_EMAIL).

  Succeeds when at least one destination accepted the enquiry. Personal data is never
  logged.
*/

export const dynamic = "force-dynamic";

const MIN_FILL_MS = 1500;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded on long-lived instances
  return recent.length > MAX_PER_WINDOW;
}

const reply = (body: EnquiryResponse, status = 200) => NextResponse.json(body, { status });

const env = (v: string | undefined) => (v ? v.trim() : "");
const supabaseUrl = () => (env(process.env.SUPABASE_URL) || env(process.env.NEXT_PUBLIC_SUPABASE_URL)).replace(/\/$/, "");
const supabaseKey = () => env(process.env.SUPABASE_SERVICE_ROLE_KEY) || env(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatEnquiryHtml(fields: ReturnType<typeof cleanEnquiry>, origin: string, page: string | null) {
  const rows = [
    ["Name", fields.name],
    ["Email", fields.email],
    ...(fields.phone ? [["Phone / WhatsApp", fields.phone]] : []),
    ...(fields.website ? [["Website", fields.website]] : []),
    ["Service", fields.service || "Not sure yet"],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;font-weight:600;color:#081b3a;vertical-align:top;">${escapeHtml(k)}</td><td style="padding:6px 0;color:#1e293b;">${escapeHtml(v)}</td></tr>`
    )
    .join("");

  return `
    <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:600px;color:#0f172a;line-height:1.5;">
      <h2 style="margin:0 0 12px;color:#081b3a;">New enquiry — ${escapeHtml(SITE.name)}</h2>
      <table style="border-collapse:collapse;width:100%;margin-bottom:16px;">${rows}</table>
      <div style="padding:14px 16px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;white-space:pre-wrap;">${escapeHtml(fields.message)}</div>
      <p style="margin:16px 0 0;font-size:12px;color:#64748b;">Sent from ${escapeHtml(origin + (page ?? ""))}</p>
    </div>
  `.trim();
}

async function insertSupabaseRow(url: string, key: string, table: string, row: Record<string, string | null>) {
  return fetch(`${url}/rest/v1/${encodeURIComponent(table)}`, {
    method: "POST",
    headers: {
      apikey: key,
      // Legacy anon / service_role keys are JWTs and also go in Authorization. The newer
      // sb_publishable_ / sb_secret_ keys are not JWTs and must only be sent as `apikey`.
      ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
    cache: "no-store",
  });
}

async function saveToSupabase(row: Record<string, string | null>) {
  const url = supabaseUrl();
  const key = supabaseKey();
  if (!url || !key) return null; // not configured
  const table = env(process.env.SUPABASE_ENQUIRIES_TABLE) || "enquiries";

  let res = await insertSupabaseRow(url, key, table, row);
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error(`[enquiry] Supabase insert failed: HTTP ${res.status} ${errText.slice(0, 300)}`);

    // Compatibility fallback if the live table is missing optional metadata columns (page/source/user_agent).
    if (res.status === 400) {
      const coreRow = {
        name: row.name,
        email: row.email,
        phone: row.phone,
        website: row.website,
        service: row.service,
        message: row.message,
      };
      res = await insertSupabaseRow(url, key, table, coreRow);
      if (!res.ok) {
        const retryText = await res.text().catch(() => "");
        console.error(`[enquiry] Supabase core insert failed: HTTP ${res.status} ${retryText.slice(0, 300)}`);
      }
    }
  }
  return res.ok;
}

async function notifyWebhook(payload: Record<string, unknown>) {
  const url = env(process.env.ENQUIRY_WEBHOOK_URL);
  if (!url) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error(`[enquiry] Webhook failed: HTTP ${res.status} ${errText.slice(0, 300)}`);
  }
  return res.ok;
}

async function notifyEmail(subject: string, text: string, html: string, replyTo: string) {
  const key = env(process.env.RESEND_API_KEY);
  const to = (env(process.env.ENQUIRY_TO_EMAIL) || SITE.email)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!key || !to.length) return null;
  const from = env(process.env.ENQUIRY_FROM_EMAIL) || `${SITE.name} Website <onboarding@resend.dev>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      reply_to: replyTo,
      subject,
      text,
      html,
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error(`[enquiry] Email notification failed: HTTP ${res.status} ${errText.slice(0, 300)}`);
  }
  return res.ok;
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    configured: {
      supabase: Boolean(supabaseUrl() && supabaseKey()),
      email: Boolean(env(process.env.RESEND_API_KEY)),
      webhook: Boolean(env(process.env.ENQUIRY_WEBHOOK_URL)),
    },
  });
}

export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return reply({ ok: false, error: "invalid" }, 413);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return reply({ ok: false, error: "invalid" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return reply({ ok: false, error: "invalid" }, 400);

  // Bots fill the hidden field — accept quietly so they don't retry, but store nothing.
  if (typeof body.company_fax === "string" && body.company_fax.trim()) return reply({ ok: true });

  const startedAt = Number(body.startedAt);
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS)
    return reply({ ok: false, error: "too_fast" }, 400);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return reply({ ok: false, error: "rate_limited" }, 429);

  const fields = cleanEnquiry(body);
  const errors = validateEnquiry(fields);
  if (Object.keys(errors).length) return reply({ ok: false, error: "invalid", fields: errors }, 422);

  const page = typeof body.page === "string" ? body.page.slice(0, 300) : null;
  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "website";
  const origin = env(process.env.NEXT_PUBLIC_SITE_URL) ? SITE.url : req.nextUrl.origin || SITE.url;
  const row = {
    name: fields.name,
    email: fields.email,
    phone: fields.phone || null,
    website: fields.website || null,
    service: fields.service || null,
    message: fields.message,
    page,
    source,
    user_agent: (req.headers.get("user-agent") ?? "").slice(0, 300) || null,
  };

  const subject = `New enquiry — ${fields.service || "Website"} — ${fields.name}`;
  const text = `${composeEnquiry(fields, SITE.name)}\n\n—\nSent from ${origin}${page ?? ""}`;
  const html = formatEnquiryHtml(fields, origin, page);

  const results = await Promise.allSettled([
    saveToSupabase(row),
    notifyWebhook({ type: "enquiry", site: origin, created_at: new Date().toISOString(), ...row }),
    notifyEmail(subject, text, html, fields.email),
  ]);
  const outcomes = results.map((r) => {
    if (r.status === "fulfilled") return r.value;
    console.error("[enquiry] A destination threw:", r.reason instanceof Error ? r.reason.message : "network error");
    return false;
  });

  if (outcomes.every((o) => o === null)) {
    console.error("[enquiry] No destination configured — set NEXT_PUBLIC_SUPABASE_URL + a Supabase key, RESEND_API_KEY, or ENQUIRY_WEBHOOK_URL.");
    return reply({ ok: false, error: "not_configured" }, 503);
  }
  if (outcomes.some((o) => o === true)) return reply({ ok: true });
  return reply({ ok: false, error: "failed" }, 502);
}
