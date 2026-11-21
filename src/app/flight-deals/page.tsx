import type { Metadata } from "next";
import AirlineDealsList from "@/components/airline-deals/AirlineDealsList";
import FareList from "@/components/flights/FareList";
import PageHero from "@/components/flights/PageHero";
import SampleNotice from "@/components/flights/SampleNotice";
import NeedAHand from "@/components/home/NeedAHand";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { routes } from "@/config/site";
import { getLiveOffers } from "@/lib/offers";
import { breadcrumbLd } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Airline Deals from the UK to Africa & Worldwide",
  description:
    "Airline deals from London, Manchester and Birmingham to Lagos, Accra, Nairobi and more. Airline guides plus recently checked fares: we confirm your dates.",
  alternates: { canonical: "/flight-deals" },
};

export default async function FlightDealsPage() {
  const offers = await getLiveOffers();
  // Deals = offers the team has flagged as featured; fall back to all live offers.
  const featured = offers.filter((o) => o.featured);
  const deals = featured.length ? featured : offers;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Airline deals", path: "/flight-deals" },
          ]),
        )}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Airline deals" }]}
        title={<>Airline deals from the <span className="text-accent">UK</span></>}
        intro="Airline guides and fares our team has checked recently. Prices change daily, so request a fare and we'll confirm it for your dates."
      />

      {/* Airline detail pages live under /airline-deals/[airline]; this page is the "Airline deals" hub. */}
      <AirlineDealsList />

      <section aria-labelledby="deals-title" className="bg-white py-14 sm:py-16">
        <div className="container-site">
          <SectionHeading
            id="deals-title"
            eyebrow="Indicative fares"
            title="Recently checked deals"
            action={<SectionCta href={routes.quote}>Get a free quote</SectionCta>}
          />
          <div className="mb-6">
            <SampleNotice />
          </div>
          <FareList offers={deals} destinationFilter />
          <div className="mt-10 flex justify-center">
            <SectionCta href={routes.flights} variant="outline">
              See all flights
            </SectionCta>
          </div>
        </div>
      </section>

      <NeedAHand />
    </main>
  );
}
