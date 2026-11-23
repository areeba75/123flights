import { Mail, Phone, Plane } from "lucide-react";
import { siteConfig } from "@/config/site";
import QuoteScrollButton from "./QuoteScrollButton";

/**
 * Closing banner for airline pages: light, aviation-styled (flight path + plane), no photo, no form.
 * "Get my flight quote" scrolls to the hero's flight form without changing it; "Speak to an expert"
 * calls the configured number. Phone and email stay visible because online enquiries may be paused
 * (ENQUIRY_EMAIL_ENABLED): nothing here says a request was sent.
 */
export default function AirlineFinalCta({ formId }: { formId: string }) {
  const { phone, phoneIntl, email } = siteConfig.contact;
  return (
    <section aria-labelledby="airline-cta-title" className="bg-white py-10 sm:py-14">
      <div className="container-site">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent-soft via-white to-mist px-6 py-8 ring-1 ring-line sm:px-10 sm:py-10">
          {/* Flight path with a plane: decorative */}
          <svg aria-hidden viewBox="0 0 800 240" fill="none" className="absolute inset-y-0 right-0 -z-10 h-full w-2/3 opacity-80">
            <path d="M40 220 C 260 200, 380 40, 760 30" stroke="var(--color-primary)" strokeOpacity=".22" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
            <circle cx="40" cy="220" r="5" fill="var(--color-primary)" fillOpacity=".35" />
            <circle cx="760" cy="30" r="5" fill="var(--color-primary)" fillOpacity=".35" />
          </svg>
          <span aria-hidden className="absolute right-[12%] top-6 -z-10 hidden size-11 -rotate-12 items-center justify-center rounded-full bg-white text-primary shadow-lg shadow-primary/20 sm:flex">
            <Plane className="size-5 fill-primary" />
          </span>
          <span aria-hidden className="absolute -bottom-20 -left-16 -z-10 size-56 rounded-full bg-white/70 blur-2xl" />

          <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
            <div>
              <h2 id="airline-cta-title" className="max-w-xl text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
                Your next journey starts with the right flight.
              </h2>
              <p className="mt-3 max-w-lg text-base leading-7 text-muted">
                Tell us where you want to travel, and our flight specialists can help you explore suitable options.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <QuoteScrollButton targetId={formId} className="text-sm" />
              <a
                href={`tel:${phoneIntl}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary bg-white text-primary hover:bg-accent-soft px-6 text-sm font-bold transition-colors"
              >
                <Phone aria-hidden className="size-4 text-primary" /> Speak to an expert
              </a>
            </div>
          </div>

          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 border-t border-navy/10 pt-4 text-sm text-navy">
            <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-primary">
              <Phone aria-hidden className="size-4 text-primary" /> {phone}
            </a>
            <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-primary">
              <Mail aria-hidden className="size-4 text-primary" /> {email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
