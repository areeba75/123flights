import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import CountryCard from "@/components/destinations/CountryCard";
import NeedAHand from "@/components/home/NeedAHand";
import { routes } from "@/config/site";
import { countriesByRegion, fromFare, getCountryFares } from "@/lib/destinations";
import { breadcrumbLd } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Flight Destinations: Africa & Worldwide",
  description:
    "Explore flights from the UK to Nigeria, Ghana, Kenya, South Africa and destinations worldwide. See indicative fares and get a free quote within hours.",
  alternates: { canonical: "/destinations" },
};


export default async function DestinationsPage() {
  // Africa (the focus) gets its own group; every other region shares one "worldwide" grid so no
  // region is left as a lone card.
  const byRegion = countriesByRegion();
  const groups = [
    ...byRegion.filter((g) => g.region === "Africa").map((g) => ({ title: "Flights to Africa", items: g.items })),
    { title: "Flights worldwide", items: byRegion.filter((g) => g.region !== "Africa").flatMap((g) => g.items) },
  ].filter((g) => g.items.length > 0);
  const prices = new Map(
    await Promise.all(
      groups.flatMap((g) => g.items).map(async (c) => [c.slug, fromFare(await getCountryFares(c))?.priceGBP] as const),
    ),
  );

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }]))}
      />

      <section className="border-b border-line bg-mist">
        <div className="container-site pb-12 pt-4 sm:pb-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
              <li>
                <Link href="/" className="inline-flex min-h-11 items-center hover:text-navy">Home</Link>
              </li>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="font-semibold text-navy">Destinations</li>
            </ol>
          </nav>
          <p className="mt-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
            Destinations
          </p>
          <h1 className="mt-3 max-w-3xl text-balance font-display text-4xl leading-tight text-navy sm:text-5xl lg:text-6xl">
            Flights from the UK to Africa and worldwide
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Africa is our focus, but we quote flights to every country. Pick a destination to see recent fares, airports
            and travel tips, or{" "}
            <Link href={routes.quote} className="font-semibold text-primary underline-offset-4 hover:underline">
              ask us for a quote
            </Link>{" "}
            to anywhere else.
          </p>
        </div>
      </section>

      {groups.map((g, i) => (
        <section key={g.title} aria-labelledby={`region-${i}`} className="bg-white py-12 sm:py-16 [&+&]:pt-0">
          <div className="container-site">
            <h2 id={`region-${i}`} className="mb-6 font-display text-2xl text-navy sm:text-3xl">
              {g.title}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {g.items.map((c) => (
                <li key={c.slug}>
                  <CountryCard country={c} fromPrice={prices.get(c.slug)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <div className="container-site pb-12">
        <p className="text-xs text-muted">*Indicative economy fares per person, recently checked. Prices change daily.</p>
      </div>

      <NeedAHand />
    </main>
  );
}
