import Image from "next/image";
import Link from "next/link";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { ukAirports } from "@/data/airports";
import { MAP_BOUNDS, mapAirports, project } from "@/data/flights-page";
import type { Offer } from "@/data/offers";
import { formatDate, formatGBP } from "@/lib/format";
import { cheapestByDestination } from "@/lib/offers";
import { airportByCode } from "@/lib/search";
import { cn } from "@/lib/utils";

const UK = new Set(ukAirports.map((a) => a.code));

const labelPos = {
  left: "right-full mr-2 top-1/2 -translate-y-1/2",
  right: "left-full ml-2 top-1/2 -translate-y-1/2",
  top: "bottom-full mb-1.5 left-1/2 -translate-x-1/2",
  bottom: "top-full mt-1.5 left-1/2 -translate-x-1/2",
} as const;

/**
 * Route map graphic: a dotted world (Natural Earth, public domain) with an arc from London to every
 * destination that has a live UK fare. Arcs are drawn from London as the UK hub (fares also leave
 * from Manchester, Birmingham and Gatwick). Prices sit in the list below the map, with the
 * indicative / per person / checked-date wording (rule 1). Static graphic: only the dots pulse, and
 * only when motion is allowed.
 */
export default function RouteMap({ offers }: { offers: Offer[] }) {
  const fromUk = offers.filter((o) => UK.has(o.from));
  const dests = [...cheapestByDestination(fromUk).values()]
    .filter((o) => mapAirports[o.to])
    .sort((a, b) => a.priceGBP - b.priceGBP);
  if (!dests.length) return null;

  const london = project(mapAirports.LHR);
  const { width: W, height: H } = MAP_BOUNDS;
  const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(2)}%`;
  const checked = dests.map((o) => o.lastChecked).sort();
  const checkedText = checked[0] === checked.at(-1) ? formatDate(checked[0]) : `between ${formatDate(checked[0])} and ${formatDate(checked.at(-1)!)}`;

  return (
    <section aria-labelledby="map-title" className="relative isolate overflow-hidden bg-navy py-14 text-white sm:py-20">
      <span aria-hidden className="absolute -left-40 top-10 -z-10 size-96 rounded-full bg-primary/30 blur-3xl" />
      <span aria-hidden className="absolute -right-32 bottom-0 -z-10 size-96 rounded-full bg-accent/15 blur-3xl" />
      <div className="container-site">
        <SectionHeading
          id="map-title"
          tone="dark"
          eyebrow="Route map"
          title="From the UK to the world"
          intro="Africa is our focus, and we quote every country. These are the routes on fares we've checked recently."
          action={
            <SectionCta href={routes.quote} variant="outline" tone="dark">
              Ask about any route
            </SectionCta>
          }
        />

        {/* Phones: the map is shown 170% wide, centred on Africa, so the main routes stay readable. */}
        <Reveal className="-mx-4 overflow-hidden sm:mx-0 sm:overflow-visible">
          <figure className="relative -ml-[42%] w-[170%] sm:mx-auto sm:w-full" style={{ aspectRatio: `${W} / ${H}` }}>
            <Image src="/images/graphics/world-dots.svg" alt="" fill unoptimized className="select-none object-contain" />
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="arc-grad" x1="0" x2="1">
                  <stop offset="0" stopColor="var(--color-accent)" stopOpacity=".9" />
                  <stop offset="1" stopColor="#ffffff" stopOpacity=".9" />
                </linearGradient>
              </defs>
              {dests.map((o) => {
                const p = project(mapAirports[o.to]);
                const dist = Math.hypot(p.x - london.x, p.y - london.y);
                const cx = (london.x + p.x) / 2;
                const cy = Math.min(london.y, p.y) - dist * 0.22;
                return (
                  <path
                    key={o.to}
                    d={`M${london.x} ${london.y} Q${cx} ${cy} ${p.x} ${p.y}`}
                    fill="none"
                    stroke="url(#arc-grad)"
                    strokeWidth="1.6"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                  />
                );
              })}
              {dests.map((o, i) => {
                const p = project(mapAirports[o.to]);
                return (
                  <g key={o.to}>
                    <circle cx={p.x} cy={p.y} r="5" className="map-pulse fill-accent" style={{ animationDelay: `${(i % 6) * 0.4}s` }} />
                    <circle cx={p.x} cy={p.y} r="4" className="fill-white" />
                  </g>
                );
              })}
              <circle cx={london.x} cy={london.y} r="9" className="map-pulse fill-primary" />
              <circle cx={london.x} cy={london.y} r="6.5" className="fill-primary stroke-white" strokeWidth="2" />
            </svg>

            {/* City labels (HTML for crisp text), desktop and tablet only. */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
              <span
                className="absolute -translate-x-1/2 -translate-y-full pb-3 text-center"
                style={{ left: pct(london.x, W), top: pct(london.y, H) }}
              >
                <span className="whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow-lg">
                  London &amp; UK
                </span>
              </span>
              {dests.map((o) => {
                const pt = mapAirports[o.to];
                if (!pt.label) return null;
                const p = project(pt);
                return (
                  <span key={o.to} className="absolute size-0" style={{ left: pct(p.x, W), top: pct(p.y, H) }}>
                    <span className={cn("absolute whitespace-nowrap text-xs font-semibold text-white/90", labelPos[pt.label])}>
                      {airportByCode(o.to)?.city ?? o.to}
                    </span>
                  </span>
                );
              })}
            </div>
            <figcaption className="sr-only">
              Map of routes from the UK to {dests.map((o) => airportByCode(o.to)?.city ?? o.to).join(", ")}.
            </figcaption>
          </figure>
        </Reveal>

        <ul className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-2.5">
          {dests.map((o) => (
            <li key={o.to}>
              <Link
                href={`${routes.results}?to=${o.to}`}
                className="flex min-h-11 flex-wrap items-center gap-x-2 rounded-2xl border border-white/15 bg-white/5 px-3 py-2 text-sm backdrop-blur transition-colors hover:border-accent hover:bg-white/10 sm:rounded-full sm:px-4 sm:py-0"
              >
                <span className="font-display text-accent">{o.to}</span>
                <span className="font-semibold">{airportByCode(o.to)?.city ?? o.to}</span>
                <span className="w-full text-xs text-white/70 sm:w-auto sm:text-sm">from {formatGBP(o.priceGBP)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs text-white/60">
          Indicative economy fares per person from UK airports, last checked {checkedText}. We confirm the price for your dates.
        </p>
      </div>
    </section>
  );
}
