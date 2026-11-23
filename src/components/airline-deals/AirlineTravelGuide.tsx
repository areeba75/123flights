import { CircleCheck } from "lucide-react";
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
      <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <AccentRule colours={airline.accent} /> {guide.eyebrow}
          </p>
          <h2 id="guide-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
            {guide.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">{guide.intro}</p>
          <p className="mt-5 rounded-2xl bg-white p-4 text-xs leading-5 text-muted">
            Entry, visa and transit rules depend on your passport and route. Check GOV.UK travel advice and the destination&apos;s official
            guidance before you travel; we can point you to the right sources when we quote.
          </p>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {guide.points.map((p, i) => (
            <li key={p.title} className="rounded-2xl border border-line bg-white p-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                <CircleCheck aria-hidden className="size-4" /> Tip {i + 1}
              </p>
              <h3 className="mt-2 font-display text-lg text-navy">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
