import { NextResponse, type NextRequest } from "next/server";
import { airlineGuides } from "@/data/airline-guides";

/**
 * Real 404 status for unknown airline guide slugs.
 * With Cache Components the page shell streams with a 200 before the page's notFound() runs, so the
 * page alone can only add `noindex` (see node_modules/next/dist/docs: loading.md "Status codes"). The
 * documented fix is to check the slug here, before rendering. Only /airline-deals/* runs through Proxy.
 */
const slugs = new Set(airlineGuides.map((a) => a.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(slug)) {
    // Render the site's not-found page with a 404 status (keeps header, footer and helpful links).
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
}

export const config = {
  matcher: "/airline-deals/:slug",
};
