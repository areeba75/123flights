import { Clock, Mail, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import FlightEnquiryForm, { type KnownFlight } from "./FlightEnquiryForm";

const DEFAULT_PAX = { adults: 1, children: 0, infants: 0 };

/**
 * Prominent inline enquiry: agent contact on the left, the same FlightEnquiryForm the dialog uses
 * on the right (same fields, validation and /api/enquiry). Soft-blue band, light UI.
 */
export default function EnquirySection({ flight, routeLabel, live }: { flight: KnownFlight; routeLabel: string; live: boolean }) {
  const { phone, phoneIntl, phoneLabel, email, emailLabel, quoteNote } = siteConfig.contact;
  return (
    <section
      id="enquire"
      aria-labelledby="enquire-title"
      className="scroll-mt-20 bg-gradient-to-b from-accent-soft/70 via-mist to-white py-14 sm:py-20"
    >
      <div className="container-site grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
            {live ? "Request this fare" : "Request a new quote"}
          </p>
          <h2 id="enquire-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
            Get your quote for {routeLabel}
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-muted">
            Add your dates and travellers. A travel agent checks this route for you and replies with the options.
          </p>
          <ul className="mt-7 grid gap-3">
            <li>
              <a
                href={`tel:${phoneIntl}`}
                className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-white px-4 transition-colors hover:border-primary"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-accent-soft text-primary">
                  <Phone aria-hidden className="size-5" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block text-muted">{phoneLabel}</span>
                  <span className="font-display text-lg text-navy">{phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${email}`}
                className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-white px-4 transition-colors hover:border-primary"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-accent-soft text-primary">
                  <Mail aria-hidden className="size-5" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block text-muted">{emailLabel}</span>
                  <span className="font-semibold text-navy">{email}</span>
                </span>
              </a>
            </li>
          </ul>
          <ul className="mt-6 grid gap-2 text-sm text-navy">
            <li className="flex items-center gap-2">
              <Clock aria-hidden className="size-4 text-primary" /> {quoteNote}
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck aria-hidden className="size-4 text-primary" /> Nothing is booked or charged until you approve
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border border-line bg-white p-5 shadow-xl shadow-navy/5 sm:p-8">
          <FlightEnquiryForm flight={flight} passengers={DEFAULT_PAX} />
        </div>
      </div>
    </section>
  );
}
