import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { routes, siteConfig } from "@/config/site";

/**
 * Closing CTA for the Airline deals page: a navy boarding-pass style panel. Copy left with the main
 * action; the real contact details (siteConfig) sit on the "stub" to the right.
 */
export default function DealsFinalCta() {
  const { phone, phoneIntl, phoneLabel, email, emailLabel } = siteConfig.contact;
  return (
    <section aria-labelledby="final-cta-title" className="bg-white py-16 sm:py-20">
      <div className="container-site">
        <Reveal>
          <div className="relative isolate grid overflow-hidden rounded-[2rem] bg-navy text-white lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <span aria-hidden className="pointer-events-none absolute -bottom-10 -right-4 -z-10 font-display text-[9rem] leading-none text-white/[0.05] sm:text-[12rem]">
              UK→
            </span>
            <div className="p-7 sm:p-10 lg:p-12">
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                <span aria-hidden className="h-0.5 w-6 rounded-full bg-green" />
                Talk to a real person
              </p>
              <h2 id="final-cta-title" className="mt-3 text-balance font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
                Found an airline you like?
              </h2>
              <p className="mt-4 max-w-lg text-base leading-7 text-white/80">
                Tell us where and when you&apos;d like to travel, and our team can help you explore the available flight options.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={routes.quote}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-strong"
                >
                  Get my flight quote
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
                <a
                  href={`tel:${phoneIntl}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-accent px-6 text-sm font-bold text-accent transition-colors hover:bg-white/10"
                >
                  <Phone aria-hidden className="size-4" />
                  Speak to our team
                  <span className="sr-only"> on {phone}</span>
                </a>
              </div>
            </div>

            {/* Ticket stub: perforated edge, real contact details. */}
            <div className="relative border-t-2 border-dashed border-white/15 p-7 sm:p-10 lg:border-l-2 lg:border-t-0 lg:p-12">
              <ul className="space-y-6">
                <li>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/60">{phoneLabel}</p>
                  <a href={`tel:${phoneIntl}`} className="mt-1 inline-flex min-h-11 items-center gap-3 font-display text-2xl text-white hover:text-accent sm:text-3xl">
                    <Phone aria-hidden className="size-6 text-accent" />
                    {phone}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/60">{emailLabel}</p>
                  <a href={`mailto:${email}`} className="mt-1 inline-flex min-h-11 items-center gap-3 break-all text-lg font-semibold text-white hover:text-accent">
                    <Mail aria-hidden className="size-5 shrink-0 text-accent" />
                    {email}
                  </a>
                </li>
              </ul>
              <p className="mt-6 text-sm leading-6 text-white/70">
                Free, no-obligation quotes. Nothing is booked until you say yes.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
