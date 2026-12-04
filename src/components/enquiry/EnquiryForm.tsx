"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftRight, ArrowRight, Armchair, CalendarDays, Loader2, Mail, MapPin, Phone, User, type LucideIcon } from "lucide-react";
import { airportLabel, fromSuggestions, toSuggestions } from "@/data/airports";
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

type Tone = "dark" | "light";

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
  tone = "dark",
  heading,
  className,
  layout = "wide",
  dense = false,
  cabinHint,
}: {
  defaultValues?: Partial<EnquiryInput>;
  offerId?: string;
  tone?: Tone;
  heading?: ReactNode;
  className?: string;
  layout?: "wide" | "compact";
  dense?: boolean;
  /** Small note under Cabin class (e.g. on airline pages: cabins vary by airline and route). */
  cabinHint?: string;
}) {
  const compact = layout === "compact";
  const router = useRouter();
  const uid = useId();
  const idemKey = useRef<string | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    setValue,
    getValues,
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
  const [announce, setAnnounce] = useState("");
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { from, to } = (e as CustomEvent<EnquiryPrefill>).detail ?? {};
      const opts = { shouldDirty: true, shouldValidate: true } as const;
      if (from) setValue("from", from, opts);
      if (to) setValue("to", to, opts);
      setAnnounce([from && `Flying from ${from}.`, to && `Destination set to ${to}.`].filter(Boolean).join(" "));
      // Next useful field: From if still empty, otherwise the departure date.
      setFocus(getValues("from") ? "depart" : "from");
    };
    window.addEventListener(ENQUIRY_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(ENQUIRY_PREFILL_EVENT, onPrefill);
  }, [setValue, getValues, setFocus]);

  const trip = useWatch({ control, name: "trip" });
  const depart = useWatch({ control, name: "depart" });
  const dark = tone === "dark";

  const setMinDate = (e: FocusEvent<HTMLInputElement>, floor?: string) => {
    const today = todayISO();
    e.currentTarget.min = floor && floor > today ? floor : today;
  };

  const onSubmit = async (data: EnquiryData) => {
    setServerError(null);
    idemKey.current ??= crypto.randomUUID();
    const search = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries([...search].filter(([k]) => k.startsWith("utm_")).map(([k, v]) => [k, v.slice(0, 100)]));

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          ret: data.trip === "return" ? data.ret : undefined,
          offerId,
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
      invalid ? "border-red-500" : dark ? "border-transparent" : "border-line",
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

  return (
    <form
      noValidate
      onSubmit={(e) => handleSubmit(onSubmit)(e)}
      aria-label="Get a free flight quote"
      className={cn(
        "relative rounded-2xl p-4 sm:p-6",
        dark
          ? "rounded-3xl border border-white/30 bg-gradient-to-b from-white/10 to-navy/25 text-white shadow-[0_0_40px_-8px_rgba(8,169,223,0.35),0_30px_80px_-20px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-lg sm:p-7"
          : "border border-line bg-white text-navy shadow-sm",
        className,
      )}
    >
      {heading}
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>

      {/* Trip type + promise */}
      <div className={cn("flex flex-wrap items-center justify-between gap-3", dense ? "mb-2" : "mb-4")}>
        <fieldset className={cn("flex gap-1 rounded-full p-1", dark ? "border border-white/25 bg-navy/30" : "bg-mist")}>
          <legend className="sr-only">Trip type</legend>
          {(["return", "one-way"] as const).map((t) => (
            <label
              key={t}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold sm:text-base transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2",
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
      </div>

      {/* Trip details */}
      {compact && <StepLabel n={1} dark={dark}>Your trip</StepLabel>}
      {/* Two columns from 352px (From/To, dates side by side) to shorten the form on phones; one column below. */}
      <div className={cn("grid gap-3 min-[22rem]:grid-cols-2", dense && "gap-y-2.5", !compact && "lg:grid-cols-[1fr_1fr_1fr_1fr_1.35fr]")}>
        <Field tone={tone} fieldId={id} name="from" text="From" icon={MapPin} error={errors.from?.message}>
          <input {...register("from")} {...a11y("from")} list={id("from-list")} autoComplete="off" placeholder="e.g. London" className={input(!!errors.from)} />
          <datalist id={id("from-list")}>
            {fromSuggestions.map((a) => (
              <option key={a.code} value={airportLabel(a)} />
            ))}
          </datalist>
        </Field>
        <Field tone={tone} fieldId={id} name="to" text="To" icon={MapPin} error={errors.to?.message}>
          <input {...register("to")} {...a11y("to")} list={id("to-list")} autoComplete="off" placeholder="e.g. Lagos" className={input(!!errors.to)} />
          <datalist id={id("to-list")}>
            {toSuggestions.map((a) => (
              <option key={a.code} value={airportLabel(a)} />
            ))}
          </datalist>
        </Field>
        <Field tone={tone} fieldId={id} name="depart" text="Departure date" icon={CalendarDays} error={errors.depart?.message}>
          <input type="date" {...register("depart")} {...a11y("depart")} onFocus={(e) => setMinDate(e)} className={input(!!errors.depart)} />
        </Field>
        <Field tone={tone} fieldId={id} name="ret" text="Return date" icon={CalendarDays} error={errors.ret?.message} className={cn(trip === "one-way" && "opacity-50")}>
          <input
            type="date"
            {...register("ret")}
            {...a11y("ret")}
            disabled={trip === "one-way"}
            onFocus={(e) => setMinDate(e, depart)}
            className={cn(input(!!errors.ret), "disabled:cursor-not-allowed")}
          />
        </Field>
        <Field tone={tone} fieldId={id} name="adults" text="Passengers" className={cn(compact ? "col-span-full" : "col-span-full lg:col-span-1")}>
          <div className={cn(input(), "flex items-center gap-1 px-1")}>
            <User aria-hidden className="ml-2.5 size-[1.125rem] shrink-0 text-navy/70" />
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

      <div className={cn("flex flex-col gap-4", dense ? "mt-3" : "mt-5", !compact && "lg:flex-row lg:items-center lg:justify-between")}>
        <div className={cn("grid gap-2 text-sm", dark ? "text-white/85" : "text-muted")}>
          {/* Marketing opt-in: separate and unticked by default (CLAUDE.md rule 5). */}
          <label className={cn("flex cursor-pointer items-center gap-2.5", dark && "text-base text-white")}>
            <input type="checkbox" {...register("marketingOptIn")} className="size-5 shrink-0 accent-primary" />
            Email me fare deals (optional)
          </label>
          <p className="text-xs">
            We only use your details to reply to this enquiry. See our{" "}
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
            compact && "w-full",
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden className="size-5 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Get my free quote <ArrowRight aria-hidden className="size-5" />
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
