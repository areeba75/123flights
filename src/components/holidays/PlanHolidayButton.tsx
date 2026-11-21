"use client";

import { ArrowRight } from "lucide-react";
import { scrollToHolidayForm } from "@/lib/holiday-prefill";
import { cn } from "@/lib/utils";

/** "Plan my holiday": scrolls to the holiday enquiry form without changing anything already entered. */
export default function PlanHolidayButton({ className, children = "Plan my holiday" }: { className?: string; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={scrollToHolidayForm}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong",
        className,
      )}
    >
      {children} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}
