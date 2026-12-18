import { NextResponse, type NextRequest } from "next/server";
import { airlineGuides } from "@/data/airline-guides";
import { countries } from "@/data/countries";
import { holidayPurposes } from "@/data/holiday-purposes";
import { offers } from "@/data/offers";
import { purposeGuides } from "@/data/purpose-guides";
import { seasonGuides } from "@/data/season-guides";
import { allOfferSlugs, offerSlug } from "@/lib/offer-slug";
import { blogPosts } from "@/data/blog";

/**
 * Real 404 status for unknown airline guide, country, holiday and flight-detail slugs.
 * With Cache Components the page shell streams with a 200 before the page's notFound() runs, so the
 * page alone can only add `noindex` (see node_modules/next/dist/docs: loading.md "Status codes"). The
 * documented fix is to check the slug here, before rendering.
 */
const known: Record<string, Set<string>> = {
  "airline-deals": new Set(airlineGuides.map((a) => a.slug)),
  blog: new Set(blogPosts.map((post) => post.slug)),
  // 5 Dec 2026: unknown country slugs answered 200 on their first request (soft 404), same cause as the airlines.
  "flights-to": new Set(countries.map((c) => c.slug)),
  holidays: new Set(countries.map((c) => c.slug)),
  "holidays/travel": new Set(holidayPurposes.map(({ id }) => id)),
  // 7 Dec 2026: same soft-404 for unknown flight-detail ids. "results" is the search page, not an offer.
  // TODO(Sanity): when offers move to Sanity, check ids against the CMS (or a cached id list) instead.
  flights: new Set(["results", ...allOfferSlugs()]),
  // Path-based quote URLs (/request-a-quote/<offer-slug>): unknown slugs are a real 404, not a blank form.
  "request-a-quote": new Set(allOfferSlugs()),
  // 14 Dec 2026: seasonal flight pages (homepage "Plan around the holidays" cards).
  "seasonal-flights": new Set(seasonGuides.map((g) => g.id)),
  // 14 Dec 2026: travel-purpose pages (homepage "Your reason to travel" tiles).
  "flights-for": new Set(purposeGuides.map((g) => g.id)),
};

const offerIds = new Set(offers.map((o) => o.id));

export function proxy(request: NextRequest) {
  const [, parent, child, purpose] = request.nextUrl.pathname.split("/");
  const holidayPurpose = parent === "holidays" && child === "travel" && purpose;
  const section = holidayPurpose ? "holidays/travel" : parent;
  const slug = holidayPurpose || child;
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
  matcher: ["/airline-deals/:slug", "/blog/:slug", "/flights-to/:slug", "/holidays/:slug", "/holidays/travel/:purpose", "/flights/:slug", "/request-a-quote/:slug", "/seasonal-flights/:slug", "/flights-for/:slug"],
};
