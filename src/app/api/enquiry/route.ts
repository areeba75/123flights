import { siteConfig } from "@/config/site";
import { enquirySchema, type EnquiryResponse } from "@/lib/enquiry";
import { buildEnquiryEmail } from "@/lib/enquiry-email";
import { ResendMailError, getResendConfig, sendResendMail } from "@/lib/resend-mail";

/**
 * POST /api/enquiry — validates an enquiry and emails it to the team via Resend
 * (RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL; see src/lib/resend-mail.ts).
 *
 * Responds { ok: true } ONLY after Resend has accepted the email (HTTP 200 with an email id). The forms
 * (EnquiryForm, FlightEnquiryForm) go to /thank-you only on ok: true.
 *
 * Delivery switch: ENQUIRY_EMAIL_ENABLED must be exactly "true" to send. Anything else (unset, "false")
 * means Resend is never called: valid enquiries get a controlled 503 { ok: false, code: "EMAIL_DISABLED" }
 * telling the visitor to call or email instead. It never pretends the enquiry was received, because
 * there is nowhere else to store it yet. This keeps the site buildable/deployable before the sending
 * domain is verified in Resend.
 *
 * TODO(Phase 3): also store the lead in Sanity (status NEW) before emailing.
 *
 * Privacy: never log name, email or phone (CLAUDE.md rule 5). Logs only say what happened.
 */

const json = (body: EnquiryResponse, status = 200) => Response.json(body, { status });
const { phone, email: teamEmail } = siteConfig.contact;
const SEND_FAILED = `We couldn't send your enquiry. Please try again or call us on ${phone}.`;
const EMAIL_DISABLED = `Online enquiries are paused for a short while. Please call us on ${phone} or email ${teamEmail} and we'll quote you directly.`;

/** Email delivery is on only when ENQUIRY_EMAIL_ENABLED is exactly "true" (case-insensitive). */
const emailEnabled = () => process.env.ENQUIRY_EMAIL_ENABLED?.trim().toLowerCase() === "true";

// ---------- Spam protection ----------

const MAX_BODY_BYTES = 20_000; // a real enquiry is ~1 KB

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

// ---------- Duplicate protection ----------
// Resend also gets an Idempotency-Key header (24 h), but remember each form submission's key (a random UUID made by the
// form, never personal data) for 15 minutes. A double-click or a retry after a network blip then
// waits for / reuses the first send instead of emailing the team twice. Per server instance.
const DEDUPE_MS = 15 * 60 * 1000;
const sends = new Map<string, { promise: Promise<void>; at: number }>();

function sendOnce(key: string | undefined, send: () => Promise<void>) {
  if (!key) return send();
  const now = Date.now();
  for (const [k, v] of sends) if (now - v.at > DEDUPE_MS) sends.delete(k);
  const existing = sends.get(key);
  if (existing) return existing.promise;
  const promise = send().catch((err) => {
    sends.delete(key); // failed: allow a genuine retry with the same key
    throw err;
  });
  sends.set(key, { promise, at: now });
  return promise;
}

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return json({ ok: false, message: "Something went wrong. Please try again." }, 413);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, message: "Something went wrong. Please try again." }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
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

  if (!emailEnabled()) {
    console.warn('[enquiry] Email delivery is disabled (ENQUIRY_EMAIL_ENABLED is not "true"). Valid enquiry NOT sent; visitor asked to call or email.');
    return json({ ok: false, code: "EMAIL_DISABLED", message: EMAIL_DISABLED }, 503);
  }

  const { config, missing } = getResendConfig();
  if (!config) {
    console.error(
      `[enquiry] ENQUIRY_EMAIL_ENABLED=true but Resend is not configured. Missing: ${missing.join(", ")}. ` +
        "Add them to .env.local (restart the dev server) or to Vercel's environment variables. See .env.example.",
    );
    return json({ ok: false, code: "EMAIL_NOT_CONFIGURED", message: SEND_FAILED }, 503);
  }

  const { subject, html, text } = buildEnquiryEmail(data);
  const idempotencyKey = typeof body.idempotencyKey === "string" ? body.idempotencyKey.slice(0, 100) : undefined;

  try {
    await sendOnce(idempotencyKey, async () => {
      await sendResendMail(config, { subject, html, text, replyTo: data.email, idempotencyKey });
    });
  } catch (err) {
    if (err instanceof ResendMailError) {
      // Resend's status, error name, message and a fix hint. No personal data, no secrets.
      console.error(`[enquiry] Resend rejected the email: ${err.toLogString()}`);
      return json({ ok: false, code: "SEND_FAILED", message: SEND_FAILED }, err.isConfigError ? 503 : 502);
    }
    console.error("[enquiry] Unexpected error while sending");
    return json({ ok: false, code: "SEND_FAILED", message: SEND_FAILED }, 500);
  }

  return json({ ok: true, delivered: true });
}
