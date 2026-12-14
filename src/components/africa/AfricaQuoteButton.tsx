"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { prefillEnquiry } from "@/lib/enquiry-prefill";
import { AFRICA_FORM_ID } from "@/data/africa-landing";
import { cn } from "@/lib/utils";

/**
 * Fills the landing page's quote form (destination, and departure airport when given), keeps everything the
 * visitor already typed, then scrolls to the form. The accessible name includes the destination.
 * A real link to #africa-quote: a tap before the page has hydrated (slow phones) still jumps to the form instead of
 * doing nothing; once hydrated, the click also prefills.
 */
export default function AfricaQuoteButton({
  to,
  from,
  label = "Get Flight Quote",
  srLabel,
  variant = "outline",
  className,
  image,
  formId = AFRICA_FORM_ID,
}: {
  to: string;
  from?: string;
  label?: string;
  srLabel: string;
  variant?: "outline" | "solid" | "light";
  className?: string;
  image?: string;
  /** Landing-page form to fill (default: the Africa page's). */
  formId?: string;
}) {
  return (
    <a
      href={`#${formId}`}
      onClick={(e) => {
        e.preventDefault();
        prefillEnquiry(from ? { from, to } : { to }, formId);
      }}
      className={cn(
        "group/btn inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-bold transition-colors",
        variant === "outline" && "border-2 border-primary text-primary hover:bg-primary hover:text-white",
        variant === "solid" && "bg-primary text-white hover:bg-primary-strong",
        variant === "light" && "bg-white text-navy shadow-md hover:bg-accent-soft",
        className,
      )}
    >
      {image && (
        <>
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 11rem, 30vw" className="-z-20 object-cover transition-transform duration-500 motion-safe:group-hover/btn:scale-105" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/30 to-transparent" />
        </>
      )}
      {label}
      <span className="sr-only">: {srLabel}</span>
      {!image && <ArrowRight aria-hidden className="size-4 transition-transform group-hover/btn:translate-x-0.5 motion-reduce:transition-none" />}
    </a>
  );
}
