import Image from "next/image";
import { Plane } from "lucide-react";
import { SectionCta } from "@/components/home/SectionHeading";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { enquirySteps as steps } from "@/data/flights-page";

/** Barcode stripe widths for the decorative ticket (fixed, so server and client render the same). */
const BARS = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 2];

/**
 * "Visiting family": photo of a travel agent on a call with a decorative ticket graphic over
 * it, beside the three-step enquiry process. The ticket is illustration only (aria-hidden): it is
 * not a booking and shows no price, flight number or name.
 */
export default function JourneySplit() {
  return (
    <section
      aria-labelledby="journey-title"
      className="overflow-hidden border-y border-line bg-accent-soft py-14 sm:py-20"
      style={{
        backgroundImage: [
          "radial-gradient(ellipse 38% 40% at 14% 20%, white 0%, transparent 100%)",
          "radial-gradient(ellipse 45% 46% at 91% 71%, white 0%, transparent 100%)",
          "radial-gradient(ellipse 32% 28% at 49% 100%, white 0%, transparent 100%)",
        ].join(", "),
      }}
    >
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-navy shadow-2xl shadow-navy/20">
            {/* Client photo (public/images/agentcall.png, optimised copy). Landscape in a portrait frame:
                object-position keeps the agent in the foreground in view. */}
            <Image
              src="/images/flights/agent-call.jpg"
              alt="A travel agent wearing a headset takes a call, with colleagues on calls behind him"
              fill
              // A 3:2 photo filling a 4:5 frame is cropped, so it needs ~1.9x the frame width to stay sharp.
              sizes="(min-width: 1024px) 56rem, (min-width: 640px) 53rem, 188vw"
              className="object-cover object-[36%_50%]"
            />
          </div>
          <span aria-hidden className="absolute -right-6 -top-6 -z-10 size-40 rounded-full bg-accent-soft" />
          <span aria-hidden className="absolute -bottom-8 -left-8 -z-10 size-48 rounded-[2.5rem] bg-mist" />

          {/* Decorative ticket */}
          <div
            aria-hidden
            className="absolute -bottom-6 right-2 w-64 -rotate-3 overflow-hidden rounded-2xl bg-white text-navy shadow-xl shadow-navy/25 ring-1 ring-line sm:-right-8 sm:w-72"
          >
            <div className="flex items-center justify-between bg-primary px-4 py-2 text-white">
              <span className="text-xs font-bold uppercase tracking-[0.16em]">Your trip</span>
              <Plane className="size-4 fill-white" />
            </div>
            <div className="flex items-end justify-between gap-3 px-4 pb-3 pt-4">
              <span>
                <span className="block text-xs text-muted">From</span>
                <span className="block font-display text-3xl leading-none">LHR</span>
                <span className="block text-xs text-muted">London</span>
              </span>
              <span className="mb-4 flex flex-1 items-center gap-1 text-primary">
                <span className="h-px flex-1 border-t border-dashed border-primary/60" />
                <Plane className="size-4 fill-primary" />
                <span className="h-px flex-1 border-t border-dashed border-primary/60" />
              </span>
              <span className="text-right">
                <span className="block text-xs text-muted">To</span>
                <span className="block font-display text-3xl leading-none">LOS</span>
                <span className="block text-xs text-muted">Lagos</span>
              </span>
            </div>
            <div className="relative border-t border-dashed border-line px-4 py-3">
              <span className="absolute -left-2 -top-2 size-4 rounded-full bg-white ring-1 ring-line" />
              <span className="absolute -right-2 -top-2 size-4 rounded-full bg-white ring-1 ring-line" />
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs">
                  <span className="block text-muted">Reason</span>
                  <span className="font-bold">Going home</span>
                </span>
                <span className="flex h-8 items-stretch gap-px">
                  {BARS.map((w, i) => (
                    <span key={i} className="bg-navy" style={{ width: `${w * 0.09}rem` }} />
                  ))}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
              Visiting family
            </p>
            <h2 id="journey-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl lg:text-5xl">
              The trip home, sorted by a real person
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted">
              Weddings, holidays or a long-overdue visit: tell us the plan and we&apos;ll find the fare.
            </p>
          </Reveal>
          <StaggerList className="mt-8 grid gap-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <StaggerItem key={title}>
                <div className="flex gap-4 rounded-2xl border border-line bg-white p-4 transition-shadow hover:shadow-lg hover:shadow-navy/5">
                  <span className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-primary">
                    <Icon aria-hidden className="size-6" />
                    <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-navy text-[0.6875rem] font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <span>
                    <span className="block font-bold text-navy">{title}</span>
                    <span className="mt-0.5 block text-sm leading-6 text-muted">{text}</span>
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
          <div className="mt-8">
            <SectionCta href={routes.quote}>Get a flight quote</SectionCta>
          </div>
        </div>
      </div>
    </section>
  );
}
