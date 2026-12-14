import { countryForAirport, guideFor } from "@/data/countries";

/**
 * Long-form text for the "About this route" panel on flight details pages (/flights/[offerId]),
 * shown in a fixed-height scroll area (RouteInfo), so it never lengthens the page.
 *
 * 3 Dec 2026: the dummy template is gone. Each route gets:
 *   1. "Arriving in <city> (<code>)": transfer notes for the DESTINATION airport (`arrivals` below).
 *   2. "Best time to visit <country>" and 3. the entry-requirements section, both from the
 *      destination country's guide (src/data/country-guides.ts).
 *   4. "How 123Flights can help", naming this route's cities.
 * The country-wide "Flights from the UK" section is deliberately NOT reused: it names airports and
 * routes that may not match this particular fare. The fare's own airline, stops and times are shown
 * elsewhere on the page. Add a route-specific entry keyed "FROM-TO" (e.g. "LHR-LOS") to override.
 * Keep it factual: no "cheapest", no invented schedules, airline policies or trust claims (CLAUDE.md rule 4).
 */
export type RouteContentBlock = { heading: string; paragraphs: string[]; points?: string[] };

const routeContent: Record<string, RouteContentBlock[]> = {};

/** Arrival and transfer notes per destination airport (general guidance; distances are approximate). */
export const arrivals: Partial<Record<string, string>> = {
  LOS: "Murtala Muhammed International Airport is in Ikeja, on the Lagos mainland. Journeys to Victoria Island, Ikoyi or Lekki can take well over an hour in traffic, so arrange your pickup in advance with family, your hotel or a trusted driver.",
  ABV: "Nnamdi Azikiwe International Airport is outside Abuja; the drive to the city centre usually takes around 40 minutes to an hour. Arrange a pickup in advance or use a registered airport taxi.",
  PHC: "Port Harcourt International Airport is at Omagwa, north of the city. Allow around an hour for the drive and arrange your pickup in advance.",
  ACC: "Kotoka International Airport is inside Accra, close to Airport City and Osu. Registered taxis and ride-hailing apps are available, but evening traffic can be heavy, so allow extra time.",
  NBO: "Jomo Kenyatta International Airport is around 15 km from central Nairobi. Pre-booked transfers, registered taxis and ride-hailing apps are available; allow extra time at rush hour.",
  JNB: "O. R. Tambo International Airport is east of Johannesburg. The Gautrain rapid rail link runs from the airport to Sandton and on towards Pretoria, and transfers and ride-hailing apps are also available.",
  CPT: "Cape Town International Airport is around 20 km from the city centre. MyCiTi buses, metered taxis, ride-hailing apps and car hire are all available at the airport.",
  ADD: "Addis Ababa Bole International Airport is only around 6 km from the city centre, so transfers are usually short. Hotel pickups, taxis and ride-hailing apps are available.",
  EBB: "Entebbe International Airport is around 40 km from Kampala. The Entebbe Expressway has shortened the drive, but allow extra time at busy hours and arrange your transfer in advance.",
  DAR: "Julius Nyerere International Airport is around 12 km from central Dar es Salaam. Traffic can be slow, so a pre-booked transfer is the easiest option.",
  HRE: "Robert Gabriel Mugabe International Airport is around 15 km from central Harare. Arrange a pickup with family, your hotel or a reputable transfer company, and agree any taxi fare before you set off.",
  CAI: "Cairo International Airport is in the north-east of the city, around 20 km from the centre. Pre-booked transfers and ride-hailing apps are the simplest options; allow plenty of time in traffic.",
  CMN: "Mohammed V International Airport is south of Casablanca. A train runs from the airport into the city, and taxis and pre-booked transfers are also available.",
  DXB: "Dubai International Airport is close to the city. The Dubai Metro Red Line runs from Terminals 1 and 3, and taxis and ride-hailing apps are plentiful.",
  ISB: "Islamabad International Airport is outside the city, around 30 km from central Islamabad. Most travellers are met by family or use a pre-arranged car; ride-hailing apps also operate.",
  LHE: "Allama Iqbal International Airport is within Lahore, a short drive from most of the city. Arranged pickups and ride-hailing apps are the usual ways to travel on.",
  DEL: "From Indira Gandhi International Airport, the Airport Express metro line runs to central New Delhi, and prepaid taxis and ride-hailing apps are available outside arrivals.",
  BOM: "Chhatrapati Shivaji Maharaj International Airport is in Mumbai's northern suburbs. Road journeys to South Mumbai can take an hour or more, so allow extra time.",
  JFK: "From JFK, the AirTrain connects to the subway and the Long Island Rail Road for Manhattan, and yellow taxis and ride-hailing apps are available at every terminal.",
  YYZ: "From Toronto Pearson, the UP Express train reaches Union Station in downtown Toronto in around 25 minutes; taxis and ride-hailing apps are also available.",
  BKK: "From Suvarnabhumi Airport, the Airport Rail Link runs into central Bangkok and connects with the BTS Skytrain and MRT; public taxis and ride-hailing apps are also available.",
};

function howWeHelp(fromCity: string, toCity: string): RouteContentBlock {
  return {
    heading: "How 123Flights can help",
    paragraphs: [
      `Send us your dates and our UK team will check current fares from ${fromCity} to ${toCity}, compare direct and connecting options, and email you a personal quote. Nothing is booked until you approve it.`,
    ],
  };
}

/** Text blocks for a route: a route-specific entry, else arrival notes + destination country guide, else a short general note. */
export function getRouteContent(fromCode: string, toCode: string, fromCity: string, toCity: string): RouteContentBlock[] {
  const specific = routeContent[`${fromCode}-${toCode}`];
  if (specific) return specific;

  const blocks: RouteContentBlock[] = [];
  const arrival = arrivals[toCode];
  if (arrival) blocks.push({ heading: `Arriving in ${toCity} (${toCode})`, paragraphs: [arrival] });

  const country = countryForAirport(toCode);
  const guide = country ? guideFor(country) : [];
  // Guide order: 0 flights, 1 best time, 2 things to do, 3 entry requirements, 4 getting around, 5 tips.
  const season = guide[1];
  const entry = guide[3];
  // "the United States", "the United Arab Emirates" read naturally in a heading.
  const place = country && /^United /.test(country.name) ? `the ${country.name}` : country?.name;
  if (place && season) blocks.push({ heading: `Best time to visit ${place}`, paragraphs: [season.paragraphs[0]] });
  if (place && entry) blocks.push({ heading: `Passports and entry requirements for ${place}`, paragraphs: entry.paragraphs });

  if (!blocks.length) {
    blocks.push({
      heading: `Flying from ${fromCity} to ${toCity}`,
      paragraphs: [
        "Journey times, routes and connections vary by airline and season. We confirm the exact flights, times and baggage allowance in your quote.",
        "Before you travel, check the entry requirements and travel advice for your destination on GOV.UK (gov.uk/foreign-travel-advice).",
      ],
    });
  }
  return [...blocks, howWeHelp(fromCity, toCity)];
}
