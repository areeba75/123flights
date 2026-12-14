import { CircleCheck, ChevronDown } from "lucide-react";
import type { AirlineGuide } from "@/data/airline-guides";
import { AccentRule } from "./AirlineHero";

/**
 * The airline-specific section ("Connecting through Dubai", "Planning a trip to Pakistan"...): where each
 * page gets its own personality. Practical, verified points only; no visa, transit or entry guarantees.
 */
export default function AirlineTravelGuide({ airline }: { airline: AirlineGuide }) {
  const { guide } = airline;
  return (
    <section aria-labelledby="guide-title" className="bg-mist py-14 sm:py-20">
      <div className="container-site">
        <div className="mb-5">
          <AccentRule colours={airline.accent} />
          <h2 id="guide-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
            {guide.title}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{guide.intro}</p>
        </div>
        <ul className="grid items-start gap-3 sm:grid-cols-2">
          {guide.points.map((p) => (
            <li key={p.title} className="rounded-2xl border border-line bg-white px-4">
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer items-center gap-3 py-2 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  <CircleCheck aria-hidden className="size-5 shrink-0 text-primary" />
                  <span className="flex-1">{p.title}</span>
                  <ChevronDown aria-hidden className="size-4 shrink-0 text-primary motion-safe:transition-transform group-open:rotate-180" />
                </summary>
                <p className="border-t border-line py-3 text-sm leading-6 text-muted">{p.text}</p>
              </details>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">Check official entry and transit rules for your passport before travel.</p>
      </div>
    </section>
  );
}
