import FlightPlanning from "@/components/flight-details/FlightPlanning";
import { countryForAirport } from "@/data/countries";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AlertTriangle, ArrowRight, CalendarDays, MapPinOff, Pencil, Plane, Users } from "lucide-react";
import FareList from "@/components/flights/FareList";
import PageHero from "@/components/flights/PageHero";
import SearchForm from "@/components/search/SearchForm";
import { routes } from "@/config/site";
import { cabinLabel, formatDate } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode, validateSearch, type FlightSearch, type SearchIssue } from "@/lib/search";

export const metadata: Metadata = {
  title: "Flight search results",
  description: "Starting-from fares for your route. Request a fare and our team checks your exact dates.",
  // Search result pages are endless URL combinations: keep them out of the index.
  robots: { index: false, follow: true },
};

export default function ResultsPage({ searchParams }: PageProps<"/flights/results">) {
  return (
    <main>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Flights", href: "/flights" }, { label: "Results" }]}
        title="Your flight search"
      />
      <section className="bg-white py-10 sm:py-14">
        <div className="container-site">
          {/* searchParams is request-time data: stream it behind a fallback (Cache Components). */}
          <Suspense fallback={<ResultsSkeleton />}>
            <Results searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

/**
 * Three states (5 Dec 2026 fix):
 * - invalid search (unknown / unsupported airport, same origin and destination): explain why, list NOTHING;
 * - valid search with matches: the list, filtered by every selected field (to, from, cabin, trip);
 * - valid search, no match: the requested route + a personalised quote (route kept), plus explicit links to
 *   other UK airports or cabins. Nothing is silently widened or mixed in.
 * Blank params mean "any" (e.g. no destination = browse every route from the chosen airport).
 */
async function Results({ searchParams }: Pick<PageProps<"/flights/results">, "searchParams">) {
  // validateSearch reports unknown airports instead of dropping them: a dropped `to` used to mean "any destination".
  const { search, issues } = validateSearch(await searchParams);
  const offers = await getLiveOffers();

  const quoteParams = new URLSearchParams();
  (["from", "to", "depart", "trip", "cabin"] as const).forEach((k) => search[k] && quoteParams.set(k, String(search[k])));
  if (search.ret) quoteParams.set("return", search.ret);
  quoteParams.set("travellers", String(search.travellers));
  const quoteHref = `${routes.quote}?${quoteParams.toString()}`;

  const sameTrip = (o: (typeof offers)[number]) => o.cabin === search.cabin && o.trip === search.trip;
  const shown = issues.length
    ? []
    : offers.filter((o) => (!search.to || o.to === search.to) && (!search.from || o.from === search.from) && sameTrip(o));

  // Alternatives, offered as links in the no-results state only (never mixed into the results).
  const noMatch = !issues.length && !shown.length;
  const otherAirports = noMatch && search.from && search.to ? offers.filter((o) => o.to === search.to && o.from !== search.from && sameTrip(o)).length : 0;
  const otherCabins = noMatch && search.to
    ? [...new Set(offers.filter((o) => o.to === search.to && (!search.from || o.from === search.from) && o.trip === search.trip && o.cabin !== search.cabin).map((o) => o.cabin))]
    : [];
  const resultsHref = (over: Partial<Record<"from" | "to" | "trip" | "cabin", string | undefined>>) => {
    const q = new URLSearchParams();
    Object.entries({ from: search.from, to: search.to, trip: search.trip, cabin: search.cabin, ...over }).forEach(([k, v]) => v && q.set(k, v));
    return `${routes.results}?${q.toString()}`;
  };

  return (
    <>
    <div className="grid gap-8 lg:grid-cols-[20rem_1fr] lg:items-start">
      <aside className="grid gap-4 lg:sticky lg:top-24">
        <SearchSummary search={search} issues={issues} />
        {/* Open by default when the search needs fixing, so the form is one tap away (also on phones). */}
        <details id="change-search" className="group scroll-mt-24 rounded-2xl border border-line" open={issues.length > 0}>
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-5 font-semibold [&::-webkit-details-marker]:hidden">
            <Pencil size={16} aria-hidden className="text-primary" />
            Change search
          </summary>
          <div className="px-3 pb-3">
            {/* key: re-initialise the form when the URL search changes */}
            {/* Fields the URL got wrong start empty ("Select destination") and are required; the rest keep their values. */}
            <SearchForm
              key={JSON.stringify({ search, issues })}
              initial={search}
              invalid={{ from: issues.some((i) => i.field === "from"), to: issues.some((i) => i.field === "to") }}
              layout="stacked"
              className="shadow-none"
            />
          </div>
        </details>
        <Link
          href={quoteHref}
          className="flex min-h-12 items-center justify-between rounded-2xl bg-primary px-5 font-semibold text-white transition-colors hover:bg-primary-strong"
        >
          Get a quote for your exact dates
          <ArrowRight size={18} aria-hidden />
        </Link>
      </aside>

      <div className="grid gap-5">
        {issues.length > 0 ? (
          <InvalidSearch issues={issues} quoteHref={quoteHref} />
        ) : shown.length > 0 ? (
          <>
            {search.depart && shown.some((o) => o.priceGBP != null) && (
              <p className="rounded-xl bg-mist px-4 py-3 text-sm">
                These fares were seen for similar dates. We&apos;ll check your exact dates
                {" "}({formatDate(search.depart)}
                {search.trip === "return" && search.ret ? ` – ${formatDate(search.ret)}` : ""}) when you request one.
              </p>
            )}
            <FareList offers={shown} destinationFilter={!search.to} layout="inline" />
          </>
        ) : (
          <NoResults
            search={search}
            quoteHref={quoteHref}
            otherAirports={otherAirports}
            otherAirportsHref={otherAirports ? resultsHref({ from: undefined }) : undefined}
            otherCabins={otherCabins.map((c) => ({ label: cabinLabel[c], href: resultsHref({ cabin: c }) }))}
          />
        )}
      </div>
    </div>
    <FlightPlanning
      href={quoteHref}
      slug={search.to ? countryForAirport(search.to)?.slug : undefined}
      place={airportByCode(search.to)?.city}
    />
    </>
  );
}

function SearchSummary({ search, issues }: { search: FlightSearch; issues: SearchIssue[] }) {
  const from = airportByCode(search.from);
  const to = airportByCode(search.to);
  const badFrom = issues.find((i) => i.field === "from");
  const badTo = issues.find((i) => i.field === "to");
  const badCode = "text-amber-300 line-through decoration-2";
  return (
    <div className="rounded-2xl bg-navy p-5 text-white">
      <p className="flex items-center gap-3 font-display text-4xl leading-none">
        <span className={badFrom ? badCode : undefined}>{badFrom ? (badFrom.value ?? "?") : (search.from ?? "UK")}</span>
        <span aria-hidden className="h-px flex-1 border-t-2 border-dashed border-white/40" />
        <span className={badTo ? badCode : undefined}>{badTo ? (badTo.value ?? "?") : (search.to ?? "Any")}</span>
      </p>
      <p className="mt-1 flex justify-between text-sm text-white/75">
        <span>{badFrom ? "Not recognised" : (from?.city ?? "Any UK airport")}</span>
        <span>{badTo ? (badTo.kind === "same" ? "Same as departure" : "Not recognised") : (to?.city ?? "All destinations")}</span>
      </p>
      <ul className="mt-4 grid gap-2 border-t border-white/15 pt-4 text-sm">
        <li className="flex items-center gap-2">
          <CalendarDays size={16} aria-hidden className="text-accent" />
          {search.depart ? formatDate(search.depart) : "Any date"}
          {search.trip === "return" && search.ret ? ` – ${formatDate(search.ret)}` : ""}
        </li>
        <li className="flex items-center gap-2">
          <Users size={16} aria-hidden className="text-accent" />
          {search.travellers} {search.travellers === 1 ? "adult" : "adults"} · {cabinLabel[search.cabin]} ·{" "}
          {search.trip === "return" ? "Return" : "One way"}
        </li>
      </ul>
    </div>
  );
}

const issueText: Record<SearchIssue["kind"], (i: SearchIssue) => string> = {
  invalid: (i) =>
    `We don't recognise ${i.value ? `the airport code “${i.value}”` : "the airport you entered"} as a ${i.field === "from" ? "departure" : "destination"}.`,
  "not-uk": (i) => `We search flights departing from the UK, and ${i.value ?? "that airport"} isn't a UK airport.`,
  "uk-destination": (i) => `${i.value ?? "That airport"} is in the UK. Choose a destination outside the UK.`,
  same: () => "Departure and destination are the same airport.",
};

/** The search can't run as entered: say exactly why, show no fares, offer the fix and a quote. */
function InvalidSearch({ issues, quoteHref }: { issues: SearchIssue[]; quoteHref: string }) {
  return (
    <div role="alert" className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-white p-6 sm:p-10">
      <span aria-hidden className="flex size-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
        <MapPinOff className="size-7" />
      </span>
      <h2 className="mt-5 font-display text-2xl text-navy sm:text-3xl">We couldn&apos;t search that route</h2>
      <ul className="mt-3 grid gap-2 text-navy">
        {issues.map((i) => (
          <li key={i.field + i.kind} className="flex gap-2">
            <AlertTriangle aria-hidden className="mt-1 size-4 shrink-0 text-amber-700" />
            <span>{issueText[i.kind](i)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 max-w-xl text-muted">
        Pick your airports in the search form, or tell us where you&apos;re going in a free quote request and our team will check it
        for you.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="#change-search"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-bold text-white transition-colors hover:bg-primary-strong"
        >
          <Pencil aria-hidden className="size-4" /> Change your search
        </a>
        <Link
          href={quoteHref}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary bg-white px-6 font-bold text-primary transition-colors hover:bg-accent-soft"
        >
          Get a personalised quote <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </div>
  );
}

/** A valid route with nothing listed: show the route, the quote (route kept) and explicit alternatives. */
function NoResults({
  search,
  quoteHref,
  otherAirports,
  otherAirportsHref,
  otherCabins,
}: {
  search: FlightSearch;
  quoteHref: string;
  otherAirports: number;
  otherAirportsHref?: string;
  otherCabins: { label: string; href: string }[];
}) {
  const from = airportByCode(search.from);
  const to = airportByCode(search.to);
  // "London Gatwick" rather than "London" when the city has several airports.
  const place = (a: typeof from) => (a ? (a.name !== a.city && a.city === "London" ? `${a.city} ${a.name}` : a.city) : undefined);
  const routeName = `${place(from) ?? "the UK"} to ${place(to) ?? "your destination"}`;
  return (
    <div className="relative overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-accent-soft via-white to-white p-6 sm:p-10">
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-cyan to-green" />
      <p aria-hidden className="flex items-center gap-3 font-display text-4xl leading-none text-navy sm:text-5xl">
        <span>{search.from ?? "UK"}</span>
        <span className="flex flex-1 items-center">
          <span className="h-px flex-1 border-t-2 border-dashed border-primary/40" />
          <Plane className="mx-2 size-6 fill-primary text-primary" />
          <span className="h-px flex-1 border-t-2 border-dashed border-primary/40" />
        </span>
        <span className="text-primary">{search.to ?? "Any"}</span>
      </p>
      <h2 className="mt-6 font-display text-2xl text-navy sm:text-3xl">No listed flights for {routeName} yet</h2>
      <p className="mt-2 max-w-xl text-muted">
        We don&apos;t have a {cabinLabel[search.cabin].toLowerCase()} {search.trip === "return" ? "return" : "one-way"} option listed for this
        route, but we can still quote it. Send us your dates and a UK travel agent will check fares for you.
      </p>
      <Link
        href={quoteHref}
        className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-bold text-white transition-colors hover:bg-primary-strong"
      >
        Get a personalised quote <ArrowRight aria-hidden className="size-4" />
        <span className="sr-only">: {routeName}</span>
      </Link>
      {(otherAirportsHref || otherCabins.length > 0) && (
        <ul className="mt-6 grid gap-2 border-t border-line pt-5 text-sm">
          {otherAirportsHref && (
            <li>
              <Link href={otherAirportsHref} className="font-semibold text-primary underline-offset-4 hover:underline">
                See {otherAirports} {otherAirports === 1 ? "option" : "options"} to {to?.city ?? search.to} from other UK airports
              </Link>
            </li>
          )}
          {otherCabins.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="font-semibold text-primary underline-offset-4 hover:underline">
                See {c.label.toLowerCase()} options for this route
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[20rem_1fr]" aria-busy="true" aria-label="Loading results">
      <div className="h-44 animate-pulse rounded-2xl bg-mist" />
      <div className="grid gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-48 animate-pulse rounded-2xl bg-mist" />
        ))}
      </div>
    </div>
  );
}
