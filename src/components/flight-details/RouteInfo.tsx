import { getRouteContent } from "@/data/route-content";
import ScrollPanel from "./ScrollPanel";

/**
 * "About this route": long-form text in a fixed-height scroll area so it never pushes the rest of
 * the page down. Content comes from src/data/route-content.ts (the destination country guide).
 */
export default function RouteInfo({ from, to, fromCity, toCity }: { from: string; to: string; fromCity: string; toCity: string }) {
  const blocks = getRouteContent(from, to, fromCity, toCity);

  return (
    <section aria-labelledby="route-info-title" className="rounded-3xl border border-line bg-white p-5 sm:p-7">
      <h2 id="route-info-title" className="font-display text-2xl text-navy">
        About flights from {fromCity} to {toCity}
      </h2>
      <p className="mt-1 text-sm text-muted">Travel information for this route. Scroll to read more.</p>

      <ScrollPanel label={`About flights from ${fromCity} to ${toCity}`} className="mt-5">
        <div className="grid gap-6 text-sm leading-relaxed text-muted sm:text-base">
          {blocks.map((b) => (
            <div key={b.heading}>
              <h3 className="font-display text-lg text-navy">{b.heading}</h3>
              {b.paragraphs.map((p, i) => (
                <p key={i} className="mt-2">
                  {p}
                </p>
              ))}
              {b.points && (
                <ul className="mt-3 grid gap-1.5 pl-5 marker:text-primary [list-style:disc]">
                  {b.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </ScrollPanel>
    </section>
  );
}
