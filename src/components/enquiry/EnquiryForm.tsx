"use client";

import { useId, useRef, useState, type FocusEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Clock, Loader2 } from "lucide-react";
import { airportLabel, fromSuggestions, toSuggestions } from "@/data/airports";
import { routes, siteConfig } from "@/config/site";
import {
  cabinOptions,
  enquirySchema,
  type EnquiryData,
  type EnquiryInput,
  type EnquiryResponse,
} from "@/lib/enquiry";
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
  children,
}: {
  tone: Tone;
  fieldId: (name: string) => string;
  name: string;
  text: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={fieldId(name)} className={cn("text-xs font-semibold uppercase tracking-wide", dark ? "text-white/85" : "text-muted")}>
        {text}
      </label>
      {children}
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
 * - Input is preserved on any error; field errors come from the shared Zod schema (client + server).
 * - Honeypot field + server rate limit + idempotency key (double submit = one email).
 */
export default function EnquiryForm({
  defaultValues,
  offerId,
  tone = "dark",
  heading,
  className,
}: {
  defaultValues?: Partial<EnquiryInput>;
  offerId?: string;
  tone?: Tone;
  heading?: ReactNode;
  className?: string;
}) {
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
      "h-12 w-full min-w-0 rounded-lg border bg-white px-3 text-[0.9375rem] text-navy outline-none transition-shadow placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/40",
      invalid ? "border-red-500" : dark ? "border-transparent" : "border-line",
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
          ? "border border-white/15 bg-navy/55 text-white shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-md"
          : "border border-line bg-white text-navy shadow-sm",
        className,
      )}
    >
      {heading}

      {/* Trip type + promise */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <fieldset className="flex gap-1">
          <legend className="sr-only">Trip type</legend>
          {(["return", "one-way"] as const).map((t) => (
            <label
              key={t}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2",
                trip === t
                  ? dark
                    ? "bg-white text-navy"
                    : "bg-navy text-white"
                  : dark
                    ? "text-white/85 hover:bg-white/10"
                    : "text-muted hover:bg-mist",
              )}
            >
              <input type="radio" value={t} {...register("trip")} className="sr-only" />
              {t === "return" ? "Return" : "One way"}
            </label>
          ))}
        </fieldset>
        <p className={cn("flex items-center gap-1.5 text-sm font-medium", dark ? "text-accent" : "text-primary")}>
          <Clock aria-hidden className="size-4" />
          {siteConfig.contact.quoteNote}
        </p>
      </div>

      {/* Trip details */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_1.35fr]">
        <Field tone={tone} fieldId={id} name="from" text="From" error={errors.from?.message}>
          <input {...register("from")} {...a11y("from")} list={id("from-list")} autoComplete="off" placeholder="e.g. London (LHR)" className={input(!!errors.from)} />
          <datalist id={id("from-list")}>
            {fromSuggestions.map((a) => (
              <option key={a.code} value={airportLabel(a)} />
            ))}
          </datalist>
        </Field>
        <Field tone={tone} fieldId={id} name="to" text="To" error={errors.to?.message}>
          <input {...register("to")} {...a11y("to")} list={id("to-list")} autoComplete="off" placeholder="e.g. Lagos (LOS)" className={input(!!errors.to)} />
          <datalist id={id("to-list")}>
            {toSuggestions.map((a) => (
              <option key={a.code} value={airportLabel(a)} />
            ))}
          </datalist>
        </Field>
        <Field tone={tone} fieldId={id} name="depart" text="Departure date" error={errors.depart?.message}>
          <input type="date" {...register("depart")} {...a11y("depart")} onFocus={(e) => setMinDate(e)} className={input(!!errors.depart)} />
        </Field>
        <Field tone={tone} fieldId={id} name="ret" text="Return date" error={errors.ret?.message} className={cn(trip === "one-way" && "opacity-50")}>
          <input
            type="date"
            {...register("ret")}
            {...a11y("ret")}
            disabled={trip === "one-way"}
            onFocus={(e) => setMinDate(e, depart)}
            className={cn(input(!!errors.ret), "disabled:cursor-not-allowed")}
          />
        </Field>
        <Field tone={tone} fieldId={id} name="adults" text="Passengers" className="sm:col-span-2 lg:col-span-1">
          <div className={cn(input(), "flex items-center gap-1 px-1")}>
            <select {...register("adults")} id={id("adults")} aria-label="Adults" className="h-full min-w-0 flex-1 bg-transparent px-2 outline-none">
              {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "adult" : "adults"}
                </option>
              ))}
            </select>
            <select {...register("children")} aria-label="Children (2–11)" className="h-full min-w-0 flex-1 bg-transparent px-2 text-muted outline-none">
              {Array.from({ length: 9 }, (_, i) => i).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "child" : "children"}
                </option>
              ))}
            </select>
          </div>
        </Field>
      </div>

      {/* Contact details */}
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field tone={tone} fieldId={id} name="cabin" text="Cabin class">
          <select {...register("cabin")} id={id("cabin")} className={input()}>
            {cabinOptions.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>
        <Field tone={tone} fieldId={id} name="fullName" text="Full name" error={errors.fullName?.message}>
          <input {...register("fullName")} {...a11y("fullName")} autoComplete="name" placeholder="Your name" className={input(!!errors.fullName)} />
        </Field>
        <Field tone={tone} fieldId={id} name="email" text="Email address" error={errors.email?.message}>
          <input type="email" {...register("email")} {...a11y("email")} autoComplete="email" placeholder="you@example.com" className={input(!!errors.email)} />
        </Field>
        <Field tone={tone} fieldId={id} name="phone" text="Phone / WhatsApp" error={errors.phone?.message}>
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

      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className={cn("grid gap-2 text-sm", dark ? "text-white/85" : "text-muted")}>
          {/* Marketing opt-in: separate and unticked by default (CLAUDE.md rule 5). */}
          <label className="flex cursor-pointer items-start gap-2">
            <input type="checkbox" {...register("marketingOptIn")} className="mt-0.5 size-4 accent-primary" />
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
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-bold text-white transition-colors hover:bg-primary-strong disabled:cursor-wait disabled:opacity-80"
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
