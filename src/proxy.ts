import { NextResponse, type NextRequest } from "next/server";
import { airlineGuides } from "@/data/airline-guides";
import { countries } from "@/data/countries";
import { offers } from "@/data/offers";
import { allOfferSlugs, offerSlug } from "@/lib/offer-slug";

/**
 * Real 404 status for unknown airline guide, country and flight-detail slugs.
 * With Cache Components the page shell streams with a 200 before the page's notFound() runs, so the
 * page alone can only add `noindex` (see node_modules/next/dist/docs: loading.md "Status codes"). The
 * documented fix is to check the slug here, before rendering. Only /airline-deals/*, /destinations/* and /flights/* run through Proxy.
 */
const known: Record<string, Set<string>> = {
  "airline-deals": new Set(airlineGuides.map((a) => a.slug)),
  // 5 Dec 2026: unknown country slugs answered 200 on their first request (soft 404), same cause as the airlines.
  "flights-to": new Set(countries.map((c) => c.slug)),
  // 7 Dec 2026: same soft-404 for unknown flight-detail ids. "results" is the search page, not an offer.
  // TODO(Sanity): when offers move to Sanity, check ids against the CMS (or a cached id list) instead.
  flights: new Set(["results", ...allOfferSlugs()]),
  // Path-based quote URLs (/request-a-quote/<offer-slug>): unknown slugs are a real 404, not a blank form.
  "request-a-quote": new Set(allOfferSlugs()),
};

const offerIds = new Set(offers.map((o) => o.id));
const holidaySlugs = new Set(countries.map((c) => c.slug));

export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split("/");
  // Holiday country pages are one level deeper: /holidays/destinations/<slug>.
  if (parts[1] === "holidays" && parts[2] === "destinations") {
    if (parts[3] && !holidaySlugs.has(parts[3])) return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
    return;
  }
  const [, section, slug] = parts;
  // Legacy flight-detail ids (/flights/lhr-acc-01) → permanent redirect to the readable slug URL.
  if ((section === "flights" || section === "request-a-quote") && slug && offerIds.has(slug)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${section}/${offerSlug(slug)}`;
    return NextResponse.redirect(url, 308);
  }
  if (slug && known[section] && !known[section].has(slug)) {
    // Render the site's not-found page with a 404 status (keeps header, footer and helpful links).
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
}

export const config = {
  // (/destinations/:slug is a next.config redirect to /flights-to/:slug, which runs before Proxy.)
  matcher: ["/airline-deals/:slug", "/flights-to/:slug", "/holidays/destinations/:slug", "/flights/:slug", "/request-a-quote/:slug"],
};
