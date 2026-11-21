"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { Clock, Mail, Phone, Plane } from "lucide-react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const tabs = [
  { key: "enquiry", label: "Flight enquiry", icon: Plane },
  { key: "call", label: "Call us", icon: Phone },
] as const;
type Tab = (typeof tabs)[number]["key"];

/**
 * Flights hero quote card (full width, horizontal form like the homepage hero): WAI-ARIA tabs
 * (arrow keys move between them).
 * "Flight enquiry" is the shared EnquiryForm (same fields, validation and /api/enquiry endpoint).
 * "Call us" shows the confirmed phone and email. There is no call-back form: the API has no
 * call-back request type, so the card says how to get a call instead of pretending to book one.
 */
export default function HeroQuoteCard() {
  const uid = useId();
  const [active, setActive] = useState<Tab>("enquiry");
  const { phone, phoneIntl, phoneLabel, email, emailLabel, quoteNote } = siteConfig.contact;

  const onKey = (e: KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.key === active);
    const next = e.key === "ArrowRight" ? (i + 1) % tabs.length : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length : null;
    if (next === null) return;
    e.preventDefault();
    setActive(tabs[next].key);
    document.getElementById(`${uid}-tab-${tabs[next].key}`)?.focus();
  };

  return (
    <div className="rounded-3xl bg-white p-4 text-navy shadow-2xl shadow-black/30 sm:px-6 sm:py-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-xl leading-tight sm:text-2xl">Get your flight quote</h2>
          <p className="mt-0.5 text-sm leading-5 text-muted">Tell us your plans and a travel agent will send you the fares.</p>
        </div>
        <div
          role="tablist"
          aria-label="How to get your quote"
          onKeyDown={onKey}
          className="grid shrink-0 grid-cols-2 gap-1 rounded-2xl bg-mist p-1 md:w-80"
        >
          {tabs.map(({ key, label, icon: Icon }) => {
            const on = active === key;
            return (
              <button
                key={key}
                id={`${uid}-tab-${key}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`${uid}-panel-${key}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(key)}
                className={cn(
                  "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold transition-colors",
                  on ? "bg-navy text-white shadow-sm" : "text-navy hover:bg-white",
                )}
              >
                <Icon aria-hidden className={cn("size-4", on && key === "enquiry" && "fill-white")} /> {label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel-enquiry`}
        aria-labelledby={`${uid}-tab-enquiry`}
        hidden={active !== "enquiry"}
        className="mt-3"
      >
        <EnquiryForm tone="light" dense className="border-0 bg-transparent p-0 shadow-none sm:p-0" />
      </div>

      <div role="tabpanel" id={`${uid}-panel-call`} aria-labelledby={`${uid}-tab-call`} hidden={active !== "call"} className="mt-3">
        <p className="text-sm leading-6 text-muted">Prefer to talk it through? Our London team can quote you on the phone.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <a
            href={`tel:${phoneIntl}`}
            className="flex min-h-16 items-center gap-4 rounded-2xl bg-primary px-5 text-white transition-colors hover:bg-primary-strong"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-white/15">
              <Phone aria-hidden className="size-5" />
            </span>
            <span>
              <span className="block text-sm text-white/85">{phoneLabel}</span>
              <span className="block font-display text-2xl leading-tight">{phone}</span>
            </span>
          </a>
          <a
            href={`mailto:${email}`}
            className="flex min-h-16 items-center gap-4 rounded-2xl border border-line px-5 transition-colors hover:border-primary"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-accent-soft text-primary">
              <Mail aria-hidden className="size-5" />
            </span>
            <span>
              <span className="block text-sm text-muted">{emailLabel}</span>
              <span className="block font-bold">{email}</span>
            </span>
          </a>
        </div>
        <p className="mt-4 flex items-center gap-2 rounded-xl bg-mist px-4 py-3 text-sm">
          <Clock aria-hidden className="size-4 shrink-0 text-primary" />
          <span>
            Would rather we called you?{" "}
            <button
              type="button"
              onClick={() => setActive("enquiry")}
              className="font-bold text-primary underline-offset-4 hover:underline"
            >
              Send an enquiry
            </button>{" "}
            and we&apos;ll be in touch. {quoteNote}.
          </span>
        </p>
      </div>
    </div>
  );
}
