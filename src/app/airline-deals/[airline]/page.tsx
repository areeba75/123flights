import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AirlineFinalCta from "@/components/airline-deals/AirlineFinalCta";
import AirlineHero, { AIRLINE_QUOTE_ID } from "@/components/airline-deals/AirlineHero";
import AirlineJourney from "@/components/airline-deals/AirlineJourney";
import AirlineRoutes from "@/components/airline-deals/AirlineRoutes";
import FaqSection from "@/components/faq/FaqSection";
import { airlineDealBySlug, airlineDealPath, airlineDeals } from "@/data/airline-deals";
import { getLiveOffers } from "@/lib/offers";
import { breadcrumbLd } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

/**
 * Airline landing pages, e.g. /airline-deals/ethiopian-airlines. Content comes from
 * src/data/airline-deals.ts. Pages with `ready: false` are noindex, not in the sitemap and not in the
 * navigation. There is no /airline-deals index page yet, so nothing links to one.
 */
export function generateStaticParams() {
  return airlineDeals.map((a) => ({ airline: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/airline-deals/[airline]">): Promise<Metadata> {
  const { airline: slug } = await params;
  const a = airlineDealBySlug(slug);
  if (!a) return { title: "Airline not found", robots: { index: false, follow: true } };
  return {
    title: a.seo.title,
    description: a.seo.description,
    alternates: { canonical: airlineDealPath(a) },
    robots: a.ready ? undefined : { index: false, follow: true },
  };
}

export default async function AirlineDealPage({ params }: PageProps<"/airline-deals/[airline]">) {
  const { airline: slug } = await params;
  const airline = airlineDealBySlug(slug);
  if (!airline) notFound();
  const offers = await getLiveOffers(); // prices appear only for fares that name this airline

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: airline.name, path: airlineDealPath(airline) }]))}
      />
      <AirlineHero airline={airline} />
      <AirlineRoutes airline={airline} offers={offers} formId={AIRLINE_QUOTE_ID} />
      <AirlineJourney airline={airline} formId={AIRLINE_QUOTE_ID} />
      {/* No FAQPage JSON-LD while the page is noindex (add it when `ready`, matching these questions). */}
      <FaqSection
        id="airline-faqs-title"
        eyebrow={`${airline.name} FAQs`}
        title={`Your ${airline.name} questions, answered`}
        faqs={airline.faqs}
        group={`${airline.slug}-faqs`}
        className="bg-white"
      />
      <AirlineFinalCta formId={AIRLINE_QUOTE_ID} />
    </main>
  );
}
