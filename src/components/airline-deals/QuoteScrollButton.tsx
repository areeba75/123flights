"use client";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Scrolls to an on-page enquiry form and focuses its first field, without changing anything the
 * customer has typed. Smooth scroll unless the visitor prefers reduced motion.
 */
export default function QuoteScrollButton({
  targetId,
  className,
  children = "Get my flight quote",
}: {
  targetId: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const go = () => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    target.querySelector<HTMLElement>("input:not([type=hidden]):not([type=radio]):not([tabindex='-1']), select")?.focus({ preventScroll: true });
  };
  return (
    <button
      type="button"
      onClick={go}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 text-base font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong",
        className,
      )}
    >
      {children} <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}
