/**
 * Long-form text for the "About this route" panel on flight details pages (/flights/[offerId]).
 *
 * TODO(content): DUMMY CONTENT. Replace with real, checked copy per route (later from Sanity).
 * Keep it factual: no "cheapest", no invented flight times, airline policies or trust claims (CLAUDE.md rule 4).
 * Add a route-specific entry keyed "FROM-TO" (e.g. "LHR-LOS"); anything else falls back to the template.
 */
export type RouteContentBlock = { heading: string; paragraphs: string[]; points?: string[] };

const routeContent: Record<string, RouteContentBlock[]> = {};

function template(from: string, to: string): RouteContentBlock[] {
  return [
    {
      heading: `Flying from ${from} to ${to}`,
      paragraphs: [
        `This is placeholder text for the ${from} to ${to} route. Here we will describe how the route usually works: which airlines fly it, whether there are direct flights or connections, and how long the journey normally takes.`,
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.",
      ],
    },
    {
      heading: "When to travel",
      paragraphs: [
        `Placeholder: popular travel periods for ${to}, school holidays and festive seasons when fares rise, and quieter months when fares can be lower.`,
        "Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus mollis interdum.",
      ],
    },
    {
      heading: "Baggage and travelling with family",
      paragraphs: [
        "Placeholder: what travellers visiting family should know about baggage allowances, extra bags and travelling with children or infants.",
      ],
      points: [
        "Placeholder point: check your checked baggage allowance before you pack.",
        "Placeholder point: ask us about extra bags when you request a quote.",
        "Placeholder point: tell us the ages of any children travelling.",
      ],
    },
    {
      heading: "Passports, visas and entry requirements",
      paragraphs: [
        `Placeholder: a short reminder to check entry requirements for ${to} on GOV.UK foreign travel advice before booking, and that passport validity rules vary.`,
        "Nullam quis risus eget urna mollis ornare vel eu leo. Aenean lacinia bibendum nulla sed consectetur.",
      ],
    },
    {
      heading: `Arriving in ${to}`,
      paragraphs: [
        `Placeholder: getting from the airport into ${to}, local tips for arrival, and what to have ready at immigration.`,
        "Etiam porta sem malesuada magna mollis euismod. Curabitur blandit tempus porttitor. Sed posuere consectetur est at lobortis.",
      ],
    },
    {
      heading: "How 123Flights can help",
      paragraphs: [
        "Placeholder: send us an enquiry with your dates and a member of our UK team will check fares on this route and send you a personal quotation. Nothing is booked until you approve it.",
      ],
    },
  ];
}

/** Text blocks for a route: a route-specific entry if one exists, otherwise the dummy template. */
export function getRouteContent(fromCode: string, toCode: string, fromCity: string, toCity: string) {
  return routeContent[`${fromCode}-${toCode}`] ?? template(fromCity, toCity);
}
