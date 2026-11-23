import { airlineLogos, type AirlineLogo } from "@/data/airlines";
import type { AirlineGuide, MenuGroup } from "./types";
import americanAirlines from "./american-airlines";
import britishAirways from "./british-airways";
import deltaAirLines from "./delta-air-lines";
import egyptair from "./egyptair";
import emirates from "./emirates";
import ethiopianAirlines from "./ethiopian-airlines";
import etihadAirways from "./etihad-airways";
import kenyaAirways from "./kenya-airways";
import kuwaitAirways from "./kuwait-airways";
import omanAir from "./oman-air";
import pakistanInternationalAirlines from "./pakistan-international-airlines";
import pegasusAirlines from "./pegasus-airlines";
import qatarAirways from "./qatar-airways";
import royalJordanian from "./royal-jordanian";
import saudia from "./saudia";
import thaiAirways from "./thai-airways";
import turkishAirlines from "./turkish-airlines";
import virginAtlantic from "./virgin-atlantic";

export type * from "./types";

/** All airline guides. Add an airline = add a file + one line here (CMS later). */
export const airlineGuides: AirlineGuide[] = [
  pakistanInternationalAirlines,
  emirates,
  etihadAirways,
  qatarAirways,
  saudia,
  turkishAirlines,
  royalJordanian,
  omanAir,
  virginAtlantic,
  americanAirlines,
  deltaAirLines,
  kuwaitAirways,
  egyptair,
  pegasusAirlines,
  thaiAirways,
  ethiopianAirlines,
  kenyaAirways,
  britishAirways,
];

export const airlineGuideBySlug = (slug?: string) => airlineGuides.find((a) => a.slug === slug);
export const airlineGuidePath = (a: Pick<AirlineGuide, "slug">) => `/airline-deals/${a.slug}`;
/** Client-supplied logo (src/data/airlines.ts), keyed by airline name. */
export const airlineGuideLogo = (a: Pick<AirlineGuide, "name">): AirlineLogo | undefined => airlineLogos[a.name];

/** Header "Airlines" menu groups: navigation categories, not claims about where an airline flies. */
export const menuGroups: { id: MenuGroup; label: string; slugs: string[] }[] = [
  { id: "africa", label: "Africa", slugs: ["ethiopian-airlines", "kenya-airways", "egyptair"] },
  {
    id: "middle-east",
    label: "Middle East",
    slugs: ["emirates", "etihad-airways", "qatar-airways", "saudia", "royal-jordanian", "oman-air", "kuwait-airways"],
  },
  { id: "europe", label: "Europe & Türkiye", slugs: ["turkish-airlines", "pegasus-airlines", "british-airways"] },
  { id: "asia", label: "Asia & Pakistan", slugs: ["pakistan-international-airlines", "thai-airways"] },
  { id: "transatlantic", label: "Transatlantic", slugs: ["virgin-atlantic", "american-airlines", "delta-air-lines"] },
];

/** Serialisable menu data for the header (desktop mega menu + mobile accordion). */
export type AirlineMenuItem = { slug: string; name: string; iata: string; line: string; href: string; logo?: AirlineLogo };
export type AirlineMenuGroup = { id: MenuGroup; label: string; items: AirlineMenuItem[] };

export function getAirlineMenu(): AirlineMenuGroup[] {
  return menuGroups.map((g) => ({
    id: g.id,
    label: g.label,
    items: g.slugs
      .map((s) => airlineGuideBySlug(s))
      .filter((a): a is AirlineGuide => !!a)
      .map((a) => ({ slug: a.slug, name: a.name, iata: a.iata, line: a.menuLine, href: airlineGuidePath(a), logo: airlineGuideLogo(a) })),
  }));
}
