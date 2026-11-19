/**
 * Airline logos for the moving airline banner (homepage).
 *
 * Airline logos are registered trademarks and imply a relationship with the airline, so add a logo
 * ONLY once the lead confirms 123Flights may use it (CLAUDE.md rule 4). Until then the banner shows
 * the airline's name as a styled tile.
 *
 * To add one: put the approved file in public/images/airlines/ (SVG preferred, or a transparent PNG,
 * roughly 160 × 48) and add an entry keyed by the airline name exactly as it appears in the fare data:
 *   "Emirates": { src: "/images/airlines/emirates.svg", width: 160, height: 48 },
 */
export type AirlineLogo = { src: string; width: number; height: number };

export const airlineLogos: Record<string, AirlineLogo> = {};
