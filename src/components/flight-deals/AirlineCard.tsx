import Link from "next/link";
import { ArrowRight, BookOpen, MapPin } from "lucide-react";
import type { AirlineCardData } from "@/data/airline-directory";
import AirlineMark from "./AirlineMark";

/**
 * Directory card: identity plate, name, hub, one line, region tags, one action. The whole card is
 * clickable through its single link (::after overlay) to the airline's guide page.
 */
export default function AirlineCard({ airline: a, hidden }: { airline: AirlineCardData; hidden?: boolean }) {
  return (
    <li
      hidden={hidden}
      className="group relative flex flex-col rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-navy/5 has-[a:focus-visible]:border-primary motion-reduce:hover:translate-y-0 sm:p-6"
    >
      <div className="flex items-center gap-4">
        <AirlineMark logo={a.logo} iata={a.iata} size="sm" className="sm:h-14 sm:w-24" />
        <div className="min-w-0">
          <h3 className="font-display text-xl leading-tight text-navy">{a.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-navy/80">
            <MapPin aria-hidden className="size-4 shrink-0 text-primary" />
            <span>
              <span className="sr-only">Hub: </span>
              {a.hub.city} ({a.hub.code})
            </span>
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted">{a.line}</p>

      <ul aria-label="Regions" className="mt-4 flex flex-wrap gap-1.5">
        {a.regions.map((r) => (
          <li key={r} className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-primary-strong">
            {r}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-4">
        <Link
          href={a.guidePath}
          className="flex min-h-11 w-full items-center gap-2 border-t border-line pt-4 text-sm font-bold text-primary transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary-strong"
        >
          <BookOpen aria-hidden className="size-4" />
          Explore airline guide
          <span className="sr-only">: {a.name}</span>
          <ArrowRight aria-hidden className="ml-auto size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
      </div>
    </li>
  );
}
