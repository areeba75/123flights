"use client";

import DateInput from "../DateInput";

import { useEffect, useId, useRef, useState, type FocusEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Info, Loader2, Mail, Phone } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import { holidayDepartureAirports, holidayDestinationSuggestions, holidayDurations, holidayStyles } from "@/data/holidays";
import { HOLIDAY_PREFILL_EVENT, type HolidayPrefill } from "@/lib/holiday-prefill";
import { tripInterestById } from "@/data/trip-interests";
import {
  holidayEnquirySchema,
  holidayTripFields,
  type HolidayEnquiryData,
  type HolidayEnquiryInput,
  type HolidayEnquiryResponse,
} from "@/lib/holiday-enquiry";
import { cn } from "@/lib/utils";
import { attributionParams } from "@/lib/attribution";

const todayISO = () => new Date().toLocaleDateString("en-CA");

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)}>
      <label htmlFor={id} className="text-xs font-semibold text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Two-step holiday enquiry (trip → contact). One react-hook-form instance across both steps, so
 * values are kept when moving back and forth (step 2 is hidden, not unmounted).
 * Uses its OWN schema (src/lib/holiday-enquiry.ts), never the flight-only enquirySchema.
 * Submitting validates, then POSTs to /api/holiday-enquiry (Resend email to the team, same pipeline as
 * flight enquiries: honeypot, rate limit, idempotency key). /thank-you only after the server confirms the
 * email was accepted; otherwise the server's honest message is shown with call / email buttons and every
 * value is kept. Server field errors are shown on their fields (and step 1 reopens if one is there).
 * Other sections pre-fill it via planHoliday() (src/lib/holiday-prefill.ts): only the given fields are
 * set; all other entered values are kept.
 */
/** defaultDestination: preset on a holiday country page (e.g. "Thailand"); still fully editable. */
export default function HolidayEnquiryForm({
  defaultDestination = "",
  headingId,
  tripHeading = "Plan your holiday",
  tripIntro,
}: {
  defaultDestination?: string;
  headingId?: string;
  tripHeading?: string;
  tripIntro?: string;
} = {}) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [step, setStep] = useState<1 | 2>(1);
  const [notice, setNotice] = useState<string | null>(null);
  const [flash, setFlash] = useState<"destination" | "holidayStyle" | "summary" | null>(null);
  const [announce, setAnnounce] = useState("");
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const router = useRouter();
  const idemKey = useRef<string | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const { phone, phoneIntl, email } = siteConfig.contact;

  const {
    register,
    handleSubmit,
    trigger,
    control,
    setValue,
    setFocus,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<HolidayEnquiryInput, unknown, HolidayEnquiryData>({
    resolver: zodResolver(holidayEnquirySchema),
    mode: "onTouched",
    defaultValues: {
      destination: defaultDestination,
      departureAirport: "",
      depart: "",
      duration: "",
      flexibleDates: false,
      holidayStyle: "",
      adults: 2,
      children: 0,
      fullName: "",
      email: "",
      phone: "",
      marketingOptIn: false,
    },
  });
  const destination = useWatch({ control, name: "destination" });
  const holidayStyle = useWatch({ control, name: "holidayStyle" });

  // ?interest=<id> from a homepage link (e.g. /holidays?interest=maldives-honeymoon#holiday-form): preselect the
  // destination and holiday style once, after hydration, so this static page needs no request-time data. Only
  // "holiday" interests count; unknown ids are ignored. Both fields stay fully editable. The id is sent with the
  // enquiry so the team email shows which promo the customer came from.
  const interestRef = useRef<string | undefined>(undefined);
  useEffect(() => {
    const t = tripInterestById(new URLSearchParams(window.location.search).get("interest"));
    if (t?.form !== "holiday") return;
    interestRef.current = t.id;
    const opts = { shouldDirty: true } as const;
    if (t.destination) setValue("destination", t.destination, opts);
    if (t.holidayStyle && holidayStyles.some((s) => s.label === t.holidayStyle)) setValue("holidayStyle", t.holidayStyle, opts);
  }, [setValue]);

  // Pre-fill from the destination gallery / style selector. Sets only what was chosen.
  const stepRef = useRef(step);
  useEffect(() => {
    stepRef.current = step;
  }, [step]);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onPrefill = (e: Event) => {
      const { destination: d, holidayStyle: s } = (e as CustomEvent<HolidayPrefill>).detail ?? {};
      const opts = { shouldDirty: true, shouldValidate: true } as const;
      if (d) setValue("destination", d, opts);
      if (s) setValue("holidayStyle", s, opts);
      setAnnounce([d && `Destination set to ${d}.`, s && `Holiday style set to ${s}.`].filter(Boolean).join(" "));
      setNotice(null);
      // Show the change where the customer is: the field on step 1, the summary on step 2.
      const target = stepRef.current === 2 ? "summary" : d ? "destination" : "holidayStyle";
      setFlash(target);
      if (target !== "summary") setFocus(target, { shouldSelect: false });
      clearTimeout(timer);
      timer = setTimeout(() => setFlash(null), 1600);
    };
    window.addEventListener(HOLIDAY_PREFILL_EVENT, onPrefill);
    return () => {
      window.removeEventListener(HOLIDAY_PREFILL_EVENT, onPrefill);
      clearTimeout(timer);
    };
  }, [setValue, setFocus]);
  const flashRing = (on: boolean) => (on ? "ring-4 ring-primary/30 border-primary" : "");

  const goTo = (n: 1 | 2) => {
    setStep(n);
    setNotice(null);
    requestAnimationFrame(() => stepHeading.current?.focus());
  };
  const next = async () => {
    if (await trigger([...holidayTripFields])) goTo(2);
  };
  const onSubmit = async (data: HolidayEnquiryData) => {
    setNotice(null);
    idemKey.current ??= crypto.randomUUID();
    const search = new URLSearchParams(window.location.search);
    // UTM tags + ad click ids (gclid / gbraid / wbraid / fbclid), never personal data: src/lib/attribution.ts.
    const utm = attributionParams(search.toString());

    try {
      const res = await fetch("/api/holiday-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          interest: interestRef.current,
          sourcePage: window.location.pathname,
          utm,
          website: honeypot.current?.value ?? "",
          idempotencyKey: idemKey.current,
        }),
      });
      const result = (await res.json()) as HolidayEnquiryResponse;
      if (result.ok) {
        router.push(routes.thankYou);
        return;
      }
      idemKey.current = null; // rejected before sending: a corrected resubmit is a new enquiry
      const fields = Object.entries(result.fieldErrors ?? {}).filter(([, m]) => m?.[0]);
      for (const [field, messages] of fields) setError(field as keyof HolidayEnquiryInput, { message: messages![0] });
      if (fields.some(([field]) => (holidayTripFields as readonly string[]).includes(field))) goTo(1);
      setNotice(result.message);
    } catch {
      // Network failure: keep the idempotency key so a retry can't send a duplicate.
      setNotice(`We couldn't reach our server. Check your connection and try again, or call ${phone}.`);
    }
  };

  const input = (invalid?: boolean) =>
    cn(
      "h-11 w-full min-w-0 rounded-xl border bg-white px-3 text-[0.9375rem] text-navy outline-none transition-shadow placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/30",
      invalid ? "border-red-500" : "border-line",
    );
  const a11y = (name: keyof HolidayEnquiryInput) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });
  const setMin = (e: FocusEvent<HTMLInputElement>) => {
    e.currentTarget.min = todayISO();
  };
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  return (
    <form noValidate onSubmit={(e) => handleSubmit(onSubmit)(e)} aria-label="Plan your holiday" className="relative">
      {/* Honeypot: hidden from people and screen readers; bots that fill it are ignored by the server. */}
      <div aria-hidden className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input ref={honeypot} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      {/* Step indicator */}
      <div className="flex items-start justify-between gap-3">
        <h2 id={headingId} ref={stepHeading} tabIndex={-1} className="text-balance font-display text-xl leading-tight text-navy outline-none sm:text-2xl">
          {step === 1 ? tripHeading : "Where should we send it?"}
        </h2>
        <p className="mt-1 shrink-0 text-xs font-semibold text-muted" aria-live="polite">
          Step {step} of 2
        </p>
      </div>
      {step === 1 && tripIntro && <p className="mt-2 text-sm leading-relaxed text-muted">{tripIntro}</p>}
      <div aria-hidden className="mt-3 grid grid-cols-2 gap-1.5">
        <span className="h-1.5 rounded-full bg-primary" />
        <span className={cn("h-1.5 rounded-full transition-colors", step === 2 ? "bg-primary" : "bg-accent-soft")} />
      </div>

      {/* Step 1: trip */}
      <fieldset hidden={step !== 1} className="mt-5">
        <legend className="sr-only">Your trip</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field id={id("destination")} label="Destination" error={errors.destination?.message} className="sm:col-span-2">
            <input
              {...register("destination")}
              {...a11y("destination")}
              list={id("destinations")}
              autoComplete="off"
              placeholder="e.g. Maldives, Dubai, Turkey"
              className={cn(input(!!errors.destination), flashRing(flash === "destination"))}
            />
            <datalist id={id("destinations")}>
              {holidayDestinationSuggestions.map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
          </Field>
          <Field id={id("departureAirport")} label="Flying from" error={errors.departureAirport?.message}>
            <select {...register("departureAirport")} {...a11y("departureAirport")} className={input(!!errors.departureAirport)}>
              <option value="">Choose airport</option>
              {holidayDepartureAirports.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </Field>
          <Field id={id("depart")} label="Departure date" error={errors.depart?.message}>
            <DateInput {...register("depart")} {...a11y("depart")} onFocus={setMin} className={input(!!errors.depart)} />
          </Field>
          <Field id={id("duration")} label="How long?" error={errors.duration?.message}>
            <select {...register("duration")} {...a11y("duration")} className={input(!!errors.duration)}>
              <option value="">Choose length</option>
              {holidayDurations.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field id={id("adults")} label="Adults">
              <select {...register("adults")} id={id("adults")} className={input()}>
                {range(1, 9).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </Field>
            <Field id={id("children")} label="Children">
              <select {...register("children")} id={id("children")} className={input()}>
                {range(0, 8).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field id={id("holidayStyle")} label="Holiday style (optional)">
            <select
              {...register("holidayStyle")}
              id={id("holidayStyle")}
              className={cn(input(), flashRing(flash === "holidayStyle"))}
            >
              <option value="">No preference</option>
              {holidayStyles.map((s) => (
                <option key={s.key} value={s.label}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 self-end text-sm text-navy">
            <input type="checkbox" {...register("flexibleDates")} className="size-5 accent-primary" />
            My dates are flexible
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
          <button
            type="button"
            onClick={next}
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 text-base font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong sm:w-auto"
          >
            Plan my holiday <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
          </button>
          <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary">
            <Phone aria-hidden className="size-4 text-primary" /> Speak to an expert
          </a>
        </div>
      </fieldset>

      {/* Step 2: contact */}
      <fieldset hidden={step !== 2} className="mt-5">
        <legend className="sr-only">Your contact details</legend>
        <p
          className={cn(
            "mb-4 rounded-xl bg-mist px-3.5 py-2.5 text-sm text-navy transition-shadow",
            flash === "summary" && "ring-4 ring-primary/30",
          )}
        >
          <strong>{destination || "Your holiday"}</strong>
          {holidayStyle ? ` · ${holidayStyle}` : ""}: a travel specialist will send ideas and prices for your dates.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field id={id("fullName")} label="Full name" error={errors.fullName?.message} className="sm:col-span-2">
            <input {...register("fullName")} {...a11y("fullName")} autoComplete="name" className={input(!!errors.fullName)} />
          </Field>
          <Field id={id("email")} label="Email address" error={errors.email?.message}>
            <input type="email" {...register("email")} {...a11y("email")} autoComplete="email" className={input(!!errors.email)} />
          </Field>
          <Field id={id("phone")} label="Phone / WhatsApp" error={errors.phone?.message}>
            <input
              type="tel"
              {...register("phone")}
              {...a11y("phone")}
              autoComplete="tel"
              placeholder="+44 7700 900000"
              className={input(!!errors.phone)}
            />
          </Field>
        </div>
        <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-sm text-navy">
          {/* Marketing opt-in: separate and unticked by default (CLAUDE.md rule 5). */}
          <input type="checkbox" {...register("marketingOptIn")} className="mt-0.5 size-4 accent-primary" />
          Email me holiday ideas and offers (optional)
        </label>
        <p className="mt-2 text-xs text-muted">
          We use your details to reply to this enquiry, and to send offers only if you tick the box. See our{" "}
          <Link href={routes.privacy} className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>

        {notice && (
          <div role="status" className="mt-4 rounded-2xl border border-accent-soft bg-accent-soft/50 p-4 text-sm text-navy">
            <p className="flex gap-2 font-semibold">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" /> {notice}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={`tel:${phoneIntl}`} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 font-bold text-white hover:bg-primary-strong">
                <Phone aria-hidden className="size-4" /> {phone}
              </a>
              <a href={`mailto:${email}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-white px-4 font-semibold hover:border-primary">
                <Mail aria-hidden className="size-4 text-primary" /> {email}
              </a>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(1)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-navy hover:border-navy"
          >
            <ArrowLeft aria-hidden className="size-4" /> Back
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong disabled:cursor-wait disabled:opacity-80"
          >
            {isSubmitting ? (
              <>
                <Loader2 aria-hidden className="size-5 animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send my holiday request <ArrowRight aria-hidden className="size-5" />
              </>
            )}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
