import Image from "next/image";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import OpenQuoteButton from "./OpenQuoteButton";

/**
 * "Meet your travel experts": editorial trust section that replaces the generic "Need a hand?"
 * CTA on the flight details page. No staff names, photos, qualifications or guarantees: only the
 * confirmed contact details (siteConfig.contact). Photo is a travel scene, not an agent.
 * Buttons: phone (tel:) and the flight's enquiry dialog (OpenQuoteButton, same form and API).
 */
export default function TravelExperts({ route }: { route: string }) {
  const { phone, phoneIntl, phoneLabel, quoteNote } = siteConfig.contact;
  return (
    <section aria-labelledby="experts-title" className="bg-white py-12 sm:py-16">
      <div className="container-site">
        <div className="grid overflow-hidden rounded-3xl bg-gradient-to-br from-accent-soft/70 via-white to-mist ring-1 ring-line md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative min-h-56 md:min-h-full">
            <Image
              src="/images/flights/family-gate.jpg"
              alt="A father and his young daughter watch an aircraft from the airport gate"
              fill
              sizes="(min-width: 1024px) 30rem, (min-width: 768px) 45vw, 100vw"
              className="object-cover object-[45%_78%]"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-navy/30 via-transparent to-transparent" />
            <a
              href={`tel:${phoneIntl}`}
              className="absolute right-4 top-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur transition-colors hover:bg-white"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-white">
                <Phone aria-hidden className="size-4" />
              </span>
              <span className="text-sm leading-tight">
                <span className="block text-muted">{phoneLabel}</span>
                <span className="font-display text-base text-navy">{phone}</span>
              </span>
            </a>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
              Meet your travel experts
            </p>
            <h2 id="experts-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
              Real people. Real travel assistance.
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-muted">
              Our London travel team checks {route} across airlines for your dates, then talks you through the options. {quoteNote}.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <OpenQuoteButton className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-primary-strong">
                Get my free quote
              </OpenQuoteButton>
              <a
                href={`tel:${phoneIntl}`}
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary bg-white text-primary hover:bg-accent-soft px-6 text-sm font-bold transition-colors"
              >
                <Phone aria-hidden className="size-4" /> Speak to an expert
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
