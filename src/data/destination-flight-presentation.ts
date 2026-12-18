import type { PhotoCredit } from "@/data/country-explore";

export const uaeFlightSummary = {
  intro: "Fly from the UK to Dubai for winter sun, family visits or a stopover before you travel onwards.",
  // Typical elapsed time for this city pair, from the UAE flight guide.
  timing: "About 7 hrs direct, London to Dubai",
};

/** Mobile framing for the existing country hero photography. */
export const destinationHeroFocus: Readonly<Record<string, string>> = {
  nigeria: "64% 48%",
  ghana: "50% 20%",
  kenya: "53% 51%",
  "south-africa": "52% 43%",
  ethiopia: "55% 48%",
  uganda: "54% 49%",
  tanzania: "55% 42%",
  zimbabwe: "58% 48%",
  egypt: "57% 43%",
  morocco: "51% 42%",
  "united-arab-emirates": "71% 46%",
  pakistan: "50% 41%",
  india: "50% 39%",
  "united-states": "55% 43%",
  canada: "54% 37%",
  thailand: "57% 46%",
};

export const dubaiAirportPhoto: { src: string; alt: string; credit: PhotoCredit } = {
  src: "/images/destinations/explore/dubai-airport-terminal-3.webp",
  alt: "Emirates aircraft lined up at Dubai International Airport Terminal 3",
  credit: {
    author: "Kurush Pawar",
    licence: "CC BY-SA 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Terminal_3_-_Emirates_line-up_(7630542592).jpg",
    title: "Terminal 3 - Emirates line-up",
  },
};

export const jfkAirportPhoto: typeof dubaiAirportPhoto = {
  src: "/images/destinations/explore/jfk-terminal-4.webp",
  alt: "Aerial view of aircraft parked at JFK Airport Terminal 4 in New York",
  credit: {
    author: "Oleg Yunakov",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:John_F._Kennedy_International_Airport_(JFK)_Terminal_4_Operations.jpg",
    title: "John F. Kennedy International Airport (JFK) Terminal 4 Operations",
  },
};
