import { cacheLife } from "next/cache";

// UK return economy planning estimates, GBP per traveller. Never passed to
// offers, structured data or enquiry forms as bookable supplier fares.
const estimates: Record<string, number> = {
  // Qatar Airways returns on KAYAK (London city search for Doha).
  "LHR-DOH": 520,
  "LHR-NBO": 594,
  // Qatar Airways returns on Expedia UK.
  "LHR-LOS": 731,
  "MAN-ABV": 706,
  "LHR-HRE": 700,
  "BHX-ISB": 786,
  "MAN-DAC": 740,
  // Expedia UK route comparisons across carriers.
  "LHR-ACC": 654,
  "EDI-JNB": 541,
  // Expedia UK round trips, 28 Dec 2026. Source pages use /lp/flights/{origin}/{destination}.
  "MAN-LOS": 532,
  "LHR-JNB": 509,
  "LHR-ABV": 531,
  "LHR-DXB": 502,
  "MAN-DXB": 439,
  "LHR-ISB": 548,
  "LHR-DEL": 537,
  "MAN-LHE": 619,
  "LHR-BOM": 495,
  "LHR-JFK": 376,
  "LHR-YYZ": 375,
  "LHR-BKK": 400,
};

export async function currentEstimates(): Promise<Record<string, number>> {
  "use cache";
  cacheLife("hours");
  return Date.now() < Date.parse("2027-01-04T00:00:00Z") ? estimates : {};
}
