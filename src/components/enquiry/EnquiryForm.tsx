"use client";

import DateInput from "../DateInput";

import { useEffect, useId, useRef, useState, type FocusEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftRight, ArrowRight, Armchair, CalendarDays, Loader2, Mail, MapPin, Phone, Plane, ShieldCheck, Tag, User, type LucideIcon } from "lucide-react";
import { airportLabel, fromSuggestions, toSuggestions, type Airport } from "@/data/airports";
import { routes, siteConfig } from "@/config/site";
import {
  cabinOptions,
  enquirySchema,
  type EnquiryData,
  type EnquiryInput,
  type EnquiryResponse,
} from "@/lib/enquiry";
import { ENQUIRY_PREFILL_EVENT, type EnquiryPrefill } from "@/lib/enquiry-prefill";
import { cn } from "@/lib/utils";
import { attributionParams } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";

type Tone = "dark" | "light";

/** Benefits strip beside the trip tabs on the homepage hero card (service statements, no claims). */
const heroBenefits: { icon: LucideIcon; text: string }[] = [
  { icon: Tag, text: "Great-value airfares" },
  { icon: CalendarDays, text: "Flexible travel options" },
  { icon: ShieldCheck, text: "Trusted UK agency" },
];

// Local YYYY-MM-DD, read on focus (not during render) so prerendering stays deterministic.
const todayISO = () => new Date().toLocaleDateString("en-CA");

// Defined outside the form so React keeps the same component between renders (inputs keep focus).
function Field({
  tone,
  fieldId,
  name,
  text,
  error,
  className,
  icon: Icon,
  children,
}: {
  tone: Tone;
  fieldId: (name: string) => string;
  name: string;
  text: string;
  error?: string;
  className?: string;
  /** Leading icon inside the input (decorative; the label names the field). */
  icon?: LucideIcon;
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={fieldId(name)} className={cn("text-sm font-semibold", dark ? "text-white/90" : "text-navy")}>
        {text}
      </label>
      {Icon ? (
        <div className="relative [&>input]:pl-9 [&>select]:pl-9 sm:[&>input]:pl-10 sm:[&>select]:pl-10">
          {children}
          <Icon aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-[1.125rem] -translate-y-1/2 text-navy/70 sm:left-3.5" />
        </div>
      ) : (
        children
      )}
      {error && (
        <p id={fieldId(`${name}-error`)} className={cn("text-xs font-medium", dark ? "text-red-200" : "text-red-700")}>
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Lead-capture form: trip details + contact details → POST /api/enquiry → /thank-you.
 * - "dark": glass panel over hero photos. "light": white card on light pages.
 * - layout "wide" (default): full-width rows. "compact": two columns, for a narrow side card.
 * - dense: tighter spacing and 44 px inputs (still WCAG target size), for the Flights hero card.
 * - Input is preserved on any error; field errors come from the shared Zod schema (client + server).
 * - Honeypot field + server rate limit + idempotency key (double submit = one email).
 * - Other sections can pre-fill From / To via prefillEnquiry() (src/lib/enquiry-prefill.ts): only
 *   those fields change; everything else the customer typed is kept.
 */
export default function EnquiryForm({
  defaultValues,
  offerId,
  airline,
  interest,
  analyticsId,
  extras = false,
  tone = "dark",
  heading,
  className,
  layout = "wide",
  dense = false,
  cabinHint,
  destinationPlaceholder,
  destinationAirports = toSuggestions,
  hero = false,
  destinationPage = false,
}: {
  defaultValues?: Partial<EnquiryInput>;
  offerId?: string;
  /** Airline of the route/fare the visitor came from (e.g. /request-a-quote?offer=…): sent to the team email. */
  airline?: string;
  /** Trip-interest id (src/data/trip-interests.ts), e.g. "rome-venice": sent with the enquiry for the team email. */
  interest?: string;
  /**
   * Conversion events (src/lib/analytics.ts), e.g. "africa" → africa_form_start (first interaction, once) and
   * africa_quote_submit_success (ONLY after the server confirms delivery). No personal data in events.
   */
  analyticsId?: string;
  /** Show the optional extras: an infants count (under 2) and an "Additional requirements" box (schema: infants, notes). */
  extras?: boolean;
  tone?: Tone;
  heading?: ReactNode;
  className?: string;
  layout?: "wide" | "compact" | "panel";
  dense?: boolean;
  /** Small note under Cabin class (e.g. on airline pages: cabins vary by airline and route). */
  cabinHint?: string;
  destinationPlaceholder?: string;
  destinationAirports?: Airport[];
  /**
   * Homepage hero card (4 Dec 2026, client): gradient card, sliding segmented trip tabs, benefits strip
   * beside the tabs, polished inputs, gradient CTA with a plane icon, compact one-line bottom row.
   * Visual only: fields, validation and submission are identical. Use with tone="light".
   */
  hero?: boolean;
  destinationPage?: boolean;
}) {
  const compact = layout === "compact";
  const panel = layout === "panel";
  const router = useRouter();
  const uid = useId();
  const idemKey = useRef<string | null>(null);
  const started = useRef(false); // analytics: form_start fires once
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    setValue,
    getValues,
    getFieldState,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, EnquiryData>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      trip: "return",
      from: "",
      to: "",
      depart: "",
      ret: "",
      adults: 1,
      children: 0,
      cabin: "economy",
      fullName: "",
      email: "",
      phone: "",
      marketingOptIn: false,
      ...defaultValues,
    },
  });

  // Pre-fill from other sections (e.g. airline route cards). Sets only the fields given.
  const [selection, setSelection] = useState<EnquiryPrefill>();
  const [announce, setAnnounce] = useState("");
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { from, to, route } = (e as CustomEvent<EnquiryPrefill>).detail ?? {};
      if (destinationPage) {
        setSelection(route ? { from, to, route } : undefined);
        if (route) {
          if (route.cabin && !getFieldState("cabin").isDirty) setValue("cabin", route.cabin);
          if (route.trip && !getFieldState("trip").isDirty) setValue("trip", route.trip);
        }
      }
      const opts = { shouldDirty: true, shouldValidate: true } as const;
      if (from) setValue("from", from, opts);
      if (to) setValue("to", to, opts);
      setAnnounce([from && `Flying from ${from}.`, to && `Destination set to ${to}.`].filter(Boolean).join(" "));
      // Move focus to the FORM (not an input): keyboard/screen-reader users land in the form and the live region
      // announces the change, but no field is "touched". Focusing an empty input made the next click elsewhere blur
      // it, show "Where are you flying from?" and shift the layout mid-click, so that click was lost (7 Dec 2026).
      formRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener(ENQUIRY_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(ENQUIRY_PREFILL_EVENT, onPrefill);
  }, [setValue, getValues, getFieldState, setFocus, destinationPage]);

  const trip = useWatch({ control, name: "trip" });
  const depart = useWatch({ control, name: "depart" });
  const [origin, destination, cabin] = useWatch({ control, name: ["from", "to", "cabin"] });
  const selectedRoute = selection?.from === origin && selection?.to === destination ? selection?.route : undefined;
  const dark = tone === "dark";

  const setMinDate = (e: FocusEvent<HTMLInputElement>, floor?: string) => {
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
          offerId: selectedRoute && selectedRoute.trip === trip && selectedRoute.cabin === cabin ? selectedRoute.offerId : offerId,
          airline: selectedRoute?.airline ?? airline,
          interest,
          sourcePage: window.location.pathname,
          utm,
          website: honeypot.current?.value ?? "",
          idempotencyKey: idemKey.current,
        }),
      });
      const result = (await res.json()) as EnquiryResponse;
      if (result.ok) {
        // Server-confirmed delivery only (never on the button click); delivered:false = honeypot, no event.
        if (analyticsId && result.delivered) trackEvent(`${analyticsId}_quote_submit_success`, { source_page: window.location.pathname });
        router.push(routes.thankYou);
        return;
      }
      idemKey.current = null; // rejected before sending: a corrected resubmit is a new enquiry
      for (const [field, messages] of Object.entries(result.fieldErrors ?? {})) {
        if (messages?.[0]) setError(field as keyof EnquiryInput, { message: messages[0] });
      }
      setServerError(result.message);
    } catch {
      // Network failure: keep the idempotency key so a retry can't send a duplicate.
      setServerError(`We couldn't reach our server. Check your connection and try again, or call ${siteConfig.contact.phone}.`);
    }
  };

  const id = (name: string) => `${uid}-${name}`;
  const input = (invalid?: boolean) =>
    cn(
      (dense ? "h-11" : "h-12") + " w-full min-w-0 rounded-xl border bg-white px-3 text-[0.9375rem] text-navy outline-none transition-shadow placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/40",
      hero && "shadow-[0_1px_2px_rgba(16,45,70,0.06)] transition-[border-color,box-shadow] duration-200 placeholder:text-muted hover:border-primary/45",
      invalid ? "border-red-500" : dark ? "border-transparent" : hero ? "border-navy/15" : "border-line",
    );

  const cabinField = (
        <Field tone={tone} fieldId={id} name="cabin" text="Cabin class" icon={Armchair} className={compact ? "col-span-full" : undefined}>
          <select {...register("cabin")} id={id("cabin")} aria-describedby={cabinHint ? id("cabin-hint") : undefined} className={input()}>
            {cabinOptions.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          {cabinHint && (
            <p id={id("cabin-hint")} className={cn("text-xs", tone === "dark" ? "text-white/75" : "text-muted")}>
              {cabinHint}
            </p>
          )}
        </Field>
  );

  const a11y = (name: keyof EnquiryInput) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-error`) : undefined,
  });

  const notesField = extras && (
    <Field tone={tone} fieldId={id} name="notes" text={panel ? "Additional requirements" : "Additional requirements (optional)"} error={errors.notes?.message} className="col-span-full">
      <textarea
        {...register("notes")}
        {...a11y("notes")}
        rows={panel ? 2 : 1}
        maxLength={500}
        placeholder="e.g. extra baggage, a preferred airline, flexible dates"
        className={cn(input(!!errors.notes), "min-h-0 resize-y py-3 pl-3.5", panel && "h-auto min-h-14 py-2")}
      />
    </Field>
  );

  return (
    <form
      ref={formRef}
      tabIndex={-1}
      noValidate
      onFocus={(e) => {
        // A real field, not the form container itself (focused after a prefill).
        if (!analyticsId || started.current || e.target === e.currentTarget) return;
        started.current = true;
        trackEvent(`${analyticsId}_form_start`, { source_page: window.location.pathname });
      }}
      onSubmit={(e) => handleSubmit(onSubmit)(e)}
      aria-label="Get a free flight quote"
      className={cn(
        "relative rounded-2xl p-4 sm:p-6",
        dark
          ? "rounded-3xl border border-white/30 bg-navy-deep/80 text-white shadow-[0_0_40px_-8px_rgba(8,169,223,0.35),0_30px_80px_-20px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-lg sm:p-7"
          : hero
            ? "rounded-[1.75rem] border border-navy/10 bg-gradient-to-b from-white via-white to-accent-soft/70 text-navy shadow-[0_1px_3px_rgba(16,45,70,0.06),0_12px_24px_-12px_rgba(16,45,70,0.16),0_32px_64px_-28px_rgba(9,117,168,0.32)] sm:px-6 sm:py-5"
            : "border border-line bg-white text-navy shadow-sm",
        className,
      )}
    >
      {!panel && heading}
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>

      {/* Trip type (+ benefits strip on the homepage hero card) */}
      <div className={cn("flex flex-wrap items-center justify-between gap-3", dense ? "mb-2" : "mb-4", panel && "mb-3 gap-y-2 border-b border-line pb-3")}>
        {panel && heading}
        {destinationPage && (
          <div className="text-base font-bold text-navy" aria-live="polite">
            {selectedRoute ? (
              <span className="inline-flex flex-wrap items-center gap-2">
                {selectedRoute.airline} selected
                <button type="button" onClick={() => setSelection(undefined)} className="min-h-11 text-sm font-semibold text-primary underline">Any airline</button>
              </span>
            ) : "Get your free flight quote"}
          </div>
        )}
        {hero ? (
          // Segmented control: the gradient thumb slides between the two options (transform only).
          <fieldset className="relative grid grid-cols-2 rounded-full bg-mist p-1 ring-1 ring-navy/5">
            <legend className="sr-only">Trip type</legend>
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-gradient-to-r from-primary-strong to-primary shadow-md shadow-primary/30 transition-transform duration-300 ease-out motion-reduce:transition-none",
                trip === "one-way" && "translate-x-full",
              )}
            />
            {(["return", "one-way"] as const).map((t) => (
              <label
                key={t}
                className={cn(
                  "relative inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-300 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 sm:px-6 sm:text-base",
                  trip === t ? "text-white" : "text-navy hover:bg-white/70",
                )}
              >
                <input type="radio" value={t} {...register("trip")} className="sr-only" />
                {t === "return" ? <ArrowLeftRight aria-hidden className="size-[1.125rem]" /> : <ArrowRight aria-hidden className="size-[1.125rem]" />}
                {t === "return" ? "Return" : "One way"}
              </label>
            ))}
          </fieldset>
        ) : (
        <fieldset className={cn("flex gap-1 rounded-full p-1", dark ? "border border-white/25 bg-navy/30" : "bg-mist")}>
          <legend className="sr-only">Trip type</legend>
          {(["return", "one-way"] as const).map((t) => (
            <label
              key={t}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold sm:text-base transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2",
                panel && "gap-1.5 px-3 sm:text-sm",
                trip === t
                  ? dark
                    ? "bg-white text-navy shadow-md shadow-black/20"
                    : "bg-primary-strong text-white shadow-sm"
                  : dark
                    ? "text-white/85 hover:bg-white/10"
                    : "text-muted hover:bg-white",
              )}
            >
              <input type="radio" value={t} {...register("trip")} className="sr-only" />
              {t === "return" ? <ArrowLeftRight aria-hidden className="size-5" /> : <ArrowRight aria-hidden className="size-5" />}
              {t === "return" ? "Return" : "One way"}
            </label>
          ))}
        </fieldset>
        )}
        {hero && (
          // Service points only (no prices or claims); hidden on phones to keep the form short.
          <ul className="hidden items-center divide-x divide-primary/15 rounded-full border border-primary/10 bg-accent-soft/70 py-1.5 text-sm font-semibold text-navy md:flex">
            {heroBenefits.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 px-4">
                <span aria-hidden className="flex size-7 items-center justify-center rounded-full bg-green/25 text-green-strong">
                  <Icon className="size-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Trip details */}
      {compact && <StepLabel n={1} dark={dark}>Your trip</StepLabel>}
      {/* Two columns from 352px (From/To, dates side by side) to shorten the form on phones; one column below. */}
      <div className={cn("grid gap-3 min-[22rem]:grid-cols-2", dense && "gap-y-2.5", !compact && (extras ? "lg:grid-cols-[1fr_1fr_1fr_1fr_2.25fr]" : "lg:grid-cols-[1fr_1fr_1fr_1fr_1.35fr]"))}>
        <Field tone={tone} fieldId={id} name="from" text="From" icon={destinationPage ? undefined : MapPin} error={errors.from?.message}>
          {destinationPage ? (
            <select {...register("from")} {...a11y("from")} className={input(!!errors.from)}>
              <option value="">UK airport</option>
              {fromSuggestions.map(a => <option key={a.code} value={airportLabel(a)}>{a.city} ({a.code})</option>)}
            </select>
          ) : (
            <>
              <input {...register("from")} {...a11y("from")} list={id("from-list")} autoComplete="off" placeholder={panel ? "London" : "e.g. London"} className={input(!!errors.from)} />
              <datalist id={id("from-list")}>
                {fromSuggestions.map((a) => (
                  <option key={a.code} value={airportLabel(a)} />
                ))}
              </datalist>
            </>
          )}
        </Field>
        <Field tone={tone} fieldId={id} name="to" text="To" icon={destinationPage ? undefined : MapPin} error={errors.to?.message}>
          {destinationPage ? (
            <select {...register("to")} {...a11y("to")} className={input(!!errors.to)}>
              {destinationAirports.map(a => <option key={a.code} value={airportLabel(a)}>{a.city} ({a.code})</option>)}
            </select>
          ) : (
            <>
              <input {...register("to")} {...a11y("to")} list={id("to-list")} autoComplete="off" placeholder={destinationPlaceholder ?? (panel ? "Lagos" : "e.g. Lagos")} className={input(!!errors.to)} />
              <datalist id={id("to-list")}>
                {destinationAirports.map((a) => (
                  <option key={a.code} value={airportLabel(a)} />
                ))}
              </datalist>
            </>
          )}
        </Field>
        <Field tone={tone} fieldId={id} name="depart" text="Departure date" icon={panel || destinationPage ? undefined : CalendarDays} error={errors.depart?.message}>
          <DateInput {...register("depart")} {...a11y("depart")} onFocus={(e) => setMinDate(e)} className={input(!!errors.depart)} />
        </Field>
        <Field tone={tone} fieldId={id} name="ret" text="Return date" icon={panel || destinationPage ? undefined : CalendarDays} error={errors.ret?.message} className={cn(trip === "one-way" && "opacity-50")}>
          <DateInput
            {...register("ret")}
            {...a11y("ret")}
            disabled={trip === "one-way"}
            onFocus={(e) => setMinDate(e, depart)}
            className={cn(input(!!errors.ret), "disabled:cursor-not-allowed")}
          />
        </Field>
        <Field tone={tone} fieldId={id} name="adults" text="Passengers" error={extras ? errors.infants?.message : undefined} className={cn(compact ? "col-span-full" : "col-span-full lg:col-span-1")}>
          <div className={cn(input(), "flex items-center gap-1 px-1", panel && "[&>select]:px-1 [&>select]:text-sm")}>
            {!panel && !destinationPage && <User aria-hidden className="ml-2.5 size-[1.125rem] shrink-0 text-navy/70" />}
            <select {...register("adults")} id={id("adults")} aria-label="Adults" className={cn("h-full min-w-0 flex-1 bg-transparent outline-none", compact ? "px-1 text-sm" : "px-2")}>
              {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "adult" : "adults"}
                </option>
              ))}
            </select>
            <select {...register("children")} aria-label="Children (2–11)" className={cn("h-full min-w-0 flex-1 bg-transparent text-muted outline-none", compact ? "px-1 text-sm" : "px-2")}>
              {Array.from({ length: 9 }, (_, i) => i).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "child" : "children"}
                </option>
              ))}
            </select>
            {extras && (
              <select {...register("infants")} aria-label="Infants (under 2)" className={cn("h-full min-w-0 flex-1 bg-transparent text-muted outline-none", compact ? "px-1 text-sm" : "px-2")}>
                {Array.from({ length: 5 }, (_, i) => i).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "infant" : "infants"}
                  </option>
                ))}
              </select>
            )}
          </div>
        </Field>
        {compact && cabinField}
      </div>

      {/* Contact details */}
      {compact && <StepLabel n={2} dark={dark} className="mt-5">Your details</StepLabel>}
      <div className={cn("grid gap-3 sm:grid-cols-2", dense && "gap-y-2.5", compact ? "" : cn(dense ? "mt-2.5" : "mt-3", "lg:grid-cols-4"))}>
        {!compact && cabinField}
        <Field tone={tone} fieldId={id} name="fullName" text="Full name" icon={User} error={errors.fullName?.message} className={cn(compact && "sm:col-span-2")}>
          <input {...register("fullName")} {...a11y("fullName")} autoComplete="name" placeholder="Your name" className={input(!!errors.fullName)} />
        </Field>
        <Field tone={tone} fieldId={id} name="email" text="Email address" icon={Mail} error={errors.email?.message}>
          <input type="email" {...register("email")} {...a11y("email")} autoComplete="email" placeholder="you@example.com" className={input(!!errors.email)} />
        </Field>
        <Field tone={tone} fieldId={id} name="phone" text="Phone / WhatsApp" icon={Phone} error={errors.phone?.message}>
          <input type="tel" {...register("phone")} {...a11y("phone")} autoComplete="tel" placeholder="+44 7700 900000" className={input(!!errors.phone)} />
        </Field>
        {panel && extras ? (
          <details open={errors.notes ? true : undefined} className="group col-span-full">
            <summary className="flex min-h-8 w-fit cursor-pointer list-none items-center gap-2 text-sm font-semibold text-primary [&::-webkit-details-marker]:hidden">
              <span aria-hidden className="text-lg leading-none group-open:rotate-45">+</span>
              Add travel requirements <span className="text-xs font-normal text-muted">(optional)</span>
            </summary>
            <div className="pt-1">{notesField}</div>
          </details>
        ) : notesField}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input ref={honeypot} id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {serverError && (
        <p role="alert" className={cn("mt-4 rounded-lg px-4 py-3 text-sm font-medium", dark ? "bg-red-500/20 text-red-100" : "bg-red-50 text-red-800")}>
          {serverError}
        </p>
      )}

      <div className={cn("flex flex-col gap-4", dense || hero ? "mt-3.5" : "mt-5", !compact && "lg:flex-row lg:items-center lg:justify-between", panel && "mt-2 gap-3 border-t border-line pt-3 sm:flex-row sm:items-center sm:justify-between")}>
        <div
          className={cn(
            "grid gap-2 text-sm",
            dark ? "text-white/85" : "text-muted",
            hero && "md:flex md:items-center md:gap-0",
          )}
        >
          {/* Marketing opt-in: separate and unticked by default (CLAUDE.md rule 5). */}
          <label className={cn("flex cursor-pointer items-center gap-2.5", dark && "text-base text-white", hero && "font-medium text-navy md:shrink-0 md:pr-4")}>
            <input type="checkbox" {...register("marketingOptIn")} className="size-5 shrink-0 accent-primary" />
            Email me fare deals (optional)
          </label>
          <p className={cn("text-xs", hero && "md:border-l md:border-navy/15 md:pl-4")}>
            We use your details to reply to this enquiry, and to send offers only if you tick the box. See our{" "}
            <Link href={routes.privacy} className="underline underline-offset-2">
              privacy policy
            </Link>
            .
          </p>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-bold text-white transition-colors hover:bg-primary-strong disabled:cursor-wait disabled:opacity-80",
            dark && !compact && "min-h-14 bg-gradient-to-r from-primary via-primary to-accent px-10 text-lg shadow-[0_10px_30px_-6px_rgba(8,169,223,0.7)] ring-1 ring-white/25 hover:from-primary-strong hover:via-primary",
            destinationPage && "flight-action shrink-0",
            compact && "w-full",
            panel && "min-h-11 shrink-0 px-5 text-sm",
            hero &&
              "group min-h-13 w-full shrink-0 gap-2.5 bg-gradient-to-r from-primary-strong to-primary px-9 text-lg shadow-[0_10px_24px_-8px_rgba(9,117,168,0.65)] transition-[transform,box-shadow,filter] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-8px_rgba(9,117,168,0.7)] hover:brightness-110 disabled:translate-y-0 disabled:brightness-100 motion-reduce:hover:translate-y-0 lg:w-auto",
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden className="size-5 animate-spin" /> Sending…
            </>
          ) : (
            <>
              {hero && <Plane aria-hidden className="size-5 fill-white/90" />}
              Get my free quote{" "}
              <ArrowRight aria-hidden className={cn("size-5", hero && "transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none")} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

/** Small numbered step heading, used by the compact layout to split trip and contact fields. */
function StepLabel({ n, dark, className, children }: { n: number; dark: boolean; className?: string; children: ReactNode }) {
  return (
    <p className={cn("mb-3 flex items-center gap-2 text-sm font-bold", dark ? "text-white" : "text-navy", className)}>
      <span className={cn("flex size-6 items-center justify-center rounded-full text-xs", dark ? "bg-white text-navy" : "bg-accent-soft text-primary")}>
        {n}
      </span>
      {children}
      <span aria-hidden className={cn("ml-1 h-px flex-1", dark ? "bg-white/20" : "bg-line")} />
    </p>
  );
}
