import "server-only";

/**
 * Resend mail client (server-only) for the enquiry form. Uses Resend's REST API directly
 * (POST https://api.resend.com/emails), so there is no SDK dependency.
 *
 * Only called when ENQUIRY_EMAIL_ENABLED=true (see src/app/api/enquiry/route.ts).
 *
 * Env (server-only, never NEXT_PUBLIC_):
 *   RESEND_API_KEY      API key from resend.com → API Keys (starts "re_")
 *   ENQUIRY_TO_EMAIL    Where enquiries are delivered (comma-separated for several)
 *   ENQUIRY_FROM_EMAIL  Sender on a domain verified in Resend, e.g. "123Flights <socials@raddigitalexperts.com>"
 *
 * Testing note: with Resend's shared sender onboarding@resend.dev, Resend only delivers to the
 * email address the Resend account is registered with. Other recipients need a verified domain.
 *
 * Privacy: never log recipients, subjects or bodies (CLAUDE.md rule 5). Logs carry status codes only.
 */

const TIMEOUT_MS = 10_000;
const ENDPOINT = "https://api.resend.com/emails";

export type ResendConfig = { apiKey: string; from: string; to: string[] };

/** Reads the config, or returns the names of the missing variables. */
export function getResendConfig(): { config: ResendConfig; missing: [] } | { config: null; missing: string[] } {
  const env = {
    RESEND_API_KEY: process.env.RESEND_API_KEY?.trim(),
    ENQUIRY_TO_EMAIL: process.env.ENQUIRY_TO_EMAIL?.trim(),
    ENQUIRY_FROM_EMAIL: process.env.ENQUIRY_FROM_EMAIL?.trim(),
  };
  const missing = Object.entries(env)
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) return { config: null, missing };
  return {
    config: {
      apiKey: env.RESEND_API_KEY!,
      from: env.ENQUIRY_FROM_EMAIL!,
      to: env.ENQUIRY_TO_EMAIL!.split(",").map((s) => s.trim()).filter(Boolean),
    },
    missing: [],
  };
}

export class ResendMailError extends Error {
  constructor(
    message: string,
    /** HTTP status from Resend, or 0 for network/timeout errors. */
    readonly status: number,
    /** Resend error name, e.g. "validation_error" or "invalid_api_key". Safe to log. */
    readonly code?: string,
    /** Resend's own error message, trimmed. Never contains the API key. Safe to log. */
    readonly detail?: string,
  ) {
    super(message);
    this.name = "ResendMailError";
  }

  /** True when the problem is our set-up (key, sender, recipient), not a temporary outage. */
  get isConfigError() {
    return [400, 401, 403, 422].includes(this.status);
  }

  /** Plain-English next step for the most common set-up problems. */
  get hint(): string {
    const text = `${this.code ?? ""} ${this.detail ?? ""}`;
    if (this.status === 0) return "Network error or timeout reaching Resend. Check the server's internet access.";
    if (/missing_api_key|invalid_api_key|API key is invalid/i.test(text))
      return "RESEND_API_KEY is wrong or revoked. Copy a fresh key from resend.com → API Keys (it starts re_) and restart the server.";
    if (/restricted_api_key/i.test(text)) return "This API key is restricted. Use a key with 'Sending access' (or 'Full access').";
    if (/only send testing emails to your own email/i.test(text))
      return "With onboarding@resend.dev, Resend only delivers to the address the Resend account is registered with. Set ENQUIRY_TO_EMAIL to that address, or verify a domain in Resend.";
    if (/domain is not verified|invalid_from_address|`from` field/i.test(text))
      return "ENQUIRY_FROM_EMAIL must be on a domain verified in Resend (resend.com/domains, needs DNS records). Until then keep ENQUIRY_EMAIL_ENABLED=false.";
    if (/rate_limit|daily_quota|monthly_quota/i.test(text) || this.status === 429) return "Resend rate limit or quota reached. Try again shortly.";
    if (this.status === 422 || /validation_error/i.test(text)) return "Resend rejected the request (see detail). Check ENQUIRY_TO_EMAIL / ENQUIRY_FROM_EMAIL.";
    if (this.status >= 500) return "Resend had a temporary error. Try again shortly.";
    return "See Resend's error detail above.";
  }

  /** One log line with everything needed to diagnose, and nothing secret or personal. */
  toLogString(): string {
    return [`status ${this.status}`, this.code && `code ${this.code}`, this.detail && `detail "${this.detail}"`, `hint: ${this.hint}`]
      .filter(Boolean)
      .join(" | ");
  }
}

export type MailMessage = {
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  /** Resend de-duplicates sends with the same key for 24 hours. */
  idempotencyKey?: string;
};

async function post(cfg: ResendConfig, msg: MailMessage) {
  try {
    return await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.apiKey}`,
        "Content-Type": "application/json",
        ...(msg.idempotencyKey ? { "Idempotency-Key": `enquiry-${msg.idempotencyKey}` } : {}),
      },
      body: JSON.stringify({
        from: cfg.from,
        to: cfg.to,
        subject: msg.subject,
        html: msg.html,
        ...(msg.text ? { text: msg.text } : {}),
        ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new ResendMailError("Could not reach Resend", 0, "network");
  }
}

/**
 * Sends one email. Resolves with Resend's email id only when Resend has ACCEPTED it (HTTP 200
 * with an id); throws ResendMailError otherwise. Retries once on 429/5xx after a short wait.
 */
export async function sendResendMail(cfg: ResendConfig, msg: MailMessage): Promise<string> {
  let res = await post(cfg, msg);
  if (res.status === 429 || res.status >= 500) {
    const wait = Math.min(Number(res.headers.get("retry-after")) || 1, 3) * 1000;
    await new Promise((r) => setTimeout(r, wait));
    res = await post(cfg, msg);
  }

  const data = (await res.json().catch(() => ({}))) as { id?: string; name?: string; message?: string };
  if (res.ok && data.id) return data.id;

  throw new ResendMailError(
    "Resend did not accept the email",
    res.status,
    data.name,
    data.message?.split(/\r?\n/)[0]?.slice(0, 200),
  );
}
