"use client";

import { useEffect, useRef, useState } from "react";
import CallNowButton from "@/components/africa/CallNowButton";
import Image from "next/image";
import { ArrowRight, Info, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cabinLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import FlightEnquiryForm, { type EnquiryPrefill, type KnownFlight } from "./FlightEnquiryForm";

export type QuoteSummaryData = {
  routeLabel: string; // "London Heathrow → Lagos"
  tripLabel: string;
  cabinLabel: string;
  airline: string;
  priceGBP: number | null;
  taxesIncluded?: boolean;
  /**
   * "fare": supplier-verified, live fare (price shown) · "expired": a verified fare past its expiry ·
   * "quote": no verified fare (sample/unverified record): route only, never described as available or expired.
   */
  state: FareState;
  /** Destination photo + city for the card header (optional). */
  image?: string;
  toCity?: string;
};

/**
 * Other components (e.g. the hero's button) open the request dialog by dispatching this event.
 * An optional CustomEvent detail (EnquiryPrefill) pre-fills the form.
 */
export const OPEN_QUOTE_EVENT = "open-quote-dialog";

export type FareState = "fare" | "expired" | "quote";

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });

/** The enquiry form starts at 1 adult; the customer sets travellers there. */
const DEFAULT_PAX = { adults: 1, children: 0, infants: 0 };

/**
 * Sticky quote summary (desktop sidebar), compact sticky bar (mobile) and the enquiry dialog.
 * One client island for all three so they share the passenger count and the open state.
 * Native <dialog>: focus moves in on open, Escape closes, focus returns to the trigger.
 */
export default function QuoteActions({ summary, flight }: { summary: QuoteSummaryData; flight: KnownFlight }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [openCount, setOpenCount] = useState(0);
  const [prefill, setPrefill] = useState<EnquiryPrefill | undefined>();
  const { phone, phoneIntl } = siteConfig.contact;

  const open = () => {
    setPrefill(undefined);
    setOpenCount((n) => n + 1); // remount the form so it starts fresh each time
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  useEffect(() => {
    const onOpen = (e: Event) => {
      setPrefill(e instanceof CustomEvent ? (e.detail as EnquiryPrefill | undefined) : undefined);
      setOpenCount((n) => n + 1);
      dialog.current?.showModal();
    };
    window.addEventListener(OPEN_QUOTE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_QUOTE_EVENT, onOpen);
  }, []);

  // Fares are "starting from" prices, not live fares: show the per-person price only. No traveller
  // counter or total here (it would imply live pricing); travellers are asked in the enquiry form.
  const requestedFlight = prefill?.cabin
    ? { ...flight, cabin: prefill.cabin, offerId: undefined, travelWindow: undefined }
    : flight;
  const ctaText = summary.state === "fare" ? "Request this flight" : summary.state === "expired" ? "Request a new quote" : "Check fares for your dates";

  return (
    <>
      {/* ---------- Desktop summary (below lg the sticky bar + inline enquiry section take over) ---------- */}
      <aside aria-labelledby="summary-title" className="hidden overflow-hidden rounded-3xl lg:block border border-line bg-white shadow-xl shadow-navy/5">
        {/* Header: destination photo with the route (one compact block instead of photo + title + route lines). */}
        <div className="relative isolate bg-navy px-6 pb-4 pt-12 text-white">
          {summary.image && <Image src={summary.image} alt="" fill sizes="22rem" className="-z-20 object-cover" />}
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/38 to-transparent" />
          <h2 id="summary-title" className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
            Your flight summary
          </h2>
          <p className="mt-1 font-display text-xl leading-snug">{summary.routeLabel}</p>
          <p className="text-sm text-white/80">
            {summary.tripLabel} · {summary.cabinLabel} · {summary.airline}
          </p>
        </div>
        <div className="p-5">

        {summary.state === "fare" && summary.priceGBP != null ? (
          <div>
            <div className="rounded-2xl bg-mist px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-strong">Starting from</p>
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className="font-display text-4xl tabular-nums text-navy">{gbp.format(summary.priceGBP)}</span>
                <span className="text-sm text-muted">per person</span>
              </p>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-muted">
              <li className="flex gap-1.5">
                <Info aria-hidden className="mt-px size-3.5 shrink-0" />
                Your quote confirms the exact price for your dates and travellers.
              </li>
              <li className="flex gap-1.5">
                <Info aria-hidden className="mt-px size-3.5 shrink-0" />
                {summary.taxesIncluded ? "Includes taxes and fees seen on this fare." : "Taxes and fees are confirmed with your quote."}
              </li>
            </ul>
          </div>
        ) : summary.state === "expired" ? (
          <p className="rounded-xl bg-mist px-4 py-3 text-sm text-navy">
            This fare is no longer available. Ask us for today&apos;s price on this route.
          </p>
        ) : (
          <p className="rounded-xl bg-mist px-4 py-3 text-sm text-navy">
            Fares on this route depend on your dates. Tell us when you&apos;d like to travel and we&apos;ll check them for you.
          </p>
        )}

        <button
          type="button"
          onClick={open}
          className="mt-4 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-base font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong"
        >
          {ctaText} <ArrowRight aria-hidden className="size-5" />
        </button>
        <p className="mt-3 text-center text-xs leading-5 text-muted">
          Final fare and availability will be confirmed by our travel team. Nothing is booked or reserved until you
          approve.
        </p>
        <a
          href={`tel:${phoneIntl}`}
          className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold text-navy transition-colors hover:border-navy"
        >
          <Phone aria-hidden className="size-4 text-primary" /> Speak to a travel expert: {phone}
        </a>
        </div>
      </aside>

      {/* ---------- Mobile sticky bar ---------- */}
      <div data-mobile-bar className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(6,29,52,0.08)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-2">
          <CallNowButton label="Call" showNumber={false} className="isolate shrink-0 rounded-xl px-4 text-sm shadow-none" />
          <p className="hidden min-w-0 text-sm leading-tight sm:block">
            {summary.state === "fare" && summary.priceGBP != null ? (
              <>
                <span className="block text-xs text-muted">Starting from</span>
                <span className="font-display text-xl tabular-nums text-navy">{gbp.format(summary.priceGBP)}</span>
                <span className="text-xs text-muted"> pp</span>
              </>
            ) : (
              <span className="text-muted">{summary.state === "expired" ? "Fare no longer available" : "Fares for your dates"}</span>
            )}
          </p>
          <button
            type="button"
            onClick={open}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-lime px-2 text-sm font-bold text-navy sm:flex-none sm:px-5"
          >
            {ctaText} <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      {/* ---------- Enquiry dialog ---------- */}
      <dialog
        ref={dialog}
        aria-labelledby="enquiry-dialog-title"
        className="dialog-in m-auto w-full max-w-xl rounded-none bg-white p-0 text-navy shadow-2xl backdrop:bg-navy/60 backdrop:backdrop-blur-sm max-sm:h-full max-sm:max-h-full max-sm:max-w-full sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-white px-5 py-4 sm:px-7">
          <div>
            <h2 id="enquiry-dialog-title" className="font-display text-xl">
              Request this flight
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              {summary.routeLabel} · {summary.tripLabel} · {cabinLabel[requestedFlight.cabin]}
            </p>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-mist">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="px-5 py-6 sm:px-7">
          {openCount > 0 && <FlightEnquiryForm key={openCount} flight={requestedFlight} passengers={DEFAULT_PAX} prefill={prefill} />}
        </div>
      </dialog>
    </>
  );
}

/** Spacer so the mobile sticky bar never covers the end of the page. */
export function MobileBarSpacer({ className }: { className?: string }) {
  return <div aria-hidden className={cn("h-24 lg:hidden", className)} />;
}
