"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import CallNowButton from "@/components/africa/CallNowButton";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Phones/tablets only (hidden from lg): a slim "Get a flight quote" bar pinned to the bottom of country pages, so the
 * quote is always one tap away on long pages. It appears once the hero (and its CTAs) has scrolled away and hides
 * again over any element marked `data-hide-sticky-cta` (the closing CTA band) and the footer, so it never covers
 * another CTA or the footer links. Transform/opacity only; the global reduced-motion rule removes the slide.
 */
export default function CountryStickyCta({
  countryName,
  quoteHref,
  analyticsId,
  title,
  ctaLabel = "Get a flight quote",
  callPrimary = false,
}: {
  countryName: string;
  quoteHref: string;
  /** Landing pages: fires `<id>_call_click` on the call button (src/lib/analytics.ts). */
  analyticsId?: string;
  /** Bar text (default "Flights to <country>"); holiday pages pass "<country> holidays". */
  title?: string;
  ctaLabel?: string;
  /** Ads landing pages: the main button is a pulsing "Call" instead of the quote link. */
  callPrimary?: boolean;
}) {
  const [heroGone, setHeroGone] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-country-hero]");
    const hide = [...document.querySelectorAll("[data-hide-sticky-cta], footer")];
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setHeroGone(!e.isIntersecting);
        else if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setBlocked(visible.size > 0);
    });
    if (hero) io.observe(hero);
    hide.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const shown = heroGone && !blocked;
  const { phone, phoneIntl } = siteConfig.contact;

  return (
    <div
      data-sticky-cta
      aria-hidden={!shown}
      inert={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(6,29,52,0.08)] backdrop-blur transition-[transform,opacity] duration-300 lg:hidden",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <p className="min-w-0 flex-1 truncate text-sm font-semibold text-navy">{title ?? `Flights to ${countryName}`}</p>
        {callPrimary ? (
          shown && <CallNowButton analyticsId={analyticsId} label="Call us now" showNumber={false} className="min-h-11 shrink-0 px-5 text-sm shadow-none" />
        ) : (
          <>
            <a
              href={`tel:${phoneIntl}`}
              aria-label={`Call us: ${phone}`}
              onClick={() => analyticsId && trackEvent(`${analyticsId}_call_click`, { source_page: window.location.pathname })}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-primary transition-colors hover:border-primary"
            >
              <Phone aria-hidden className="size-4" />
            </a>
            <Link
              href={quoteHref}
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary-strong"
            >
              {ctaLabel} <ArrowRight aria-hidden className="size-4" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
