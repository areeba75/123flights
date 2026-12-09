import type { Faq } from "@/data/countries";

/**
 * HOLIDAY content per country for /holidays/destinations/<slug> (8 Dec 2026). Independent from the FLIGHT guides
 * (src/data/country-guides.ts): editing a holiday itinerary here never changes the flights page, and vice versa.
 * Shared facts (names, airports, photos, best time) come from countries.ts / country-explore.ts.
 *
 * Content rules: British English; suggestions, not package claims; no prices, availability, schedules, journey
 * times or visa entitlements (entry rules point to GOV.UK); places are the verified ones on the country pages.
 */
export type HolidayStyleKey = "beach" | "family" | "luxury" | "honeymoon" | "all-inclusive" | "city";

export type HolidayItinerary = { title: string; length: string; stops: string[]; text: string };

export type HolidayCountryGuide = {
  /** SEO title (layout adds " | 123Flights") and meta description: unique, holiday-focused. */
  title: string;
  description: string;
  /** One line under the H1. */
  headline: string;
  intro: string;
  styles: HolidayStyleKey[];
  itineraries: HolidayItinerary[];
  /** Where to stay: short, practical, country-specific. */
  stay: string[];
  faqs: Faq[];
};

const entryFaq = (name: string): Faq => ({
  q: `What do I need to check before a holiday in ${name}?`,
  a: `Entry rules, visas and health advice are set by each country and can change. Check the GOV.UK foreign travel advice page for ${name} well before you travel; we can help with the flights and holiday arrangements.`,
});

const planFaq = (name: string): Faq => ({
  q: `Can you plan a holiday to ${name} for me?`,
  a: `Yes. Tell us your dates, who is travelling and the kind of holiday you have in mind, and a UK travel specialist will send ideas and prices for your trip to ${name}. Nothing is booked until you say yes.`,
});

export const holidayCountryGuides: Record<string, HolidayCountryGuide> = {
  nigeria: {
    title: "Nigeria Holidays: Lagos, Culture & Festivals",
    description: "Plan a holiday in Nigeria from the UK: Lagos beaches and nightlife, Osun-Osogbo, Olumo Rock and festival trips. Ask our team for holiday ideas and prices.",
    headline: "Lagos energy, sacred groves and festival colour",
    intro: "Most visitors base themselves in Lagos for food, music and the coast, then add a trip inland for Yoruba heritage and Nigeria's rock landscapes.",
    styles: ["family", "city", "luxury"],
    itineraries: [
      { title: "Lagos and the coast", length: "7 nights", stops: ["Lagos Island", "Lekki", "Lekki Conservation Centre"], text: "City food and nightlife, beach days on the Lekki side and the canopy walkway at the conservation centre." },
      { title: "Yoruba heritage trail", length: "10 nights", stops: ["Lagos", "Abeokuta (Olumo Rock)", "Osogbo (Sacred Grove)"], text: "Pair Lagos with a road trip inland; plan around the Osun-Osogbo festival if your dates allow." },
    ],
    stay: [
      "Victoria Island and Ikoyi have the widest choice of hotels in Lagos.",
      "Lekki suits longer family stays, with apartments and beach access.",
      "Inland trips are best with a local driver arranged in advance.",
    ],
    faqs: [planFaq("Nigeria"), { q: "Can I combine a family visit with a holiday in Nigeria?", a: "Yes. Many customers spend time with family in Lagos or Abuja and add a few nights at a hotel or a short trip inland; tell us how you would like to split your stay." }, entryFaq("Nigeria")],
  },
  ghana: {
    title: "Ghana Holidays: Heritage, Coast & Kakum",
    description: "Plan a holiday in Ghana from the UK: Accra, Cape Coast Castle, Kakum National Park and Volta waterfalls. Get ideas and prices from our UK travel team.",
    headline: "Heritage, rainforest and palm-fringed beaches",
    intro: "A Ghana holiday often starts in Accra and heads west along the coast to Cape Coast and Kakum, with the Volta Region for waterfalls and hills.",
    styles: ["beach", "family", "city"],
    itineraries: [
      { title: "Accra and the Cape Coast", length: "7 nights", stops: ["Accra", "Cape Coast Castle", "Kakum National Park"], text: "Old Accra and the Nkrumah Memorial Park, then the castle and the canopy walkway at Kakum." },
      { title: "Coast and Volta", length: "10 nights", stops: ["Accra", "Cape Coast", "Wli Waterfalls"], text: "Add the Volta Region's green hills and Wli Waterfalls to a heritage and beach trip." },
    ],
    stay: [
      "Accra's Airport Residential and Osu areas are central for first stays.",
      "Beach resorts along the Cape Coast suit a few slower days.",
      "In the Volta Region, eco-lodges are the usual choice.",
    ],
    faqs: [planFaq("Ghana"), { q: "Is Ghana good for a heritage trip?", a: "Many visitors come for Cape Coast Castle and Ghana's history, combined with time in Accra and on the coast. We can suggest a route for your dates." }, entryFaq("Ghana")],
  },
  kenya: {
    title: "Kenya Holidays: Safari & Diani Beach",
    description: "Plan a Kenya holiday from the UK: Maasai Mara and Amboseli safaris, Diani Beach and Lamu Old Town. Ask our UK team for safari and beach holiday ideas.",
    headline: "Safari plains and Indian Ocean beaches",
    intro: "The classic Kenya holiday pairs a safari in the Maasai Mara or Amboseli with time on the coast at Diani or in Lamu's old town.",
    styles: ["beach", "honeymoon", "family", "luxury"],
    itineraries: [
      { title: "Safari and beach", length: "10 nights", stops: ["Nairobi", "Maasai Mara", "Diani Beach"], text: "A few days on safari, then a beach stay on the south coast to finish." },
      { title: "Kilimanjaro views and Lamu", length: "12 nights", stops: ["Amboseli National Park", "Nairobi", "Lamu Old Town"], text: "Elephants below Kilimanjaro in Amboseli, then Swahili architecture and dhows in Lamu." },
    ],
    stay: [
      "On safari, choose between tented camps and lodges inside or beside the reserves.",
      "Diani has beach resorts from family hotels to quieter boutique stays.",
      "Lamu suits small guesthouses in the old town.",
    ],
    faqs: [planFaq("Kenya"), { q: "Can I combine a safari and a beach stay in Kenya?", a: "Yes, it is the most popular way to see Kenya: a safari first, then time on the coast at Diani or Lamu. Tell us how many nights you have and we will suggest a split." }, entryFaq("Kenya")],
  },
  "south-africa": {
    title: "South Africa Holidays: Cape Town & Kruger",
    description: "Plan a South Africa holiday from the UK: Cape Town, Boulders Beach, the Winelands, Kruger and the Panorama Route. Get ideas and prices from our UK team.",
    headline: "Cape Town, winelands and big-game safari",
    intro: "Many trips start in Cape Town for the coast and winelands, then fly north-east for a safari around Kruger and the Panorama Route.",
    styles: ["family", "honeymoon", "luxury", "city"],
    itineraries: [
      { title: "Cape Town and the Winelands", length: "7 nights", stops: ["Cape Town", "Boulders Beach", "Stellenbosch"], text: "City, penguins at Boulders Beach and a few days among the vineyards." },
      { title: "Cape and Kruger", length: "12 nights", stops: ["Cape Town", "Kruger National Park", "Blyde River Canyon"], text: "Combine the Cape with a safari and the viewpoints of the Panorama Route." },
    ],
    stay: [
      "In Cape Town, the V&A Waterfront and Camps Bay are popular bases.",
      "Stellenbosch and Franschhoek have wine-estate guesthouses.",
      "Around Kruger, choose between rest camps, lodges and private reserves.",
    ],
    faqs: [planFaq("South Africa"), { q: "Can I add a safari to a Cape Town holiday?", a: "Yes. A common plan is Cape Town first, then a domestic flight towards Kruger for a few nights on safari. We can suggest options for your dates." }, entryFaq("South Africa")],
  },
  ethiopia: {
    title: "Ethiopia Holidays: Lalibela & the Simien",
    description: "Plan an Ethiopia holiday from the UK: Lalibela's rock churches, the Simien Mountains, Gondar and festival trips for Timkat and Meskel. Ask our UK team.",
    headline: "Rock churches, highland treks and ancient festivals",
    intro: "Ethiopia's historic north links Lalibela, Gondar and the Simien Mountains; festival dates such as Timkat and Meskel shape many trips.",
    styles: ["family", "luxury"],
    itineraries: [
      { title: "The historic north", length: "10 nights", stops: ["Addis Ababa", "Lalibela", "Gondar (Fasil Ghebbi)"], text: "The rock-hewn churches of Lalibela and Gondar's royal enclosure." },
      { title: "Highlands and trekking", length: "12 nights", stops: ["Addis Ababa", "Gondar", "Simien Mountains"], text: "Add a few days of walking in the Simien Mountains to the historic route." },
    ],
    stay: [
      "Addis Ababa has the widest choice of hotels for the start and end of a trip.",
      "Lalibela and Gondar have smaller hotels and lodges; book early around festivals.",
      "In the Simien Mountains, lodges and camps are limited, so plan ahead.",
    ],
    faqs: [planFaq("Ethiopia"), { q: "Can I plan an Ethiopia trip around Timkat or Meskel?", a: "Yes. These festivals are a highlight, and accommodation fills early around them. Tell us the festival you would like to see and we will plan the dates." }, entryFaq("Ethiopia")],
  },
  uganda: {
    title: "Uganda Holidays: Gorillas & the Nile",
    description: "Plan a Uganda holiday from the UK: gorilla trekking in Bwindi, Murchison Falls, Queen Elizabeth National Park and the source of the Nile at Jinja.",
    headline: "Gorilla trekking, waterfalls and the source of the Nile",
    intro: "Uganda suits wildlife lovers: gorilla trekking in Bwindi, savannah parks and Murchison Falls, with Jinja on the Nile for adventure.",
    styles: ["family", "luxury"],
    itineraries: [
      { title: "Gorillas and savannah", length: "10 nights", stops: ["Entebbe", "Queen Elizabeth National Park", "Bwindi Impenetrable National Park"], text: "A savannah safari followed by gorilla trekking in Bwindi." },
      { title: "Nile and falls", length: "8 nights", stops: ["Entebbe", "Jinja", "Murchison Falls"], text: "The source of the Nile at Jinja, then the falls and wildlife of Murchison." },
    ],
    stay: [
      "Entebbe and Kampala have hotels for the first and last nights.",
      "Near Bwindi and the parks, lodges range from simple to luxury.",
      "Gorilla trekking permits are limited: plan and ask early.",
    ],
    faqs: [planFaq("Uganda"), { q: "Can you help with gorilla trekking in Uganda?", a: "We can plan a holiday that includes gorilla trekking in Bwindi. Permits are limited and must be arranged in advance, so contact us early with your dates." }, entryFaq("Uganda")],
  },
  tanzania: {
    title: "Tanzania Holidays: Serengeti & Zanzibar",
    description: "Plan a Tanzania holiday from the UK: Serengeti and Ngorongoro safaris, Kilimanjaro, and Zanzibar's Stone Town and Nungwi beaches. Ask our UK travel team.",
    headline: "Serengeti safari and Zanzibar beaches",
    intro: "A typical Tanzania holiday combines a northern safari in the Serengeti and Ngorongoro with beach days on Zanzibar.",
    styles: ["beach", "honeymoon", "luxury", "family"],
    itineraries: [
      { title: "Safari and Zanzibar", length: "10 nights", stops: ["Ngorongoro Crater", "Serengeti", "Nungwi (Zanzibar)"], text: "The crater and the Serengeti, then a beach stay in the north of Zanzibar." },
      { title: "Zanzibar escape", length: "7 nights", stops: ["Stone Town", "Jozani Forest", "Nungwi"], text: "Stone Town's lanes and night market, the forest and slow beach days." },
    ],
    stay: [
      "On safari, lodges and tented camps sit inside or near the parks.",
      "Nungwi and the east coast of Zanzibar have beach resorts of every size.",
      "Stone Town's boutique hotels suit a night or two of old-town stay.",
    ],
    faqs: [planFaq("Tanzania"), { q: "Can I combine a safari with Zanzibar?", a: "Yes, it is the most popular Tanzania holiday. A safari first, then a short connection to Zanzibar for the beach. We will suggest how to split your nights." }, entryFaq("Tanzania")],
  },
  zimbabwe: {
    title: "Zimbabwe Holidays: Victoria Falls & Hwange",
    description: "Plan a Zimbabwe holiday from the UK: Victoria Falls, Hwange safaris, Great Zimbabwe, Matobo Hills and Lake Kariba. Get ideas and prices from our UK team.",
    headline: "Victoria Falls, wildlife and ancient stone ruins",
    intro: "Most visitors start at Victoria Falls, add a safari in Hwange, and travel south for Great Zimbabwe and the Matobo Hills.",
    styles: ["family", "luxury", "honeymoon"],
    itineraries: [
      { title: "Falls and safari", length: "8 nights", stops: ["Victoria Falls", "Hwange National Park"], text: "The falls from the Zimbabwean side, then game drives in Hwange." },
      { title: "History and wildlife", length: "12 nights", stops: ["Victoria Falls", "Matobo Hills", "Great Zimbabwe"], text: "Add rock art in the Matobo Hills and the ruins near Masvingo." },
    ],
    stay: [
      "Victoria Falls town has hotels and lodges within reach of the falls.",
      "In Hwange and around Lake Kariba, safari lodges and camps are the norm.",
      "Harare has hotels for business or family visits before travelling on.",
    ],
    faqs: [planFaq("Zimbabwe"), { q: "When is the best time to see Victoria Falls?", a: "The falls are fullest after the rains, while the drier months give clearer views and easier game viewing. Tell us your dates and we will advise." }, entryFaq("Zimbabwe")],
  },
  egypt: {
    title: "Egypt Holidays: Nile Cruises & Red Sea",
    description: "Plan an Egypt holiday from the UK: Luxor's Karnak Temple, Aswan, Abu Simbel, Nile cruises and Red Sea beaches. Ask our UK team for holiday ideas and prices.",
    headline: "Temples, Nile cruises and Red Sea reefs",
    intro: "Egypt holidays usually combine ancient sites around Luxor and Aswan, often on a Nile cruise, with beach time by the Red Sea.",
    styles: ["beach", "family", "all-inclusive", "luxury"],
    itineraries: [
      { title: "Nile highlights", length: "7 nights", stops: ["Luxor (Karnak Temple)", "Nile cruise", "Aswan"], text: "Temples and tombs around Luxor, sailing south to Aswan." },
      { title: "Temples and the Red Sea", length: "10 nights", stops: ["Luxor", "Abu Simbel", "Red Sea coast"], text: "Add Abu Simbel to the Nile, then a beach and snorkelling stay." },
    ],
    stay: [
      "Nile cruises combine your hotel and sightseeing between Luxor and Aswan.",
      "Red Sea resorts range from family all-inclusives to adults-only stays.",
      "Cairo hotels near the centre or Giza suit a city stop.",
    ],
    faqs: [planFaq("Egypt"), { q: "Can I combine a Nile cruise with a beach holiday?", a: "Yes. Many customers spend a few nights on the Nile and finish with a beach stay on the Red Sea. We can suggest the split for your dates." }, entryFaq("Egypt")],
  },
  morocco: {
    title: "Morocco Holidays: Marrakech, Fes & Sahara",
    description: "Plan a Morocco holiday from the UK: Marrakech souks, the Atlas Mountains, Sahara dunes at Erg Chebbi, Fes and Essaouira. Get ideas from our UK team.",
    headline: "Souks, mountains and Sahara dunes",
    intro: "Morocco works well as a city break in Marrakech or a longer loop through the Atlas, the Sahara at Erg Chebbi and Fes.",
    styles: ["city", "family", "honeymoon", "luxury"],
    itineraries: [
      { title: "Marrakech and the coast", length: "7 nights", stops: ["Marrakech (Jemaa el-Fnaa)", "Atlas Mountains", "Essaouira"], text: "Souks and riads, a mountain day trip, then the Atlantic breeze in Essaouira." },
      { title: "Imperial cities and the Sahara", length: "10 nights", stops: ["Marrakech", "Erg Chebbi (Merzouga)", "Fes el-Bali"], text: "Cross the Atlas to the dunes for a desert night, finishing in Fes's old medina." },
    ],
    stay: [
      "Riads (traditional courtyard houses) inside the medina are the classic Marrakech stay.",
      "Desert camps near Merzouga range from simple to luxury.",
      "Essaouira has small hotels and guesthouses by the old town and beach.",
    ],
    faqs: [planFaq("Morocco"), { q: "Is Morocco good for a short break from the UK?", a: "Marrakech is popular for short city breaks, and a longer trip can add the mountains, the Sahara and Fes. Tell us how long you have." }, entryFaq("Morocco")],
  },
  "united-arab-emirates": {
    title: "UAE Holidays: Dubai Breaks & Desert Trips",
    description: "Plan a UAE holiday from the UK: Dubai city and beach breaks, desert safaris, Al Ain Oasis and the Hajar Mountains at Hatta. Ask our UK travel team.",
    headline: "City, beach and desert in one trip",
    intro: "Dubai suits family beach holidays and city breaks, with the desert, Al Ain and the mountains at Hatta for day trips.",
    styles: ["family", "beach", "luxury", "all-inclusive", "city"],
    itineraries: [
      { title: "Dubai city and beach", length: "5 nights", stops: ["Dubai (Al Fahidi)", "Beach resort", "Desert evening"], text: "Old Dubai and the creek, beach days and an evening in the desert." },
      { title: "Beyond Dubai", length: "7 nights", stops: ["Dubai", "Hatta", "Al Ain Oasis"], text: "Add the Hajar Mountains and the Al Ain oasis to a Dubai stay." },
    ],
    stay: [
      "Beach resorts suit families; city hotels are best for short breaks and shopping.",
      "Old Dubai (around the creek) has heritage hotels.",
      "Desert resorts outside the city offer a quieter stay.",
    ],
    faqs: [planFaq("the UAE"), { q: "Is Dubai good for a family holiday?", a: "Dubai is popular with families for beaches, attractions and short connections from the UK. Tell us your dates and ages and we will suggest options." }, entryFaq("the UAE")],
  },
  pakistan: {
    title: "Pakistan Holidays: Lahore, Hunza & Hills",
    description: "Plan a Pakistan holiday from the UK: Lahore's Badshahi Mosque and food streets, Karachi, the hill station at Murree and the Hunza Valley. Ask our UK team.",
    headline: "Mughal Lahore, mountain valleys and family celebrations",
    intro: "Many trips combine family time with Lahore's history and food, a cooler stay in the hills at Murree, or the mountain scenery of Hunza.",
    styles: ["family", "city"],
    itineraries: [
      { title: "Lahore heritage", length: "7 nights", stops: ["Badshahi Mosque", "Shalimar Gardens", "Wagah border"], text: "Mughal Lahore, the food streets and the flag ceremony at Wagah." },
      { title: "Cities and mountains", length: "12 nights", stops: ["Islamabad", "Murree", "Hunza Valley"], text: "The capital, the hills at Murree and the Karakoram scenery of Hunza." },
    ],
    stay: [
      "Lahore and Islamabad have international and local hotels for city stays.",
      "Murree has hill hotels; book early in the summer season.",
      "In Hunza, guesthouses and small hotels are the usual choice.",
    ],
    faqs: [planFaq("Pakistan"), { q: "Can I add a holiday to a family visit or wedding in Pakistan?", a: "Yes. Many customers add a few nights in Lahore or the northern valleys to a family visit or wedding; tell us your plans and dates." }, entryFaq("Pakistan")],
  },
  india: {
    title: "India Holidays: Golden Triangle & Kerala",
    description: "Plan an India holiday from the UK: the Taj Mahal, Jaipur, Amritsar's Golden Temple and Kerala's backwaters. Get holiday ideas and prices from our UK team.",
    headline: "Palaces, temples and backwaters",
    intro: "A first India holiday often follows the Golden Triangle of Delhi, Agra and Jaipur, while Kerala's backwaters suit a slower trip.",
    styles: ["family", "luxury", "honeymoon", "city"],
    itineraries: [
      { title: "The Golden Triangle", length: "8 nights", stops: ["Delhi", "Agra (Taj Mahal)", "Jaipur"], text: "The classic first trip: Delhi, the Taj Mahal and Rajasthan's pink city." },
      { title: "Kerala backwaters", length: "10 nights", stops: ["Kochi", "Alappuzha backwaters", "Kerala beaches"], text: "A houseboat on the backwaters and slow days on the coast." },
    ],
    stay: [
      "Heritage hotels in Rajasthan are often converted palaces and havelis.",
      "Kerala backwater stays include houseboats and lakeside resorts.",
      "Delhi and Mumbai have hotels for every budget near the airports and centres.",
    ],
    faqs: [planFaq("India"), { q: "Can you plan the Golden Triangle for me?", a: "Yes. Tell us how many nights you have and your style of travel, and we will suggest a Delhi, Agra and Jaipur route with flights from the UK." }, entryFaq("India")],
  },
  "united-states": {
    title: "USA Holidays: Cities, Parks & Road Trips",
    description: "Plan a USA holiday from the UK: New York and Washington, Florida's beaches, California and the Grand Canyon. Ask our UK team for city and road-trip ideas.",
    headline: "City breaks, national parks and road trips",
    intro: "From New York city breaks to Florida beaches and West Coast road trips, a US holiday can be as short or as long as you like.",
    styles: ["city", "family", "beach", "honeymoon"],
    itineraries: [
      { title: "East Coast cities", length: "8 nights", stops: ["New York", "Washington, DC"], text: "New York's sights and Washington's museums and monuments." },
      { title: "West Coast road trip", length: "14 nights", stops: ["San Francisco", "California coast", "Grand Canyon"], text: "The Golden Gate, the coast road and the canyon from Arizona." },
    ],
    stay: [
      "In New York, Midtown suits first visits; Brooklyn suits longer stays.",
      "Florida has family resorts near the theme parks and beach hotels on both coasts.",
      "For road trips, mix city hotels with motels and lodges near the parks.",
    ],
    faqs: [planFaq("the USA"), { q: "Can you plan a multi-city or road-trip holiday in the USA?", a: "Yes. Tell us the cities or parks you would like to see and we will suggest a route, with open-jaw flights where they suit." }, entryFaq("the United States")],
  },
  canada: {
    title: "Canada Holidays: Rockies, Niagara & Cities",
    description: "Plan a Canada holiday from the UK: Niagara Falls, the Rockies at Banff and Moraine Lake, Vancouver and Old Québec. Ask our UK team for holiday ideas.",
    headline: "Mountains, lakes and characterful cities",
    intro: "Canada holidays range from Niagara and Toronto to the Rockies around Banff, Vancouver on the Pacific and historic Old Québec.",
    styles: ["family", "city", "honeymoon"],
    itineraries: [
      { title: "Ontario and Québec", length: "8 nights", stops: ["Toronto", "Niagara Falls", "Old Québec"], text: "City, falls and the historic walled city of Québec." },
      { title: "Rockies and the Pacific", length: "12 nights", stops: ["Banff (Moraine Lake)", "Vancouver"], text: "Mountain lakes in the Rockies, then city and coast in Vancouver." },
    ],
    stay: [
      "Banff and Lake Louise have lodges and hotels close to the lakes; book early for summer.",
      "Toronto and Vancouver have downtown hotels for city stays.",
      "Old Québec has small historic hotels inside the walls.",
    ],
    faqs: [planFaq("Canada"), { q: "Can I visit the Rockies and Vancouver on one trip?", a: "Yes, it is a popular combination. Tell us your dates and we will suggest flights and a route between them." }, entryFaq("Canada")],
  },
  thailand: {
    title: "Thailand Holidays: Islands, Temples & Food",
    description: "Plan a Thailand holiday from the UK: Bangkok, Chiang Mai's temples, Ayutthaya, Krabi's Railay Beach and Ko Phi Phi. Get ideas and prices from our UK team.",
    headline: "Temples, street food and island beaches",
    intro: "A first Thailand holiday often combines Bangkok and the north around Chiang Mai with beach time on the Andaman coast.",
    styles: ["beach", "honeymoon", "family", "all-inclusive"],
    itineraries: [
      { title: "Bangkok and the islands", length: "10 nights", stops: ["Bangkok", "Railay Beach (Krabi)", "Ko Phi Phi"], text: "City temples and food, then limestone bays and island beaches." },
      { title: "Culture and the north", length: "12 nights", stops: ["Bangkok", "Ayutthaya", "Chiang Mai"], text: "The old capital at Ayutthaya and the temples of Chiang Mai, with time for a beach add-on." },
    ],
    stay: [
      "Bangkok has hotels by the river and in the central shopping districts.",
      "Krabi and Phuket have resorts from family hotels to adults-only stays.",
      "Chiang Mai's old city has boutique hotels and guesthouses.",
    ],
    faqs: [planFaq("Thailand"), { q: "Can I combine Bangkok with a beach holiday?", a: "Yes. Most customers spend a few nights in Bangkok and finish on the beach in Krabi, Phuket or the islands. Tell us how long you have." }, entryFaq("Thailand")],
  },
};

export const holidayGuideFor = (slug: string): HolidayCountryGuide | undefined => holidayCountryGuides[slug];
