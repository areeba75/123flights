import { handleEnquiryPost, yesterdayISO } from "@/lib/enquiry-delivery";
import { buildHolidayEnquiryEmail } from "@/lib/enquiry-email";
import { holidayEnquirySchema } from "@/lib/holiday-enquiry";

/**
 * POST /api/holiday-enquiry: holiday enquiries (HolidayEnquiryForm on /holidays) emailed to the team
 * via Resend. Same pipeline as /api/enquiry (src/lib/enquiry-delivery.ts): honeypot, rate limit,
 * duplicate protection, the ENQUIRY_EMAIL_ENABLED switch and honest responses. Own schema, so holiday
 * fields never go through the flight path. The form goes to /thank-you only on { ok: true }.
 */
export function POST(request: Request) {
  return handleEnquiryPost(request, {
    label: "holiday-enquiry",
    parse: (body) => holidayEnquirySchema.safeParse(body),
    check: (d) => (d.depart < yesterdayISO() ? { depart: ["Choose a future date"] } : undefined),
    build: (d) => ({ ...buildHolidayEnquiryEmail(d), replyTo: d.email }),
  });
}
