import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AirlineFares from "@/components/airline-deals/AirlineFares";
import AirlineFinalCta from "@/components/airline-deals/AirlineFinalCta";
import AirlineGlance from "@/components/airline-deals/AirlineGlance";
import AirlineHero, { AIRLINE_QUOTE_ID } from "@/components/airline-deals/AirlineHero";
import AirlineOffers from "@/components/airline-deals/AirlineOffers";
import AirlineOnboard from "@/components/airline-deals/AirlineOnboard";
import AirlineFaqHelp from "@/components/airline-deals/AirlineFaqHelp";
import AirlineRoutes from "@/components/airline-deals/AirlineRoutes";
import AirlineTravelGuide from "@/components/airline-deals/AirlineTravelGuide";
import FaqSection from "@/components/faq/FaqSection";
import { routes, siteConfig } from "@/config/site";
import { airlineGuideBySlug, airlineGuidePath, airlineGuides } from "@/data/airline-guides";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

/**
 * Airline guide pages, e.g. /airline-deals/emirates. All content comes from src/data/airline-guides/
 * (one file per airline). Order: hero + quote form → at a glance → routes → on board → fares & baggage →
 * airline-specific guide → starting-from fares → FAQs → final CTA + related airlines.
 */
export function generateStaticParams() {
  return airlineGuides.map((a) => ({ airline: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/airline-deals/[airline]">): Promise<Metadata> {
  const { airline: slug } = await params;
  const a = airlineGuideBySlug(slug);
  if (!a) return { title: "Airline not found", robots: { index: false, follow: true } };
  return {
    title: a.seo.title,
    description: a.seo.description,
    alternates: { canonical: airlineGuidePath(a) },
    openGraph: openGraphFor(airlineGuidePath(a), { title: `${a.seo.title} | ${siteConfig.name}`, description: a.seo.description, images: [{ url: a.hero.image.src, alt: a.hero.image.alt }] }),
  };
}

export default async function AirlineGuidePage({ params }: PageProps<"/airline-deals/[airline]">) {
  const { airline: slug } = await params;
  const airline = airlineGuideBySlug(slug);
  if (!airline) notFound();

  // FAQPage mirrors this page's visible FAQs exactly (docs/SEO.md §4).
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: airline.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Airlines", path: routes.deals },
            { name: airline.name, path: airlineGuidePath(airline) },
          ]),
        )}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <AirlineHero airline={airline} />
      <AirlineGlance airline={airline} />
      <AirlineRoutes airline={airline} formId={AIRLINE_QUOTE_ID} />
      <AirlineOnboard airline={airline} />
      <AirlineFares airline={airline} formId={AIRLINE_QUOTE_ID} />
      <AirlineTravelGuide airline={airline} />
      <AirlineOffers airline={airline} formId={AIRLINE_QUOTE_ID} />
      <FaqSection
        id="airline-faqs-title"
        eyebrow={`${airline.shortName} FAQs`}
        title={`Your ${airline.shortName} questions, answered`}
        intro={`Quick answers about flying ${airline.shortName} from the UK: routes, baggage and how our quotes work.`}
        faqs={airline.faqs}
        group={`${airline.slug}-faqs`}
        aside={<AirlineFaqHelp airline={airline} formId={AIRLINE_QUOTE_ID} />}
        asidePlacement="side"
      />
      <AirlineFinalCta airline={airline} formId={AIRLINE_QUOTE_ID} />
    </main>
  );
}
