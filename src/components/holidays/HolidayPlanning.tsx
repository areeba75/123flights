import { Compass, FileCheck2, MapPinned, Phone, Plane } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/Reveal";
import PlanHolidayButton from "./PlanHolidayButton";

const steps = [
  { icon: MapPinned, title: "Tell us your plans", text: "Choose your destination, dates and preferences." },
  { icon: Compass, title: "We explore your options", text: "Our travel agents help find suitable holiday options." },
  { icon: FileCheck2, title: "Receive your personalised quote", text: "Review the options and decide what works for you." },
];

/**
 * "Your holiday, planned around you": Why us + How it works in one compact section.
 * A soft-blue panel holds a three-step timeline joined by a dotted flight path (horizontal from md,
 * vertical on mobile). No staff identities, testimonials, accreditation or response-time promises.
 * CTA scrolls to the existing holiday form (scrollToHolidayForm) and keeps everything entered.
 */
export default function HolidayPlanning() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section aria-labelledby="holiday-planning-title" className="bg-white py-10 sm:py-20">
      <div className="container-site">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
              How it works
            </p>
            <h2 id="holiday-planning-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl lg:text-5xl">
              Your holiday, planned around you.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-muted sm:mt-4">
              Share what you&apos;d love from your trip and our travel agents help you explore the options that suit you. It&apos;s
              free to ask, and nothing is booked until you decide.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3">
            <PlanHolidayButton />
            <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary">
              <Phone aria-hidden className="size-4 text-primary" />
              <span className="sm:hidden">Call {phone}</span>
              <span className="hidden sm:inline">Speak to an expert: {phone}</span>
            </a>
          </div>
        </Reveal>

        <div className="relative mt-7 overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent-soft/70 via-white to-mist px-4 py-6 ring-1 ring-line sm:mt-10 sm:px-8 sm:py-10">
          <span aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-accent-soft/80 blur-2xl" />

          {/* Flight path connector: horizontal through the icons from md; vertical on mobile. */}
          <span aria-hidden className="absolute inset-x-[16%] top-[4.6rem] hidden items-center md:flex">
            <span className="h-0 flex-1 border-t-2 border-dashed border-primary/30" />
            <Plane className="mx-1 size-4 rotate-45 fill-primary text-primary" />
          </span>

          <StaggerList as="ol" className="relative grid gap-5 md:grid-cols-3 md:gap-6">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <StaggerItem key={title} className="group relative flex gap-4 md:flex-col md:items-center md:text-center">
                {/* Mobile connector: from this icon down to the next one (not after the last step). */}
                {i < steps.length - 1 && (
                  <span aria-hidden className="absolute -bottom-5 left-6 top-12 border-l-2 border-dashed border-primary/30 md:hidden" />
                )}
                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl md:size-14 bg-white text-primary shadow-lg shadow-navy/5 ring-1 ring-line transition-[transform,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-xl group-hover:shadow-primary/15 motion-reduce:transition-none">
                  <Icon aria-hidden className="size-5 md:size-6" />
                  <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white ring-4 ring-white">
                    {i + 1}
                  </span>
                </span>
                <div className="min-w-0 pt-0.5 md:pt-0">
                  <h3 className="font-display text-lg leading-tight text-navy sm:text-xl">{title}</h3>
                  <p className="mt-1 max-w-xs text-sm leading-6 text-muted md:mx-auto md:mt-1.5">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </div>
    </section>
  );
}
