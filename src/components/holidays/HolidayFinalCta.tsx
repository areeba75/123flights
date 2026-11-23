import Image from "next/image";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { holidayCta } from "@/data/holidays";
import PlanHolidayButton from "./PlanHolidayButton";

/**
 * Closing banner: light-blue panel with a framed holiday photo. "Plan my holiday" scrolls back to the
 * existing holiday form (no reset); "Speak to an expert" calls the configured number. It never says a
 * request was sent: the form keeps its own honest "not switched on yet" message.
 */
export default function HolidayFinalCta() {
  const { phoneIntl } = siteConfig.contact;
  return (
    <section aria-labelledby="holiday-cta-title" className="bg-white py-10 sm:py-16">
      <div className="container-site">
        <div className="relative isolate grid items-center gap-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent-soft via-white to-mist p-5 ring-1 ring-line sm:p-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10 lg:p-10">
          <span aria-hidden className="absolute -left-20 -top-24 -z-10 size-72 rounded-full bg-white/70 blur-2xl" />
          <svg aria-hidden viewBox="0 0 600 200" fill="none" className="absolute inset-x-0 bottom-0 -z-10 h-24 w-full opacity-70">
            <path d="M-10 170 C 140 110, 260 190, 400 120 S 560 40, 620 60" stroke="var(--color-primary)" strokeOpacity=".18" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
          </svg>

          <div className="order-2 md:order-1">
            <h2 id="holiday-cta-title" className="text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
              Your next unforgettable holiday starts here.
            </h2>
            <p className="mt-3 max-w-md text-base leading-7 text-muted">
              Tell us what you have in mind, and our travel team can help you explore your options.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <PlanHolidayButton />
              <a
                href={`tel:${phoneIntl}`}
                className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full border-2 border-primary bg-white text-primary hover:bg-accent-soft px-6 text-sm font-bold transition-colors"
              >
                <Phone aria-hidden className="size-4 text-primary" /> Speak to an expert
              </a>
            </div>
          </div>

          <div className="relative order-1 aspect-[5/2] overflow-hidden rounded-3xl sm:aspect-[16/9] shadow-xl shadow-navy/10 ring-[6px] ring-white md:order-2 md:aspect-[4/3]">
            <Image src={holidayCta.image} alt={holidayCta.alt} fill sizes="(min-width: 768px) 26rem, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
