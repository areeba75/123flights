"use client";

import { ArrowRight } from "lucide-react";
import { prefillEnquiry } from "@/lib/enquiry-prefill";

/** "Get flight quote": fills the page's flight form destination (keeps everything else) and scrolls to it. */
export default function RouteQuoteButton({ to, city, targetId }: { to: string; city: string; targetId: string }) {
  return (
    <button
      type="button"
      onClick={() => prefillEnquiry({ to }, targetId)}
      className="group/btn inline-flex min-h-10 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3 text-xs font-bold text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-strong sm:w-auto sm:px-4 sm:text-sm"
    >
      Get flight quote<span className="sr-only"> to {city}</span>
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
    </button>
  );
}
