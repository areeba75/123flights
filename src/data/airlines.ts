/**
 * Airline logos for the "Airlines we compare" banner (homepage).
 *
 * Logos supplied by the client on 19 Nov 2026 (originals in public/images/airlines/). The files used
 * here are trimmed copies in public/images/airlines/trimmed/ so every logo can be sized evenly.
 * Airline logos are trademarks: show them as "airlines we compare / quote", never as "partners".
 *
 * Logos added 23 Nov 2026 for the airline guides (Ethiopian, Etihad, Kenya Airways, Pegasus, PIA, Thai, Virgin
 * Atlantic) come from Wikimedia (files tagged public domain as text logos; still trademarks), via
 * scratchpad tooling: rasterised, trimmed, saved as <slug>.webp.
 *
 * Logos supplied by the client on 24 Nov 2026 (originals in public/images/: american-airlines.png,
 * EgyptAir-Logo.wine.svg, Kuwait_Airways-Logo.wine.png, Oman_Air-Logo.wine.png, royal-jordanian.png),
 * trimmed and saved as <slug>.webp. royal-jordanian has a white (not transparent) background: show it on white.
 * Logos added 15 Dec 2026 (Air Canada, Air India, KLM, Royal Air Maroc): supplied by the team as transparent webp files
 * (already tight), saved unchanged as <slug>.webp. These airlines appear on fares only (no airline guide page).
 * Any airline missing from this map shows an IATA-code plate (AirlineMark).
 *
 * Key = airline name exactly as it appears in the fare data and src/data/airline-guides. width/height = the trimmed file's pixels.
 * To add one: trim the transparent padding (sharp `.trim()`), save it in trimmed/ and add an entry.
 */
export type AirlineLogo = { src: string; width: number; height: number };

const dir = "/images/airlines/trimmed";

export const airlineLogos: Record<string, AirlineLogo> = {
  "Air Canada": { src: `${dir}/air-canada.webp`, width: 768, height: 100 },
  "Air India": { src: `${dir}/air-india.webp`, width: 768, height: 177 },
  KLM: { src: `${dir}/klm.webp`, width: 660, height: 384 },
  "Royal Air Maroc": { src: `${dir}/royal-air-maroc.webp`, width: 559, height: 384 },
  "Air France": { src: `${dir}/air-france.webp`, width: 665, height: 59 },
  "British Airways": { src: `${dir}/british-airways.webp`, width: 595, height: 242 },
  "Delta Air Lines": { src: `${dir}/delta.webp`, width: 667, height: 103 },
  Emirates: { src: `${dir}/emirates.webp`, width: 352, height: 243 },
  Lufthansa: { src: `${dir}/lufthansa.webp`, width: 668, height: 126 },
  "Qatar Airways": { src: `${dir}/qatar-airways.webp`, width: 663, height: 185 },
  Saudia: { src: `${dir}/saudia.webp`, width: 660, height: 219 },
  "Turkish Airlines": { src: `${dir}/turkish-airlines.webp`, width: 661, height: 180 },
  "Ethiopian Airlines": { src: `${dir}/ethiopian-airlines.webp`, width: 599, height: 250 },
  "Etihad Airways": { src: `${dir}/etihad-airways.webp`, width: 670, height: 236 },
  "Kenya Airways": { src: `${dir}/kenya-airways.webp`, width: 670, height: 153 },
  "Pakistan International Airlines": { src: `${dir}/pakistan-international-airlines.webp`, width: 670, height: 214 },
  "Pegasus Airlines": { src: `${dir}/pegasus-airlines.webp`, width: 670, height: 110 },
  "Thai Airways": { src: `${dir}/thai-airways.webp`, width: 670, height: 197 },
  "Virgin Atlantic": { src: `${dir}/virgin-atlantic.webp`, width: 670, height: 160 },
  "American Airlines": { src: `${dir}/american-airlines.webp`, width: 357, height: 133 },
  EgyptAir: { src: `${dir}/egyptair.webp`, width: 670, height: 98 },
  "Kuwait Airways": { src: `${dir}/kuwait-airways.webp`, width: 670, height: 243 },
  "Oman Air": { src: `${dir}/oman-air.webp`, width: 670, height: 165 },
  "Royal Jordanian": { src: `${dir}/royal-jordanian.webp`, width: 421, height: 98 },
};
