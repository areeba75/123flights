import { explorePhotos, type ExplorePhotoId } from "@/data/explore-photos";

/**
 * Visual content for every country page (redesigned 4 Dec 2026: image-led, airy, editorial), keyed by country slug.
 * Typed so Sanity can replace it later: one `countryExplore` document per country (`mood` select, `snapshot`,
 * `whyVisit.items[]` and `places[]` with image asset + credit, `bestFor[]`).
 *
 * Content rules (CLAUDE.md product rules + country-guides.ts):
 * - One short line per card. British English. Inspiration only: no routes, fares, schedules or availability implied.
 * - `snapshot` repeats facts already checked in country-guides.ts (typical flight time, best months); time zones are
 *   standard offsets. Festival / season timings say "usually"; dates move.
 * - Photos: only from src/data/explore-photos.ts (generated, with licence + credit). Every photo shows the named
 *   subject in that country; never another country's image. No photos of contemporary artworks (copyright).
 */

export type PhotoCredit = { author: string; licence: string; licenceUrl?: string; source: string; title: string };
export type ExplorePhoto = { src: string; width: number; height: number; alt: string; credit: PhotoCredit };

export type ExplorePlace = {
  name: string;
  /** City or region, shown as a small location chip. */
  area: string;
  /** One sentence. */
  blurb: string;
  photo: ExplorePhoto;
  photoPosition?: string;
};

export type HighlightKind = "food" | "festival" | "celebration" | "heritage" | "culture" | "nature";
export type WhyVisitItem = { kind: HighlightKind; title: string; text: string; /** e.g. "Usually August" */ when?: string; photo: ExplorePhoto };

export type BestForKind =
  | "family" | "weddings" | "safari" | "beach" | "culture" | "business" | "city" | "adventure"
  | "food" | "festivals" | "pilgrimage" | "study" | "shopping" | "roadtrip";
export type BestFor = { kind: BestForKind; title: string; text: string };

/** Section tint + ink colours, defined in globals.css ([data-mood]). */
export type CountryMood = "savanna" | "sunset" | "forest" | "ocean" | "desert" | "royal";

export type CountryExplore = {
  mood: CountryMood;
  snapshot: { flight: string; bestTime: string; timeZone: string };
  whyVisit: { title: string; intro?: string; items: WhyVisitItem[] };
  /** H2 of "Top places to explore". */
  title: string;
  intro: string;
  places: ExplorePlace[];
  bestFor: BestFor[];
};

type WithPhotoId<T> = Omit<T, "photo"> & { photo: ExplorePhotoId };
type ExploreInput = Omit<CountryExplore, "places" | "whyVisit"> & {
  places: WithPhotoId<ExplorePlace>[];
  whyVisit: { title: string; intro?: string; items: WithPhotoId<WhyVisitItem>[] };
};

const data: Record<string, ExploreInput> = {
  // ---------------------------------------------------------------- nigeria
  nigeria: {
    mood: "forest",
    snapshot: { flight: "About 6½ hrs direct to Lagos", bestTime: "Nov–Mar (dry season)", timeZone: "WAT (GMT+1)" },
    whyVisit: {
      title: "Jollof, Durbars and a sacred river festival",
      items: [
        { kind: "food", title: "Party jollof", text: "Smoky jollof rice is the centrepiece of every Nigerian celebration.", photo: "nigeria/w-food" },
        { kind: "heritage", title: "Durbar festivals", text: "Horsemen in bright regalia parade through northern cities after Eid.", when: "Usually at Eid", photo: "nigeria/w-durbar" },
        { kind: "festival", title: "Osun-Osogbo festival", text: "Thousands gather at the sacred grove to honour the river goddess Osun.", when: "Usually August", photo: "nigeria/w-osunfest" },
        { kind: "culture", title: "Adire textiles", text: "Indigo tie-dye cloth, hand-made by Yoruba artisans in Abeokuta and beyond.", photo: "nigeria/w-adire" },
      ],
    },
    title: "Canopy walks, sacred groves and giant rocks",
    intro: "Between family visits and celebrations, Nigeria rewards a day out. Four places worth the journey.",
    places: [
      {
        name: "Lekki Conservation Centre",
        area: "Lagos",
        blurb: "Walk one of Africa's longest canopy walkways above a protected wetland forest, right in Lekki.",
        photo: "nigeria/lekki",
      },
      {
        name: "Zuma Rock",
        area: "Niger State, near Abuja",
        blurb: "A granite giant beside the road north of Abuja, pictured on the ₦100 note.",
        photo: "nigeria/zuma",
      },
      {
        name: "Osun-Osogbo Sacred Grove",
        area: "Osogbo, Osun State",
        blurb: "A UNESCO-listed forest of shrines and sculptures beside the Osun River.",
        photo: "nigeria/osun",
      },
      {
        name: "Olumo Rock",
        area: "Abeokuta, Ogun State",
        blurb: "The rock that sheltered the Egba people in the 1800s, with views across Abeokuta from the top.",
        photo: "nigeria/olumo",
      },
    ],
    bestFor: [
      { kind: "family", title: "Family visits", text: "December, Easter and summer trips home to Lagos or Abuja." },
      { kind: "weddings", title: "Weddings & owambes", text: "Big celebrations: check your baggage allowance for outfits and gifts." },
      { kind: "business", title: "Business", text: "Lagos is the commercial capital; Abuja is the seat of government." },
      { kind: "culture", title: "Culture", text: "Festivals, galleries and heritage sites beyond the big cities." },
    ],
  },

  // ---------------------------------------------------------------- ghana
  ghana: {
    mood: "savanna",
    snapshot: { flight: "About 6½ hrs direct to Accra", bestTime: "Nov–Mar", timeZone: "GMT (same as UK winter)" },
    whyVisit: {
      title: "Kente, waakye and the Gold Coast",
      items: [
        { kind: "food", title: "Waakye and kelewele", text: "Rice and beans with shito, plus spicy fried plantain from street stalls.", photo: "ghana/w-food" },
        { kind: "culture", title: "Kente cloth", text: "Handwoven kente, where every pattern carries a meaning.", photo: "ghana/w-kente" },
        { kind: "heritage", title: "Old Accra", text: "Jamestown's lighthouse and fishing harbour, the oldest corner of the capital.", photo: "ghana/w-jamestown" },
        { kind: "nature", title: "Palm-fringed beaches", text: "Labadi near Accra, and quieter coves further along the coast.", photo: "ghana/w-beach" },
      ],
    },
    title: "Castles, canopy walks and waterfalls",
    intro: "Ghana's history and green landscapes are within a day's drive of Accra.",
    places: [
      {
        name: "Cape Coast Castle",
        area: "Central Region",
        blurb: "A UNESCO-listed castle whose Door of No Return tells the story of the transatlantic slave trade.",
        photo: "ghana/capecoast",
      },
      {
        name: "Kakum National Park",
        area: "Central Region",
        blurb: "Rope bridges sway high in the rainforest canopy, a short drive north of Cape Coast.",
        photo: "ghana/kakum",
      },
      {
        name: "Kwame Nkrumah Memorial Park",
        area: "Accra",
        blurb: "Fountains and statues honour Ghana's first president, where independence was declared in 1957.",
        photo: "ghana/nkrumah",
      },
      {
        name: "Wli Waterfalls",
        area: "Volta Region",
        blurb: "Hike through forest near the Togo border to falls often called the highest in West Africa.",
        photo: "ghana/wli",
      },
    ],
    bestFor: [
      { kind: "family", title: "Homecomings", text: "December is the busiest month for trips home, so plan early." },
      { kind: "weddings", title: "Family occasions", text: "Weddings, funerals and naming ceremonies with the whole family." },
      { kind: "culture", title: "Heritage trips", text: "Cape Coast and Elmina castles tell the story of the slave trade." },
      { kind: "beach", title: "Beaches", text: "Easy beach days near Accra between family visits." },
    ],
  },

  // ---------------------------------------------------------------- kenya
  kenya: {
    mood: "sunset",
    snapshot: { flight: "About 8½ hrs direct to Nairobi", bestTime: "Late Jun–Oct, Jan–Feb", timeZone: "EAT (GMT+3)" },
    whyVisit: {
      title: "The Mara, the coast and nyama choma",
      items: [
        { kind: "food", title: "Nyama choma", text: "Grilled meat shared with friends: Kenya's favourite way to eat together.", photo: "kenya/w-food" },
        { kind: "nature", title: "The Great Migration", text: "Wildebeest crossing the Mara River, a highlight of any Kenyan safari.", when: "Usually Jul–Oct", photo: "kenya/w-migration" },
        { kind: "nature", title: "Wildlife by the city", text: "Giraffes and rhinos graze in Nairobi National Park, minutes from downtown.", photo: "kenya/w-nairobinp" },
        { kind: "heritage", title: "Lamu dhows", text: "Wooden sailing dhows still work the waters around Lamu Island.", photo: "kenya/w-dhow" },
      ],
    },
    title: "Big skies, the Mara and the Swahili coast",
    intro: "From savannah to Indian Ocean beaches, Kenya pairs easily with a family visit to Nairobi.",
    places: [
      {
        name: "Maasai Mara National Reserve",
        area: "South-west Kenya",
        blurb: "Rolling golden grassland where the wildebeest migration usually arrives from the Serengeti around July.",
        photo: "kenya/mara",
      },
      {
        name: "Amboseli National Park",
        area: "Southern Kenya",
        blurb: "Elephant herds grazing beneath snowy Kilimanjaro, just across the border in Tanzania.",
        photo: "kenya/amboseli",
      },
      {
        name: "Diani Beach",
        area: "South coast, near Mombasa",
        blurb: "Powder-white sand, a coral reef and kitesurfing on the Indian Ocean.",
        photo: "kenya/diani",
        photoPosition: "center 85%",
      },
      {
        name: "Lamu Old Town",
        area: "Lamu Island",
        blurb: "A UNESCO-listed Swahili town of narrow lanes and carved doors, where donkeys outnumber cars.",
        photo: "kenya/lamu",
      },
    ],
    bestFor: [
      { kind: "safari", title: "Safari", text: "The Maasai Mara, Amboseli and Nairobi's own national park." },
      { kind: "beach", title: "Beach breaks", text: "Diani and the Swahili coast for a week by the Indian Ocean." },
      { kind: "family", title: "Family visits", text: "Trips home to Nairobi, Mombasa and beyond." },
      { kind: "business", title: "Business", text: "Nairobi is a major business centre for East Africa." },
    ],
  },

  // ---------------------------------------------------------------- south-africa
  "south-africa": {
    mood: "ocean",
    snapshot: { flight: "About 11 hrs direct to Johannesburg", bestTime: "Nov–Mar (Cape Town)", timeZone: "SAST (GMT+2)" },
    whyVisit: {
      title: "Braais, whales and colourful Cape Town",
      items: [
        { kind: "food", title: "The braai", text: "Boerewors and sosaties over open coals: South Africa's way to get together.", photo: "south-africa/w-braai" },
        { kind: "nature", title: "Whale watching", text: "Southern right whales come close to shore at Hermanus.", when: "Usually Jun–Nov", photo: "south-africa/w-whale" },
        { kind: "culture", title: "Bo-Kaap", text: "Brightly painted houses on cobbled streets above Cape Town's centre.", photo: "south-africa/w-bokaap" },
        { kind: "heritage", title: "Robben Island", text: "The island where Nelson Mandela was held for 18 years, by ferry from the Waterfront.", photo: "south-africa/w-robben" },
      ],
    },
    title: "Penguins, the Big Five and the Winelands",
    intro: "Coast, safari and mountain scenery in one trip, with plenty to fill the days between family visits.",
    places: [
      {
        name: "Boulders Beach",
        area: "Simon's Town, Western Cape",
        blurb: "Granite boulders, sheltered coves and a colony of African penguins, south of Cape Town.",
        photo: "south-africa/boulders",
      },
      {
        name: "Kruger National Park",
        area: "Mpumalanga and Limpopo",
        blurb: "One of Africa's best-known reserves, with self-drive routes and a real chance of seeing the Big Five.",
        photo: "south-africa/kruger",
      },
      {
        name: "Stellenbosch Winelands",
        area: "Western Cape",
        blurb: "Vineyards, Cape Dutch estates and mountain views, under an hour's drive from Cape Town.",
        photo: "south-africa/winelands",
      },
      {
        name: "Blyde River Canyon",
        area: "Panorama Route, Mpumalanga",
        blurb: "The Three Rondavels tower over one of the world's largest canyons, green with forest.",
        photo: "south-africa/blyde",
      },
    ],
    bestFor: [
      { kind: "family", title: "Family visits", text: "Johannesburg and Cape Town, only one or two hours ahead of the UK." },
      { kind: "safari", title: "Safari", text: "Kruger and private reserves for the Big Five." },
      { kind: "roadtrip", title: "Road trips", text: "The Garden Route and the Cape Winelands by car." },
      { kind: "city", title: "City breaks", text: "Cape Town's mountain, beaches and food scene." },
    ],
  },

  // ---------------------------------------------------------------- ethiopia
  ethiopia: {
    mood: "desert",
    snapshot: { flight: "About 8 hrs direct to Addis Ababa", bestTime: "Oct–May", timeZone: "EAT (GMT+3)" },
    whyVisit: {
      title: "Coffee, injera and ancient festivals",
      items: [
        { kind: "culture", title: "The coffee ceremony", text: "Beans roasted, ground and brewed in a clay jebena, in three rounds.", photo: "ethiopia/w-coffee" },
        { kind: "food", title: "Injera feasts", text: "Spongy injera topped with spicy stews, shared from one big platter.", photo: "ethiopia/w-injera" },
        { kind: "festival", title: "Timkat", text: "White-robed processions celebrate Ethiopian Epiphany.", when: "Usually 19 January", photo: "ethiopia/w-timkat" },
        { kind: "festival", title: "Meskel", text: "Huge bonfires mark the finding of the True Cross.", when: "Usually 27 September", photo: "ethiopia/w-meskel" },
      ],
    },
    title: "Rock-hewn churches, royal castles and the Simien peaks",
    intro: "Ethiopia has its own alphabet, calendar and coffee culture. Some regions have UK travel warnings, so check GOV.UK before planning trips beyond Addis Ababa.",
    places: [
      {
        name: "Lalibela",
        area: "Amhara Region",
        blurb: "Medieval churches carved down into solid rock, including the cross-shaped Church of St George.",
        photo: "ethiopia/lalibela",
      },
      {
        name: "Simien Mountains",
        area: "Amhara Region",
        blurb: "Sheer escarpments, high trails and troops of gelada monkeys found only in Ethiopia's highlands.",
        photo: "ethiopia/simien",
      },
      {
        name: "Fasil Ghebbi",
        area: "Gondar",
        blurb: "A royal enclosure of 17th-century castles from the days when Gondar was Ethiopia's capital.",
        photo: "ethiopia/gondar",
      },
      {
        name: "Dallol",
        area: "Danakil Depression",
        blurb: "Acid-yellow hot springs and salt formations in one of the hottest places on Earth.",
        photo: "ethiopia/danakil",
      },
    ],
    bestFor: [
      { kind: "culture", title: "History lovers", text: "Rock-hewn churches, royal castles and ancient Aksum." },
      { kind: "festivals", title: "Festivals", text: "Timkat and Meskel, with flights and hotels booked early." },
      { kind: "family", title: "Family visits", text: "Addis Ababa, a short ride from Bole airport." },
      { kind: "adventure", title: "Trekking", text: "The Simien and Bale mountains, when travel advice allows." },
    ],
  },

  // ---------------------------------------------------------------- uganda
  uganda: {
    mood: "forest",
    snapshot: { flight: "About 8½–9 hrs direct to Entebbe", bestTime: "Jun–Aug, Dec–Feb", timeZone: "EAT (GMT+3)" },
    whyVisit: {
      title: "Rolex, shoebills and royal tombs",
      items: [
        { kind: "food", title: "The rolex", text: "A chapati rolled around an omelette: Uganda's favourite street snack.", photo: "uganda/w-rolex" },
        { kind: "nature", title: "The shoebill", text: "A prehistoric-looking stork found in the swamps near Lake Victoria.", photo: "uganda/w-shoebill" },
        { kind: "heritage", title: "Kasubi Tombs", text: "The thatched burial place of the Buganda kings, a UNESCO site in Kampala.", photo: "uganda/w-kasubi" },
        { kind: "nature", title: "Sipi Falls", text: "Three waterfalls on the slopes of Mount Elgon, with coffee farms around them.", photo: "uganda/w-sipi" },
      ],
    },
    title: "Gorillas, the Nile and tree-climbing lions",
    intro: "Uganda's rainforests, lakes and national parks are some of the greenest in East Africa.",
    places: [
      {
        name: "Bwindi Impenetrable National Park",
        area: "South-west Uganda",
        blurb: "Trek through misty rainforest to spend an hour with a family of mountain gorillas.",
        photo: "uganda/bwindi",
      },
      {
        name: "Murchison Falls",
        area: "Northern Uganda",
        blurb: "The Nile forces its way through a gorge just seven metres wide before thundering into the park below.",
        photo: "uganda/murchison",
      },
      {
        name: "Source of the Nile",
        area: "Jinja",
        blurb: "Where the Nile leaves Lake Victoria: Jinja's base for boat trips and white-water adventures.",
        photo: "uganda/jinja",
      },
      {
        name: "Queen Elizabeth National Park",
        area: "Western Uganda",
        blurb: "Boat safaris on the Kazinga Channel and, in the Ishasha sector, lions that rest in fig trees.",
        photo: "uganda/queen",
      },
    ],
    bestFor: [
      { kind: "safari", title: "Gorillas & wildlife", text: "Gorilla trekking in Bwindi and boat safaris on the Nile." },
      { kind: "adventure", title: "Adventure", text: "White-water and boat trips at the Source of the Nile, Jinja." },
      { kind: "family", title: "Family visits", text: "Kampala and Entebbe, about 40 km apart." },
      { kind: "pilgrimage", title: "Pilgrimage", text: "Martyrs' Day at Namugongo every June." },
    ],
  },

  // ---------------------------------------------------------------- tanzania
  tanzania: {
    mood: "ocean",
    snapshot: { flight: "12–16 hrs, usually one stop", bestTime: "Jun–Oct, Jan–Feb", timeZone: "EAT (GMT+3)" },
    whyVisit: {
      title: "Forest monkeys, carved doors and Africa's highest peak",
      items: [
        { kind: "food", title: "Forodhani nights", text: "Stone Town's waterfront food market fills with grills every evening.", photo: "tanzania/w-forodhani" },
        { kind: "nature", title: "Jozani Forest", text: "Home of the Zanzibar red colobus, a monkey found nowhere else.", photo: "tanzania/w-jozani" },
        { kind: "nature", title: "Kilimanjaro", text: "Africa's highest mountain; most treks to the top take six to eight days.", photo: "tanzania/w-kili" },
        { kind: "heritage", title: "Carved doors", text: "Stone Town's famous wooden doors, studded with brass.", photo: "tanzania/w-doors" },
      ],
    },
    title: "Serengeti plains, the Ngorongoro Crater and Zanzibar",
    intro: "Safari and beach go hand in hand in Tanzania, from the northern parks to the islands of Zanzibar.",
    places: [
      {
        name: "Serengeti National Park",
        area: "Northern Tanzania",
        blurb: "Endless plains and the Great Migration, with dramatic Mara River crossings usually from July.",
        photo: "tanzania/serengeti",
      },
      {
        name: "Ngorongoro Crater",
        area: "Northern Tanzania",
        blurb: "A vast collapsed volcano whose crater floor is home to lions, zebras and wildebeest.",
        photo: "tanzania/ngorongoro",
      },
      {
        name: "Stone Town",
        area: "Zanzibar",
        blurb: "A UNESCO-listed old town of carved doors, spice markets and seafront palaces.",
        photo: "tanzania/stonetown",
      },
      {
        name: "Nungwi",
        area: "North Zanzibar",
        blurb: "Soft white sand, turquoise water and dhow-builders at work on Zanzibar's northern tip.",
        photo: "tanzania/nungwi",
      },
    ],
    bestFor: [
      { kind: "safari", title: "Safari", text: "The Serengeti and the Ngorongoro Crater." },
      { kind: "beach", title: "Beach holidays", text: "Zanzibar's white sand after a few nights on safari." },
      { kind: "adventure", title: "Climbing", text: "Kilimanjaro, with no technical gear needed." },
      { kind: "family", title: "Family visits", text: "Dar es Salaam and beyond, usually with one connection." },
    ],
  },

  // ---------------------------------------------------------------- zimbabwe
  zimbabwe: {
    mood: "savanna",
    snapshot: { flight: "13–17 hrs, usually one stop", bestTime: "May–Oct", timeZone: "CAT (GMT+2)" },
    whyVisit: {
      title: "The Smoke that Thunders and the Zambezi valley",
      items: [
        { kind: "food", title: "Sadza and relish", text: "A firm maize porridge served with stews and greens at almost every meal.", photo: "zimbabwe/w-sadza" },
        { kind: "nature", title: "Victoria Falls", text: "At its most powerful after the rains, with spray visible from miles away.", when: "Usually Feb–May", photo: "zimbabwe/w-vicfalls" },
        { kind: "nature", title: "Mana Pools", text: "A UNESCO-listed floodplain on the Zambezi, famous for walking safaris.", photo: "zimbabwe/w-mana" },
        { kind: "heritage", title: "Khami ruins", text: "Stone terraces of a 15th-century capital, near Bulawayo.", photo: "zimbabwe/w-khami" },
      ],
    },
    title: "Ancient ruins, elephant country and Lake Kariba",
    intro: "Beyond Victoria Falls, Zimbabwe has some of southern Africa's finest wilderness and history.",
    places: [
      {
        name: "Great Zimbabwe",
        area: "Near Masvingo",
        blurb: "Stone walls built without mortar from the 11th century: the ruins that gave the country its name.",
        photo: "zimbabwe/greatzim",
      },
      {
        name: "Hwange National Park",
        area: "Western Zimbabwe",
        blurb: "Zimbabwe's largest national park, famous for its big elephant herds at the waterholes.",
        photo: "zimbabwe/hwange",
      },
      {
        name: "Matobo Hills",
        area: "Near Bulawayo",
        blurb: "Balancing granite boulders, ancient rock art and rhino tracking at a UNESCO World Heritage Site.",
        photo: "zimbabwe/matobo",
      },
      {
        name: "Lake Kariba",
        area: "Northern Zimbabwe",
        blurb: "A vast lake on the Zambezi, known for houseboats, tigerfish and glowing sunsets.",
        photo: "zimbabwe/kariba",
      },
    ],
    bestFor: [
      { kind: "family", title: "Family visits", text: "Harare and Bulawayo, usually with one connection." },
      { kind: "safari", title: "Safari", text: "Hwange and Mana Pools in the dry season." },
      { kind: "adventure", title: "Adventure", text: "Gorge swings, rafting and flights over Victoria Falls." },
      { kind: "culture", title: "History", text: "Great Zimbabwe and the Matobo Hills." },
    ],
  },

  // ---------------------------------------------------------------- egypt
  egypt: {
    mood: "desert",
    snapshot: { flight: "About 5 hrs direct to Cairo", bestTime: "Oct–Apr", timeZone: "EET (GMT+2, GMT+3 in summer)" },
    whyVisit: {
      title: "Koshari, bazaars and the open desert",
      items: [
        { kind: "food", title: "Koshari", text: "Lentils, rice, pasta and spicy tomato sauce: Cairo's favourite street food.", photo: "egypt/w-koshari" },
        { kind: "culture", title: "Khan el-Khalili", text: "Cairo's centuries-old bazaar of lanterns, spices and coffee houses.", photo: "egypt/w-khan" },
        { kind: "nature", title: "The White Desert", text: "Chalk-white rock formations rising from the Western Desert sands.", photo: "egypt/w-whitedesert" },
        { kind: "heritage", title: "Nile cruises", text: "Usually three or four nights between Luxor and Aswan, with temples along the way.", photo: "egypt/w-nilecruise" },
      ],
    },
    title: "Temples, the Nile and the Red Sea",
    intro: "Five thousand years of history, a slow river journey and some of the world's best reefs.",
    places: [
      {
        name: "Karnak Temple",
        area: "Luxor",
        blurb: "Walk among the giant columns of the Great Hypostyle Hall, part of one of the largest temple complexes ever built.",
        photo: "egypt/karnak",
      },
      {
        name: "Abu Simbel",
        area: "Southern Egypt, near Sudan",
        blurb: "Ramesses II's colossal temples, moved block by block in the 1960s to escape the rising Nile.",
        photo: "egypt/abusimbel",
      },
      {
        name: "Aswan",
        area: "Upper Egypt",
        blurb: "Sail between granite islands on a felucca, then visit colourful Nubian villages.",
        photo: "egypt/aswan",
      },
      {
        name: "Red Sea reefs",
        area: "Sinai and the Red Sea coast",
        blurb: "Clear water, coral gardens and tropical fish off Sharm El Sheikh and Hurghada.",
        photo: "egypt/redsea",
      },
    ],
    bestFor: [
      { kind: "culture", title: "History", text: "The Pyramids, Luxor and Abu Simbel." },
      { kind: "beach", title: "Red Sea", text: "Diving, snorkelling and winter sun." },
      { kind: "family", title: "Family visits", text: "Cairo and beyond, about five hours from London." },
      { kind: "adventure", title: "Desert trips", text: "The Western Desert and its oases." },
    ],
  },

  // ---------------------------------------------------------------- morocco
  morocco: {
    mood: "sunset",
    snapshot: { flight: "About 3½ hrs direct to Casablanca", bestTime: "Mar–May, Sep–Nov", timeZone: "GMT+1 (GMT in Ramadan)" },
    whyVisit: {
      title: "Tagines, painted pottery and mountain valleys",
      items: [
        { kind: "food", title: "Tagine and mint tea", text: "Slow-cooked tagines and sweet mint tea poured from a height.", photo: "morocco/w-tagine" },
        { kind: "culture", title: "Painted pottery", text: "Hand-painted bowls and tagine pots fill the souks, from Fes to Safi.", photo: "morocco/w-zellige" },
        { kind: "nature", title: "Dades Valley", text: "Red rock gorges and kasbahs; the rose harvest is usually celebrated in May.", photo: "morocco/w-dades" },
        { kind: "nature", title: "The Atlas Mountains", text: "Berber villages and walking trails, a day trip from Marrakech.", photo: "morocco/w-atlas" },
      ],
    },
    title: "Souks, Sahara dunes and Atlantic breezes",
    intro: "Medinas, mountains and desert, all within a few hours of each other.",
    places: [
      {
        name: "Jemaa el-Fnaa",
        area: "Marrakech",
        blurb: "The famous square fills with food stalls, musicians and storytellers as the sun goes down.",
        photo: "morocco/marrakech",
      },
      {
        name: "Erg Chebbi",
        area: "Merzouga",
        blurb: "Ride a camel into towering Saharan dunes and spend a night in a desert camp.",
        photo: "morocco/sahara",
      },
      {
        name: "Fes el-Bali",
        area: "Fes",
        blurb: "One of the world's largest car-free medinas, with its famous dye pits at the Chouara tannery.",
        photo: "morocco/fes",
      },
      {
        name: "Essaouira",
        area: "Atlantic coast",
        blurb: "A breezy walled port of blue fishing boats, art galleries and fresh seafood grills.",
        photo: "morocco/essaouira",
      },
    ],
    bestFor: [
      { kind: "city", title: "City breaks", text: "Marrakech and Fes, under four hours from the UK." },
      { kind: "adventure", title: "Adventure", text: "The Atlas Mountains and a night in the Sahara." },
      { kind: "food", title: "Food lovers", text: "Souks, street food and cooking classes." },
      { kind: "family", title: "Family visits", text: "Casablanca, Rabat and Marrakech." },
    ],
  },

  // ---------------------------------------------------------------- united-arab-emirates
  "united-arab-emirates": {
    mood: "royal",
    snapshot: { flight: "About 7 hrs direct to Dubai", bestTime: "Nov–Mar", timeZone: "GST (GMT+4)" },
    whyVisit: {
      title: "Arabic coffee, souks and mountain roads",
      items: [
        { kind: "food", title: "Arabic coffee", text: "Cardamom coffee poured from a dallah, served with dates.", photo: "united-arab-emirates/w-coffee" },
        { kind: "culture", title: "The spice souk", text: "Sacks of saffron, frankincense and dried limes in old Deira.", photo: "united-arab-emirates/w-souk" },
        { kind: "heritage", title: "Abra rides", text: "Cross Dubai Creek on a traditional wooden water taxi.", photo: "united-arab-emirates/w-abra" },
        { kind: "nature", title: "Jebel Jais", text: "The UAE's highest mountain road, in Ras Al Khaimah.", when: "Cooler Nov–Mar", photo: "united-arab-emirates/w-jais" },
      ],
    },
    title: "Old Dubai, desert dunes and mountain oases",
    intro: "Beyond the skyline, the UAE has heritage quarters, palm-shaded oases and the open desert.",
    places: [
      {
        name: "Al Fahidi Historical Neighbourhood",
        area: "Dubai",
        blurb: "Wind towers and quiet lanes beside Dubai Creek, a short abra ride from the spice souk.",
        photo: "united-arab-emirates/fahidi",
      },
      {
        name: "The desert",
        area: "Outside Dubai",
        blurb: "Dune drives, camel rides and dinner under the stars at a desert camp.",
        photo: "united-arab-emirates/desert",
      },
      {
        name: "Al Ain Oasis",
        area: "Al Ain, Abu Dhabi",
        blurb: "Shady paths through thousands of date palms, watered by ancient falaj channels.",
        photo: "united-arab-emirates/alain",
      },
      {
        name: "Hatta",
        area: "Hajar Mountains, Dubai",
        blurb: "Kayak on a turquoise dam lake ringed by rugged mountains, a cool escape from the city.",
        photo: "united-arab-emirates/hatta",
      },
    ],
    bestFor: [
      { kind: "family", title: "Family holidays", text: "Theme parks, water parks and easy beaches." },
      { kind: "city", title: "City breaks", text: "Dubai and Abu Dhabi in winter sunshine." },
      { kind: "shopping", title: "Shopping", text: "Malls, souks and the Dubai Shopping Festival." },
      { kind: "business", title: "Business & stopovers", text: "A short hop to the Gulf, or a break on a longer trip." },
    ],
  },

  // ---------------------------------------------------------------- pakistan
  pakistan: {
    mood: "forest",
    snapshot: { flight: "Direct on selected days, or one stop", bestTime: "Oct–Mar (cities)", timeZone: "PKT (GMT+5)" },
    whyVisit: {
      title: "Food streets, Mughal gardens and painted lorries",
      items: [
        { kind: "food", title: "Lahore's food streets", text: "Grills, karahi and nihari in the old walled city, best after dark.", photo: "pakistan/w-food" },
        { kind: "heritage", title: "Shalimar Gardens", text: "Terraced Mughal gardens of fountains and pools, a UNESCO site in Lahore.", photo: "pakistan/w-shalimar" },
        { kind: "heritage", title: "Wagah ceremony", text: "A high-kicking flag-lowering ceremony near Lahore, every evening.", photo: "pakistan/w-wagah" },
        { kind: "culture", title: "Truck art", text: "Lorries painted with flowers, poetry and portraits.", photo: "pakistan/w-truckart" },
      ],
    },
    title: "Mughal Lahore, Karachi by the sea and the high north",
    intro: "From Mughal mosques to some of the world's highest mountains. Check GOV.UK advice for each region before you plan.",
    places: [
      {
        name: "Badshahi Mosque",
        area: "Lahore",
        blurb: "A red sandstone Mughal masterpiece completed in 1673, facing Lahore Fort across the Hazuri Bagh.",
        photo: "pakistan/badshahi",
      },
      {
        name: "Mazar-e-Quaid",
        area: "Karachi",
        blurb: "The white marble mausoleum of Muhammad Ali Jinnah, Pakistan's founder, set in landscaped gardens.",
        photo: "pakistan/quaid",
      },
      {
        name: "Hunza Valley",
        area: "Gilgit-Baltistan",
        blurb: "Apricot orchards, ancient forts and snow-capped peaks along the Karakoram Highway.",
        photo: "pakistan/hunza",
      },
      {
        name: "Murree",
        area: "Hills near Islamabad",
        blurb: "A pine-covered hill station that has long been a cool escape from the summer heat.",
        photo: "pakistan/murree",
      },
    ],
    bestFor: [
      { kind: "family", title: "Family visits", text: "Eid, summer and December trips home." },
      { kind: "weddings", title: "Weddings", text: "Shaadi season: check your baggage allowance for gifts." },
      { kind: "food", title: "Food lovers", text: "Lahore's food streets and Karachi's biryani." },
      { kind: "adventure", title: "Mountains", text: "The northern valleys in summer; check GOV.UK first." },
    ],
  },

  // ---------------------------------------------------------------- india
  india: {
    mood: "savanna",
    snapshot: { flight: "About 9 hrs direct to Delhi", bestTime: "Oct–Mar (north)", timeZone: "IST (GMT+5:30)" },
    whyVisit: {
      title: "Street food, lamps and colours",
      items: [
        { kind: "food", title: "Regional food", text: "Every state has its own kitchen, from Delhi chaat to Kerala curry.", photo: "india/w-food" },
        { kind: "festival", title: "Diwali", text: "Oil lamps, fireworks and sweets light up homes and cities.", when: "Usually Oct–Nov", photo: "india/w-diwali" },
        { kind: "festival", title: "Holi", text: "The festival of colours welcomes spring with powder paint and music.", when: "Usually March", photo: "india/w-holi" },
        { kind: "heritage", title: "Varanasi", text: "Stone ghats step down to the Ganges, busiest at sunrise and dusk.", photo: "india/w-varanasi" },
      ],
    },
    title: "The Taj Mahal, the Golden Temple and Kerala's backwaters",
    intro: "India is many countries in one: pick a region and take your time.",
    places: [
      {
        name: "Taj Mahal",
        area: "Agra",
        blurb: "Shah Jahan's white marble mausoleum, at its most magical in the soft light of sunrise.",
        photo: "india/taj",
      },
      {
        name: "Golden Temple",
        area: "Amritsar",
        blurb: "Sikhism's holiest gurdwara, where the langar kitchen serves free meals to many thousands every day.",
        photo: "india/golden",
      },
      {
        name: "Jaipur",
        area: "Rajasthan",
        blurb: "The Pink City of palaces and bazaars, from the honeycomb Hawa Mahal to hilltop Amber Fort.",
        photo: "india/jaipur",
      },
      {
        name: "Kerala backwaters",
        area: "Alappuzha",
        blurb: "Glide past palm-lined canals, paddy fields and villages on a traditional houseboat.",
        photo: "india/kerala",
      },
    ],
    bestFor: [
      { kind: "family", title: "Family visits", text: "Diwali, weddings and December: book early." },
      { kind: "weddings", title: "Weddings", text: "Multi-day celebrations across the country." },
      { kind: "culture", title: "Heritage", text: "The Golden Triangle, Rajasthan and Kerala." },
      { kind: "pilgrimage", title: "Pilgrimage", text: "Amritsar, Varanasi and other sacred sites." },
    ],
  },

  // ---------------------------------------------------------------- united-states
  "united-states": {
    mood: "royal",
    snapshot: { flight: "About 8 hrs direct to New York", bestTime: "Apr–Jun, Sep–Nov (New York)", timeZone: "New York GMT−5 (several zones)" },
    whyVisit: {
      title: "Barbecue, national parks and Lady Liberty",
      items: [
        { kind: "food", title: "Barbecue", text: "Slow-smoked brisket and ribs, a Southern and Texan tradition.", photo: "united-states/w-bbq" },
        { kind: "nature", title: "National parks", text: "Granite cliffs and waterfalls in Yosemite, and many more parks to explore.", photo: "united-states/w-yosemite" },
        { kind: "culture", title: "Route 66", text: "The classic road trip across the American heartland.", photo: "united-states/w-route66" },
        { kind: "heritage", title: "Statue of Liberty", text: "Ferries from Battery Park visit Liberty Island and Ellis Island.", photo: "united-states/w-liberty" },
      ],
    },
    title: "Canyons, coastlines and great American cities",
    intro: "Start in New York, then go further: the USA rewards road trips and city hopping.",
    places: [
      {
        name: "Grand Canyon",
        area: "Arizona",
        blurb: "A mile deep and carved by the Colorado River; the South Rim is open all year.",
        photo: "united-states/grandcanyon",
      },
      {
        name: "Golden Gate Bridge",
        area: "San Francisco, California",
        blurb: "The famous red bridge across the bay, best enjoyed on foot or by bike.",
        photo: "united-states/goldengate",
      },
      {
        name: "Miami Beach",
        area: "Florida",
        blurb: "Art Deco hotels, colourful lifeguard huts and turquoise water along South Beach.",
        photo: "united-states/miami",
      },
      {
        name: "Washington, DC",
        area: "District of Columbia",
        blurb: "Free Smithsonian museums and famous monuments along the National Mall.",
        photo: "united-states/dc",
      },
    ],
    bestFor: [
      { kind: "city", title: "City breaks", text: "New York, then on to other great cities." },
      { kind: "roadtrip", title: "Road trips", text: "National parks, coastlines and Route 66." },
      { kind: "family", title: "Family visits", text: "Direct flights from London to many US cities." },
      { kind: "shopping", title: "Shopping", text: "Outlets and department stores; sales tax is added at the till." },
    ],
  },

  // ---------------------------------------------------------------- canada
  canada: {
    mood: "ocean",
    snapshot: { flight: "About 8 hrs direct to Toronto", bestTime: "Jun–Oct", timeZone: "Toronto GMT−5 (several zones)" },
    whyVisit: {
      title: "Poutine, autumn colour and winter carnivals",
      items: [
        { kind: "food", title: "Poutine", text: "Fries, cheese curds and gravy: Québec's gift to the world.", photo: "canada/w-poutine" },
        { kind: "nature", title: "Fall colours", text: "Maple forests turn red and gold across Ontario and Québec.", when: "Usually late Sep–Oct", photo: "canada/w-fall" },
        { kind: "festival", title: "Calgary Stampede", text: "Ten days of rodeo, chuckwagon races and cowboy culture.", when: "Usually July", photo: "canada/w-stampede" },
        { kind: "festival", title: "Québec Winter Carnival", text: "Ice palaces, snow sculptures and night parades.", when: "Usually February", photo: "canada/w-carnival" },
      ],
    },
    title: "Waterfalls, Rockies lakes and historic Québec",
    intro: "From Toronto, Canada opens up: thundering falls, mountain lakes and French-speaking cities.",
    places: [
      {
        name: "Niagara Falls",
        area: "Ontario",
        blurb: "Feel the spray of the Horseshoe Falls on a boat trip, around 90 minutes' drive from Toronto.",
        photo: "canada/niagara",
      },
      {
        name: "Moraine Lake",
        area: "Banff National Park, Alberta",
        blurb: "Glacier-fed turquoise water beneath the Valley of the Ten Peaks.",
        photo: "canada/banff",
      },
      {
        name: "Vancouver",
        area: "British Columbia",
        blurb: "Mountains, ocean and the Stanley Park seawall, all minutes from downtown.",
        photo: "canada/vancouver",
      },
      {
        name: "Old Québec",
        area: "Québec City",
        blurb: "Cobbled streets and the Château Frontenac inside the only walled city north of Mexico.",
        photo: "canada/quebec",
      },
    ],
    bestFor: [
      { kind: "family", title: "Family visits", text: "Summer is the most popular time for trips to Toronto." },
      { kind: "study", title: "Students", text: "Flights for the start and end of term." },
      { kind: "adventure", title: "The outdoors", text: "The Rockies, lakes and national parks." },
      { kind: "city", title: "City breaks", text: "Toronto, Montréal, Québec City and Vancouver." },
    ],
  },

  // ---------------------------------------------------------------- thailand
  thailand: {
    mood: "sunset",
    snapshot: { flight: "About 11½–12 hrs direct to Bangkok", bestTime: "Nov–Feb", timeZone: "ICT (GMT+7)" },
    whyVisit: {
      title: "Street food, water festivals and floating markets",
      items: [
        { kind: "food", title: "Pad thai", text: "Wok-fried noodles from night-market stalls, best eaten on the street.", photo: "thailand/w-padthai" },
        { kind: "festival", title: "Songkran", text: "Thai New Year turns the streets into a giant, joyful water fight.", when: "Usually 13–15 April", photo: "thailand/w-songkran" },
        { kind: "festival", title: "Yi Peng", text: "Lanterns released into the night sky over Chiang Mai.", when: "Usually November", photo: "thailand/w-yipeng" },
        { kind: "culture", title: "Floating markets", text: "Fruit, noodles and coffee sold from wooden boats.", photo: "thailand/w-floating" },
      ],
    },
    title: "Golden temples, limestone bays and mountain markets",
    intro: "Beyond Bangkok, Thailand's north and its two coastlines feel like different worlds.",
    places: [
      {
        name: "Wat Phra That Doi Suthep",
        area: "Chiang Mai",
        blurb: "A golden hilltop temple reached by a naga staircase of over 300 steps, with views over Chiang Mai.",
        photo: "thailand/chiangmai",
      },
      {
        name: "Railay Beach",
        area: "Krabi",
        blurb: "Towering limestone cliffs and beaches reached only by longtail boat.",
        photo: "thailand/railay",
      },
      {
        name: "Ayutthaya",
        area: "Central Thailand",
        blurb: "Ruined temples of the old Siamese capital, an easy day trip from Bangkok.",
        photo: "thailand/ayutthaya",
      },
      {
        name: "Ko Phi Phi",
        area: "Andaman Sea",
        blurb: "Turquoise bays, snorkelling and island-hopping trips by longtail boat.",
        photo: "thailand/phiphi",
      },
    ],
    bestFor: [
      { kind: "beach", title: "Beach holidays", text: "Krabi, Phuket and the islands." },
      { kind: "food", title: "Food lovers", text: "Night markets and cooking classes." },
      { kind: "culture", title: "Temples & culture", text: "Bangkok, Chiang Mai and Ayutthaya." },
      { kind: "festivals", title: "Festivals", text: "Songkran in April and lanterns in November." },
    ],
  },
};

const photos: Partial<Record<string, ExplorePhoto>> = explorePhotos;
const withPhoto = <T extends { photo: ExplorePhotoId }>(x: T) => ({ ...x, photo: photos[x.photo] as ExplorePhoto });
/** A card whose photo record is missing is left out rather than breaking the page (tsc still flags unknown ids). */
const hasPhoto = <T extends { photo?: ExplorePhoto }>(x: T) => Boolean(x.photo);

/** Visual content for a country page, with photos resolved (undefined = those sections are hidden). */
export function exploreFor(slug: string): CountryExplore | undefined {
  const d = data[slug];
  if (!d) return undefined;
  return {
    ...d,
    places: d.places.map(withPhoto).filter(hasPhoto),
    whyVisit: { ...d.whyVisit, items: d.whyVisit.items.map(withPhoto).filter(hasPhoto) },
  };
}
