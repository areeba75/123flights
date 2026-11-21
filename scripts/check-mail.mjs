// Resend email set-up check for the enquiry form.
//
//   npm run check:mail            check env vars and that Resend accepts the API key (sends nothing)
//   npm run check:mail -- --send  also send one test email from ENQUIRY_FROM_EMAIL to ENQUIRY_TO_EMAIL
//
// Reads .env.local. Never prints the API key.

import { existsSync } from "node:fs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const names = ["RESEND_API_KEY", "ENQUIRY_TO_EMAIL", "ENQUIRY_FROM_EMAIL"];
const env = Object.fromEntries(names.map((n) => [n, process.env[n]?.trim() ?? ""]));
const ok = (m) => console.log(`  OK    ${m}`);
const fail = (m, fix) => {
  console.log(`  FAIL  ${m}`);
  if (fix) console.log(`        Fix: ${fix}`);
  process.exitCode = 1;
};

console.log("\n1. Environment variables (.env.local)");
const enabled = process.env.ENQUIRY_EMAIL_ENABLED?.trim().toLowerCase() === "true";
console.log(
  enabled
    ? "  OK    ENQUIRY_EMAIL_ENABLED=true: the website sends enquiries"
    : "  INFO  ENQUIRY_EMAIL_ENABLED is not true: the website does NOT send enquiries (checks below still run)",
);
for (const n of names) {
  if (env[n]) ok(`${n} is set`);
  else fail(`${n} is empty or missing`, "see .env.example");
}
if (process.exitCode) process.exit();
if (!env.RESEND_API_KEY.startsWith("re_")) fail("RESEND_API_KEY does not start with re_", "copy the key from resend.com → API Keys");
else if (env.RESEND_API_KEY.length < 30)
  console.log("  WARN  RESEND_API_KEY looks short: Resend keys are usually ~36 characters. Check it was copied in full.");

console.log("\n2. Resend accepts the API key");
const auth = { Authorization: `Bearer ${env.RESEND_API_KEY}` };
const keyRes = await fetch("https://api.resend.com/domains", { headers: auth }).catch(() => null);
if (!keyRes) {
  fail("could not reach api.resend.com", "check the internet connection / proxy");
  process.exit();
}
const keyBody = await keyRes.json().catch(() => ({}));
if (keyRes.ok) {
  ok("API key accepted (full access)");
  const domains = (keyBody.data ?? []).map((d) => `${d.name} (${d.status})`);
  console.log(`        verified domains: ${domains.join(", ") || "none (only onboarding@resend.dev can send, to your own Resend address)"}`);
} else if (keyBody.name === "restricted_api_key") {
  ok("API key accepted (sending access only)");
} else {
  fail(`API key rejected: HTTP ${keyRes.status} ${keyBody.name ?? ""}\n        ${keyBody.message ?? ""}`, "create a new key at resend.com → API Keys and paste it into RESEND_API_KEY");
  process.exit();
}

if (!process.argv.includes("--send")) {
  console.log("\nKey checks done. Run with --send to send a real test email.\n");
  process.exit();
}

console.log("\n3. Send a test email (from ENQUIRY_FROM_EMAIL to ENQUIRY_TO_EMAIL)");
const sendRes = await fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: { ...auth, "Content-Type": "application/json" },
  body: JSON.stringify({
    from: env.ENQUIRY_FROM_EMAIL,
    to: env.ENQUIRY_TO_EMAIL.split(",").map((a) => a.trim()),
    subject: "123Flights website: Resend test email",
    text: "This is a set-up test from npm run check:mail. Enquiry emails will arrive from the same sender.",
  }),
});
const sent = await sendRes.json().catch(() => ({}));
if (sendRes.ok && sent.id) {
  ok(`Resend accepted the email (id ${sent.id}). Check the ENQUIRY_TO_EMAIL inbox (and junk folder).`);
} else {
  const msg = sent.message ?? "";
  const fix = /only send testing emails to your own email/i.test(msg)
    ? "with onboarding@resend.dev, ENQUIRY_TO_EMAIL must be the address your Resend account is registered with"
    : /domain is not verified|`from` field/i.test(msg)
      ? 'use ENQUIRY_FROM_EMAIL="123Flights <onboarding@resend.dev>" for testing, or verify your domain in Resend'
      : "see Resend's message above";
  fail(`send failed: HTTP ${sendRes.status} ${sent.name ?? ""}\n        ${msg}`, fix);
}
console.log("");
