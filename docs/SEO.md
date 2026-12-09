# 123Flights SEO rules

Read this before adding or changing any page, section, heading, link or image. These rules sit
alongside the product rules in `CLAUDE.md` (honest fares, no invented trust, British English);
where SEO and those rules conflict, **the product rules win** (for example, never write "cheapest",
"No.1" or "book now" to chase a keyword).

Target searches: *flights to Africa from the UK*, *flights to Lagos / Accra / Nairobi /
Johannesburg / Abuja / Cape Town*, *flights from London / Manchester / Birmingham to …*,
*flight quote*, *flight deals to Africa*.

## 1. Every page

- **Metadata** via the Next.js `metadata` export (never hand-written `<head>` tags):
  - `title`: unique, ≤ 60 characters **including** the " | 123Flights" suffix the layout adds.
    Lead with the keyword ("Flight Deals to Africa from the UK"), not the brand.
  - `description`: unique, 120–160 characters, plain British English, includes the page's main
    keyword and a reason to click ("free, no-obligation quote").
  - `alternates.canonical`: the page's own path without query strings (`/request-a-quote`, not
    `/request-a-quote?offer=…`).
- **Exactly one `<h1>`**, unique across the site and keyword-led. Do not reuse the homepage H1
  on another page.
- **Heading order**: H1 → H2 per section → H3 per card or item. Never skip levels. Never use a
  heading just for styling (labels, eyebrows and footer group titles are `<p>`).
- **`lang="en-GB"`** is set in `layout.tsx`. Keep it.
- **Indexing**:
  - `noindex`: `/thank-you`, `/flights/results` (search permutations), `/flights/[offerId]` (flight
    details: fares expire and change daily), `/privacy-policy` (until legally final), the 404 page,
    and any draft page.
  - `noindex` pages must **not** be in `sitemap.ts`. Every indexable page **must** be.
  - `robots.ts` blocks `/api/` and `/thank-you`. Never block CSS, JS or `/_next/`.
- **Canonical origin** (5 Dec 2026): `siteConfig.url` (`resolveSiteUrl()` in `src/config/site.ts`) feeds
  metadataBase, canonicals, og:url, JSON-LD, sitemap.xml and robots.txt. Order: `NEXT_PUBLIC_SITE_URL` →
  `https://123flights.vercel.app` in production builds → localhost in `next dev` only. A production build
  never emits localhost (a localhost / non-https value is ignored). Build absolute URLs with `absoluteUrl()`
  and per-page Open Graph with `openGraphFor(path)` from `src/lib/seo.ts` (a page's `openGraph` replaces the
  layout's, so always use the helper). Change the origin when the custom domain is confirmed.
- **Flight details** stay noindex and out of the sitemap while fares are sample data; when real fares arrive,
  index + list a fare only if it is live, with one shared rule for the page's robots tag and the sitemap.

## 2. Links (every CTA must work)

- Only link to routes that exist. Planned pages stay out of the nav until built (see the TODO in
  `src/config/site.ts`). Re-run the link crawl before shipping (section 8).
- Internal links use `next/link`; `tel:` and `mailto:` use plain `<a>`.
- Anchor text must describe the destination. When the visible text is generic ("See flights",
  "Request quote"), add the context with an `sr-only` span or `aria-label`
  ("See flights **to Lagos**").
- `#enquiry` links are only allowed on pages that render an element with `id="enquiry"`
  (home, `/flights`, `/request-a-quote`, `/contact`).
- No links to `noindex` results pages from site-wide navigation. Homepage destination tiles now link to
  their flight country page (`/flights-to/[slug]`); `/flights/results?to=…` is only the fallback.

## 3. Content and copy

- Section H2s carry keywords where natural: "Popular flights from the UK to Africa",
  "Flights to Africa by destination", "Flights to Africa: your questions answered". A design's
  wording may be adjusted to fit; tell the client when you change it.
- City names in destination tiles are H3s, so the page lists its destinations as headings.
- Keep copy short and specific. No keyword stuffing and no repeated paragraphs across pages.
- **No duplicate markup**: render each piece of content once. Use one responsive component
  (e.g. `Carousel` with `trackClassName`), not a mobile copy plus a desktop copy.
- Prices: always "Indicative fare", £, per person and "Last checked …". Never mark up sample
  or indicative fares as `Offer`/`Product` structured data.

## 4. Structured data (JSON-LD)

Render with `jsonLd()` from `src/lib/utils.ts` (escapes `<`). Current coverage:

| Where | Types |
|---|---|
| Every page (`layout.tsx`) | `TravelAgency` (name, logo, telephone, email, `ContactPoint`), `WebSite` |
| Home | `FAQPage`, from the visible FAQs only |
| `/flights`, `/flight-deals`, `/contact` | `BreadcrumbList` via `breadcrumbLd()` in `src/lib/seo.ts` |
| `/contact` | `ContactPage` |

Rules: structured data must match visible content. **One `FAQPage` per FAQ set** (do not
render `<Faqs />` on a second page). No `Review`/`AggregateRating` until real, verifiable reviews
exist. Add `address` to `TravelAgency` only once the real postal address is confirmed.

## 5. Images

- Always use `next/image` with a correct `sizes`. Only the hero/LCP image is preloaded; everything
  else lazy-loads.
- `alt`: describe the place ("Independence Arch in Accra under a blue sky"). Use `alt=""` when the
  image is decorative or sits inside a link whose text already names it (destination tiles).
- File names are descriptive and lower-case with hyphens: `/images/destinations/cape-town.jpg`.
- Compress before committing: about 1600 px wide, JPEG quality ~80, under ~250 KB.
- No visible airline logos or third-party brands in photos.
- Stock photos come from Unsplash (free licence, no credit required). Check every photo really
  shows the city it is labelled with.
- Country "Explore" photos come from Wikimedia Commons (CC0 / public domain / CC BY / CC BY-SA only). They are
  generated into `src/data/explore-photos.ts` with author + licence, credited under each Explore grid, and listed in
  `docs/image-credits.md`. Card photos use `alt` describing the place; the card's H3 names it.

## 6. Performance (Core Web Vitals are a ranking signal)

LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (see `CLAUDE.md` "Animation & performance"). The hero H1
and form are never hidden on first paint. Prefer Server Components; keep client components small.

## 7. Social sharing

`opengraph-image.tsx` provides the default share image. Page `title` and `description` feed
Open Graph and Twitter automatically. Add a page-specific OG image for destination pages later.

## 8. Checklist before shipping a page

1. `npm run build` passes, and the page appears in the route list.
2. Unique title (≤ 60 incl. suffix), description (120–160), canonical.
3. One H1; H2/H3 in order; no styling-only headings.
4. Indexable → in `sitemap.ts`. Not indexable → `robots: { index: false }` and **not** in the sitemap.
5. Crawl: start `npx next start`, fetch every `<a href>` from every page, and confirm no 404s and
   no missing `#anchors`.
6. JSON-LD matches visible content (test with Google's Rich Results Test once live).
7. Images: `next/image`, `sizes`, sensible `alt`, compressed.
8. After launch: submit `/sitemap.xml` in Google Search Console and watch Coverage and Core Web Vitals.

## Open SEO items

- Country pages (8 Dec 2026): two independent journeys. FLIGHT pages `/flights-to/[slug]` (canonical, breadcrumb Home › Flights › Flights to X, title "Flights to X from the UK") and HOLIDAY pages `/holidays/destinations/[slug]` (canonical, breadcrumb Home › Holidays & Destinations › X holidays, own title/description in `src/data/holiday-country-guides.ts`). Both in the sitemap; no shared copy or FAQs. Old `/destinations/[slug]` URLs 308 in one hop to `/flights-to/[slug]` (next.config.ts). Originally built as `/destinations/[slug]` (20 Nov 2026), data in `src/data/countries.ts`. Each is
  `noindex` and out of the sitemap until `contentReady: true`. To publish one: write unique, checked copy for
  `content` + `faqs` (replace the "Placeholder" template), then flip the flag; sitemap and robots follow
  automatically. Each page: H1 "Flights to {Country} from the UK", breadcrumbs (+ JSON-LD), hero photo, facts,
  recent fares, Explore {Country} (H2 + place H3s) and highlights (H2 + H3s, 4 Dec 2026), airports, travel guide
  (H3s), FAQs (+ FAQPage JSON-LD), related countries. Later: city pages
  (e.g. "Flights to Lagos from the UK") linked from the airport cards, and per-country OG images.
- (Old note) Destination landing pages (one per city, with unique copy, an H1 like
  "Flights to Lagos from the UK", breadcrumbs and a photo): the biggest SEO opportunity.
- `/about-us`, `/terms`, `/cookie-policy` (Phase 6). Finalise `/privacy-policy`, then make it indexable.
- Production domain plus `NEXT_PUBLIC_SITE_URL`; Google Search Console verification.
- Real postal address in `TravelAgency` JSON-LD once confirmed.
