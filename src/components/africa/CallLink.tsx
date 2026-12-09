"use client";

import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Click-to-call with the verified number from siteConfig. Fires `<analyticsId>_call_click` (no personal data). */
export default function CallLink({
  label,
  analyticsId = "africa",
  className,
}: {
  label?: string;
  analyticsId?: string;
  className?: string;
}) {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <a
      href={`tel:${phoneIntl}`}
      onClick={() => trackEvent(`${analyticsId}_call_click`, { source_page: window.location.pathname })}
      className={cn("inline-flex min-h-12 items-center gap-2 rounded-full font-bold transition-colors", className)}
    >
      <Phone aria-hidden className="size-4" />
      {label ?? phone}
      {label && <span className="sr-only">: {phone}</span>}
    </a>
  );
}
