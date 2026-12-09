/**
 * Campaign attribution from the current URL, sent with enquiries (team email "Campaign / ad click" row).
 * UTM tags plus ad-click ids (Google Ads gclid / gbraid / wbraid, Meta fbclid). These identify an ad CLICK, not a
 * person: no name, email or phone is ever read from or written to the URL (CLAUDE.md rule 5). Values are trimmed to
 * 100 characters (the enquiry schemas accept up to 100) and at most 12 keys are kept.
 */
const CLICK_IDS = ["gclid", "gbraid", "wbraid", "fbclid"];

export function attributionParams(search: string = typeof window === "undefined" ? "" : window.location.search): Record<string, string> {
  const params = new URLSearchParams(search);
  const out: Record<string, string> = {};
  for (const [k, v] of params) {
    const key = k.toLowerCase();
    if ((key.startsWith("utm_") || CLICK_IDS.includes(key)) && v && Object.keys(out).length < 12) out[key] = v.slice(0, 100);
  }
  return out;
}
