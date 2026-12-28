"use client";

import DateInput from "../DateInput";

import { useId, useRef, useState, type FocusEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import { enquirySchema, type EnquiryData, type EnquiryInput, type EnquiryResponse } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { attributionParams } from "@/lib/attribution";

const todayISO = () => new Date().toLocaleDateString("en-CA");

function Field({
  id,
  label,
  error,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

/** What the form already knows about the selected flight (never personal data). */
export type KnownFlight = {
  /** Only for a supplier-verified fare: a route card's enquiry never carries a (sample) offer id. */
  offerId?: string;
  /** Airline shown on the page (route or verified fare): passed to the team email. */
  airline?: string;
  trip: "return" | "one-way";
  cabin: "economy" | "premium-economy" | "business" | "first";
  fromLabel: string;
  toLabel: string;
  /** Prefilled dates (from the itinerary, when known). */
  depart?: string;
  ret?: string;
  /** The window a verified fare was seen for, as text, e.g. "1 Feb – 15 Apr 2027". */
  travelWindow?: string;
};

/**
 * Short enquiry for one selected flight. Route, cabin, trip type and fare id are filled in from
 * the page, so the customer only adds dates, travellers and contact details. Posts to the same
 * /api/enquiry as every other form (shared Zod schema, honeypot, rate limit, idempotency key).
 */
/** Optional starting values (e.g. from "Flexible travel plans?"). The customer can change them. */
export type EnquiryPrefill = { cabin?: KnownFlight["cabin"]; flexibleDates?: boolean; notes?: string };

export default function FlightEnquiryForm({
  flight,
  passengers,
  prefill,
}: {
  flight: KnownFlight;
  passengers: { adults: number; children: number; infants: number };
  prefill?: EnquiryPrefill;
}) {
  const router = useRouter();
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const idemKey = useRef<string | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, EnquiryData>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      trip: flight.trip,
      from: flight.fromLabel,
      to: flight.toLabel,
      cabin: flight.cabin,
      depart: flight.depart ?? "",
      ret: flight.ret ?? "",
      adults: passengers.adults,
      children: passengers.children,
      infants: passengers.infants,
      flexibleDates: prefill?.flexibleDates ?? false,
      notes: prefill?.notes ?? "",
      fullName: "",
      email: "",
      phone: "",
      marketingOptIn: false,
    },
  });
  const depart = useWatch({ control, name: "depart" });

  const input = (invalid?: boolean) =>
    cn(
      "h-12 w-full min-w-0 rounded-xl border bg-white px-3.5 text-base text-navy outline-none transition-shadow placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/30",
      invalid ? "border-red-500" : "border-line",
    );
  const a11y = (name: keyof EnquiryInput) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });
  const setMin = (e: FocusEvent<HTMLInputElement>, floor?: string) => {
    const today = todayISO();
    e.currentTarget.min = floor && floor > today ? floor : today;
  };

  const onSubmit = async (data: EnquiryData) => {
    setServerError(null);
    idemKey.current ??= crypto.randomUUID();
    const search = new URLSearchParams(window.location.search);
    // UTM tags + ad click ids (gclid / gbraid / wbraid / fbclid), never personal data: src/lib/attribution.ts.
    const utm = attributionParams(search.toString());
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          ret: data.trip === "return" ? data.ret : undefined,
          offerId: flight.offerId,
          airline: flight.airline,
          sourcePage: window.location.pathname,
          utm,
          website: honeypot.current?.value ?? "",
          idempotencyKey: idemKey.current,
        }),
      });
      const result = (await res.json()) as EnquiryResponse;
      if (result.ok) {
        router.push(routes.thankYou);
        return;
      }
      idemKey.current = null;
      for (const [field, messages] of Object.entries(result.fieldErrors ?? {})) {
        if (messages?.[0]) setError(field as keyof EnquiryInput, { message: messages[0] });
      }
      setServerError(result.message);
    } catch {
      setServerError(`We couldn't reach our server. Check your connection and try again, or call ${siteConfig.contact.phone}.`);
    }
  };

  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  return (
    <form noValidate onSubmit={(e) => handleSubmit(onSubmit)(e)} aria-label="Request this flight" className="grid gap-5">
      {/* Dates */}
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 text-sm font-bold text-navy">When would you like to travel?</legend>
        <Field id={id("depart")} label="Departure date" error={errors.depart?.message} hint={flight.travelWindow ? `Fare seen for ${flight.travelWindow}` : undefined}>
          <DateInput {...register("depart")} {...a11y("depart")} onFocus={(e) => setMin(e)} className={input(!!errors.depart)} />
        </Field>
        {flight.trip === "return" && (
          <Field id={id("ret")} label="Return date" error={errors.ret?.message}>
            <DateInput {...register("ret")} {...a11y("ret")} onFocus={(e) => setMin(e, depart)} className={input(!!errors.ret)} />
          </Field>
        )}
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm sm:col-span-2">
          <input type="checkbox" {...register("flexibleDates")} className="size-5 accent-primary" />
          My dates are flexible by a few days
        </label>
      </fieldset>

      {/* Travellers */}
      <fieldset className="grid grid-cols-3 gap-3">
        <legend className="mb-3 text-sm font-bold text-navy">Who&apos;s travelling?</legend>
        <Field id={id("adults")} label="Adults">
          <select {...register("adults")} id={id("adults")} className={input()}>
            {range(1, 9).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </Field>
        <Field id={id("children")} label="Children (2–11)">
          <select {...register("children")} id={id("children")} className={input()}>
            {range(0, 8).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </Field>
        <Field id={id("infants")} label="Infants (under 2)" error={errors.infants?.message}>
          <select {...register("infants")} {...a11y("infants")} className={input(!!errors.infants)}>
            {range(0, 4).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </Field>
      </fieldset>

      {/* Contact */}
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 text-sm font-bold text-navy">Where should we send your quote?</legend>
        <Field id={id("fullName")} label="Full name" error={errors.fullName?.message} className="sm:col-span-2">
          <input {...register("fullName")} {...a11y("fullName")} autoComplete="name" className={input(!!errors.fullName)} />
        </Field>
        <Field id={id("email")} label="Email address" error={errors.email?.message}>
          <input type="email" {...register("email")} {...a11y("email")} autoComplete="email" className={input(!!errors.email)} />
        </Field>
        <Field id={id("phone")} label="Phone / WhatsApp" error={errors.phone?.message} hint="UK or international">
          <input type="tel" {...register("phone")} {...a11y("phone")} autoComplete="tel" placeholder="+44 7700 900000" className={input(!!errors.phone)} />
        </Field>
        <Field id={id("notes")} label="Special requirements (optional)" error={errors.notes?.message} className="sm:col-span-2">
          <textarea
            {...register("notes")}
            {...a11y("notes")}
            rows={3}
            placeholder="e.g. fewer stops, extra baggage, wheelchair assistance"
            className={cn(input(!!errors.notes), "h-auto py-3")}
          />
        </Field>
      </fieldset>

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input ref={honeypot} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {serverError && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {serverError}
        </p>
      )}

      <div className="grid gap-3 text-sm text-muted">
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" {...register("marketingOptIn")} className="mt-0.5 size-5 accent-primary" />
          Email me fare deals (optional)
        </label>
        <p className="text-xs">
          We use your details to reply to this enquiry, and to send offers only if you tick the box. An enquiry doesn&apos;t book or reserve a seat. See our{" "}
          <Link href={routes.privacy} className="font-semibold text-primary underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong disabled:cursor-wait disabled:opacity-80"
      >
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden className="size-5 animate-spin" /> Sending your request…
          </>
        ) : (
          <>
            Send my quote request <ArrowRight aria-hidden className="size-5" />
          </>
        )}
      </button>
    </form>
  );
}
