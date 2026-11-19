// PLACEHOLDER: final airport list is an open decision (CLAUDE.md "Open"). `africaAirports` drives
// fares/search; the suggestion lists below only power autocomplete on the enquiry form.

export type Airport = { code: string; city: string; name: string; country: string };

export const ukAirports: Airport[] = [
  { code: "LHR", city: "London", name: "Heathrow", country: "United Kingdom" },
  { code: "LGW", city: "London", name: "Gatwick", country: "United Kingdom" },
  { code: "MAN", city: "Manchester", name: "Manchester", country: "United Kingdom" },
  { code: "BHX", city: "Birmingham", name: "Birmingham", country: "United Kingdom" },
];

/**
 * Suggestions for the free-text enquiry form. 123Flights quotes flights to any country; Africa is
 * the main focus, so African airports are listed first. These only power autocomplete — travellers
 * can type any airport or city.
 */
export const moreUkAirports: Airport[] = [
  { code: "STN", city: "London", name: "Stansted", country: "United Kingdom" },
  { code: "LTN", city: "London", name: "Luton", country: "United Kingdom" },
  { code: "EDI", city: "Edinburgh", name: "Edinburgh", country: "United Kingdom" },
  { code: "GLA", city: "Glasgow", name: "Glasgow", country: "United Kingdom" },
  { code: "BRS", city: "Bristol", name: "Bristol", country: "United Kingdom" },
  { code: "NCL", city: "Newcastle", name: "Newcastle", country: "United Kingdom" },
];

export const worldAirports: Airport[] = [
  { code: "DXB", city: "Dubai", name: "Dubai International", country: "United Arab Emirates" },
  { code: "ISB", city: "Islamabad", name: "Islamabad", country: "Pakistan" },
  { code: "LHE", city: "Lahore", name: "Allama Iqbal", country: "Pakistan" },
  { code: "DEL", city: "Delhi", name: "Indira Gandhi", country: "India" },
  { code: "BOM", city: "Mumbai", name: "Chhatrapati Shivaji", country: "India" },
  { code: "JFK", city: "New York", name: "JFK", country: "United States" },
  { code: "YYZ", city: "Toronto", name: "Pearson", country: "Canada" },
  { code: "BKK", city: "Bangkok", name: "Suvarnabhumi", country: "Thailand" },
];

/** "London Heathrow (LHR)" / "Lagos (LOS)" — the text the enquiry form shows and emails. */
export const airportLabel = (a: Airport) =>
  a.name && a.name !== a.city && a.country === "United Kingdom" ? `${a.city} ${a.name} (${a.code})` : `${a.city} (${a.code})`;

export const africaAirports: Airport[] = [
  { code: "LOS", city: "Lagos", name: "Murtala Muhammed", country: "Nigeria" },
  { code: "ABV", city: "Abuja", name: "Nnamdi Azikiwe", country: "Nigeria" },
  { code: "ACC", city: "Accra", name: "Kotoka", country: "Ghana" },
  { code: "NBO", city: "Nairobi", name: "Jomo Kenyatta", country: "Kenya" },
  { code: "JNB", city: "Johannesburg", name: "O. R. Tambo", country: "South Africa" },
  { code: "CPT", city: "Cape Town", name: "Cape Town", country: "South Africa" },
];

export const africaExtra: Airport[] = [
  { code: "PHC", city: "Port Harcourt", name: "Port Harcourt", country: "Nigeria" },
  { code: "ADD", city: "Addis Ababa", name: "Bole", country: "Ethiopia" },
  { code: "EBB", city: "Entebbe", name: "Entebbe", country: "Uganda" },
  { code: "DAR", city: "Dar es Salaam", name: "Julius Nyerere", country: "Tanzania" },
  { code: "HRE", city: "Harare", name: "Robert Gabriel Mugabe", country: "Zimbabwe" },
  { code: "CAI", city: "Cairo", name: "Cairo", country: "Egypt" },
  { code: "CMN", city: "Casablanca", name: "Mohammed V", country: "Morocco" },
];

/** Common connection airports on UK–Africa itineraries (shown in flight details, not searchable). */
export const hubAirports: Airport[] = [
  { code: "IST", city: "Istanbul", name: "Istanbul Airport", country: "Türkiye" },
  { code: "AMS", city: "Amsterdam", name: "Schiphol", country: "Netherlands" },
  { code: "DOH", city: "Doha", name: "Hamad International", country: "Qatar" },
  { code: "CDG", city: "Paris", name: "Charles de Gaulle", country: "France" },
  { code: "FRA", city: "Frankfurt", name: "Frankfurt", country: "Germany" },
];

/** Regions used to group fares on the homepage (by country). */
export type Region = "Africa" | "Middle East" | "South Asia" | "Americas" | "Asia Pacific";
export const regions: Region[] = ["Africa", "Middle East", "South Asia", "Americas", "Asia Pacific"];
const regionByCountry: Record<string, Region> = {
  "United Arab Emirates": "Middle East",
  Qatar: "Middle East",
  "Saudi Arabia": "Middle East",
  Pakistan: "South Asia",
  India: "South Asia",
  Bangladesh: "South Asia",
  "Sri Lanka": "South Asia",
  "United States": "Americas",
  Canada: "Americas",
  Thailand: "Asia Pacific",
  Philippines: "Asia Pacific",
  Australia: "Asia Pacific",
};
/** Region for a destination airport; anything African (or unknown in Africa lists) is "Africa". */
export function regionOf(a?: Airport): Region | undefined {
  if (!a) return undefined;
  if ([...africaAirports, ...africaExtra].some((x) => x.code === a.code)) return "Africa";
  return regionByCountry[a.country];
}

/** Every airport the site knows about, for lookups by code. */
export const allAirports: Airport[] = [...ukAirports, ...moreUkAirports, ...africaAirports, ...africaExtra, ...worldAirports, ...hubAirports];

/** Autocomplete lists for the enquiry form: Africa first, then worldwide. */
export const fromSuggestions = [...ukAirports, ...moreUkAirports];
export const toSuggestions = [...africaAirports, ...africaExtra, ...worldAirports];
