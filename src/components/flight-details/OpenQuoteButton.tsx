"use client";

import { ArrowRight } from "lucide-react";
import type { EnquiryPrefill } from "./FlightEnquiryForm";
import { OPEN_QUOTE_EVENT } from "./QuoteActions";

/** Opens the flight request dialog owned by QuoteActions (same form, same /api/enquiry). */
export function openQuoteDialog(prefill?: EnquiryPrefill) {
  window.dispatchEvent(new CustomEvent(OPEN_QUOTE_EVENT, { detail: prefill }));
}

export default function OpenQuoteButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={() => openQuoteDialog()} className={className}>
      {children} <ArrowRight aria-hidden className="size-5" />
    </button>
  );
}
