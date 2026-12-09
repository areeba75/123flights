import { z } from "zod";

/**
 * Holiday enquiry: its own schema, separate from the flight-only `enquirySchema` (src/lib/enquiry.ts),
 * so holiday fields are never sent through the flight path. Shared by HolidayEnquiryForm (client) and
 * POST /api/holiday-enquiry (server; Resend email via the shared pipeline in src/lib/enquiry-delivery.ts).
 * Personal data (name, email, phone) is only ever in the POST body: never in URLs, logs or analytics
 * (CLAUDE.md rule 5).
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
  /** Trip-interest id (src/data/trip-interests.ts) from a homepage promo or hero CTA. Resolved server-side. */
  interest: z.string().trim().max(40).optional(),
  // Context (never personal data)
  sourcePage: z.string().max(200).optional(),
  utm: z.record(z.string(), z.string().max(100)).optional(),
});

export type HolidayEnquiryInput = z.input<typeof holidayEnquirySchema>;
export type HolidayEnquiryData = z.output<typeof holidayEnquirySchema>;

/** Fields validated before moving from step 1 to step 2. */
export const holidayTripFields = ["destination", "departureAirport", "depart", "duration", "adults", "children"] as const;

/** Body the form POSTs: the enquiry plus anti-spam / dedupe fields that are not part of the lead. */
export type HolidayEnquiryRequest = HolidayEnquiryInput & { website?: string; idempotencyKey?: string };

export type HolidayEnquiryResponse =
  | { ok: true; delivered: boolean }
  | {
      ok: false;
      message: string;
      /** EMAIL_DISABLED: ENQUIRY_EMAIL_ENABLED is not "true", nothing was sent (visitor is asked to call or email). */
      code?: "EMAIL_DISABLED" | "EMAIL_NOT_CONFIGURED" | "SEND_FAILED";
      fieldErrors?: Partial<Record<keyof HolidayEnquiryInput, string[]>>;
    };
