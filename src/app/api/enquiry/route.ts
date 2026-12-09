import { enquirySchema } from "@/lib/enquiry";
import { handleEnquiryPost, yesterdayISO } from "@/lib/enquiry-delivery";
import { buildEnquiryEmail } from "@/lib/enquiry-email";
import { getOfferById } from "@/lib/offers";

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
    // An offer id reaches the team ONLY for a supplier-verified fare: a sample/unverified/unknown id is dropped
    // (5 Dec 2026 rule), so the email never presents a sample record as the customer's selected fare.
    normalise: async (d) => {
      if (!d.offerId) return d;
      const found = await getOfferById(d.offerId);
      return found?.offer.fareShown ? d : { ...d, offerId: undefined };
    },
    check: (d) => (d.depart < yesterdayISO() ? { depart: ["Choose a future date"] } : undefined),
    build: (d) => ({ ...buildEnquiryEmail(d), replyTo: d.email }),
  });
}
