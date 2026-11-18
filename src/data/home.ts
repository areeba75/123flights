// Homepage content. Kept out of components so Sanity can replace it (Phase 5).

export type PopularRoute = {
  id: string;
  from: { code: string; city: string };
  to: { code: string; city: string; country: string };
  note: string;
  /**
   * Indicative fare from curated offers (Phase 4). Leave undefined until a real, checked
   * fare exists — never invent one. When present, the card shows "Indicative fare",
   * "per person" and the last-checked date, and expired offers must be filtered out.
   */
  offer?: { priceGBP: number; lastChecked: string; expiresAt: string };
};

export const popularRoutes: PopularRoute[] = [
  {
    id: "lhr-los",
    from: { code: "LHR", city: "London" },
    to: { code: "LOS", city: "Lagos", country: "Nigeria" },
    note: "A favourite for visiting family over the holidays.",
  },
  {
    id: "lhr-acc",
    from: { code: "LHR", city: "London" },
    to: { code: "ACC", city: "Accra", country: "Ghana" },
    note: "Direct and connecting options to compare.",
  },
  {
    id: "lhr-nbo",
    from: { code: "LHR", city: "London" },
    to: { code: "NBO", city: "Nairobi", country: "Kenya" },
    note: "City breaks, safaris and trips home.",
  },
  {
    id: "man-los",
    from: { code: "MAN", city: "Manchester" },
    to: { code: "LOS", city: "Lagos", country: "Nigeria" },
    note: "Start your journey closer to home in the North.",
  },
];

export type Destination = {
  code: string;
  city: string;
  country: string;
  blurb: string;
  /** Optional photo in /public/images/destinations. TODO: add once the image brief is shot. */
  image?: string;
  size: "large" | "wide" | "small";
};

export const destinations: Destination[] = [
  { code: "LOS", city: "Lagos", country: "Nigeria", blurb: "Energy, food and family.", size: "large" },
  { code: "ACC", city: "Accra", country: "Ghana", blurb: "Culture, coastline and connection.", size: "small" },
  { code: "NBO", city: "Nairobi", country: "Kenya", blurb: "Where city life meets the wild.", size: "small" },
  { code: "JNB", city: "Johannesburg", country: "South Africa", blurb: "Gateway to southern Africa.", size: "wide" },
  { code: "ABV", city: "Abuja", country: "Nigeria", blurb: "Nigeria's capital, calm and green.", size: "small" },
  { code: "CPT", city: "Cape Town", country: "South Africa", blurb: "Mountain, sea and vineyards.", size: "small" },
];

export const steps = [
  {
    title: "Search your route",
    body: "Choose a UK airport, your destination and dates. See indicative fares where we have them.",
  },
  {
    title: "Send an enquiry",
    body: "Request the fare you like, or ask for a quote. It takes a couple of minutes and costs nothing.",
  },
  {
    title: "Get a checked quote",
    body: "A real travel agent checks live availability and comes back to you with a confirmed price.",
  },
];

export const reasons = [
  {
    title: "Real people, not a chatbot",
    body: "A travel agent looks at every enquiry and talks you through the options.",
  },
  {
    title: "Focused on UK to Africa",
    body: "We concentrate on the routes our customers fly most, so we know them well.",
  },
  {
    title: "Honest about prices",
    body: "Fares we show are indicative, with the date we last checked them. We confirm before you pay anything.",
  },
  {
    title: "No obligation",
    body: "An enquiry is not a booking. You decide whether to go ahead once you have your quote.",
  },
];

export const faqs = [
  {
    q: "Can I book a flight directly on 123Flights?",
    a: "Not online. 123Flights helps you find flights and send an enquiry. A travel agent then checks availability and sends you a quote, and you decide whether to go ahead.",
  },
  {
    q: "Are the prices on the site live?",
    a: "No. Fares are indicative and show the date they were last checked. Airline prices change often, so our team confirms the current fare before anything is booked.",
  },
  {
    q: "Which UK airports do you cover?",
    a: "We currently focus on flights from London Heathrow, London Gatwick, Manchester and Birmingham. If your airport isn't listed, send an enquiry and we'll see what we can do.",
  },
  {
    q: "Does sending an enquiry cost anything?",
    a: "No. Sending an enquiry is free and there is no obligation to book.",
  },
  {
    q: "What happens after I send an enquiry?",
    a: "You'll see an 'Enquiry received' confirmation. A member of our team then checks your route and dates and contacts you with options and a quote.",
  },
];
