import { enquirySchema, type EnquiryData, type EnquiryResponse } from "@/lib/enquiry";
import { cabinOptions } from "@/lib/enquiry";
import { formatDate } from "@/lib/format";

/**
 * POST /api/enquiry — validates an enquiry and emails it to the team via Resend.
 *
 * Env (server-only, never NEXT_PUBLIC_):
 *   RESEND_API_KEY      Resend API key
 *   ENQUIRY_TO_EMAIL    where enquiries go (comma-separated for several)
 *   ENQUIRY_FROM_EMAIL  sender; defaults to Resend's test sender until the domain is verified
 *
 * TODO(Phase 3): also store the lead in Sanity (status NEW) before emailing.
 *
 * Privacy: never log name, email or phone (CLAUDE.md rule 5). Logs only say what happened.
 */

const json = (body: EnquiryResponse, status = 200) => Response.json(body, { status });

// Best-effort in-memory rate limit: 5 enquiries per IP per 10 minutes, per server instance.
// TODO: move to a shared store (e.g. Upstash) if spam becomes a problem — Vercel runs many instances.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function buildEmail(d: EnquiryData) {
  const cabin = cabinOptions.find((c) => c.value === d.cabin)?.label ?? d.cabin;
  const dates = d.trip === "return" && d.ret ? `${formatDate(d.depart)} – ${formatDate(d.ret)}` : formatDate(d.depart);
  const travellers = `${d.adults} adult${d.adults > 1 ? "s" : ""}${d.children ? `, ${d.children} child${d.children > 1 ? "ren" : ""}` : ""}${d.infants ? `, ${d.infants} infant${d.infants > 1 ? "s" : ""}` : ""}`;

  const rows: [string, string][] = [
    ["Name", d.fullName],
    ["Email", d.email],
    ["Phone / WhatsApp", d.phone],
    ["Route", `${d.from} → ${d.to}`],
    ["Trip", d.trip === "return" ? "Return" : "One way"],
    ["Dates", dates],
    ["Flexible dates", d.flexibleDates ? "Yes, nearby dates are fine" : "No"],
    ["Travellers", travellers],
    ["Cabin", cabin],
    ["Selected fare", d.offerId ?? "—"],
    ["Special requirements", d.notes || "—"],
    ["Marketing opt-in", d.marketingOptIn ? "Yes" : "No"],
    ["Source page", d.sourcePage ?? "—"],
    ["UTM", d.utm && Object.keys(d.utm).length ? Object.entries(d.utm).map(([k, v]) => `${k}=${v}`).join(", ") : "—"],
    ["Received", new Date().toLocaleString("en-GB", { timeZone: "Europe/London", dateStyle: "medium", timeStyle: "short" })],
  ];

  const subject = `New enquiry: ${d.from} → ${d.to}, ${formatDate(d.depart)} (${d.fullName})`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:Arial,sans-serif;color:#061d34">
<h2 style="margin:0 0 12px">New flight enquiry</h2>
<table cellpadding="8" style="border-collapse:collapse;font-size:14px">
${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #d9e3ea;color:#4a5d70">${esc(k)}</td><td style="border-bottom:1px solid #d9e3ea"><strong>${esc(v)}</strong></td></tr>`).join("\n")}
</table>
<p style="font-size:12px;color:#4a5d70">Reply to this email to answer the customer directly.</p>
</div>`;
  return { subject, text, html };
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, message: "Something went wrong. Please try again." }, 400);
  }

  // Honeypot: real visitors never fill the hidden "website" field. Pretend success to bots.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true, delivered: false });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, message: "Too many enquiries in a short time. Please call us instead." }, 429);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { ok: false, message: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
      400,
    );
  }
  const data = parsed.data;

  // Reject past departure dates (allow yesterday for time-zone slack).
  const yesterday = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  if (data.depart < yesterday) {
    return json({ ok: false, message: "Please check the highlighted fields.", fieldErrors: { depart: ["Choose a future date"] } }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL?.split(",").map((s) => s.trim()).filter(Boolean);

  if (!apiKey || !to?.length) {
    if (process.env.NODE_ENV !== "production") {
      // Local development without email set up: let the flow complete so the UI can be tested.
      console.warn("[enquiry] RESEND_API_KEY or ENQUIRY_TO_EMAIL not set: enquiry accepted but NOT emailed.");
      return json({ ok: true, delivered: false });
    }
    console.error("[enquiry] Email is not configured (RESEND_API_KEY / ENQUIRY_TO_EMAIL).");
    return json({ ok: false, message: "We couldn't send your enquiry. Please call us instead." }, 503);
  }

  const { subject, text, html } = buildEmail(data);
  const idempotencyKey = typeof body.idempotencyKey === "string" ? body.idempotencyKey.slice(0, 100) : undefined;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      // Same key = same email: a double-click or retry never sends the enquiry twice.
      ...(idempotencyKey ? { "Idempotency-Key": `enquiry-${idempotencyKey}` } : {}),
    },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL || "123Flights Enquiries <onboarding@resend.dev>",
      to,
      reply_to: data.email,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error(`[enquiry] Resend responded ${res.status}`);
    return json({ ok: false, message: "We couldn't send your enquiry. Please try again or call us." }, 502);
  }

  return json({ ok: true, delivered: true });
}
