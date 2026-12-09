import { z } from "zod";

/**
 * One schema for the enquiry form (client) and /api/enquiry (server), so both validate the same way.
 * Personal data (name, email, phone) is only ever sent in the POST body — never in URLs, logs or
 * analytics (CLAUDE.md rule 5).
 */

export const cabinOptions = [
  { value: "economy", label: "Economy" },
  { value: "premium-economy", label: "Premium economy" },
  { value: "business", label: "Business" },
  { value: "first", label: "First" },
] as const;

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date");

export const enquirySchema = z
  .object({
    trip: z.enum(["return", "one-way"]),
    from: z.string().trim().min(2, "Where are you flying from?").max(80),
    to: z.string().trim().min(2, "Where are you flying to?").max(80),
    depart: isoDate,
    ret: z.string().optional(),
    adults: z.coerce.number().int().min(1).max(9),
    children: z.coerce.number().int().min(0).max(8),
    infants: z.coerce.number().int().min(0).max(4).default(0),
    // Optional extras (flight details page): open to nearby dates, and free-text requirements.
    flexibleDates: z.boolean().default(false),
    notes: z.string().trim().max(500, "Please keep this under 500 characters").optional(),
    cabin: z.enum(["economy", "premium-economy", "business", "first"]),
    fullName: z.string().trim().min(2, "Enter your full name").max(80),
    email: z.string().trim().email("Enter a valid email address").max(120),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9\s()-]{7,20}$/, "Enter a valid phone or WhatsApp number"),
    marketingOptIn: z.boolean().default(false),
    // Context (never personal data)
    offerId: z.string().max(40).optional(),
    /** Airline of the route or fare the enquiry came from (flight details, route cards). Never personal data. */
    airline: z.string().trim().max(60).optional(),
    /** Trip-interest id (src/data/trip-interests.ts) from a homepage promo or hero CTA. Resolved server-side. */
    interest: z.string().trim().max(40).optional(),
    sourcePage: z.string().max(200).optional(),
    utm: z.record(z.string(), z.string().max(100)).optional(),
  })
  .superRefine((d, ctx) => {
    if (d.infants > d.adults) ctx.addIssue({ code: "custom", path: ["infants"], message: "Each infant needs an adult on their lap" });
    if (d.trip !== "return") return;
    if (!d.ret) ctx.addIssue({ code: "custom", path: ["ret"], message: "Choose a return date" });
    else if (d.ret < d.depart) ctx.addIssue({ code: "custom", path: ["ret"], message: "Return must be after departure" });
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;

/** Body the form POSTs: the enquiry plus anti-spam / dedupe fields that are not part of the lead. */
export type EnquiryRequest = EnquiryInput & { website?: string; idempotencyKey?: string };

export type EnquiryResponse =
  | { ok: true; delivered: boolean }
  | {
      ok: false;
      message: string;
      /** Machine-readable reason. EMAIL_DISABLED: ENQUIRY_EMAIL_ENABLED is not "true", nothing was sent. */
      code?: "EMAIL_DISABLED" | "EMAIL_NOT_CONFIGURED" | "SEND_FAILED";
      fieldErrors?: Partial<Record<keyof EnquiryInput, string[]>>;
    };
