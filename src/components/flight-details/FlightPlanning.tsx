import Image from "next/image";
import { BadgeCheck, FileCheck2, ShieldCheck, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { exploreFor } from "@/data/country-explore";
import { explorePhotos, type ExplorePhotoId } from "@/data/explore-photos";
import TripReasons, { type TripReason } from "./TripReasons";

// Match the four reasons in each country's bestFor list, then the flexible trip and banner.
const photos: Record<string, ExplorePhotoId[]> = {
  nigeria: ["nigeria/w-food", "nigeria/w-adire", "nigeria/zuma", "nigeria/w-durbar", "nigeria/olumo", "nigeria/lekki"],
  ghana: ["ghana/w-jamestown", "ghana/w-kente", "ghana/capecoast", "ghana/w-beach", "ghana/wli", "ghana/kakum"],
  kenya: ["kenya/mara", "kenya/diani", "kenya/w-food", "kenya/w-nairobinp", "kenya/lamu", "kenya/amboseli"],
  "south-africa": ["south-africa/w-braai", "south-africa/kruger", "south-africa/blyde", "south-africa/w-bokaap", "south-africa/boulders", "south-africa/winelands"],
  ethiopia: ["ethiopia/lalibela", "ethiopia/w-timkat", "ethiopia/w-coffee", "ethiopia/simien", "ethiopia/gondar", "ethiopia/danakil"],
  uganda: ["uganda/bwindi", "uganda/jinja", "uganda/w-rolex", "uganda/w-kasubi", "uganda/w-sipi", "uganda/murchison"],
  tanzania: ["tanzania/serengeti", "tanzania/nungwi", "tanzania/w-kili", "tanzania/stonetown", "tanzania/w-doors", "tanzania/ngorongoro"],
  zimbabwe: ["zimbabwe/w-sadza", "zimbabwe/hwange", "zimbabwe/w-vicfalls", "zimbabwe/greatzim", "zimbabwe/matobo", "zimbabwe/kariba"],
  egypt: ["egypt/karnak", "egypt/redsea", "egypt/w-khan", "egypt/w-whitedesert", "egypt/aswan", "egypt/w-nilecruise"],
  morocco: ["morocco/marrakech", "morocco/w-atlas", "morocco/w-tagine", "morocco/fes", "morocco/essaouira", "morocco/sahara"],
  "united-arab-emirates": ["united-arab-emirates/hatta", "united-arab-emirates/fahidi", "united-arab-emirates/w-souk", "united-arab-emirates/w-abra", "united-arab-emirates/alain", "united-arab-emirates/desert"],
  pakistan: ["pakistan/w-shalimar", "pakistan/w-truckart", "pakistan/w-food", "pakistan/hunza", "pakistan/murree", "pakistan/badshahi"],
  india: ["india/w-diwali", "india/jaipur", "india/taj", "india/golden", "india/w-holi", "india/kerala"],
  "united-states": ["united-states/w-liberty", "united-states/w-route66", "united-states/w-bbq", "united-states/goldengate", "united-states/miami", "united-states/grandcanyon"],
  canada: ["canada/w-fall", "canada/vancouver", "canada/banff", "canada/quebec", "canada/w-carnival", "canada/niagara"],
  thailand: ["thailand/railay", "thailand/w-padthai", "thailand/ayutthaya", "thailand/w-yipeng", "thailand/w-floating", "thailand/phiphi"],
};

const general: TripReason[] = [
  { title: "Going home", text: "Taking gifts or travelling with children? We compare baggage allowances and arrival times for your family visit.", image: "/images/flights/family-gate.jpg" },
  { title: "A celebration", text: "Tell us when the wedding or celebration starts so we can allow time for everyone to arrive.", image: "/images/holidays/purposes/celebration-europe.webp" },
  { title: "Work", text: "Share your meeting time and we can check flights with room for transfers and changes.", image: "/images/holidays/purposes/business.webp" },
  { title: "A group trip", text: "Travelling from different airports? We can look for arrivals that bring your group together.", image: "/images/holidays/purposes/group.webp" },
  { title: "Extra assistance", text: "Tell us about mobility or seating needs so we can check arrangements with the airline.", image: "/images/holidays/purposes/assistance.webp" },
];

const regions = {
  africa: {
    banner: explorePhotos["kenya/amboseli"].src,
    items: [
      { title: "Going home", text: "For family visits to Lagos or Accra, compare checked bags and the cost of travelling around school holidays.", image: explorePhotos["ghana/w-jamestown"].src },
      { title: "Safari", text: "Tell us when your safari starts so we can check arrivals and time for your onward journey.", image: explorePhotos["kenya/mara"].src },
      { title: "Weddings", text: "Share your celebration dates and group size. We can check flights with space for outfits and gifts.", image: explorePhotos["nigeria/w-adire"].src },
      { title: "Work", text: "Let us know where your meetings are and how much flexibility you need for the return.", image: "/images/destinations/johannesburg.jpg" },
      { title: "Beach breaks", text: "Planning time on the Kenyan coast? Ask us about onward connections and baggage.", image: explorePhotos["kenya/diani"].src },
    ],
  },
  caribbean: {
    banner: explorePhotos["caribbean/grenada"].src,
    items: [
      { title: "Going home", text: "Tell us which island your family lives on and whether you need extra checked bags.", image: explorePhotos["caribbean/jamaica"].src },
      { title: "Beach holidays", text: "Compare dates for a Barbados beach break, including school holidays and quieter weeks.", image: explorePhotos["caribbean/barbados"].src },
      { title: "Weddings", text: "Heading to Antigua for a celebration? We can check flights for guests leaving from different airports.", image: explorePhotos["caribbean/antigua"].src },
      { title: "Honeymoons", text: "Ask about flights to St Lucia that fit your wedding date and hotel check-in.", image: explorePhotos["caribbean/stlucia"].src },
      { title: "Island hopping", text: "Share the islands on your list so we can check connection times and separate ticket conditions.", image: explorePhotos["caribbean/tobago"].src },
    ],
  },
};

export default function FlightPlanning({ slug, place, href, image, region }: {
  slug?: string;
  place?: string;
  href?: string;
  image?: string;
  region?: keyof typeof regions;
}) {
  const guide = slug && exploreFor(slug);
  const local = slug && photos[slug]?.map(key => explorePhotos[key].src);
  const items = guide && local ? [
    ...guide.bestFor.map(({ title, text }, index) => ({ title, text, image: local[index] })),
    { title: "Flexible dates", text: `Flying to ${place}? Give us a few days either side of your preferred dates and we can compare fares.`, image: local[4] },
  ] : region ? regions[region].items : general;
  const banner = (local && local[5]) || image || (region && regions[region].banner) || "/images/flights/window-sunset.jpg";
  const { phone, phoneIntl } = siteConfig.contact;
  const atol = siteConfig.accreditations.find(item => item.name === "ATOL");
  const iata = siteConfig.accreditations.find(item => item.name === "IATA");
  return (
    <div className="bg-white py-12 text-navy sm:py-16">
      <section aria-labelledby="trip-reasons-title" className="container-site">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2 id="trip-reasons-title" className="font-display text-3xl leading-[1.05] tracking-tight sm:text-5xl">
            Every trip has a<br /> reason. What&apos;s yours?
          </h2>
          <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-6 text-sm font-bold text-white hover:bg-primary">
            <Phone aria-hidden className="size-4" /> Tell us by phone
          </a>
        </div>
        <TripReasons items={items} href={href} />
      </section>
      <section aria-labelledby="confidence-title" className="mt-12 sm:mt-16">
        <div className="relative h-60 overflow-hidden bg-navy sm:h-96">
          <Image src={banner} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="container-site relative -mt-14 sm:-mt-20">
          <div className="rounded-3xl border border-line bg-white p-6 shadow-lg shadow-navy/5 sm:p-10">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <h2 id="confidence-title" className="font-display text-3xl tracking-tight sm:text-5xl">Buy with confidence</h2>
              <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-lime px-5 text-sm font-bold text-navy hover:brightness-105">
                <Phone aria-hidden className="size-4" /> Call {phone}
              </a>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="border-t border-navy pt-4">
                <h3 className="flex items-center gap-2 font-display text-xl"><ShieldCheck aria-hidden className="size-6 text-primary" /> ATOL protection</h3>
                <p className="mt-2 leading-relaxed text-muted">Ask us whether your booking is ATOL protected before you pay. Some flight-only bookings are excluded. If covered, your ATOL Certificate lists what&apos;s protected.</p>
                {atol && <a href={atol.href} className="mt-3 inline-block font-semibold text-primary underline underline-offset-4">Check {atol.number}</a>}
              </div>
              <div className="border-t border-navy pt-4">
                <h3 className="flex items-center gap-2 font-display text-xl"><BadgeCheck aria-hidden className="size-6 text-primary" /> IATA accreditation</h3>
                <p className="mt-2 leading-relaxed text-muted">IATA accreditation is an airline industry credential for travel agents. Ask us for our agency details to verify them before you pay. It does not provide financial cover.</p>
                {iata && <a href={iata.href} className="mt-3 inline-block font-semibold text-primary underline underline-offset-4">Check agency credentials</a>}
              </div>
              <div className="border-t border-navy pt-4">
                <h3 className="flex items-center gap-2 font-display text-xl"><FileCheck2 aria-hidden className="size-6 text-primary" /> Clear fare terms</h3>
                <p className="mt-2 leading-relaxed text-muted">Before you book{place ? ` your flight to ${place}` : ""}, we explain the total price, checked baggage and change fees. You decide whether to go ahead.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
