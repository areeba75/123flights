import Image from "next/image";
import { Check } from "lucide-react";
import type { AirlineGuide } from "@/data/airline-guides";
import { AccentRule } from "./AirlineHero";

/**
 * "Your journey with <airline>": one strong image (this airline only) beside the cabins it actually
 * offers on UK routes and a few verified extras. Cabins differ by route and aircraft; the copy says so.
 */
export default function AirlineOnboard({ airline }: { airline: AirlineGuide }) {
  const { onboard } = airline;
  const image = onboard.image;
  return (
    <section aria-labelledby="onboard-title" className="bg-mist py-14 sm:py-20">
      <div className={`container-site grid items-center gap-8 lg:gap-14 ${image ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" : ""}`}>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-navy shadow-xl shadow-navy/10 lg:aspect-[4/5]">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 28rem, (min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        )}
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <AccentRule colours={airline.accent} /> On board
          </p>
          <h2 id="onboard-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
            Your journey with {airline.name}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{onboard.intro}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {onboard.cabins.map((c) => (
              <li key={c.name} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="font-display text-lg text-navy">{c.name}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{c.text}</p>
              </li>
            ))}
          </ul>

          {onboard.extras && onboard.extras.length > 0 && (
            <ul className="mt-5 grid gap-2 text-sm text-navy">
              {onboard.extras.map((e) => (
                <li key={e} className="flex gap-2.5">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                  {e}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-5 text-xs leading-5 text-muted">Cabins and onboard services vary by route and aircraft. We confirm what applies to your flights.</p>
        </div>
      </div>
    </section>
  );
}
