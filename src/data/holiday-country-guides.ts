import type { Faq } from "@/data/countries";
import type { ExplorePhotoId } from "@/data/explore-photos";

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
  stay: { title: string; text: string; photo: ExplorePhotoId }[];
  staySeasonNote: string;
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
      { title: "Lagos city stay", text: "Look at Victoria Island or Ikoyi for a hotel base, or choose Lekki if you want an apartment for a longer family stay.", photo: "nigeria/lekki" },
      { title: "Osogbo for heritage", text: "Stay in Osogbo if you want time for the sacred grove and local heritage without rushing back to Lagos.", photo: "nigeria/osun" },
      { title: "Abuja and its surroundings", text: "Use Abuja as a base if Aso Rock or a trip towards Zuma Rock is on your list. Arrange onward transport before you set off.", photo: "nigeria/zuma" },
    ],
    staySeasonNote: "Build around the dates of your family visit first, then decide how many nights to spend in Lagos or inland.",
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
      { title: "Accra for a first visit", text: "Compare Osu and Airport Residential. Choose your base around the places and people you want to visit.", photo: "ghana/nkrumah" },
      { title: "Cape Coast for history and the coast", text: "Stay on the coast if you want time for Cape Coast Castle and a separate day for Kakum National Park.", photo: "ghana/capecoast" },
      { title: "Volta Region for a slower stay", text: "Look at eco-lodges in the Volta Region if Wli Waterfalls or time outdoors is a priority.", photo: "ghana/wli" },
    ],
    staySeasonNote: "Start with the usual November to March window. If December events in Accra are part of the trip, plan around those dates first.",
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
      { title: "Safari camps and lodges", text: "Choose a camp or lodge in or near your chosen reserve. Check which game drives are included when comparing stays.", photo: "kenya/mara" },
      { title: "Diani Beach resorts", text: "Compare family resorts and smaller hotels depending on whether you want activities or quieter days by the sea.", photo: "kenya/diani" },
      { title: "Guesthouses in Lamu", text: "Stay in the old town if you want time to explore its lanes and waterfront on foot.", photo: "kenya/lamu" },
    ],
    staySeasonNote: "Decide which reserve you want to visit first, then choose dates that also suit any time on the coast.",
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
      { title: "Cape Town and the peninsula", text: "Compare the V&A Waterfront for a city base with Simon’s Town if you want time around Boulders Beach and the peninsula.", photo: "south-africa/boulders" },
      { title: "Winelands guesthouses", text: "Base yourself in Stellenbosch or Franschhoek if winery visits are central to the trip.", photo: "south-africa/winelands" },
      { title: "Kruger camps and lodges", text: "Compare rest camps and private lodges. Check what is included, especially meals, transfers and game drives.", photo: "south-africa/kruger" },
    ],
    staySeasonNote: "November to March is a starting point for Cape Town. If Kruger is part of the trip, plan your safari dates alongside the coast.",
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
      { title: "Lalibela near the churches", text: "Choose a small hotel or lodge in Lalibela if the rock-hewn churches are your main stop.", photo: "ethiopia/lalibela" },
      { title: "Gondar for the historic north", text: "Stay in Gondar for its castles and use it as a base before travelling onward into the highlands.", photo: "ethiopia/gondar" },
      { title: "Simien Mountains lodges and camps", text: "Plan your accommodation alongside your trekking route, since choices in the mountains are limited.", photo: "ethiopia/simien" },
    ],
    staySeasonNote: "If Timkat or Meskel is the reason for your trip, choose your dates around the festival and plan accommodation early.",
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
      { title: "Kampala for the first or last nights", text: "Pick a hotel near the people or places you plan to visit in Kampala. Consider Entebbe if airport access is more important.", photo: "uganda/w-kasubi" },
      { title: "Bwindi forest lodges", text: "Choose a lodge near your planned trek rather than choosing the hotel before the trekking route.", photo: "uganda/bwindi" },
      { title: "Murchison Falls safari stays", text: "Stay in or near the park if you want to fit a game drive and time on the Nile into the same trip.", photo: "uganda/murchison" },
    ],
    staySeasonNote: "If Bwindi is part of the trip, plan accommodation around your trekking dates and ask about permits early.",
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
      { title: "Serengeti safari camps", text: "Compare lodges and tented camps based on the area of the park you want to explore.", photo: "tanzania/serengeti" },
      { title: "Nungwi beach resorts", text: "Choose a resort in Nungwi if you want unhurried beach days after the safari.", photo: "tanzania/nungwi" },
      { title: "Stone Town boutique hotels", text: "Set aside a night or two in the old town if you want time for its lanes and waterfront.", photo: "tanzania/stonetown" },
    ],
    staySeasonNote: "Choose the safari parks you want to visit first, then plan the Zanzibar part around your onward connections.",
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
      { title: "Victoria Falls town", text: "Choose a hotel or lodge in town if you want the falls to be the main focus of your stay.", photo: "zimbabwe/w-vicfalls" },
      { title: "Hwange safari lodges", text: "Look at lodges and camps near the park and check whether game drives are included.", photo: "zimbabwe/hwange" },
      { title: "Lake Kariba stays", text: "Compare lakeside lodges or camps if you want a slower stop after the falls or safari.", photo: "zimbabwe/kariba" },
    ],
    staySeasonNote: "May to October is a starting point for safari planning. If seeing Victoria Falls at fuller flow matters most, plan around that separately.",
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
      { title: "A Nile cruise between Luxor and Aswan", text: "Choose a cruise if you want to combine accommodation and sightseeing as you travel along the river.", photo: "egypt/w-nilecruise" },
      { title: "Red Sea resorts", text: "Compare family resorts and adults-only stays, and check what is covered by the meal plan.", photo: "egypt/redsea" },
      { title: "Cairo or Giza hotels", text: "Choose central Cairo for city sightseeing or a Giza stay if the pyramids are your main priority.", photo: "egypt/w-khan" },
    ],
    staySeasonNote: "October to April is a starting point for Cairo and the Nile. If you're adding the Red Sea, consider how many beach days you want.",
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
      { title: "Marrakech medina riads", text: "Choose a traditional courtyard guesthouse if you want to stay inside the old city.", photo: "morocco/marrakech" },
      { title: "Desert camps near Merzouga", text: "Compare simple and more comfortable camps, and plan the drive to the dunes as part of the itinerary.", photo: "morocco/sahara" },
      { title: "Essaouira guesthouses", text: "Stay near the old town for time by the harbour and beach after a few days inland.", photo: "morocco/essaouira" },
    ],
    staySeasonNote: "Use spring or autumn as a starting point if you want to combine a city break with time in the desert.",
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
      { title: "Dubai Creek and Al Fahidi", text: "Look near the creek if you want heritage sights and time exploring Old Dubai.", photo: "united-arab-emirates/fahidi" },
      { title: "Desert resorts", text: "Set aside a night outside Dubai if you want a quieter stay and time in the dunes.", photo: "united-arab-emirates/desert" },
      { title: "Hatta for a change of pace", text: "Consider a separate stay in Hatta if the mountains and time outdoors are part of your trip.", photo: "united-arab-emirates/hatta" },
    ],
    staySeasonNote: "November to March is a starting point if beach days, desert trips and time outdoors are important to you.",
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
      { title: "Lahore city hotels", text: "Base yourself in Lahore for the old city and its heritage sites, and choose your area around the places you want to visit.", photo: "pakistan/badshahi" },
      { title: "Murree hill hotels", text: "Consider a hill hotel for a short stay and look ahead if you're travelling during the summer season.", photo: "pakistan/murree" },
      { title: "Hunza guesthouses", text: "Choose a guesthouse or small hotel for a slower stay in the valley and plan the onward road journey in advance.", photo: "pakistan/hunza" },
    ],
    staySeasonNote: "October to March is a starting point for city stays. If you're adding Murree or Hunza, plan the northern leg separately.",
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
      { title: "Heritage stays in Rajasthan", text: "Base yourself in Jaipur for the Golden Triangle. Choose a heritage haveli or a converted palace if the stay itself is part of the trip.", photo: "india/jaipur" },
      { title: "Kerala’s backwaters", text: "Choose a lakeside resort for a few nights in one place, or spend a night on a houseboat around Alappuzha.", photo: "india/kerala" },
      { title: "City stays in Delhi or Mumbai", text: "Stay centrally if sightseeing is the priority. For an early departure, consider spending your last night near the airport.", photo: "routes/mumbai" },
    ],
    staySeasonNote: "Use October to March as a starting point for Delhi, Agra and Jaipur. If you’re adding Kerala, tell us your full route so we can suggest dates for both parts of the trip.",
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
      { title: "New York neighbourhood hotels", text: "Compare Midtown for a first visit with Brooklyn if you want a neighbourhood base for a longer stay.", photo: "united-states/w-liberty" },
      { title: "Florida beach and family resorts", text: "Decide whether you want time on the coast or proximity to the theme parks before choosing your base.", photo: "united-states/miami" },
      { title: "National park road trips", text: "Mix city hotels with lodges or motels near your park stops to avoid driving back to the same base each day.", photo: "united-states/grandcanyon" },
    ],
    staySeasonNote: "The months shown are for New York. Choose separate dates for Florida or national parks if those are the main focus of your trip.",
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
      { title: "Banff and Lake Louise lodges", text: "Look at both areas when choosing a base for the Rockies. If you're planning a summer visit, start looking early.", photo: "canada/banff" },
      { title: "Downtown Vancouver hotels", text: "Stay downtown if you want a city base before or after travelling through western Canada.", photo: "canada/vancouver" },
      { title: "Historic hotels in Old Qu?bec", text: "Choose a small hotel inside the walls if you want to explore the old town on foot.", photo: "canada/quebec" },
    ],
    staySeasonNote: "Choose dates around the part of Canada you want to see, especially if you're combining the Rockies with a city stay.",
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
      { title: "Bangkok and day trips", text: "Compare riverside and central hotels. If you want to visit Damnoen Saduak floating market, set aside time for a day trip from the city.", photo: "thailand/w-floating" },
      { title: "Krabi beach resorts", text: "Choose a family resort or a quieter stay around Krabi, and decide whether boat trips or beach time matter most.", photo: "thailand/railay" },
      { title: "Chiang Mai old city guesthouses", text: "Stay in or near the old city if temples, markets and short walks are your priority.", photo: "thailand/chiangmai" },
    ],
    staySeasonNote: "Use November to February as a starting point. Share your preferred coast and city stops when comparing dates for a combined trip.",
    faqs: [planFaq("Thailand"), { q: "Can I combine Bangkok with a beach holiday?", a: "Yes. Most customers spend a few nights in Bangkok and finish on the beach in Krabi, Phuket or the islands. Tell us how long you have." }, entryFaq("Thailand")],
  },
};

export const holidayGuideFor = (slug: string): HolidayCountryGuide | undefined => holidayCountryGuides[slug];
