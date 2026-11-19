import Link from "next/link";
import { ArrowRight, BadgePoundSterling, Globe2, Headset, HeartHandshake } from "lucide-react";
import { reasons } from "@/data/home";
import { siteConfig } from "@/config/site";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const icons = [Headset, Globe2, BadgePoundSterling, HeartHandshake];

/**
 * Why 123Flights: editorial two-column layout on a soft light-blue band, royal-blue accents.
 * Hairline rules instead of cards. Small text uses primary-strong (primary is 4.3:1 on this tint).
 */
export default function WhyUs() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section aria-labelledby="why-title" className="relative isolate overflow-hidden bg-accent-soft/60 py-20 text-navy sm:py-28">
      {/* Quiet warmth: soft glow and a faint dashed route arc. Decorative only. */}
      <span aria-hidden className="absolute -bottom-40 -left-40 -z-10 size-112 rounded-full bg-white/80 blur-3xl" />
      <svg
        aria-hidden
        viewBox="0 0 800 400"
        fill="none"
        className="absolute -right-24 -top-10 -z-10 hidden w-[60rem] max-w-none text-primary/15 lg:block"
      >
        <path d="M0 380 C 220 60, 560 20, 800 120" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 8" strokeLinecap="round" />
      </svg>

      <div className="container-site grid gap-14 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-20">
        <Reveal>
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary-strong">
            <span aria-hidden className="h-px w-10 bg-primary" />
            Why 123Flights
          </p>
          <h2 id="why-title" className="mt-6 text-balance font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            People who know the <span className="text-primary">route home.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted">
            From the UK to Africa, we&apos;re here to help make your journey simpler.
          </p>

          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
            <Link
              href="#enquiry"
              className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-primary px-7 text-base font-bold text-white transition-colors hover:bg-primary-strong"
            >
              Get my free quote
              <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={`tel:${phoneIntl}`}
              className="inline-flex min-h-11 items-center text-sm text-navy/80 underline decoration-navy/25 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              or call {phone}
            </a>
          </div>
        </Reveal>

        <StaggerList className="grid sm:grid-cols-2">
          {reasons.map((r, i) => {
            const Icon = icons[i] ?? Headset;
            return (
              <StaggerItem
                key={r.title}
                className={cn(
                  "border-t border-navy/10 py-8 sm:py-10",
                  i % 2 === 0 ? "sm:pr-10" : "sm:border-l sm:pl-10",
                  i >= 2 && "sm:pb-0",
                )}
              >
                <div className="flex items-center justify-between">
                  <Icon aria-hidden strokeWidth={1.5} className="size-8 text-primary" />
                  <span aria-hidden className="font-display text-sm tracking-[0.2em] text-navy/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl leading-tight">{r.title}</h3>
                <p className="mt-2 max-w-xs leading-7 text-muted">{r.body}</p>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
