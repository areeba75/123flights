import Image from "next/image";
import Link from "next/link";
import { Plane } from "lucide-react";
import { routes } from "@/config/site";
import { holidayCta } from "@/data/holidays";
import PlanHolidayButton from "./PlanHolidayButton";

/**
 * Closing CTA, continuing straight on from HolidayFaqs on the same mist background and container
 * (FAQs answer the doubts → this card invites the enquiry). A white card: copy on the left, the photo
 * filling the right edge on desktop, stacked below the copy on phones so the primary CTA comes first.
 * "Plan My Holiday" scrolls back to the holiday form (nothing reset); "Get a Flight Quote" opens the
 * flight enquiry (/request-a-quote). It never says a request was sent: the form keeps its own honest status message.
 */
export default function HolidayFinalCta() {
  return (
    <section aria-labelledby="holiday-cta-title" className="bg-mist pb-12 sm:pb-16">
      <div className="container-site">
        <div className="grid overflow-hidden rounded-3xl bg-white ring-1 ring-line md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="p-6 sm:p-8 lg:p-10">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
              Start planning
            </p>
            <h2 id="holiday-cta-title" className="mt-3 max-w-lg text-balance font-display text-3xl leading-tight text-navy lg:text-4xl">
              Ready for your next adventure?
            </h2>
            <p className="mt-3 max-w-md text-base leading-7 text-muted">
              Tell us where you&apos;d love to go. We&apos;ll help you explore your options.
            </p>
            <div className="mt-6 flex flex-col gap-3 min-[26rem]:flex-row min-[26rem]:flex-wrap">
              <PlanHolidayButton className="shadow-none">Plan My Holiday</PlanHolidayButton>
              <Link
                href={routes.quote}
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary bg-white px-7 text-sm font-bold text-primary transition-colors hover:bg-accent-soft"
              >
                <Plane aria-hidden className="size-4" /> Get a Flight Quote
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/9] min-h-48 md:aspect-auto md:min-h-80">
            <Image
              src={holidayCta.image}
              alt={holidayCta.alt}
              fill
              sizes="(min-width: 1280px) 28rem, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
              style={{ objectPosition: holidayCta.position }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
