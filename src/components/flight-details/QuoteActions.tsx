"use client";

import { useRef, useState } from "react";
import { ArrowRight, Info, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import FlightEnquiryForm, { type KnownFlight } from "./FlightEnquiryForm";

export type QuoteSummaryData = {
  routeLabel: string; // "London Heathrow → Lagos"
  tripLabel: string;
  cabinLabel: string;
  airline: string;
  priceGBP: number;
  taxesIncluded?: boolean;
  lastChecked: string; // formatted
  live: boolean;
};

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
  const { phone, phoneIntl } = siteConfig.contact;

  const open = () => {
    setOpenCount((n) => n + 1); // remount the form so it starts fresh each time
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  // Fares are "starting from" prices, not live fares: show the per-person price only. No traveller
  // counter or total here (it would imply live pricing); travellers are asked in the enquiry form.
  const ctaText = summary.live ? "Request this flight" : "Request a new quote";

  return (
    <>
      {/* ---------- Desktop / tablet summary ---------- */}
      <aside aria-labelledby="summary-title" className="rounded-3xl border border-line bg-white p-6 shadow-xl shadow-navy/5">
        <h2 id="summary-title" className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
          Your flight summary
        </h2>
        <p className="mt-3 font-display text-xl leading-snug text-navy">{summary.routeLabel}</p>
        <p className="mt-1 text-sm text-muted">
          {summary.tripLabel} · {summary.cabinLabel} · {summary.airline}
        </p>

        {summary.live ? (
          <div className="mt-5 border-t border-line pt-5">
            <div className="rounded-2xl bg-mist px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-strong">Starting from</p>
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className="font-display text-4xl tabular-nums text-navy">{gbp.format(summary.priceGBP)}</span>
                <span className="text-sm text-muted">per person</span>
              </p>
              <p className="mt-1 text-xs text-muted">Indicative fare, not a live price.</p>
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
              <li className="flex gap-1.5">
                <Info aria-hidden className="mt-px size-3.5 shrink-0" />
                Last checked {summary.lastChecked}.
              </li>
            </ul>
          </div>
        ) : (
          <p className="mt-5 rounded-xl bg-mist px-4 py-3 text-sm text-navy">
            This fare is no longer available. Ask us for today&apos;s price on this route.
          </p>
        )}

        <button
          type="button"
          onClick={open}
          className="mt-5 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-base font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong"
        >
          {ctaText} <ArrowRight aria-hidden className="size-5" />
        </button>
        <p className="mt-3 text-center text-xs leading-5 text-muted">
          Final fare and availability will be confirmed by our travel team. Nothing is booked or reserved until you
          approve.
        </p>
        <a
          href={`tel:${phoneIntl}`}
          className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line text-sm font-semibold text-navy transition-colors hover:border-navy"
        >
          <Phone aria-hidden className="size-4 text-primary" /> Speak to a travel expert: {phone}
        </a>
      </aside>

      {/* ---------- Mobile sticky bar ---------- */}
      <div data-mobile-bar className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(6,29,52,0.08)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
          <p className="min-w-0 text-sm leading-tight">
            {summary.live ? (
              <>
                <span className="block text-xs text-muted">Starting from</span>
                <span className="font-display text-xl tabular-nums text-navy">{gbp.format(summary.priceGBP)}</span>
                <span className="text-xs text-muted"> pp</span>
              </>
            ) : (
              <span className="text-muted">Fare no longer available</span>
            )}
          </p>
          <button
            type="button"
            onClick={open}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white"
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
              {summary.routeLabel} · {summary.tripLabel} · {summary.cabinLabel}
            </p>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-mist">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="px-5 py-6 sm:px-7">
          {openCount > 0 && <FlightEnquiryForm key={openCount} flight={flight} passengers={DEFAULT_PAX} />}
        </div>
      </dialog>
    </>
  );
}

/** Spacer so the mobile sticky bar never covers the end of the page. */
export function MobileBarSpacer({ className }: { className?: string }) {
  return <div aria-hidden className={cn("h-24 lg:hidden", className)} />;
}
