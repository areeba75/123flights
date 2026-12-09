import type { Metadata } from "next";
import { Suspense } from "react";
import { BadgeCheck, Headset } from "lucide-react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import PageHero from "@/components/flights/PageHero";
import { airlineBySlug } from "@/data/airline-directory";
import { tripInterestById } from "@/data/trip-interests";
import { airportLabel } from "@/data/airports";
import { heroSlides, popularRoutes, seasons, travelPurposes } from "@/data/home";
import type { EnquiryInput } from "@/lib/enquiry";
import { formatGBP } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { offerIdFromSlug } from "@/lib/offer-slug";
import { airportByCode, parseSearch } from "@/lib/search";
import { openGraphFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Get a Free Flight Quote",
  description:
    "Request a free flight quote to Africa or anywhere in the world. Tell us your route and dates and a real UK travel agent sends you fares. No obligation.",
  alternates: { canonical: "/request-a-quote" },
  openGraph: openGraphFor("/request-a-quote"),
};

const promises = [
  { icon: Headset, text: "A real travel agent" },
  { icon: BadgeCheck, text: "Free, no obligation" },
];

export default function RequestAQuotePage({ searchParams }: PageProps<"/request-a-quote">) {
  return (
    <main>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Get a quote" }]}
        title={<>Get a free <span className="text-accent">flight quote</span></>}
        slides={heroSlides}
        intro={
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium sm:text-base">
            {promises.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon aria-hidden className="size-5 text-accent" /> {text}
              </li>
            ))}
          </ul>
        }
      >
        <div id="enquiry" className="scroll-mt-24">
          {/* Prefill reads searchParams (request-time) → stream it; the blank form shows meanwhile. */}
          <Suspense fallback={<EnquiryForm />}>
            <PrefilledForm searchParams={searchParams} />
          </Suspense>
        </div>
      </PageHero>
    </main>
  );
}

/**
 * Prefills from links around the site: ?offer=<id> (fare cards), ?route=<id> (popular routes),
 * ?airline=<slug> (airline directory), ?season=<id> (homepage seasonal offers), or ?from=&to=&depart=&return=&trip=&cabin=&travellers= (search results). Never personal data.
 */
async function PrefilledForm({ searchParams }: Pick<PageProps<"/request-a-quote">, "searchParams">) {
  const params = await searchParams;
  const search = parseSearch(params);
  const label = (code?: string) => {
    const a = airportByCode(code);
    return a ? airportLabel(a) : undefined;
  };

  const defaults: Partial<EnquiryInput> = {
    from: label(search.from),
    to: label(search.to),
    depart: search.depart,
    ret: search.ret,
    trip: search.trip,
    cabin: search.cabin,
    adults: search.travellers,
  };

  // ?offer= takes the readable slug (e.g. london-heathrow-to-accra-british-airways-economy-return) or a legacy id.
  const offerParam = typeof params.offer === "string" ? params.offer : undefined;
  const offerId = offerParam ? (offerIdFromSlug(offerParam) ?? offerParam) : undefined;
  const offer = offerId ? (await getLiveOffers()).find((o) => o.id === offerId) : undefined;
  if (offer) Object.assign(defaults, { from: label(offer.from), to: label(offer.to), cabin: offer.cabin, trip: offer.trip });
  // A route card (no supplier-verified fare): prefill the route and note the airline, but do not attach the
  // offer id to the enquiry, so the team never mistakes a sample record for a quoted fare (5 Dec 2026 rule).
  const pricedOffer = offer?.fareShown && offer.priceGBP != null ? offer : undefined;

  // ?interest=<id> (homepage promos): a single airport prefills "City (CODE)"; several cities keep the full label
  // ("Rome & Venice") instead of guessing one airport. An explicit, valid ?to= always wins.
  const interestRaw = tripInterestById(params.interest);
  const interest = interestRaw?.form === "flight" ? interestRaw : undefined;
  if (interest && !offer && !search.to) defaults.to = interest.to ? label(interest.to) : interest.label;

  const route = typeof params.route === "string" ? popularRoutes.find((r) => r.id === params.route) : undefined;
  if (route && !offer) Object.assign(defaults, { from: label(route.from.code), to: label(route.to.code) });

  // ?purpose=<id> (homepage "Your reason to travel"): noted on the enquiry for the team.
  const purpose = typeof params.purpose === "string" ? travelPurposes.find((p) => p.id === params.purpose) : undefined;
  if (purpose) defaults.notes = purpose.note;

  // ?season=<id> (homepage "Plan around the holidays"): the season is noted on the enquiry for the team.
  const season = typeof params.season === "string" ? seasons.find((s) => s.id === params.season) : undefined;
  if (season) defaults.notes = [`Travel season: ${season.title} (${season.months})`, defaults.notes].filter(Boolean).join(". ");
  // ?airline=<slug> (Airline deals directory): preferred airline noted on the enquiry for the team.
  const airline = !offer && typeof params.airline === "string" ? airlineBySlug(params.airline) : undefined;
  if (airline) defaults.notes = [`Preferred airline: ${airline.name}`, defaults.notes].filter(Boolean).join(". ");

  // Drop undefined keys so the form's own defaults apply.
  const clean = Object.fromEntries(Object.entries(defaults).filter(([, v]) => v !== undefined)) as Partial<EnquiryInput>;

  return (
    <EnquiryForm
      defaultValues={clean}
      offerId={pricedOffer?.id}
      airline={offer?.airline}
      interest={interest?.id}
      heading={
        pricedOffer ? (
          <p className="mb-4 rounded-xl bg-white/10 px-4 py-3 text-sm">
            Requesting: <strong>{pricedOffer.from} → {pricedOffer.to}</strong> with {pricedOffer.airline}, fare from{" "}
            <strong>{formatGBP(pricedOffer.priceGBP!)}</strong> per person. Add
            your dates and we&apos;ll confirm the price.
          </p>
        ) : offer ? (
          <p className="mb-4 rounded-xl bg-white/10 px-4 py-3 text-sm">
            Checking: <strong>{offer.from} → {offer.to}</strong> with {offer.airline}. Add your dates and we&apos;ll check fares
            and send you options.
          </p>
        ) : interest ? (
          <p className="mb-4 rounded-xl bg-white/10 px-4 py-3 text-sm">
            Planning: <strong>{interest.label}</strong>. Add your dates and travellers and we&apos;ll check flights for you. You can
            change any detail below.
          </p>
        ) : airline ? (
          <p className="mb-4 rounded-xl bg-white/10 px-4 py-3 text-sm">
            Preferred airline: <strong>{airline.name}</strong>. Add your route and dates and we&apos;ll check {airline.name} first, with
            alternatives if it doesn&apos;t suit.
          </p>
        ) : season ? (
          <p className="mb-4 rounded-xl bg-white/10 px-4 py-3 text-sm">
            Planning: <strong>{season.title}</strong> ({season.months}). Popular with our customers:{" "}
            {season.destinations.map((c) => airportByCode(c)?.city ?? c).join(", ")}. Tell us your route and dates and we&apos;ll
            find the best options.
          </p>
        ) : purpose ? (
          <p className="mb-4 rounded-xl bg-white/10 px-4 py-3 text-sm">
            Planning: <strong>{purpose.title.toLowerCase()}</strong>. Tell us your route and dates and we&apos;ll take it from there.
          </p>
        ) : undefined
      }
    />
  );
}
