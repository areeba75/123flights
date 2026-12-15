import type { Faq } from "@/components/faq/FaqSection";

/**
 * Seasonal flight pages (/seasonal-flights/[season], 14 Dec 2026): the detail page behind each card of the homepage
 * "Plan around the holidays" band (`seasons` in src/data/home.ts; the id here is the same id and the URL slug).
 *
 * Content rules (CLAUDE.md): no prices, schedules, availability, "cheapest" or urgency claims; timings and weather are
 * worded "usually"; school-holiday dates are never stated as fact (they vary by school and area); entry rules point to
 * GOV.UK. Destinations come from `seasons[].destinations`; the one-line note per airport lives here.
 */
export type SeasonGuide = {
  id: string;
  seo: { title: string; description: string };
  h1: string;
  intro: string;
  imageAlt: string;
  /** Eyebrow + H2 + four short cards. */
  highlightsTitle: string;
  highlights: { title: string; text: string }[];
  /** One short line per destination airport (key = airport code). */
  destinationNotes: Record<string, string>;
  faqs: Faq[];
};

const howItWorks: Faq = {
  q: "How do I get a quote?",
  a: "Tell us your route, dates and number of travellers. Our UK team compares options and sends you a quote. It is free and there is no obligation.",
};

export const seasonGuides: SeasonGuide[] = [
  {
    id: "christmas",
    seo: {
      title: "Christmas & New Year Flights from the UK",
      description:
        "Planning flights home for Christmas and New Year? Tell us your route and dates and our UK team will compare options. Free, no-obligation quote.",
    },
    h1: "Christmas & New Year flights from the UK",
    intro: "A favourite time to be home with family. Tell us where and when, and we will look at flight options for your dates.",
    imageAlt: "The Lekki-Ikoyi Link Bridge in Lagos lit up at night",
    highlightsTitle: "Planning for Christmas and New Year",
    highlights: [
      { title: "Ask early", text: "These dates are usually among the busiest of the year. Asking early gives you more choice of flights and times." },
      { title: "Flex if you can", text: "Moving your outbound or return by a day or two can open up more options. Tell us what you can change." },
      { title: "Think about baggage", text: "Gifts and extra bags add up. Allowances depend on the airline and fare, so we confirm them in your quote." },
      { title: "Check your documents", text: "Make sure passports are valid for your trip, and check visa and health entry rules on GOV.UK before you travel." },
    ],
    destinationNotes: {
      LOS: "Lagos is a popular choice for festive family visits and reunions.",
      ACC: "Accra is a popular choice for family visits and end-of-year celebrations.",
      ABV: "Abuja is a common choice for family visits and trips to the capital.",
      NBO: "Nairobi is a popular gateway for family visits and onward trips in Kenya.",
    },
    faqs: [
      {
        q: "When should I ask about Christmas flights?",
        a: "As early as you can. Christmas and New Year dates are usually in demand, so an earlier enquiry tends to give you more choice of flights and times.",
      },
      {
        q: "Are fares higher at Christmas?",
        a: "Fares can be higher at busy holiday times, and they change often. We do not show a price on this page. Send an enquiry and we will check options for your exact dates.",
      },
      {
        q: "Can I travel on flexible dates?",
        a: "Yes, tell us which days you can move. Flexibility around the busiest days can sometimes give you more options.",
      },
      howItWorks,
    ],
  },
  {
    id: "easter",
    seo: {
      title: "Easter Flights from the UK",
      description:
        "Short Easter school break? Ask us about flights from the UK to Accra, Lagos, Dubai and Johannesburg. Free, no-obligation quote from our UK team.",
    },
    h1: "Easter flights from the UK",
    intro: "Short school holidays are ideal for a quick trip home or an early-season break in the sun. Tell us your dates and we will check options.",
    imageAlt: "Independence Arch in Accra under a blue sky",
    highlightsTitle: "Planning for the Easter break",
    highlights: [
      { title: "Short break, short trip", text: "With a couple of weeks at most, direct or well-timed connecting flights matter. Tell us how much time you have." },
      { title: "Dates vary by school", text: "Easter holiday dates vary by school and area, so check yours first. We can then look at flights around them." },
      { title: "Early-season sun", text: "Spring is usually a good time for warm-weather breaks such as Dubai, before the summer rush." },
      { title: "Travelling with family", text: "Tell us who is travelling, including children, and we will include that in your quote." },
    ],
    destinationNotes: {
      ACC: "Accra is a popular choice for a quick trip home over the Easter break.",
      LOS: "Lagos is a common choice for family visits and Easter celebrations.",
      DXB: "Dubai is usually warm in spring, a popular early-season sun break.",
      JNB: "Johannesburg is a gateway to South Africa, where autumn is usually mild.",
    },
    faqs: [
      {
        q: "When are the Easter school holidays?",
        a: "Dates vary by school and local authority, so check with your school. Once you know them, send us your dates and we will look at flights around them.",
      },
      {
        q: "Is a week long enough for a trip to Africa?",
        a: "Many travellers make shorter trips for family visits, though journey times depend on the route. Tell us how many days you have and we will suggest suitable options.",
      },
      {
        q: "Should I ask early for Easter?",
        a: "School-holiday dates are usually popular, so asking early tends to give you more choice.",
      },
      howItWorks,
    ],
  },
  {
    id: "summer",
    seo: {
      title: "Summer Holiday Flights from the UK",
      description:
        "Flights for the long summer school break: family visits, weddings and celebrations. Tell us your route and dates for a free, no-obligation quote.",
    },
    h1: "Summer holiday flights from the UK",
    intro: "The long school break is the season for family visits, weddings and celebrations. Ask early and we will look at the best options for your dates.",
    imageAlt: "Buildings in the centre of Nairobi under a partly cloudy sky",
    highlightsTitle: "Planning for the summer holidays",
    highlights: [
      { title: "A long break, a busy season", text: "The summer holidays are usually in high demand, so asking early gives you more choice." },
      { title: "Weddings and events", text: "If you are travelling for a wedding or celebration, tell us the event date and we will plan around it." },
      { title: "Know the weather", text: "Weather varies a lot by destination. For example, Nairobi is usually cooler and drier in July and August, while Lagos is usually in its rainy season." },
      { title: "Plan the whole family", text: "Tell us how many adults and children are travelling so your quote covers everyone." },
    ],
    destinationNotes: {
      LOS: "Lagos is a popular choice for family visits and weddings; July and August are usually rainy.",
      NBO: "Nairobi is usually dry and cooler in July and August, popular for family visits and safari trips.",
      ISB: "Islamabad is a popular choice for family visits; expect hot weather and possible monsoon rain.",
      LHE: "Lahore is a popular choice for family visits and weddings; summers are usually hot.",
    },
    faqs: [
      {
        q: "How early should I ask for summer flights?",
        a: "The summer holidays are usually busy, so earlier is better. Send us your route and dates and we will check options.",
      },
      {
        q: "Can I fly out from different UK airports?",
        a: "Often, yes. Tell us your nearest airports, such as London, Manchester or Birmingham, and we will look at what suits you.",
      },
      {
        q: "What about the weather at my destination?",
        a: "It differs by destination and can include rainy seasons or monsoon. Check the local forecast and travel advice on GOV.UK before you go.",
      },
      howItWorks,
    ],
  },
  {
    id: "winter-sun",
    seo: {
      title: "Winter Sun Flights from the UK",
      description:
        "Swap the UK winter for summer in southern Africa, or sunshine in Dubai and Bangkok. Tell us your dates for a free, no-obligation flight quote.",
    },
    h1: "Winter sun flights from the UK",
    intro: "Swap the UK winter for summer in southern Africa, or sunshine in Dubai and Bangkok. Tell us when you want to go and we will check flights.",
    imageAlt: "Table Mountain above Cape Town in the sun",
    highlightsTitle: "Planning a winter sun trip",
    highlights: [
      { title: "Summer in the south", text: "Southern Africa is usually warm from November to March, which is the opposite season to the UK." },
      { title: "Warm, not scorching", text: "Dubai is usually pleasantly warm in winter, and Bangkok is usually in its cooler, drier season from November to February." },
      { title: "Longer trips", text: "Winter sun is often a longer break. Tell us your flexible dates and trip length and we will look at options." },
      { title: "Plan around half term", text: "Half term and the festive weeks are busy. If your dates are fixed, ask early." },
    ],
    destinationNotes: {
      CPT: "Cape Town is usually warm and sunny from November to March.",
      JNB: "Johannesburg is usually warm in the southern African summer, with afternoon storms.",
      DXB: "Dubai is usually pleasantly warm in winter, a popular UK winter escape.",
      BKK: "Bangkok is usually in its cooler, drier season from November to February.",
    },
    faqs: [
      {
        q: "When is the best time for winter sun?",
        a: "It depends on where you go. Southern Africa is usually warm from November to March, Dubai is usually pleasant in winter, and Bangkok is usually drier from November to February.",
      },
      {
        q: "Can I combine two destinations?",
        a: "Tell us the places you have in mind and your dates, and we will look at what is possible.",
      },
      {
        q: "Do I need a visa?",
        a: "Entry rules depend on your passport and destination. Check GOV.UK foreign travel advice and the destination's official guidance before you travel.",
      },
      howItWorks,
    ],
  },
];

export const seasonGuideById = (id: string) => seasonGuides.find((g) => g.id === id);

/** Detail page for a season (same id as `seasons` in src/data/home.ts). */
export const seasonPath = (id: string) => `/seasonal-flights/${id}`;
