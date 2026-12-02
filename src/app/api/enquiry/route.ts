import { enquirySchema } from "@/lib/enquiry";
import { handleEnquiryPost, yesterdayISO } from "@/lib/enquiry-delivery";
import { buildEnquiryEmail } from "@/lib/enquiry-email";

/**
 * POST /api/enquiry: flight enquiries (EnquiryForm, FlightEnquiryForm) emailed to the team via Resend.
 * Spam protection, the ENQUIRY_EMAIL_ENABLED switch, duplicate protection and the honest responses
 * live in the shared pipeline (src/lib/enquiry-delivery.ts), also used by /api/holiday-enquiry.
 * Forms go to /thank-you only on { ok: true }, i.e. after Resend accepted the email.
 */
export function POST(request: Request) {
  return handleEnquiryPost(request, {
    label: "enquiry",
    parse: (body) => enquirySchema.safeParse(body),
    check: (d) => (d.depart < yesterdayISO() ? { depart: ["Choose a future date"] } : undefined),
    build: (d) => ({ ...buildEnquiryEmail(d), replyTo: d.email }),
  });
}
