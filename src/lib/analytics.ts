/**
 * Conversion events for a tag manager (GA4 via GTM). The site has NO analytics installed yet (7 Dec 2026): this pushes
 * to `window.dataLayer` only if a tag manager has created it, so today it is a safe no-op. Installing GTM/GA4 needs a
 * cookie-consent mechanism first (PECR): see docs/legal-approval-checklist.md.
 *
 * Rules: event names and non-personal parameters only. NEVER pass a name, email, phone or free-text field
 * (CLAUDE.md rule 5). Fire success events only after the server has confirmed the enquiry was delivered.
 */
type EventParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(event: string, params: EventParams = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  if (!Array.isArray(w.dataLayer)) return;
  w.dataLayer.push({ event, ...params });
}
