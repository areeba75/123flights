import "server-only";
import { cabinOptions, type EnquiryData } from "@/lib/enquiry";
import { formatDate } from "@/lib/format";

/**
 * Internal "new enquiry" email for the 123Flights team (Outlook / Microsoft 365).
 * Table layout + inline styles only, so it renders the same in Outlook desktop, OWA and mobile.
 * Every customer-supplied value is HTML-escaped.
 */

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const C = { navy: "#061d34", primary: "#1a6fd6", soft: "#dce9fb", mist: "#f4f8fa", line: "#d9e3ea", muted: "#4a5d70" };
const FONT = "font-family:Segoe UI,Arial,Helvetica,sans-serif";

type Row = [label: string, valueHtml: string];

function section(title: string, rows: Row[]) {
  return `
<tr><td style="padding:24px 32px 0">
  <p style="margin:0 0 10px;${FONT};font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${C.primary}">${esc(title)}</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid ${C.line};border-radius:8px">
    ${rows
      .map(
        ([label, value], i) => `<tr>
      <td width="38%" style="padding:11px 14px;${FONT};font-size:13px;color:${C.muted};background:${C.mist};vertical-align:top;${i ? `border-top:1px solid ${C.line};` : ""}">${esc(label)}</td>
      <td style="padding:11px 14px;${FONT};font-size:14px;font-weight:600;color:${C.navy};vertical-align:top;${i ? `border-top:1px solid ${C.line};` : ""}">${value}</td>
    </tr>`,
      )
      .join("")}
  </table>
</td></tr>`;
}

export function buildEnquiryEmail(d: EnquiryData) {
  const cabin = cabinOptions.find((c) => c.value === d.cabin)?.label ?? d.cabin;
  const trip = d.trip === "return" ? "Return" : "One way";
  const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
  const passengers = [
    plural(d.adults, "adult", "adults"),
    d.children ? plural(d.children, "child", "children") : "",
    d.infants ? plural(d.infants, "infant", "infants") : "",
  ]
    .filter(Boolean)
    .join(", ");
  const totalPax = d.adults + d.children + d.infants;
  const received = new Date().toLocaleString("en-GB", { timeZone: "Europe/London", dateStyle: "medium", timeStyle: "short" });
  const utm = d.utm && Object.keys(d.utm).length ? Object.entries(d.utm).map(([k, v]) => `${k}=${v}`).join(", ") : "";

  const customer: Row[] = [
    ["Name", esc(d.fullName)],
    ["Email", `<a href="mailto:${esc(d.email)}" style="color:${C.primary};text-decoration:none">${esc(d.email)}</a>`],
    ["Phone / WhatsApp", `<a href="tel:${esc(d.phone.replace(/[^\d+]/g, ""))}" style="color:${C.primary};text-decoration:none">${esc(d.phone)}</a>`],
    ["Marketing opt-in", d.marketingOptIn ? "Yes" : "No"],
  ];
  const flight: Row[] = [
    ["From", esc(d.from)],
    ["To", esc(d.to)],
    ["Trip type", trip],
    ["Departure date", esc(formatDate(d.depart))],
    ["Return date", d.trip === "return" && d.ret ? esc(formatDate(d.ret)) : "Not applicable (one way)"],
    ["Flexible dates", d.flexibleDates ? "Yes, nearby dates are fine" : "No"],
    ["Passengers", `${esc(passengers)} <span style="font-weight:400;color:${C.muted}">(${totalPax} total)</span>`],
    ["Travel class", esc(cabin)],
  ];
  const extra: Row[] = [
    ["Special requirements", d.notes ? esc(d.notes).replace(/\n/g, "<br>") : "None"],
    ["Selected fare", d.offerId ? esc(d.offerId) : "None (general enquiry)"],
    ["Source page", d.sourcePage ? esc(d.sourcePage) : "Unknown"],
    ...(utm ? ([["Campaign (UTM)", esc(utm)]] as Row[]) : []),
    ["Received", esc(received)],
  ];

  const subject = `New flight enquiry: ${d.from} → ${d.to}, ${formatDate(d.depart)} (${d.fullName})`;

  const html = `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:${C.mist}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.mist}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" style="width:100%;max-width:640px;background:#ffffff;border:1px solid ${C.line};border-radius:12px;border-collapse:separate">
  <tr><td style="background:${C.navy};padding:22px 32px;border-radius:12px 12px 0 0">
    <p style="margin:0;${FONT};font-size:13px;font-weight:700;letter-spacing:1px;color:#7cb7ff">123FLIGHTS · WEBSITE ENQUIRY</p>
    <p style="margin:6px 0 0;${FONT};font-size:22px;font-weight:700;color:#ffffff">${esc(d.from)} &rarr; ${esc(d.to)}</p>
    <p style="margin:6px 0 0;${FONT};font-size:14px;color:#d6e2ee">${trip} · ${esc(formatDate(d.depart))}${d.trip === "return" && d.ret ? ` – ${esc(formatDate(d.ret))}` : ""} · ${esc(passengers)} · ${esc(cabin)}</p>
  </td></tr>
  <tr><td style="padding:18px 32px 0">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="background:${C.soft};border-radius:8px;padding:12px 14px;${FONT};font-size:13px;color:${C.navy}">
      <strong>Reply to this email</strong> to answer ${esc(d.fullName)} directly. Fares on the website are indicative: verify before quoting.
    </td></tr></table>
  </td></tr>
  ${section("Customer details", customer)}
  ${section("Flight details", flight)}
  ${section("Additional information", extra)}
  <tr><td style="padding:24px 32px 28px;${FONT};font-size:12px;color:${C.muted}">
    Sent automatically by the 123Flights website enquiry form. This email contains personal data: handle it under the privacy policy and do not forward it outside the team.
  </td></tr>
</table>
</td></tr></table>
</body></html>`;

  const text = [
    `New flight enquiry: ${d.from} → ${d.to}`,
    "Reply to this email to answer the customer directly. Fares on the website are indicative: verify before quoting.",
    "",
    "CUSTOMER DETAILS",
    `Name: ${d.fullName}`,
    `Email: ${d.email}`,
    `Phone / WhatsApp: ${d.phone}`,
    `Marketing opt-in: ${d.marketingOptIn ? "Yes" : "No"}`,
    "",
    "FLIGHT DETAILS",
    `From: ${d.from}`,
    `To: ${d.to}`,
    `Trip type: ${trip}`,
    `Departure date: ${formatDate(d.depart)}`,
    `Return date: ${d.trip === "return" && d.ret ? formatDate(d.ret) : "Not applicable (one way)"}`,
    `Flexible dates: ${d.flexibleDates ? "Yes" : "No"}`,
    `Passengers: ${passengers} (${totalPax} total)`,
    `Travel class: ${cabin}`,
    "",
    "ADDITIONAL INFORMATION",
    `Special requirements: ${d.notes || "None"}`,
    `Selected fare: ${d.offerId || "None (general enquiry)"}`,
    `Source page: ${d.sourcePage || "Unknown"}`,
    ...(utm ? [`Campaign (UTM): ${utm}`] : []),
    `Received: ${received}`,
  ].join("\n");

  return { subject, html, text };
}
