// PLACEHOLDER: final airport/destination list is an open decision (CLAUDE.md "Open").

export type Airport = { code: string; city: string; name: string; country: string };

export const ukAirports: Airport[] = [
  { code: "LHR", city: "London", name: "Heathrow", country: "United Kingdom" },
  { code: "LGW", city: "London", name: "Gatwick", country: "United Kingdom" },
  { code: "MAN", city: "Manchester", name: "Manchester", country: "United Kingdom" },
  { code: "BHX", city: "Birmingham", name: "Birmingham", country: "United Kingdom" },
];

export const africaAirports: Airport[] = [
  { code: "LOS", city: "Lagos", name: "Murtala Muhammed", country: "Nigeria" },
  { code: "ABV", city: "Abuja", name: "Nnamdi Azikiwe", country: "Nigeria" },
  { code: "ACC", city: "Accra", name: "Kotoka", country: "Ghana" },
  { code: "NBO", city: "Nairobi", name: "Jomo Kenyatta", country: "Kenya" },
  { code: "JNB", city: "Johannesburg", name: "O. R. Tambo", country: "South Africa" },
  { code: "CPT", city: "Cape Town", name: "Cape Town", country: "South Africa" },
];
