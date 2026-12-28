import Image from "next/image";
import { Armchair, Check } from "lucide-react";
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
    <section aria-labelledby="onboard-title" className="bg-mist py-14 sm:py-16">
      <div className={`container-site grid gap-8 lg:gap-12 ${image ? "lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-stretch" : ""}`}>
        {image && (
          <figure className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-navy shadow-xl shadow-navy/10 lg:aspect-auto lg:min-h-[27rem] lg:self-stretch">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 26rem, (min-width: 1024px) 38vw, 100vw" className={airline.slug === "qatar-airways" ? "object-cover lg:object-left" : "object-cover"} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-navy-deep/90 px-4 py-2 text-xs leading-5 text-white">
              {image.alt}
            </figcaption>
          </figure>
        )}
        <div className="flex flex-col justify-center">
          <AccentRule colours={airline.accent} />
          <h2 id="onboard-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
            On board with {airline.shortName}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{onboard.intro}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {onboard.cabins.map((c) => (
              <li key={c.name} className="min-w-0 rounded-2xl border border-line bg-white p-4 sm:p-5">
                <p className="flex items-center gap-2.5 font-display text-lg text-navy">
                  <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-primary">
                    <Armchair className="size-5" />
                  </span>
                  {c.name}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted">{c.text}</p>
              </li>
            ))}
          </ul>

          {onboard.extras && onboard.extras.length > 0 && (
            <ul className="mt-5 grid gap-2 text-sm text-navy sm:grid-cols-2">
              {onboard.extras.map((e) => (
                <li key={e} className="flex gap-2.5">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />{e}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-5 text-xs leading-5 text-muted">Cabins and services vary by route and aircraft. We confirm what applies to your flights.</p>
        </div>
      </div>
    </section>
  );
}
