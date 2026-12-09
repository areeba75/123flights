import type { Metadata } from "next";
import RequestAQuotePage from "../page";
import { allOfferSlugs } from "@/lib/offer-slug";

/**
 * Readable quote URL for a specific route (7 Dec 2026), e.g. /request-a-quote/london-heathrow-to-dubai-emirates.
 * Same page as /request-a-quote with that route prefilled (the slug is passed on as ?offer=, so all prefill logic stays
 * in one place). Canonical is /request-a-quote and these variants are noindex, so they never compete with it in search.
 * Unknown slugs get a real 404 from src/proxy.ts; legacy ids 308 to the slug.
 */
export const metadata: Metadata = {
  title: "Get a Free Flight Quote",
  description:
    "Request a free flight quote to Africa or anywhere in the world. Tell us your route and dates and a real UK travel agent sends you fares. No obligation.",
  alternates: { canonical: "/request-a-quote" },
  robots: { index: false, follow: true },
};

/** One prerendered quote page per known route slug (unknown slugs are a 404 in Proxy). */
export function generateStaticParams() {
  return allOfferSlugs().map((offer) => ({ offer }));
}

export default function RequestAQuoteForRoute({ params, searchParams }: PageProps<"/request-a-quote/[offer]">) {
  const merged = Promise.all([params, searchParams]).then(([p, s]) => ({ ...s, offer: p.offer }));
  return <RequestAQuotePage params={Promise.resolve({})} searchParams={merged} />;
}
