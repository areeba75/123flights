import { routes } from "@/config/site";
import { explorePhotos } from "@/data/explore-photos";

type BlogPost = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  image: { src: string; alt: string; position?: string };
  sections: { heading: string; text: string }[];
};

// Sample editorial content. Replace these entries when the final articles are ready.
export const blogPosts: BlogPost[] = [
  {
    slug: "a-first-trip-to-cape-town",
    category: "Destination guides",
    title: "A first trip to Cape Town",
    summary: "Plan a few days around Table Mountain, the waterfront and the Cape Peninsula.",
    image: {
      src: "/images/destinations/cape-town.jpg",
      alt: "Table Mountain above Cape Town in golden evening light",
    },
    sections: [
      { heading: "Start with the city", text: "Spend your first day exploring the waterfront and the colourful streets of Bo-Kaap. Pick a base close to the places you most want to visit so you can spend less of the trip in transit." },
      { heading: "Leave room for Table Mountain", text: "Keep your mountain day flexible and check conditions before heading out. If the weather changes, swap it with a museum visit or an afternoon at the waterfront." },
      { heading: "Take a day for the peninsula", text: "Set aside a day for the coastal drive and a stop at Boulders Beach. Pick two or three places to linger so the day feels like an outing instead of a race to the next stop." },
    ],
  },
  {
    slug: "planning-a-family-flight",
    category: "Travel tips",
    title: "Planning a long-haul flight with family",
    summary: "A simple checklist for choosing connections, packing hand luggage and getting to the airport.",
    image: {
      src: "/images/flights/family-gate.jpg",
      alt: "An adult points towards a parked aircraft while a child stands beside the terminal window",
      position: "center 75%",
    },
    sections: [
      { heading: "Choose a schedule that suits your family", text: "Compare the full journey, including the trip to the departure airport and any connection. A longer connection can give you time for a meal, a walk and a bathroom break." },
      { heading: "Keep essentials within reach", text: "Use a small pouch for travel documents and a separate pocket for a change of clothes. Check your airline’s cabin baggage and seating information before deciding what to bring." },
      { heading: "Make an arrival plan", text: "Save your accommodation address and agree on how you’ll get there. Keep chargers and anything you’ll need on the first evening easy to find." },
    ],
  },
  {
    slug: "kenya-safari-and-coast",
    category: "Holiday ideas",
    title: "How to combine a Kenya safari with the coast",
    summary: "Build an itinerary with time for wildlife, a slower beach stay and the transfers in between.",
    image: explorePhotos["kenya/amboseli"],
    sections: [
      { heading: "Pick the safari experience first", text: "Decide which landscapes and wildlife experiences matter most to you. Staying several nights in one area gives you time for different drives and a quieter afternoon back at camp." },
      { heading: "Give the coast its own time", text: "Choose a beach base around the days you want to have, whether that means long walks, time on the water or a quiet place to read. Keep the first day on the coast open after the transfer." },
      { heading: "Plan transfers before booking stays", text: "Map out each travel day before committing to accommodation. Check how the airport, safari lodge and beach base connect so you can allow enough time between them." },
    ],
  },
];

export const blogPostPath = (slug: string) => `${routes.blog}/${slug}`;
