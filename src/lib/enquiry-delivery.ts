import "server-only";
import { siteConfig } from "@/config/site";
import { ResendMailError, getResendConfig, sendResendMail } from "@/lib/resend-mail";

/**
 * Shared delivery pipeline for every website enquiry endpoint (/api/enquiry for flights,
 * /api/holiday-enquiry for holidays), so all forms get the same protection and the same honest
 * responses:
 *   body-size cap → JSON → honeypot → rate limit (shared across endpoints) → schema → normalise → extra checks →
 *   ENQUIRY_EMAIL_ENABLED switch → Resend config → send once (idempotency key) → { ok: true }.
 *
 * Responds { ok: true } ONLY after Resend has accepted the email (HTTP 200 with an email id).
 * ENQUIRY_EMAIL_ENABLED must be exactly "true" to send; otherwise Resend is never called and valid
 * enquiries get a controlled 503 { ok: false, code: "EMAIL_DISABLED" } asking the visitor to call or
 * email. It never pretends the enquiry was received, because nothing stores leads yet.
 *
 * TODO(Phase 3): also store the lead in Sanity (status NEW) before emailing.
 * Privacy: never log name, email or phone (CLAUDE.md rule 5). Logs only say what happened.
 */

export type DeliveryCode = "EMAIL_DISABLED" | "EMAIL_NOT_CONFIGURED" | "SEND_FAILED";

/** Response shape shared by all enquiry endpoints. */
export type DeliveryResponse<Field extends string = string> =
  | { ok: true; delivered: boolean }
  | { ok: false; message: string; code?: DeliveryCode; fieldErrors?: Partial<Record<Field, string[]>> };

type ParseResult<T> = { success: true; data: T } | { success: false; error: { flatten(): { fieldErrors: Record<string, string[] | undefined> } } };

export type EnquiryEndpoint<T> = {
  /** Short name for logs, e.g. "enquiry" or "holiday-enquiry". */
  label: string;
  /** Zod safeParse of the request body. */
  parse: (body: unknown) => ParseResult<T>;
  /** Optional async clean-up after the schema (e.g. drop an offer id that is not a verified fare). */
  normalise?: (data: T) => Promise<T>;
  /** Extra checks after the schema, e.g. no past dates. Return field errors to reject. */
  check?: (data: T) => Record<string, string[]> | undefined;
  /** Build the team email. replyTo = the customer's email. */
  build: (data: T) => { subject: string; html: string; text: string; replyTo: string };
};

const json = (body: DeliveryResponse, status = 200) => Response.json(body, { status });
const { phone, email: teamEmail } = siteConfig.contact;
const GENERIC = "Something went wrong. Please try again.";
const SEND_FAILED = `We couldn't send your enquiry. Please try again or call us on ${phone}.`;
const EMAIL_DISABLED = `Online enquiries are paused for a short while. Please call us on ${phone} or email ${teamEmail} and we'll quote you directly.`;

/** Email delivery is on only when ENQUIRY_EMAIL_ENABLED is exactly "true" (case-insensitive). */
const emailEnabled = () => process.env.ENQUIRY_EMAIL_ENABLED?.trim().toLowerCase() === "true";

/** Yesterday as YYYY-MM-DD (time-zone slack for "no past departure dates"). */
export const yesterdayISO = () => new Date(Date.now() - 864e5).toISOString().slice(0, 10);

// ---------- Spam protection ----------

const MAX_BODY_BYTES = 20_000; // a real enquiry is ~1 KB

// Best-effort in-memory rate limit: 5 enquiries per IP per 10 minutes, per server instance, counted
// across ALL enquiry endpoints. TODO: move to a shared store (e.g. Upstash) if spam becomes a problem.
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
// Resend also gets an Idempotency-Key header (24 h), but remember each form submission's key (a random
// UUID made by the form, never personal data) for 15 minutes. A double-click or a retry after a network
// blip then waits for / reuses the first send instead of emailing the team twice. Per server instance.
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

export async function handleEnquiryPost<T>(request: Request, endpoint: EnquiryEndpoint<T>) {
  const tag = `[${endpoint.label}]`;
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return json({ ok: false, message: GENERIC }, 413);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, message: GENERIC }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ ok: false, message: GENERIC }, 400);

  // Honeypot: real visitors never fill the hidden "website" field. Pretend success to bots.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true, delivered: false });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return json({ ok: false, message: "Too many enquiries in a short time. Please call us instead." }, 429);

  const parsed = endpoint.parse(body);
  if (!parsed.success) {
    return json({ ok: false, message: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> }, 400);
  }
  const data = endpoint.normalise ? await endpoint.normalise(parsed.data) : parsed.data;
  const fieldErrors = endpoint.check?.(data);
  if (fieldErrors) return json({ ok: false, message: "Please check the highlighted fields.", fieldErrors }, 400);

  if (!emailEnabled()) {
    console.warn(`${tag} Email delivery is disabled (ENQUIRY_EMAIL_ENABLED is not "true"). Valid enquiry NOT sent; visitor asked to call or email.`);
    return json({ ok: false, code: "EMAIL_DISABLED", message: EMAIL_DISABLED }, 503);
  }

  const { config, missing } = getResendConfig();
  if (!config) {
    console.error(
      `${tag} ENQUIRY_EMAIL_ENABLED=true but Resend is not configured. Missing: ${missing.join(", ")}. ` +
        "Add them to .env.local (restart the dev server) or to Vercel's environment variables. See .env.example.",
    );
    return json({ ok: false, code: "EMAIL_NOT_CONFIGURED", message: SEND_FAILED }, 503);
  }

  const { subject, html, text, replyTo } = endpoint.build(data);
  const idempotencyKey = typeof body.idempotencyKey === "string" ? body.idempotencyKey.slice(0, 100) : undefined;

  try {
    await sendOnce(idempotencyKey, async () => {
      await sendResendMail(config, { subject, html, text, replyTo, idempotencyKey });
    });
  } catch (err) {
    if (err instanceof ResendMailError) {
      // Resend's status, error name, message and a fix hint. No personal data, no secrets.
      console.error(`${tag} Resend rejected the email: ${err.toLogString()}`);
      return json({ ok: false, code: "SEND_FAILED", message: SEND_FAILED }, err.isConfigError ? 503 : 502);
    }
    console.error(`${tag} Unexpected error while sending`);
    return json({ ok: false, code: "SEND_FAILED", message: SEND_FAILED }, 500);
  }

  return json({ ok: true, delivered: true });
}
