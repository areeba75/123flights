/**
 * Airline logos for the "Airlines we compare" banner (homepage).
 *
 * Logos supplied by the client on 19 Nov 2026 (originals in public/images/airlines/). The files used
 * here are trimmed copies in public/images/airlines/trimmed/ so every logo can be sized evenly.
 * Airline logos are trademarks: show them as "airlines we compare / quote", never as "partners".
 *
 * Key = airline name exactly as it appears in the fare data. width/height = the trimmed file's pixels.
 * To add one: trim the transparent padding (sharp `.trim()`), save it in trimmed/ and add an entry.
 */
export type AirlineLogo = { src: string; width: number; height: number };

const dir = "/images/airlines/trimmed";

export const airlineLogos: Record<string, AirlineLogo> = {
  "Air France": { src: `${dir}/air-france.webp`, width: 665, height: 59 },
  "British Airways": { src: `${dir}/british-airways.webp`, width: 595, height: 242 },
  "Delta Air Lines": { src: `${dir}/delta.webp`, width: 667, height: 103 },
  Emirates: { src: `${dir}/emirates.webp`, width: 352, height: 243 },
  Lufthansa: { src: `${dir}/lufthansa.webp`, width: 668, height: 126 },
  "Qatar Airways": { src: `${dir}/qatar-airways.webp`, width: 663, height: 185 },
  Saudia: { src: `${dir}/saudia.webp`, width: 660, height: 219 },
  "Turkish Airlines": { src: `${dir}/turkish-airlines.webp`, width: 661, height: 180 },
};
