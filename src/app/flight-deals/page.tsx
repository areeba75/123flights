import type { Metadata } from "next";
import FaqSection from "@/components/faq/FaqSection";
import AirlineDirectory from "@/components/flight-deals/AirlineDirectory";
import ChoosingAirline from "@/components/flight-deals/ChoosingAirline";
import DealsFinalCta from "@/components/flight-deals/DealsFinalCta";
import DealsHero from "@/components/flight-deals/DealsHero";
import DestinationExplorer from "@/components/flight-deals/DestinationExplorer";
import FeaturedDeals from "@/components/flight-deals/FeaturedDeals";
import TravelInspiration from "@/components/flight-deals/TravelInspiration";
import SectionHeading from "@/components/home/SectionHeading";
import { siteConfig } from "@/config/site";
import { airlineCard, markets, sortedAirlines } from "@/data/airline-directory";
import { dealsFaqs } from "@/data/flight-deals";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Airlines & Flight Deals from the UK",
  description:
    "Explore airlines flying from the UK to Africa and worldwide. Compare airline options, discover routes and request a personalised flight quote with 123Flights.",
  alternates: { canonical: "/flight-deals" },
  openGraph: openGraphFor("/flight-deals"),
};

// FAQPage mirrors the visible FAQ set on this page exactly (docs/SEO.md §4; a different set from the homepage).
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: dealsFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

/**
 * Airline deals hub (/flight-deals): hero → airline directory → destination explorer → inspiration →
 * featured fares → choosing guidance → FAQs → final CTA. Airline data: src/data/airline-directory.ts;
 * copy: src/data/flight-deals.ts. Airline guide pages (/airline-deals/[airline]) are linked only when built.
 */
export default function FlightDealsPage() {
  const cards = sortedAirlines().map(airlineCard);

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
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <DealsHero logoAirlines={cards.filter((a) => a.logo).slice(0, 6)} airlineCount={cards.length} />

      <section id="airlines" aria-labelledby="airlines-title" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="airlines-title"
            eyebrow="Airline directory"
            title="Find your airline"
            intro="From direct services to worldwide connections, explore airlines for your next journey."
          />
          <AirlineDirectory airlines={cards} />
        </div>
      </section>

      <section aria-labelledby="explorer-title" className="bg-navy py-16 text-white sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="explorer-title"
            tone="dark"
            eyebrow="Explore by destination"
            title="Where can we take you?"
            intro="Choose a destination and explore the airlines that may suit your journey."
          />
          <DestinationExplorer markets={markets} airlines={cards} />
        </div>
      </section>

      <TravelInspiration />
      <FeaturedDeals />
      <ChoosingAirline />

      <FaqSection
        id="deals-faqs-title"
        eyebrow="Airline FAQs"
        title="Questions about airlines and fares"
        intro="Quick answers about choosing an airline, starting-from fares and how our quotes work."
        faqs={dealsFaqs}
        group="deals-faqs"
        aside={
          <p className="mt-3 text-sm leading-6 text-muted">
            Still deciding? Call{" "}
            <a href={`tel:${siteConfig.contact.phoneIntl}`} className="font-semibold text-primary underline-offset-4 hover:underline">
              {siteConfig.contact.phone}
            </a>{" "}
            and we&apos;ll talk it through.
          </p>
        }
      />

      <DealsFinalCta />
    </main>
  );
}
