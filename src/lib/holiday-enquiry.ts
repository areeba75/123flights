import { z } from "zod";

/**
 * Holiday enquiry: its own schema, separate from the flight-only `enquirySchema` (src/lib/enquiry.ts),
 * so holiday fields are never sent through the flight path. Personal data (name, email, phone) is
 * only ever in the POST body: never in URLs, logs or analytics (CLAUDE.md rule 5).
 */

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date");

export const holidayEnquirySchema = z.object({
  // Step 1: the trip
  destination: z.string().trim().min(2, "Where would you like to go?").max(80),
  departureAirport: z.string().trim().min(2, "Choose a departure airport").max(60),
  depart: isoDate,
  duration: z.string().trim().min(1, "Choose how long").max(40),
  flexibleDates: z.boolean().default(false),
  /** Optional preference, e.g. "Luxury escapes" (from the style selector or the form). */
  holidayStyle: z.string().trim().max(40).optional(),
  adults: z.coerce.number().int().min(1).max(9),
  children: z.coerce.number().int().min(0).max(8),
  // Step 2: contact details
  fullName: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().email("Enter a valid email address").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,20}$/, "Enter a valid phone or WhatsApp number"),
  marketingOptIn: z.boolean().default(false),
});

export type HolidayEnquiryInput = z.input<typeof holidayEnquirySchema>;
export type HolidayEnquiryData = z.output<typeof holidayEnquirySchema>;

/** Fields validated before moving from step 1 to step 2. */
export const holidayTripFields = ["destination", "departureAirport", "depart", "duration", "adults", "children"] as const;

/** Flip to true in the next phase, once submitHolidayEnquiry() really sends the request. */
export const HOLIDAY_ENQUIRY_CONNECTED = false;

export type HolidaySubmitResult = { ok: true } | { ok: false; reason: "not-connected" | "failed"; message: string };

/**
 * INTEGRATION POINT (next phase): send the validated holiday enquiry to the server.
 * Not connected yet: holiday requests are NOT sent anywhere. This returns "not-connected" so the
 * form can tell the visitor to call or email instead. It never pretends the request was received.
 * When the backend exists, POST `data` (plus sourcePage, utm, idempotencyKey, honeypot) to the
 * holiday enquiry endpoint and return { ok: true } only after the server confirms delivery.
 */
export async function submitHolidayEnquiry(data: HolidayEnquiryData): Promise<HolidaySubmitResult> {
  void data;
  return {
    ok: false,
    reason: "not-connected",
    message: "Online holiday requests are being set up. Please call or email us and a travel specialist will plan it with you.",
  };
}
