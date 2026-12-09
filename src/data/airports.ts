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


/**
 * Airline guide lookups (src/data/airline-guides): hubs and destinations shown on route cards. Lookup
 * only: not searchable and not in the enquiry autocomplete.
 */
export const guideAirports: Airport[] = [
  { code: "AUH", city: "Abu Dhabi", name: "Zayed International", country: "United Arab Emirates" },
  { code: "MCT", city: "Muscat", name: "Muscat International", country: "Oman" },
  { code: "AMM", city: "Amman", name: "Queen Alia International", country: "Jordan" },
  { code: "KWI", city: "Kuwait City", name: "Kuwait International", country: "Kuwait" },
  { code: "JED", city: "Jeddah", name: "King Abdulaziz International", country: "Saudi Arabia" },
  { code: "RUH", city: "Riyadh", name: "King Khalid International", country: "Saudi Arabia" },
  { code: "DMM", city: "Dammam", name: "King Fahd International", country: "Saudi Arabia" },
  { code: "SAW", city: "Istanbul", name: "Sabiha Gökçen", country: "Türkiye" },
  { code: "AYT", city: "Antalya", name: "Antalya", country: "Türkiye" },
  { code: "ADB", city: "Izmir", name: "Adnan Menderes", country: "Türkiye" },
  { code: "ESB", city: "Ankara", name: "Esenboğa", country: "Türkiye" },
  { code: "KHI", city: "Karachi", name: "Jinnah International", country: "Pakistan" },
  { code: "DAC", city: "Dhaka", name: "Hazrat Shahjalal", country: "Bangladesh" },
  { code: "COK", city: "Kochi", name: "Cochin International", country: "India" },
  { code: "CMB", city: "Colombo", name: "Bandaranaike", country: "Sri Lanka" },
  { code: "MNL", city: "Manila", name: "Ninoy Aquino", country: "Philippines" },
  { code: "HKT", city: "Phuket", name: "Phuket", country: "Thailand" },
  { code: "CNX", city: "Chiang Mai", name: "Chiang Mai", country: "Thailand" },
  { code: "DPS", city: "Bali (Denpasar)", name: "Ngurah Rai", country: "Indonesia" },
  { code: "SYD", city: "Sydney", name: "Kingsford Smith", country: "Australia" },
  { code: "MEL", city: "Melbourne", name: "Tullamarine", country: "Australia" },
  { code: "ZNZ", city: "Zanzibar", name: "Abeid Amani Karume", country: "Tanzania" },
  { code: "FIH", city: "Kinshasa", name: "N'djili", country: "DR Congo" },
  { code: "KGL", city: "Kigali", name: "Kigali International", country: "Rwanda" },
  { code: "LXR", city: "Luxor", name: "Luxor", country: "Egypt" },
  { code: "HRG", city: "Hurghada", name: "Hurghada", country: "Egypt" },
  { code: "ATL", city: "Atlanta", name: "Hartsfield-Jackson", country: "United States" },
  { code: "DFW", city: "Dallas/Fort Worth", name: "DFW", country: "United States" },
  { code: "CLT", city: "Charlotte", name: "Charlotte Douglas", country: "United States" },
  { code: "MIA", city: "Miami", name: "Miami International", country: "United States" },
  { code: "LAX", city: "Los Angeles", name: "LAX", country: "United States" },
  { code: "ORD", city: "Chicago", name: "O'Hare", country: "United States" },
  { code: "PHL", city: "Philadelphia", name: "Philadelphia International", country: "United States" },
  { code: "BOS", city: "Boston", name: "Logan", country: "United States" },
  { code: "DTW", city: "Detroit", name: "Detroit Metropolitan", country: "United States" },
  { code: "MSP", city: "Minneapolis", name: "Minneapolis–St Paul", country: "United States" },
  { code: "SLC", city: "Salt Lake City", name: "Salt Lake City", country: "United States" },
  { code: "SEA", city: "Seattle", name: "Seattle–Tacoma", country: "United States" },
  { code: "MCO", city: "Orlando", name: "Orlando International", country: "United States" },
];

/**
 * Caribbean airports (8 Dec 2026, /flights-to-caribbean landing page): searchable in the enquiry autocomplete.
 * Names and IATA codes only; no routes or schedules are implied.
 */
export const caribbeanAirports: Airport[] = [
  { code: "BGI", city: "Barbados", name: "Grantley Adams", country: "Barbados" },
  { code: "ANU", city: "Antigua", name: "V. C. Bird", country: "Antigua and Barbuda" },
  { code: "MBJ", city: "Montego Bay", name: "Sangster", country: "Jamaica" },
  { code: "KIN", city: "Kingston", name: "Norman Manley", country: "Jamaica" },
  { code: "UVF", city: "St Lucia", name: "Hewanorra", country: "Saint Lucia" },
  { code: "POS", city: "Port of Spain", name: "Piarco", country: "Trinidad and Tobago" },
  { code: "TAB", city: "Tobago", name: "A. N. R. Robinson", country: "Trinidad and Tobago" },
  { code: "GND", city: "Grenada", name: "Maurice Bishop", country: "Grenada" },
  { code: "SKB", city: "St Kitts", name: "Robert L. Bradshaw", country: "Saint Kitts and Nevis" },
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
  Barbados: "Americas",
  "Antigua and Barbuda": "Americas",
  Jamaica: "Americas",
  "Saint Lucia": "Americas",
  "Trinidad and Tobago": "Americas",
  Grenada: "Americas",
  "Saint Kitts and Nevis": "Americas",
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
export const allAirports: Airport[] = [...ukAirports, ...moreUkAirports, ...africaAirports, ...africaExtra, ...worldAirports, ...hubAirports, ...guideAirports, ...caribbeanAirports];

/** Autocomplete lists for the enquiry form: Africa first, then worldwide. */
export const fromSuggestions = [...ukAirports, ...moreUkAirports];
export const toSuggestions = [...africaAirports, ...africaExtra, ...worldAirports, ...caribbeanAirports];
