import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, CalendarDays, Pencil, Users } from "lucide-react";
import FareList from "@/components/flights/FareList";
import PageHero from "@/components/flights/PageHero";
import SampleNotice from "@/components/flights/SampleNotice";
import SearchForm from "@/components/search/SearchForm";
import { routes } from "@/config/site";
import { cabinLabel, formatDate } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode, parseSearch, type FlightSearch } from "@/lib/search";

export const metadata: Metadata = {
  title: "Flight search results",
  description: "Indicative fares for your route. Request a fare and our team checks your exact dates.",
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

async function Results({ searchParams }: Pick<PageProps<"/flights/results">, "searchParams">) {
  const search = parseSearch(await searchParams);
  const offers = await getLiveOffers();

  const matchesRoute = (fromCode?: string) =>
    offers.filter(
      (o) =>
        (!search.to || o.to === search.to) &&
        (!fromCode || o.from === fromCode) &&
        o.cabin === search.cabin &&
        o.trip === search.trip,
    );

  const exact = matchesRoute(search.from);
  // No fares from the chosen airport: show other UK airports to the same destination.
  const fallback = !exact.length && search.from ? matchesRoute(undefined) : [];
  const shown = exact.length ? exact : fallback;

  const quoteParams = new URLSearchParams();
  (["from", "to", "depart", "trip", "cabin"] as const).forEach((k) => search[k] && quoteParams.set(k, String(search[k])));
  if (search.ret) quoteParams.set("return", search.ret);
  quoteParams.set("travellers", String(search.travellers));
  const quoteHref = `${routes.quote}?${quoteParams.toString()}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[20rem_1fr] lg:items-start">
      <aside className="grid gap-4 lg:sticky lg:top-24">
        <SearchSummary search={search} />
        <details className="group rounded-2xl border border-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-5 font-semibold [&::-webkit-details-marker]:hidden">
            <Pencil size={16} aria-hidden className="text-primary" />
            Change search
          </summary>
          <div className="px-3 pb-3">
            {/* key: re-initialise the form when the URL search changes */}
            <SearchForm key={JSON.stringify(search)} initial={search} layout="stacked" className="shadow-none" />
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
        <SampleNotice />
        {search.depart && (
          <p className="rounded-xl bg-mist px-4 py-3 text-sm">
            These fares were seen for similar dates. We&apos;ll check your exact dates
            {" "}({formatDate(search.depart)}
            {search.trip === "return" && search.ret ? ` – ${formatDate(search.ret)}` : ""}) when you request one.
          </p>
        )}
        {!exact.length && fallback.length > 0 && (
          <p className="rounded-xl border border-line px-4 py-3 text-sm">
            We don&apos;t have fares from {airportByCode(search.from)?.city ?? search.from} on this route yet. Here are fares
            from other UK airports, or{" "}
            <Link href={quoteHref} className="font-semibold text-primary underline underline-offset-4">
              ask us to check {search.from}
            </Link>
            .
          </p>
        )}

        {shown.length ? (
          <FareList offers={shown} destinationFilter={!search.to} layout="inline" />
        ) : (
          <NoResults search={search} quoteHref={quoteHref} />
        )}
      </div>
    </div>
  );
}

function SearchSummary({ search }: { search: FlightSearch }) {
  const from = airportByCode(search.from);
  const to = airportByCode(search.to);
  return (
    <div className="rounded-2xl bg-navy p-5 text-white">
      <p className="flex items-center gap-3 font-display text-4xl leading-none">
        <span>{search.from ?? "UK"}</span>
        <span aria-hidden className="h-px flex-1 border-t-2 border-dashed border-white/40" />
        <span>{search.to ?? "Any"}</span>
      </p>
      <p className="mt-1 flex justify-between text-sm text-white/75">
        <span>{from?.city ?? "Any UK airport"}</span>
        <span>{to?.city ?? "All destinations"}</span>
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

function NoResults({ search, quoteHref }: { search: FlightSearch; quoteHref: string }) {
  const to = airportByCode(search.to);
  return (
    <div className="rounded-2xl border border-dashed border-line p-8 text-center sm:p-12">
      <p className="font-display text-5xl text-primary" aria-hidden>
        {search.to ?? "?"}
      </p>
      <h2 className="mt-3 text-xl font-bold">No indicative fares{to ? ` to ${to.city}` : ""} yet</h2>
      <p className="mx-auto mt-2 max-w-md text-muted">
        We don&apos;t have a recent {cabinLabel[search.cabin].toLowerCase()} fare for this search. Send us your dates and
        we&apos;ll find options for you.
      </p>
      <Link
        href={quoteHref}
        className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-6 font-semibold text-white transition-colors hover:bg-primary-strong"
      >
        Get a flight quote <ArrowRight size={18} aria-hidden />
      </Link>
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
