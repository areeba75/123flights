import type { holidayPurposes } from "./holiday-purposes";

type Guide = {
  heading: string;
  ideas: [country: string, title: string, description: string][];
  checklist: string[];
  faqs: { q: string; a: string }[];
};

export const purposeDetails: Record<(typeof holidayPurposes)[number]["id"], Guide> = {
  family: {
    heading: "Make time for the whole family",
    ideas: [
      ["ghana", "A week together in Accra", "Stay close to relatives for weekday meals and leave a weekend free for a family outing to the coast."],
      ["pakistan", "Two family homes in one trip", "Split your stay between Lahore and Islamabad, with a full day for the journey and a relaxed first evening at each end."],
      ["canada", "School holidays in Toronto", "Choose a base near family with a kitchen and laundry for a longer stay. Save a day for Niagara Falls together."],
    ],
    checklist: ["Mark the first and last days of school and any family dates you can’t miss.", "List the nights you’ll spend with relatives and the nights you need a room.", "Include children’s ages and any cot or connecting room requests."],
    faqs: [
      { q: "Can I stay with family for part of the trip?", a: "Yes. Give us your full travel dates and the specific nights you need accommodation, including any overnight stops." },
      { q: "What if one parent needs to return earlier?", a: "Include separate return dates and tell us which adults and children will travel together on each journey." },
    ],
  },
  celebration: {
    heading: "Build a break around the big day",
    ideas: [
      ["morocco", "A birthday weekend in Marrakech", "Gather for a courtyard dinner on the first evening, explore the souks in small groups and meet again for a rooftop lunch."],
      ["south-africa", "A wedding in the Winelands", "Spend the wedding nights near Stellenbosch, then head to Cape Town for a few days by the waterfront."],
      ["thailand", "An anniversary in Phuket", "Choose a quieter beach for the two of you and keep one evening free for a sunset meal overlooking the sea."],
    ],
    checklist: ["Start with the venue address, the first gathering and the last event guests need to attend.", "Group guests by departure airport and arrival day so you can compare shared transfers.", "Count singles, couples and families separately and note who wants to stay on afterwards."],
    faqs: [
      { q: "Can guests fly from different airports?", a: "Share each party’s preferred airport and the time everyone needs to be at the venue. We can compare arrivals and flag where separate transfers may help." },
      { q: "How early should we arrive for a wedding?", a: "Work back from the first event, including rehearsals. Consider arriving a day earlier to allow time for delays, check-in and getting ready." },
      { q: "Can we add a honeymoon after the wedding?", a: "Include your preferred dates, destination and budget for the two of you separately from the guest arrangements." },
    ],
  },
  business: {
    heading: "Choose a base around your meetings",
    ideas: [
      ["united-arab-emirates", "Conference days in Dubai", "Compare a hotel beside the exhibition venue with one on a direct Metro route. Check the walk from the station to your hall."],
      ["kenya", "Client visits in Nairobi", "Group meetings by neighbourhood and pick a base near the earliest appointment to keep mornings simple."],
      ["india", "A longer stay in Mumbai", "For a week on site, look for a workspace and laundry near the office. Leave a free afternoon for the seafront."],
    ],
    checklist: ["Send the exact venue or office address and the time of your first commitment.", "Allow for airport transfers and time to check in before meetings.", "Flag any need for flexible dates, a desk or an early breakfast."],
    faqs: [
      { q: "What if my meeting date changes?", a: "Ask for flexible options at enquiry. Check the change deadlines, fees and any fare difference before booking." },
      { q: "Can I add a weekend away?", a: "Give us the last working day and your preferred return date. Mention whether you want to change hotels for the weekend." },
    ],
  },
  students: {
    heading: "Find a break that fits between terms",
    ideas: [
      ["morocco", "A long weekend in Marrakech", "Share a central base, explore the medina on foot and set aside a little of the group budget for a cooking class."],
      ["egypt", "A history trip to Cairo", "Give the pyramids and the museums separate days. Compare shared transport costs before choosing where to stay."],
      ["thailand", "A summer in two cities", "Start with the markets of Bangkok, then head north to Chiang Mai. Budget for the journey between cities as well as both stays."],
    ],
    checklist: ["Check exam dates and when you need to be back on campus.", "Agree a per-person limit including bags, local travel and meals.", "Decide who is happy to share and whether anyone needs a private room."],
    faqs: [
      { q: "How do we compare trips on a tight budget?", a: "Use the same number of nights and include baggage and transfers in each total. Divide shared costs by the number of confirmed travellers." },
      { q: "What if our exam timetable is provisional?", a: "Give the earliest and latest possible dates and highlight anything still to be confirmed so we can discuss flexibility." },
    ],
  },
  group: {
    heading: "Plan a route everyone can enjoy",
    ideas: [
      ["south-africa", "Cape Town to the Winelands", "Spend a few days exploring the peninsula together before moving inland for a quieter stay in Franschhoek."],
      ["egypt", "Cairo and Luxor", "Start at Giza and continue to Luxor for the temples. Keep the day between bases clear of group tours."],
      ["tanzania", "Safari and Zanzibar", "Gather in Arusha before heading out on safari, then finish with a beach stay for those who want extra nights."],
    ],
    checklist: ["Separate confirmed travellers from those still deciding.", "Agree on the stops everyone wants and mark optional extensions.", "Record each party’s room preferences, luggage and return date."],
    faqs: [
      { q: "Can some friends join halfway through?", a: "Tell us which stop they’ll join at and the first night they need a room. Include their departure airport and preferred arrival time." },
      { q: "Do we have to fly home from the first city?", a: "We can compare a return from the last stop with travelling back to the first airport, including the extra transfer time." },
    ],
  },
  assistance: {
    heading: "Plan each journey at your own pace",
    ideas: [
      ["united-arab-emirates", "A single base in Dubai", "Choose a hotel near the places you want to visit. Ask about the route from the vehicle drop-off to reception and your room."],
      ["canada", "Short outings in Toronto", "Build each day around one waterfront stop and check lift access, distances and seating before setting out."],
      ["south-africa", "A slower Cape Town stay", "Combine short scenic drives with free afternoons. Check vehicle access and suitable stopping points for each outing."],
    ],
    checklist: ["Describe the help you need at departure, during connections and on arrival.", "Note the dimensions of any equipment and the type of vehicle you need.", "List essential room features, such as a step-free shower or space beside the bed."],
    faqs: [
      { q: "Are these destinations confirmed as accessible?", a: "These are starting points. Access varies by property, vehicle and route. Ask us to check your essential requirements with each provider before booking." },
      { q: "Does airport assistance cover my hotel transfer?", a: "Airport support and onward transport are separate arrangements. Include your vehicle and boarding needs so both can be checked." },
    ],
  },
};
