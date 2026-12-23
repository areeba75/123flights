export const holidayPurposes = [
  {
    id: "family",
    title: "Visiting family",
    image: "/images/holidays/family-beach.jpg",
    intro: "Plan time together, from school-holiday visits to longer stays.",
    planning: "Share where your family is based, who is travelling and how long you’d like to stay.",
  },
  {
    id: "celebration",
    title: "Weddings & celebrations",
    image: "/images/holidays/purposes/celebration-europe.webp",
    intro: "Bring everyone together for a wedding or milestone abroad.",
    planning: "Tell us the event date, venue and how many people need a place to stay.",
  },
  {
    id: "business",
    title: "Business travel",
    image: "/images/holidays/purposes/business.webp",
    intro: "Plan a stay around meetings, conferences or a few extra days away.",
    planning: "Share your meeting location and dates so we can look at convenient places to stay.",
  },
  {
    id: "students",
    title: "Student trips",
    image: "/images/holidays/purposes/students.webp",
    intro: "Plan a break between terms or a trip with friends.",
    planning: "Tell us your term dates, group size and budget so we can tailor the options.",
  },
  {
    id: "group",
    title: "Groups & multi-city",
    image: "/images/holidays/purposes/group.webp",
    intro: "Bring the group together or make several stops on one trip.",
    planning: "Share your headcount and preferred stops so we can plan a route and stays that fit.",
  },
  {
    id: "assistance",
    title: "Special assistance",
    image: "/images/holidays/purposes/assistance.webp",
    intro: "Plan a trip around accessibility, mobility and family needs.",
    planning: "Tell our team what you need so we can check arrangements with the travel providers.",
  },
] as const;

export const holidayPurposePath = (id: string) => `/holidays/travel/${id}`;
