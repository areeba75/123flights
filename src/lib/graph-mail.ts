import "server-only";

/**
 * NOT CURRENTLY USED: enquiries are emailed via Resend (src/lib/resend-mail.ts) since 20 Nov 2026.
 * Kept for the planned switch to the company Microsoft 365 mailbox.
 *
 * Microsoft Graph mail client (server-only). Sends email from the company Microsoft 365 mailbox
 * using the OAuth 2.0 client-credentials flow (application permission Mail.Send). No SMTP.
 *
 * Env (server-only, never NEXT_PUBLIC_):
 *   MICROSOFT_TENANT_ID      Directory (tenant) ID of the Entra ID tenant
 *   MICROSOFT_CLIENT_ID      Application (client) ID of the app registration
 *   MICROSOFT_CLIENT_SECRET  Client secret value of the app registration
 *   SENDER_EMAIL             Mailbox the email is sent from (must exist in the tenant)
 *   CONTACT_EMAIL            Where enquiries are delivered (comma-separated for several)
 *
 * Privacy: never log recipients, subjects or bodies (CLAUDE.md rule 5). Logs carry status codes only.
 */

const TIMEOUT_MS = 10_000;

export type GraphMailConfig = {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  sender: string;
  recipients: string[];
};

/** Reads the config, or returns the names of the missing variables. */
export function getGraphMailConfig(): { config: GraphMailConfig; missing: [] } | { config: null; missing: string[] } {
  const env = {
    MICROSOFT_TENANT_ID: process.env.MICROSOFT_TENANT_ID?.trim(),
    MICROSOFT_CLIENT_ID: process.env.MICROSOFT_CLIENT_ID?.trim(),
    MICROSOFT_CLIENT_SECRET: process.env.MICROSOFT_CLIENT_SECRET?.trim(),
    SENDER_EMAIL: process.env.SENDER_EMAIL?.trim(),
    CONTACT_EMAIL: process.env.CONTACT_EMAIL?.trim(),
  };
  const missing = Object.entries(env)
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) return { config: null, missing };
  return {
    config: {
      tenantId: env.MICROSOFT_TENANT_ID!,
      clientId: env.MICROSOFT_CLIENT_ID!,
      clientSecret: env.MICROSOFT_CLIENT_SECRET!,
      sender: env.SENDER_EMAIL!,
      recipients: env.CONTACT_EMAIL!.split(",").map((s) => s.trim()).filter(Boolean),
    },
    missing: [],
  };
}

export class GraphMailError extends Error {
  constructor(
    message: string,
    /** HTTP status from Microsoft, or 0 for network/timeout errors. */
    readonly status: number,
    /** Microsoft error code, e.g. "ErrorAccessDenied" or "invalid_client". Safe to log. */
    readonly code?: string,
    /** Microsoft's own error text (AADSTS code / Graph message), trimmed. Never contains secrets. Safe to log. */
    readonly detail?: string,
    /** Microsoft request id, for Microsoft support. Safe to log. */
    readonly requestId?: string,
  ) {
    super(message);
    this.name = "GraphMailError";
  }

  /** Plain-English next step for the most common set-up problems. */
  get hint(): string {
    const text = `${this.code ?? ""} ${this.detail ?? ""}`;
    if (this.status === 0) return "Network error or timeout reaching Microsoft. Check the server's internet access.";
    if (/AADSTS90002|AADSTS900023/.test(text)) return "MICROSOFT_TENANT_ID is wrong (tenant not found).";
    if (/AADSTS700016/.test(text)) return "MICROSOFT_CLIENT_ID is wrong, or the app is registered in a different tenant.";
    if (/AADSTS7000222/.test(text)) return "The client secret has EXPIRED. Create a new one and update MICROSOFT_CLIENT_SECRET.";
    if (/AADSTS7000215|invalid_client/.test(text)) return "MICROSOFT_CLIENT_SECRET is wrong. Use the secret VALUE, not the Secret ID.";
    if (/ErrorAccessDenied|Authorization_RequestDenied/.test(text) || this.status === 403)
      return "The app may not send as SENDER_EMAIL: grant the Mail.Send APPLICATION permission with admin consent, and if Exchange RBAC for Applications is used, include this mailbox in its scope.";
    if (/ErrorInvalidUser|ResourceNotFound|MailboxNotEnabledForRESTAPI|MailboxNotFound/.test(text) || this.status === 404)
      return "SENDER_EMAIL is not a valid Exchange Online mailbox in this tenant (check the address and that the mailbox exists).";
    if (/ErrorInvalidRecipients/.test(text)) return "CONTACT_EMAIL contains an invalid address.";
    if (this.status === 401) return "Token rejected by Graph. Check the app registration and admin consent.";
    if (this.status === 429) return "Microsoft is throttling this app. Try again shortly.";
    return "See Microsoft's error code above.";
  }

  /** One log line with everything needed to diagnose, and nothing secret. */
  toLogString(): string {
    return [
      `status ${this.status}`,
      this.code && `code ${this.code}`,
      this.detail && `detail "${this.detail}"`,
      this.requestId && `request-id ${this.requestId}`,
      `hint: ${this.hint}`,
    ]
      .filter(Boolean)
      .join(" | ");
  }
}

/** First line of Microsoft's error text, without trace/correlation noise, max 200 chars. */
const trimDetail = (s?: string) => s?.split(/\r?\n/)[0]?.slice(0, 200);

// ---------- Access token (cached per server instance until shortly before it expires) ----------

let cachedToken: { value: string; expiresAt: number; key: string } | null = null;

async function getAccessToken(cfg: GraphMailConfig, forceRefresh = false): Promise<string> {
  const key = `${cfg.tenantId}:${cfg.clientId}`;
  if (!forceRefresh && cachedToken && cachedToken.key === key && Date.now() < cachedToken.expiresAt) {
    return cachedToken.value;
  }

  let res: Response;
  try {
    res = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(cfg.tenantId)}/oauth2/v2.0/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: cfg.clientId,
        client_secret: cfg.clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new GraphMailError("Could not reach Microsoft sign-in", 0, "network");
  }

  const data = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
    correlation_id?: string;
  };
  if (!res.ok || !data.access_token) {
    throw new GraphMailError("Microsoft sign-in failed", res.status, data.error, trimDetail(data.error_description), data.correlation_id);
  }
  // Refresh 5 minutes early so a token never expires mid-request.
  cachedToken = { value: data.access_token, expiresAt: Date.now() + ((data.expires_in ?? 3600) - 300) * 1000, key };
  return data.access_token;
}

// ---------- sendMail ----------

export type MailMessage = {
  subject: string;
  html: string;
  replyTo?: { address: string; name?: string };
};

async function postSendMail(cfg: GraphMailConfig, token: string, msg: MailMessage) {
  try {
    return await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(cfg.sender)}/sendMail`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        message: {
          subject: msg.subject,
          body: { contentType: "HTML", content: msg.html },
          toRecipients: cfg.recipients.map((address) => ({ emailAddress: { address } })),
          ...(msg.replyTo ? { replyTo: [{ emailAddress: msg.replyTo }] } : {}),
        },
        saveToSentItems: true,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new GraphMailError("Could not reach Microsoft Graph", 0, "network");
  }
}

/**
 * Sends one email. Resolves only when Microsoft Graph has ACCEPTED it (HTTP 202); throws
 * GraphMailError otherwise. Retries once on an expired/revoked token (401) and once on throttling
 * or a temporary Microsoft error (429/503/504), honouring a short Retry-After.
 */
export async function sendGraphMail(cfg: GraphMailConfig, msg: MailMessage): Promise<void> {
  let token = await getAccessToken(cfg);
  let res = await postSendMail(cfg, token, msg);

  if (res.status === 401) {
    token = await getAccessToken(cfg, true);
    res = await postSendMail(cfg, token, msg);
  } else if (res.status === 429 || res.status === 503 || res.status === 504) {
    const wait = Math.min(Number(res.headers.get("Retry-After")) || 1, 3) * 1000;
    await new Promise((r) => setTimeout(r, wait));
    res = await postSendMail(cfg, token, msg);
  }

  if (res.status === 202) return;

  const err = (await res.json().catch(() => ({}))) as { error?: { code?: string; message?: string } };
  throw new GraphMailError(
    "Microsoft Graph did not accept the email",
    res.status,
    err.error?.code,
    trimDetail(err.error?.message),
    res.headers.get("request-id") ?? undefined,
  );
}
