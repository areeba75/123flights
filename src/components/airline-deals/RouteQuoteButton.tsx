"use client";

import { ArrowRight } from "lucide-react";
import { prefillEnquiry } from "@/lib/enquiry-prefill";

/** "Get a quote": fills the page's flight form (from / to only, keeps everything else) and scrolls to it. */
export default function RouteQuoteButton({ from, to, city, targetId }: { from?: string; to: string; city: string; targetId: string }) {
  return (
    <button
      type="button"
      onClick={() => prefillEnquiry(from ? { from, to } : { to }, targetId)}
      className="group/btn inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-primary px-4 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
    >
      Get a quote<span className="sr-only"> to {city}</span>
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
    </button>
  );
}
