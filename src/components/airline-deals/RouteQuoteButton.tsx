"use client";

import { prefillEnquiry } from "@/lib/enquiry-prefill";

/** "Get a quote": fills the page's flight form (from / to only, keeps everything else) and scrolls to it. */
export default function RouteQuoteButton({ from, to, city, targetId, className }: { className: string; from?: string; to: string; city: string; targetId: string }) {
  return (
    <button
      type="button"
      onClick={() => prefillEnquiry(from ? { from, to } : { to }, targetId)}
      className={className}
    >
      Get a quote<span className="sr-only">{from && ` from ${from}`} to {city}</span>
    </button>
  );
}
