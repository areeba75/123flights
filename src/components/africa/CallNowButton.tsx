"use client";

import { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * The ads landing pages' main call button (client, 15 Dec 2026: the "Get a quote" CTAs became "Call"). It draws the
 * eye with a soft pulse ring and a ringing phone icon, but only for a few cycles each time it scrolls into view (not
 * an endless loop, WCAG 2.2.2) and never for prefers-reduced-motion (see `.call-now` in globals.css). Transform +
 * opacity only. Fires `<analyticsId>_call_click` (no personal data). The number comes from siteConfig.
 */
const tones = {
  /** Brand button: white text on `bg-primary` (CLAUDE.md primary CTA). */
  primary: { btn: "bg-primary text-white hover:bg-primary-strong", ring: "bg-primary" },
  /** Lime pill with navy text: on dark photos only (hero banner rule). */
  lime: { btn: "bg-lime text-navy-deep hover:bg-white", ring: "bg-lime" },
} as const;

export default function CallNowButton({
  tone = "primary",
  analyticsId,
  label = "Call us now",
  showNumber = true,
  className,
}: {
  tone?: keyof typeof tones;
  analyticsId?: string;
  label?: string;
  /** Appends the number on screens from sm up ("Call us now · 0207 112 9093"). */
  showNumber?: boolean;
  className?: string;
}) {
  const { phone, phoneIntl } = siteConfig.contact;
  const ref = useRef<HTMLAnchorElement>(null);
  const [ringing, setRinging] = useState(false);

  // Restart the attention animation every time the button comes back into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setRinging(e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const t = tones[tone];
  return (
    <a
      ref={ref}
      href={`tel:${phoneIntl}`}
      data-ringing={ringing}
      onClick={() => analyticsId && trackEvent(`${analyticsId}_call_click`, { source_page: window.location.pathname })}
      className={cn(
        "call-now relative inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 text-base font-extrabold shadow-lg shadow-black/20 transition-colors",
        t.btn,
        className,
      )}
    >
      <span aria-hidden className={cn("call-ping pointer-events-none absolute inset-0 -z-10 rounded-full opacity-0", t.ring)} />
      <Phone aria-hidden className="call-ring size-5" />
      <span>
        {label}
        {showNumber && <span className="hidden sm:inline"> · {phone}</span>}
      </span>
      <span className="sr-only">: call our London team on {phone}</span>
    </a>
  );
}
