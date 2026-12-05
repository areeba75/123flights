import Image from "next/image";
import { MapPin, Phone, Plane } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import AssistMenu, { type AssistLink } from "./AssistMenu";

/** Existing routes only: "Request a callback" opens the contact enquiry form, which collects a phone number. */
const assistLinks: AssistLink[] = [
  { label: "Contact us", href: routes.contact, note: "Phone, email and opening details" },
  { label: "Request a callback", href: `${routes.contact}#enquiry`, note: "Leave your number and trip details" },
  { label: "FAQs", href: "/#faqs", note: "Quick answers about quotes and fares" },
];

const sep = <span aria-hidden className="h-4 w-px bg-white/15" />;

/**
 * Slim navy utility bar above the main header (4 Dec 2026, client brief). Server component; only the
 * "Travel Assistance" dropdown is client-side. It scrolls away with the page while the white header below
 * stays sticky, so the sticky height (and every scroll-mt offset) is unchanged and nothing jumps.
 * Phones: short message + call icon only. Tablet: no badge. Desktop: full bar.
 */
export default function TopBar() {
  const { phone, phoneIntl, phoneLabel } = siteConfig.contact;
  return (
    <div className="relative z-50 bg-navy text-xs text-white/90">
      <div className="container-site flex h-9 items-center justify-between gap-4 lg:h-10 xl:h-12">
        {/* Left: message (+ badge from md) */}
        <p className="flex min-w-0 items-center gap-2.5">
          <Plane aria-hidden className="size-3.5 shrink-0 -rotate-45 fill-lime text-lime" />
          <span className="truncate font-medium sm:hidden">UK Flights &amp; Worldwide</span>
          <span className="hidden truncate font-medium tracking-wide sm:inline">Your journey begins here</span>
          <span className="hidden whitespace-nowrap rounded-full bg-white/10 px-2.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-lime ring-1 ring-white/10 md:inline-block">
            UK Departures
          </span>
          {/* Accreditations: ONLY from siteConfig.accreditations (verified artwork + numbers; CLAUDE.md rule 4). */}
          {siteConfig.accreditations.length > 0 && (
            <span className="ml-1 hidden items-center gap-3 whitespace-nowrap xl:inline-flex">
              <span aria-hidden className="h-4 w-px bg-white/15" />
              {siteConfig.accreditations.map((a) => {
                const content = (
                  <>
                    <span className="relative flex size-6 shrink-0 overflow-hidden rounded-md bg-white p-0.5">
                      <Image src={a.logo.src} alt="" width={a.logo.width} height={a.logo.height} sizes="1.5rem" className="size-full object-contain" />
                    </span>
                    <span className="font-semibold text-white/90">{a.number ?? a.label}</span>
                  </>
                );
                return a.href ? (
                  <a
                    key={a.name}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${a.label}${a.number ? ` (${a.number})` : ""}: check on the CAA website (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 rounded-full py-0.5 pr-1 transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                  >
                    {content}
                  </a>
                ) : (
                  <span key={a.name} className="inline-flex items-center gap-1.5" title={a.label}>
                    {content}
                  </span>
                );
              })}
            </span>
          )}
        </p>

        {/* Right: assistance, phone, location (phone icon only on phones) */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-3 lg:flex">
            <AssistMenu links={assistLinks} />
            {sep}
          </div>
          <a
            href={`tel:${phoneIntl}`}
            aria-label={`${phoneLabel}: ${phone}`}
            className="inline-flex h-8 items-center gap-2 rounded-full px-2 font-semibold tracking-wide text-white transition-colors hover:bg-white/10 hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-lime sm:px-2.5"
          >
            <Phone aria-hidden className="size-3.5 text-lime" />
            <span className="hidden sm:inline">{phone}</span>
          </a>
          <div className="hidden items-center gap-3 md:flex">
            {sep}
            <span className="inline-flex items-center gap-2 font-medium text-white/80">
              <MapPin aria-hidden className="size-3.5 text-lime" />
              United Kingdom
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
