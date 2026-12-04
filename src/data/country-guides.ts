import type { ContentSection, Faq } from "@/data/countries";

/**
 * Travel guides for the country pages (/destinations/[slug]), keyed by country slug (3 Dec 2026).
 * Written for UK travellers. Rules (CLAUDE.md product rule 4, docs/SEO.md):
 * - No fares, schedules, seat availability, baggage allowances or visa entitlements stated as fact.
 *   Route notes say "usually" and point to the quote; entry rules always point to GOV.UK.
 * - Journey times are typical non-stop times, rounded, and confirmed in each quote.
 * - `description` is the meta description (120–160 characters, no prices).
 * Re-check route and entry wording before each content review; airlines and rules change.
 */
export type CountryGuide = { description: string; sections: ContentSection[]; faqs: Faq[] };

const govUk = (country: string, path: string) =>
  `Entry rules can change at short notice. Before you travel, read the GOV.UK foreign travel advice for ${country} (gov.uk/foreign-travel-advice/${path}), which covers passports, visas, health and safety.`;

export const countryGuides: Record<string, CountryGuide> = {
  // ---------------------------------------------------------------- Nigeria
  nigeria: {
    description:
      "Flights from the UK to Lagos, Abuja and Port Harcourt. Travel tips for family visits, weddings and December trips home, plus a free quote from our UK team.",
    sections: [
      {
        heading: "Flights from the UK to Nigeria",
        paragraphs: [
          "Lagos and Abuja are the two main gateways. Direct flights from London Heathrow to Lagos usually take around six and a half hours, and direct services to Abuja are also offered from London. From Manchester, Birmingham, Glasgow and other UK airports, most journeys connect once in a European or Middle Eastern hub.",
          "Port Harcourt has no regular non-stop flights from the UK, so we usually quote a connection, either through a hub or with a domestic flight from Lagos or Abuja. Tell us which city your family is in and we will compare the routes that suit you best.",
        ],
      },
      {
        heading: "Best time to travel to Nigeria",
        paragraphs: [
          "The dry season runs from roughly November to March, with the dusty Harmattan wind from the Sahara bringing hazy skies in December and January. The rainy season in the south usually lasts from April to October, with heavy downpours around June and July.",
          "Christmas and New Year are by far the busiest weeks for flights from the UK, along with Easter and the summer school holidays. If you are travelling for December, a wedding or a family celebration, ask us for a quote as early as you can.",
        ],
      },
      {
        heading: "Family visits, weddings and things to do",
        paragraphs: [
          "Most of our Nigeria enquiries are for trips home, owambe parties, weddings and naming ceremonies. Between visits, Lagos has Lekki Conservation Centre's canopy walkway, the Nike Art Gallery and the beaches along the Lekki coast, while Abuja is greener and calmer, with Aso Rock and Millennium Park.",
        ],
        points: [
          "Book December and Easter trips early: these are the busiest periods.",
          "Taking gifts or wedding outfits? Check your baggage allowance in your quote before you pack.",
          "Travelling with children? Tell us their ages so we can quote the right fares.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders need a visa to visit Nigeria, so apply well before you fly. You will normally need a yellow fever vaccination certificate too (a few travellers are exempt; TravelHealthPro explains the rules). If you are a dual British-Nigerian national, check with the Nigeria High Commission in London which passport to use.",
          govUk("Nigeria", "nigeria"),
        ],
      },
      {
        heading: "Getting around Nigeria and airport transfers",
        paragraphs: [
          "Lagos traffic can turn a short journey into a long one, so arrange your pickup from Murtala Muhammed International Airport (LOS) in advance, with family or a trusted driver. Abuja's Nnamdi Azikiwe International Airport (ABV) is around 40 minutes from the city centre.",
          "For longer journeys within Nigeria, domestic flights between Lagos, Abuja, Port Harcourt and other cities are usually quicker than the road. We can add an onward domestic flight to your quote.",
        ],
      },
      {
        heading: "Practical travel tips for Nigeria",
        paragraphs: ["A few things UK travellers often ask us about before a trip to Nigeria:"],
        points: [
          "Carry some cash in naira: card payments are common in cities, but not everywhere.",
          "Nigeria uses UK-style three-pin plugs, so you rarely need an adaptor.",
          "Speak to your GP or a travel clinic about malaria protection about six to eight weeks before you go.",
          "Keep copies of your passport and visa separately from the originals.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Lagos?",
        a: "A direct flight from London Heathrow to Lagos usually takes around six and a half hours. Connecting journeys take longer depending on the stopover, and we confirm the exact times in your quote.",
      },
      {
        q: "Are there direct flights from the UK to Abuja?",
        a: "Direct flights between London and Abuja are usually available, alongside connecting options. Availability changes by season, so tell us your dates and we will check what is running.",
      },
      {
        q: "When are flights to Nigeria busiest?",
        a: "December is the peak, followed by Easter and the summer school holidays. Quieter months such as late January to March, or October and November, often give more choice. Fares change daily, so we check prices for your dates.",
      },
      {
        q: "Can you quote flights to Port Harcourt?",
        a: "Yes. Port Harcourt usually needs one connection, either through a hub or via Lagos or Abuja. Send us your dates and we will compare the options.",
      },
    ],
  },

  // ---------------------------------------------------------------- Ghana
  ghana: {
    description:
      "Flights from the UK to Accra, Ghana. When to go, entry tips and ideas for family visits and December in Accra, with a free flight quote from our London team.",
    sections: [
      {
        heading: "Flights from the UK to Ghana",
        paragraphs: [
          "Kotoka International Airport (ACC) in Accra is Ghana's international gateway. Direct flights from London Heathrow usually take around six and a half hours, and there are connecting options from London and from regional airports such as Manchester and Birmingham.",
          "If you are heading on to Kumasi, Tamale or Takoradi, we can quote a domestic connection from Accra or recommend the best way to continue by road.",
        ],
      },
      {
        heading: "Best time to travel to Ghana",
        paragraphs: [
          "Ghana is warm all year. The driest, most comfortable months are usually November to March, though the Harmattan can bring haze from December to February. In the south, the main rains fall from around April to June, with shorter rains in September and October.",
          "December in Accra is famously lively, with concerts, parties and family gatherings, so flights from the UK fill up quickly. Easter and the summer school holidays are busy too.",
        ],
      },
      {
        heading: "Family visits, holidays and things to do",
        paragraphs: [
          "Many travellers fly to Ghana to see family, attend funerals, weddings and festivals, or reconnect with their roots. In Accra, visit Jamestown and its lighthouse, the Kwame Nkrumah Memorial Park and the beaches at Labadi and Kokrobite. Along the coast, Cape Coast and Elmina castles tell the story of the transatlantic slave trade, and Kakum National Park has a canopy walkway above the forest.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders need a visa for Ghana, and you need a yellow fever vaccination certificate to enter. Visa processing can take a couple of weeks, so apply well ahead of peak dates such as December.",
          govUk("Ghana", "ghana"),
        ],
      },
      {
        heading: "Getting around Ghana and airport transfers",
        paragraphs: [
          "Kotoka International Airport is close to central Accra, but evening traffic can be heavy, so plan your pickup in advance. Ride-hailing apps work in Accra, and registered taxis are available at the airport.",
          "For trips outside the capital, intercity coaches run between the main cities, and domestic flights connect Accra with Kumasi and the north.",
        ],
      },
      {
        heading: "Practical travel tips for Ghana",
        paragraphs: ["Useful to know before you fly to Accra:"],
        points: [
          "Mobile money is widely used; carry some Ghanaian cedi for markets and taxis.",
          "Ghana uses UK-style three-pin plugs.",
          "Ask your GP or a travel clinic about malaria protection before you travel.",
          "Book December flights early: it is the busiest month of the year.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Accra?",
        a: "A direct flight from London Heathrow to Accra usually takes around six and a half hours. Connecting journeys take longer, and we confirm the exact times in your quote.",
      },
      {
        q: "Are there direct flights from the UK to Ghana?",
        a: "Yes, direct flights from London to Accra are usually available, as well as connecting options from London and other UK airports.",
      },
      {
        q: "When is the busiest time to fly to Accra?",
        a: "December is the busiest month, followed by Easter and the summer school holidays. Travelling outside these periods often gives you more choice. We check current fares for your dates.",
      },
      {
        q: "Do I need a yellow fever certificate for Ghana?",
        a: "Yes. GOV.UK says you need a yellow fever vaccination certificate to enter Ghana. Check TravelHealthPro and GOV.UK for the latest health rules before you travel.",
      },
    ],
  },

  // ---------------------------------------------------------------- Kenya
  kenya: {
    description:
      "Flights from the UK to Nairobi for family visits, safaris and the Kenyan coast. Best times to travel, entry tips and a free quote from our London team.",
    sections: [
      {
        heading: "Flights from the UK to Kenya",
        paragraphs: [
          "Nairobi's Jomo Kenyatta International Airport (NBO) is Kenya's main international gateway and a major hub for flights across East Africa. Direct flights from London Heathrow usually take around eight and a half hours, and connecting options are available from Manchester, Birmingham and other UK airports.",
          "From Nairobi, short domestic flights reach Mombasa, Kisumu, Malindi and the safari airstrips of the Maasai Mara, so we can quote your whole journey in one enquiry.",
        ],
      },
      {
        heading: "Best time to travel to Kenya",
        paragraphs: [
          "Kenya's main dry season runs from around late June to October, which is also when the Great Migration usually reaches the Maasai Mara (typically July to October). January and February are another good, drier window. The long rains usually fall from March to May and the short rains in November and December.",
          "Nairobi sits high above sea level, so evenings can be cool even when the coast around Mombasa is hot and humid. Christmas, Easter and the UK summer holidays are the busiest times to fly.",
        ],
      },
      {
        heading: "Family visits, safaris and the coast",
        paragraphs: [
          "Visiting family in Nairobi? Add a few days for Nairobi National Park, where you can see wildlife against the city skyline, the David Sheldrick elephant orphanage or the Giraffe Centre. Beyond the capital, the Maasai Mara, Amboseli, known for its big elephant herds, and Tsavo are classic safari destinations, while Diani Beach, Watamu and Lamu offer white sand and Swahili culture on the Indian Ocean coast.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "Kenya uses an online Electronic Travel Authorisation (eTA) for many visitors, including British citizens. Apply only through the official Kenyan government website, and allow time before you fly. You may also be asked for a yellow fever certificate if you arrive from certain countries.",
          govUk("Kenya", "kenya"),
        ],
      },
      {
        heading: "Getting around Kenya and airport transfers",
        paragraphs: [
          "Jomo Kenyatta International Airport is around 15 km from central Nairobi; the journey can take anything from 30 minutes to well over an hour in traffic. Pre-booked transfers, registered taxis and ride-hailing apps are all available.",
          "The Madaraka Express train links Nairobi and Mombasa in around five hours, a comfortable alternative to a domestic flight. Most safari lodges arrange road transfers or light-aircraft flights from Nairobi.",
        ],
      },
      {
        heading: "Practical travel tips for Kenya",
        paragraphs: ["A few things worth knowing before you fly to Nairobi:"],
        points: [
          "M-Pesa mobile money is used almost everywhere; cards work in hotels and malls.",
          "Kenya uses UK-style three-pin plugs.",
          "Light-aircraft safari flights often have strict soft-bag weight limits: check before you pack.",
          "Ask a travel clinic about malaria protection, especially for the coast and safari areas.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Nairobi?",
        a: "A direct flight from London Heathrow to Nairobi usually takes around eight and a half hours. Connecting journeys take longer, and we confirm the times in your quote.",
      },
      {
        q: "Can you quote flights to Mombasa or the Maasai Mara?",
        a: "Yes. We can quote your international flight to Nairobi with a domestic connection to Mombasa or another Kenyan airport. Safari airstrip flights are usually arranged with your lodge or safari operator.",
      },
      {
        q: "When is the best time to fly to Kenya for a safari?",
        a: "The dry season from around late June to October is the most popular, with the Great Migration usually in the Maasai Mara from July to October. January and February are also good. These months can be busy, so ask for a quote early.",
      },
      {
        q: "Do British citizens need an eTA for Kenya?",
        a: "Kenya currently uses an Electronic Travel Authorisation for many visitors, including British citizens. Always check the latest rules on GOV.UK and apply only through the official Kenyan government website.",
      },
    ],
  },

  // ---------------------------------------------------------------- South Africa
  "south-africa": {
    description:
      "Flights from the UK to Johannesburg and Cape Town. Seasons, entry tips and ideas for safaris and family visits, plus a free quote from our UK team.",
    sections: [
      {
        heading: "Flights from the UK to South Africa",
        paragraphs: [
          "Johannesburg's O. R. Tambo International Airport (JNB) and Cape Town International Airport (CPT) are the two main gateways. Direct flights from London Heathrow to Johannesburg usually take around 11 hours, and to Cape Town around 11 and a half hours. Because South Africa is only one or two hours ahead of the UK, jet lag is rarely a problem on these overnight flights.",
          "From other UK airports, most routes connect once. Domestic flights link Johannesburg and Cape Town with Durban, Port Elizabeth (Gqeberha) and other cities, and we can add these to your quote.",
        ],
      },
      {
        heading: "Best time to travel to South Africa",
        paragraphs: [
          "Seasons are the reverse of the UK. Cape Town is at its best from November to March, with warm, dry summers; its winter, from June to August, is cooler and wetter. In Johannesburg and the north-east, summer brings afternoon thunderstorms, while the dry winter months from May to September are ideal for game viewing in the Kruger area.",
          "Christmas, New Year and Easter are busy for flights from the UK, as many families and holidaymakers travel in the South African summer.",
        ],
      },
      {
        heading: "Family visits, safaris and the Cape",
        paragraphs: [
          "Visiting family in Gauteng? Johannesburg has the Apartheid Museum, Constitution Hill and the Maboneng district, and Pretoria is less than an hour away. Cape Town offers Table Mountain, Robben Island, the Cape Point peninsula and the winelands of Stellenbosch and Franschhoek. For wildlife, Kruger National Park and the private reserves nearby are easy to reach from Johannesburg.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "South Africa has specific passport rules, including having enough blank pages in your passport, and it can ask for extra documents when children travel. Check these carefully before you book, especially if you are travelling with under-18s.",
          govUk("South Africa", "south-africa"),
        ],
      },
      {
        heading: "Getting around South Africa and airport transfers",
        paragraphs: [
          "In Johannesburg, the Gautrain rapid rail link runs from O. R. Tambo to Sandton and on towards Pretoria. In Cape Town, the airport is around 20 km from the city centre, with MyCiTi buses, ride-hailing apps and transfers available.",
          "For longer distances, domestic flights are the quickest option. Self-drive is popular for the Garden Route and the Cape, and most car-hire companies are based at the main airports.",
        ],
      },
      {
        heading: "Practical travel tips for South Africa",
        paragraphs: ["Before you fly to Johannesburg or Cape Town:"],
        points: [
          "South Africa uses large round-pin plugs (type M) as well as type C and N, so pack an adaptor.",
          "Cards are widely accepted; carry some rand for tips and small purchases.",
          "Cape Town and Johannesburg are not malaria areas, but ask a travel clinic about the Kruger region.",
          "Use registered taxis or ride-hailing apps rather than hailing cars on the street.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Johannesburg?",
        a: "A direct flight from London Heathrow to Johannesburg usually takes around 11 hours. Flights to Cape Town take around 11 and a half hours. We confirm the exact times in your quote.",
      },
      {
        q: "Is there a big time difference between the UK and South Africa?",
        a: "No. South Africa is one hour ahead of the UK in British Summer Time and two hours ahead in winter, so jet lag is usually minimal.",
      },
      {
        q: "Can I fly into Johannesburg and home from Cape Town?",
        a: "Yes, an open-jaw itinerary like this is common and lets you avoid backtracking. Tell us your plans and we will quote it.",
      },
      {
        q: "When is the best time to visit Cape Town?",
        a: "November to March is the warm, dry summer season. It is also popular, so flights around Christmas and New Year can fill up early.",
      },
    ],
  },

  // ---------------------------------------------------------------- Ethiopia
  ethiopia: {
    description:
      "Flights from the UK to Addis Ababa, Ethiopia. Seasons, festivals such as Timkat and Meskel, entry tips and onward travel, with a free quote from our UK team.",
    sections: [
      {
        heading: "Flights from the UK to Ethiopia",
        paragraphs: [
          "Addis Ababa Bole International Airport (ADD) is Ethiopia's international gateway and one of Africa's busiest connecting hubs. Direct flights from London Heathrow usually take around eight hours.",
          "From Addis Ababa, domestic flights reach historic destinations such as Lalibela, Gondar, Axum and Bahir Dar, and we can include these in one quote with your international flights.",
        ],
      },
      {
        heading: "Best time to travel to Ethiopia",
        paragraphs: [
          "The main rainy season in the highlands usually runs from June to September. The dry months from October to May are generally the most comfortable for travel, with green landscapes just after the rains.",
          "Festivals are a highlight and a busy time to travel: Ethiopian New Year (Enkutatash) in September, Meskel in late September and Timkat, the Epiphany celebration, in January. Ethiopian Christmas (Genna) falls in early January.",
        ],
      },
      {
        heading: "Family visits, history and culture",
        paragraphs: [
          "Many of our Ethiopia enquiries are for visits home and family celebrations. In Addis Ababa, the National Museum (home to the fossil skeleton known as Lucy), Holy Trinity Cathedral and Merkato market are worth time. Further afield, the rock-hewn churches of Lalibela, the castles of Gondar and the Simien Mountains are among the country's best-known sights.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders usually need a visa for Ethiopia. Ethiopia offers an official e-Visa service, and it is wise to apply only through the government website. You may be asked for a yellow fever certificate depending on your route.",
          govUk("Ethiopia", "ethiopia"),
        ],
      },
      {
        heading: "Getting around Ethiopia and airport transfers",
        paragraphs: [
          "Bole International Airport is only around 6 km from central Addis Ababa, so transfers are usually short. Hotel pickups, metered taxis and ride-hailing apps are available.",
          "Ethiopia is a big country with mountainous roads, so domestic flights are by far the quickest way to reach the historic north. The Addis Ababa light rail serves parts of the capital.",
        ],
      },
      {
        heading: "Practical travel tips for Ethiopia",
        paragraphs: ["Before you fly to Addis Ababa:"],
        points: [
          "Addis Ababa is around 2,300 m above sea level: take it easy on your first day.",
          "Ethiopia uses its own calendar and clock, so check dates and times carefully when booking locally.",
          "Carry some birr in cash; cards are mostly accepted in larger hotels.",
          "Plan festival trips (Timkat, Meskel) early, as flights and hotels fill up.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Addis Ababa?",
        a: "A direct flight from London Heathrow to Addis Ababa usually takes around eight hours. We confirm the exact times in your quote.",
      },
      {
        q: "Can you quote domestic flights to Lalibela or Gondar?",
        a: "Yes. We can quote your flights from the UK to Addis Ababa with domestic connections to Lalibela, Gondar, Axum, Bahir Dar and other cities.",
      },
      {
        q: "When is Timkat?",
        a: "Timkat, the Ethiopian Orthodox celebration of Epiphany, is held in January. It is one of the busiest times to travel, so ask for a quote early.",
      },
      {
        q: "Do I need a visa for Ethiopia?",
        a: "British passport holders usually need a visa. Check GOV.UK for the current rules and apply only through Ethiopia's official e-Visa service.",
      },
    ],
  },

  // ---------------------------------------------------------------- Uganda
  uganda: {
    description:
      "Flights from the UK to Entebbe for Kampala and the rest of Uganda. Seasons, gorilla trekking, entry tips and transfers, with a free quote from our UK team.",
    sections: [
      {
        heading: "Flights from the UK to Uganda",
        paragraphs: [
          "Entebbe International Airport (EBB), on the shores of Lake Victoria, is Uganda's international airport and the gateway to Kampala. Uganda Airlines relaunched direct flights between London Gatwick and Entebbe in 2025, taking around eight and a half to nine hours, and many travellers also connect through an African or Middle Eastern hub. Direct services run on selected days, so we check the schedule for your dates.",
          "We compare direct and connecting options for your dates, including from Manchester, Birmingham and other UK airports.",
        ],
      },
      {
        heading: "Best time to travel to Uganda",
        paragraphs: [
          "Uganda sits on the equator, so temperatures are pleasant all year. The drier months, usually June to August and December to February, are the most popular for gorilla trekking and safaris, as forest trails are less muddy. The rains usually fall around March to May and September to November.",
          "Christmas and the UK summer holidays are the busiest times for family visits, so we recommend booking early for these dates.",
        ],
      },
      {
        heading: "Family visits, wildlife and the Nile",
        paragraphs: [
          "Between family visits in Kampala, the city has the Uganda Museum, the Kasubi Tombs and the busy Owino market. Uganda is best known for mountain gorilla trekking in Bwindi Impenetrable National Park and chimpanzee tracking in Kibale Forest. Murchison Falls National Park, where the Nile forces its way through a narrow gorge, and the Nile at Jinja are also popular.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders usually need a visa for Uganda, available through the official e-Visa service. Uganda may ask arriving travellers for a yellow fever vaccination certificate, so check health requirements early.",
          govUk("Uganda", "uganda"),
        ],
      },
      {
        heading: "Getting around Uganda and airport transfers",
        paragraphs: [
          "Entebbe airport is around 40 km from Kampala. The Entebbe Expressway has made the journey quicker, but allow extra time at busy hours. Pre-arranged transfers and ride-hailing apps are the easiest options.",
          "Distances to the national parks are long, so many visitors use a driver-guide or a tour operator. Light-aircraft flights from Entebbe serve some parks, including Bwindi and Murchison Falls.",
        ],
      },
      {
        heading: "Practical travel tips for Uganda",
        paragraphs: ["Before you fly to Entebbe:"],
        points: [
          "Gorilla trekking permits are limited and usually need booking well in advance.",
          "Uganda uses UK-style three-pin plugs.",
          "Mobile money is common; carry some Ugandan shillings for local purchases.",
          "Ask a travel clinic about malaria protection before you travel.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which airport do I fly to for Kampala?",
        a: "Kampala is served by Entebbe International Airport (EBB), around 40 km from the city.",
      },
      {
        q: "Are there direct flights from the UK to Uganda?",
        a: "Yes, direct flights between London Gatwick and Entebbe restarted in 2025 and run on selected days. There are also many one-stop options. Tell us your dates and we will check what is available.",
      },
      {
        q: "When is the best time for gorilla trekking?",
        a: "The drier months, usually June to August and December to February, are the most popular. Permits are limited, so plan your permits and flights together.",
      },
      {
        q: "Do I need a yellow fever certificate for Uganda?",
        a: "You may be asked for one on arrival. Check the latest advice on TravelHealthPro and GOV.UK before you travel.",
      },
    ],
  },

  // ---------------------------------------------------------------- Tanzania
  tanzania: {
    description:
      "Flights from the UK to Dar es Salaam, with onward options for Kilimanjaro, Zanzibar and safaris. Seasons, entry tips and a free quote from our London team.",
    sections: [
      {
        heading: "Flights from the UK to Tanzania",
        paragraphs: [
          "Julius Nyerere International Airport (DAR) in Dar es Salaam is Tanzania's largest airport. Flights from the UK usually connect once, through an African, European or Middle Eastern hub, with total journey times often between 12 and 16 hours depending on the connection.",
          "If you are heading for a safari, a Kilimanjaro climb or a beach stay on Zanzibar, it can make sense to fly into Kilimanjaro or Zanzibar instead. Tell us your plans and we will compare the routes.",
        ],
      },
      {
        heading: "Best time to travel to Tanzania",
        paragraphs: [
          "The long dry season, usually June to October, is the most popular time for safaris and Kilimanjaro climbs. January and February are also good, and the Serengeti's wildebeest calving season usually takes place around then. The long rains generally fall from March to May, with shorter rains in November and December.",
          "Dar es Salaam and Zanzibar are hot and humid all year, with sea breezes on the coast.",
        ],
      },
      {
        heading: "Family visits, safaris and Zanzibar",
        paragraphs: [
          "Many travellers combine a family visit in Dar es Salaam with time elsewhere in Tanzania. The Serengeti, Ngorongoro Crater and Tarangire are world-famous for wildlife, Mount Kilimanjaro is Africa's highest peak, and Zanzibar offers Stone Town's winding streets and the beaches of Nungwi and Paje. Ferries run from Dar es Salaam to Zanzibar in around two hours.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders usually need a visa for Tanzania, available through the official e-Visa service. Zanzibar has its own arrival rules, including mandatory travel insurance bought from the Zanzibar Insurance Corporation, and a yellow fever certificate may be needed depending on your route.",
          govUk("Tanzania", "tanzania"),
        ],
      },
      {
        heading: "Getting around Tanzania and airport transfers",
        paragraphs: [
          "Julius Nyerere International Airport is around 12 km from central Dar es Salaam; traffic can make the journey slow, so pre-book a transfer. The city's rapid bus (BRT) network is useful for getting around the centre.",
          "Domestic flights connect Dar es Salaam with Kilimanjaro, Arusha, Zanzibar and the safari circuit. The newer standard-gauge railway also links Dar es Salaam with Morogoro and Dodoma.",
        ],
      },
      {
        heading: "Practical travel tips for Tanzania",
        paragraphs: ["Before you fly to Dar es Salaam:"],
        points: [
          "Carry some Tanzanian shillings; US dollars are also widely used for tourism services.",
          "Plugs are usually the UK-style three-pin type, though round-pin sockets also appear.",
          "Dress modestly in Stone Town and other conservative areas.",
          "Ask a travel clinic about malaria protection before you travel.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are there direct flights from the UK to Tanzania?",
        a: "Flights from the UK to Dar es Salaam usually connect once through a hub. We compare the connections for your dates and confirm journey times in your quote.",
      },
      {
        q: "Can I fly to Kilimanjaro or Zanzibar instead of Dar es Salaam?",
        a: "Yes. Depending on your plans, flying into Kilimanjaro or Zanzibar can save time. Tell us where you are going and we will quote the best route.",
      },
      {
        q: "When is the best time for a safari in Tanzania?",
        a: "The dry season from around June to October is the most popular. January and February are also good, especially for the Serengeti calving season.",
      },
      {
        q: "Do I need travel insurance for Zanzibar?",
        a: "Yes. Zanzibar requires visitors to buy its own mandatory insurance from the Zanzibar Insurance Corporation; other policies are not accepted for entry. You still need your normal travel insurance. Check GOV.UK for the latest rules.",
      },
    ],
  },

  // ---------------------------------------------------------------- Zimbabwe
  zimbabwe: {
    description:
      "Flights from the UK to Harare, with onward options for Victoria Falls and Bulawayo. Seasons, entry tips and getting around, plus a free quote from our UK team.",
    sections: [
      {
        heading: "Flights from the UK to Zimbabwe",
        paragraphs: [
          "Robert Gabriel Mugabe International Airport (HRE) in Harare is Zimbabwe's main international airport. Flights from the UK usually connect once, often through another African hub or the Middle East, and the total journey commonly takes 13 to 17 hours.",
          "For Victoria Falls, you can often fly directly into Victoria Falls Airport (VFA) with a connection, rather than travelling overland from Harare. Bulawayo is also reachable by domestic flight.",
        ],
      },
      {
        heading: "Best time to travel to Zimbabwe",
        paragraphs: [
          "The dry season, usually May to October, is the best time for game viewing in Hwange and Mana Pools, with cool mornings in June and July. The rains generally arrive around November and last until March.",
          "Victoria Falls is at its fullest from roughly March to May, when the spray can hide the view; from September to November the flow is lower but the rock face is clearer. Christmas and the UK summer holidays are busy times for family visits.",
        ],
      },
      {
        heading: "Family visits, Victoria Falls and wildlife",
        paragraphs: [
          "Many of our Zimbabwe travellers are visiting family in Harare or Bulawayo. Beyond the cities, Victoria Falls is one of the natural wonders of the world, Hwange National Park is the country's largest reserve, and Mana Pools on the Zambezi is known for walking and canoe safaris. Great Zimbabwe, the medieval stone city near Masvingo, gave the country its name.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders usually need a visa for Zimbabwe, available through the official e-Visa service or on arrival at some entry points. If you plan to visit Zambia too, ask about the KAZA UniVisa, which can cover both countries.",
          govUk("Zimbabwe", "zimbabwe"),
        ],
      },
      {
        heading: "Getting around Zimbabwe and airport transfers",
        paragraphs: [
          "Harare's airport is around 15 km from the city centre; arrange a pickup with family, your hotel or a reputable transfer company. Taxis are available at the airport, but agree the fare first.",
          "Domestic flights link Harare with Bulawayo and Victoria Falls. Long-distance roads are generally passable, but driving after dark is best avoided.",
        ],
      },
      {
        heading: "Practical travel tips for Zimbabwe",
        paragraphs: ["Before you fly to Harare:"],
        points: [
          "US dollars are widely used alongside the local Zimbabwe Gold (ZiG); bring small notes.",
          "Plugs are usually the UK-style three-pin type, with some round-pin sockets.",
          "Power cuts can happen, so a portable charger is useful.",
          "Ask a travel clinic about malaria protection, especially for Victoria Falls and the Zambezi valley.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are there direct flights from the UK to Harare?",
        a: "Flights from the UK to Harare usually connect once. We compare the connections for your dates and confirm the journey times in your quote.",
      },
      {
        q: "Can I fly straight to Victoria Falls?",
        a: "Yes, Victoria Falls Airport (VFA) has regional connections, so you can usually avoid the long drive from Harare. Tell us your plans and we will quote the route.",
      },
      {
        q: "When is the best time to see Victoria Falls?",
        a: "The falls are fullest from around March to May. From September to November the flow is lower, but the views of the gorge are clearer.",
      },
      {
        q: "Which currency should I take to Zimbabwe?",
        a: "US dollars are widely accepted alongside the Zimbabwe Gold (ZiG). Small notes are handy, as change can be limited.",
      },
    ],
  },

  // ---------------------------------------------------------------- Egypt
  egypt: {
    description:
      "Flights from the UK to Cairo for the pyramids, the Nile and family visits. Seasons, entry tips and getting around Egypt, with a free quote from our London team.",
    sections: [
      {
        heading: "Flights from the UK to Egypt",
        paragraphs: [
          "Cairo International Airport (CAI) is Egypt's main gateway. Direct flights from London Heathrow usually take around five hours, and connecting options are available from other UK airports.",
          "Egypt is also popular for Red Sea holidays in Sharm El Sheikh and Hurghada, and for Nile cruises from Luxor and Aswan. We can quote flights to Cairo with domestic connections, or suggest the best airport for your trip.",
        ],
      },
      {
        heading: "Best time to travel to Egypt",
        paragraphs: [
          "October to April is generally the most comfortable time to visit Cairo and the Nile Valley, with warm days and cooler evenings. Summers, from June to August, are very hot, especially in Luxor and Aswan, though the Red Sea coast is popular all year.",
          "During Ramadan, opening hours and the pace of daily life change, and Eid holidays are busy for travel within Egypt. UK school holidays, especially October half-term and Easter, are busy for flights.",
        ],
      },
      {
        heading: "Family visits, history and the Red Sea",
        paragraphs: [
          "In and around Cairo, the Pyramids of Giza and the Sphinx, the Grand Egyptian Museum and Islamic Cairo's mosques and Khan el-Khalili bazaar are essential visits. Further south, Luxor's Valley of the Kings and Karnak Temple, Aswan and Abu Simbel reward a longer stay, and the Red Sea resorts are known for snorkelling and diving.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders usually need a visa for Egypt, which may be available as an e-Visa in advance or on arrival, and there are special arrangements for some Red Sea resorts. Rules change, so check before you travel and apply only through official channels.",
          govUk("Egypt", "egypt"),
        ],
      },
      {
        heading: "Getting around Egypt and airport transfers",
        paragraphs: [
          "Cairo International Airport is around 20 km from the city centre; traffic is heavy, so allow plenty of time. Pre-booked transfers and ride-hailing apps are the simplest options. The Cairo Metro is useful for getting around the city.",
          "Domestic flights connect Cairo with Luxor, Aswan, Hurghada and Sharm El Sheikh, and sleeper trains run between Cairo, Luxor and Aswan.",
        ],
      },
      {
        heading: "Practical travel tips for Egypt",
        paragraphs: ["Before you fly to Cairo:"],
        points: [
          "Carry Egyptian pounds in small notes for tips and taxis.",
          "Egypt uses two-pin European plugs (types C and F), so pack an adaptor.",
          "Dress modestly when visiting mosques and in traditional areas.",
          "Drink bottled water and stay hydrated, particularly in summer.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Cairo?",
        a: "A direct flight from London Heathrow to Cairo usually takes around five hours. We confirm the exact times in your quote.",
      },
      {
        q: "Can you quote flights to Luxor, Aswan or the Red Sea?",
        a: "Yes. We can quote flights to Cairo with domestic connections, or look at routes to Red Sea airports such as Hurghada and Sharm El Sheikh.",
      },
      {
        q: "When is the best time to visit Egypt?",
        a: "October to April is usually the most comfortable time for sightseeing, as summers are very hot in Cairo and the Nile Valley.",
      },
      {
        q: "Do I need a visa for Egypt?",
        a: "British passport holders usually need a visa, which may be available as an e-Visa or on arrival. Check GOV.UK for the current rules before you travel.",
      },
    ],
  },

  // ---------------------------------------------------------------- Morocco
  morocco: {
    description:
      "Flights from the UK to Casablanca and across Morocco. When to visit, entry tips and ideas from Marrakech to the Atlas, with a free quote from our UK team.",
    sections: [
      {
        heading: "Flights from the UK to Morocco",
        paragraphs: [
          "Casablanca's Mohammed V International Airport (CMN) is Morocco's largest airport and a hub for flights across Africa. Direct flights between London and Casablanca usually take around three and a half hours.",
          "Many travellers also fly to Marrakech, Agadir, Fes or Tangier. Tell us where you are going in Morocco and we will compare the airports and routes that suit your trip.",
        ],
      },
      {
        heading: "Best time to travel to Morocco",
        paragraphs: [
          "Spring (March to May) and autumn (September to November) are the most comfortable seasons for cities such as Marrakech and Fes. Summers are very hot inland, while the Atlantic coast around Casablanca, Rabat and Essaouira stays milder. Winters are mild on the coast but cold in the Atlas Mountains, which can have snow.",
          "During Ramadan, some restaurants and attractions keep shorter hours, and Eid holidays are busy for travel within Morocco.",
        ],
      },
      {
        heading: "Family visits, cities and the Atlas Mountains",
        paragraphs: [
          "In Casablanca, the Hassan II Mosque, one of the largest in the world, stands right on the Atlantic. Rabat, the capital, is an hour away by train. Further afield, Marrakech's medina and Jemaa el-Fnaa square, the ancient city of Fes, the blue town of Chefchaouen and the Atlas Mountains and Sahara dunes beyond them make Morocco easy to combine into one trip.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders can usually visit Morocco for tourism without a visa for a limited period, but your passport must be valid for your stay. If you are a dual national, check which passport to travel on.",
          govUk("Morocco", "morocco"),
        ],
      },
      {
        heading: "Getting around Morocco and airport transfers",
        paragraphs: [
          "A train links Mohammed V International Airport with central Casablanca, and taxis and transfers are also available. Morocco's rail network connects Casablanca with Rabat, Marrakech and Fes, and the Al Boraq high-speed line runs north to Tangier.",
          "Grand taxis and coach companies cover routes the trains do not reach, and domestic flights save time on longer journeys, for example to the south.",
        ],
      },
      {
        heading: "Practical travel tips for Morocco",
        paragraphs: ["Before you fly to Casablanca:"],
        points: [
          "The dirham is a closed currency: you usually change money on arrival in Morocco.",
          "Morocco uses two-pin European plugs (types C and E), so pack an adaptor.",
          "Dress modestly in medinas and religious sites.",
          "Agree taxi fares in advance or check that the meter is running.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Casablanca?",
        a: "A direct flight between London and Casablanca usually takes around three and a half hours. We confirm the exact times in your quote.",
      },
      {
        q: "Can you quote flights to Marrakech or Fes?",
        a: "Yes. We can quote flights to Casablanca, Marrakech, Fes, Agadir, Tangier and other Moroccan airports from the UK.",
      },
      {
        q: "When is the best time to visit Morocco?",
        a: "Spring and autumn are usually the most comfortable for sightseeing. Summers are very hot inland, and winters are cold in the mountains.",
      },
      {
        q: "Do British citizens need a visa for Morocco?",
        a: "British passport holders can usually visit for tourism without a visa for a limited period. Check GOV.UK for the current rules before you travel.",
      },
    ],
  },

  // ---------------------------------------------------------------- UAE
  "united-arab-emirates": {
    description:
      "Flights from the UK to Dubai for winter sun, family visits and stopovers. When to go, entry tips and getting around, with a free quote from our UK team.",
    sections: [
      {
        heading: "Flights from the UK to the United Arab Emirates",
        paragraphs: [
          "Dubai International Airport (DXB) is one of the world's busiest international hubs. Direct flights from London usually take around seven hours, and non-stop flights are also offered from several UK regional airports, including Manchester, Birmingham and Glasgow.",
          "Dubai is also a popular stopover on longer journeys, and we can build a stopover into your quote. We also quote flights to Abu Dhabi on request.",
        ],
      },
      {
        heading: "Best time to travel to the UAE",
        paragraphs: [
          "November to March is the most popular time to visit, with warm, sunny days ideal for the beach. From June to September, temperatures regularly exceed 40°C, so outdoor sightseeing is best kept to early mornings and evenings.",
          "UK half-terms, Christmas, New Year and Easter are the busiest times for flights to Dubai. During Ramadan, life slows down in the daytime, and eating and drinking in public during fasting hours should be avoided.",
        ],
      },
      {
        heading: "Family visits, holidays and things to do",
        paragraphs: [
          "Dubai has something for every age: the Burj Khalifa observation decks, Dubai Mall and its aquarium, the old souks and abra boats along Dubai Creek, desert safaris and beaches at Jumeirah. Theme parks and water parks make it a favourite for families, and Abu Dhabi's Sheikh Zayed Grand Mosque and Louvre Abu Dhabi are an easy day trip.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders can usually get a visit visa on arrival in the UAE, but your passport must meet the validity rules. Some medicines that are legal in the UK are controlled in the UAE, so check before you pack.",
          govUk("the United Arab Emirates", "united-arab-emirates"),
        ],
      },
      {
        heading: "Getting around the UAE and airport transfers",
        paragraphs: [
          "Dubai International Airport is close to the city, and the Dubai Metro Red Line runs from Terminals 1 and 3 into the centre. Taxis and ride-hailing apps are plentiful and good value.",
          "Buses and taxis connect Dubai with Abu Dhabi and the other emirates, and car hire is easy if you are comfortable driving on busy multi-lane roads.",
        ],
      },
      {
        heading: "Practical travel tips for the UAE",
        paragraphs: ["Before you fly to Dubai:"],
        points: [
          "The UAE uses UK-style three-pin plugs.",
          "Cards are accepted almost everywhere; carry a little cash in dirhams for the souks.",
          "Dress modestly in malls, mosques and traditional areas.",
          "Check that any prescription medicines are permitted before you travel.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Dubai?",
        a: "A direct flight from London to Dubai usually takes around seven hours. We confirm the exact times in your quote.",
      },
      {
        q: "Can I fly to Dubai from Manchester or Birmingham?",
        a: "Yes, non-stop flights to Dubai are usually available from several UK regional airports, including Manchester and Birmingham. Tell us your nearest airport and we will check.",
      },
      {
        q: "When is the best time to visit Dubai?",
        a: "November to March is the most comfortable time, with warm, sunny days. Summers are extremely hot.",
      },
      {
        q: "Can I add a stopover in Dubai?",
        a: "Yes. Dubai is a popular stopover on longer journeys. Ask us and we will include it in your quote.",
      },
    ],
  },

  // ---------------------------------------------------------------- Pakistan
  pakistan: {
    description:
      "Flights from the UK to Islamabad and Lahore for Eid, weddings and family visits. Seasons, entry tips and travel in Pakistan, plus a free quote.",
    sections: [
      {
        heading: "Flights from the UK to Pakistan",
        paragraphs: [
          "Islamabad International Airport (ISB) and Lahore's Allama Iqbal International Airport (LHE) are the main airports we quote for Pakistan. Direct flights between the UK and Pakistan resumed in late 2025, with services to Manchester and, since spring 2026, London Heathrow. Direct flights run on selected days only, so many travellers still connect once, often in the Gulf.",
          "We compare routes from London, Manchester, Birmingham, Leeds Bradford and other UK airports, and can also quote Karachi, Peshawar, Sialkot and other Pakistani cities.",
        ],
      },
      {
        heading: "Best time to travel to Pakistan",
        paragraphs: [
          "For Islamabad, Lahore and the plains, October to March is usually the most comfortable time, with cool, dry days. Summers are very hot, and the monsoon usually brings heavy rain from July to September. The northern mountain areas are best visited from late spring to early autumn.",
          "Eid al-Fitr, Eid al-Adha, the winter wedding season and the UK school holidays are the busiest times for flights to Pakistan, so we recommend asking for a quote as early as possible.",
        ],
      },
      {
        heading: "Family visits, weddings and things to do",
        paragraphs: [
          "Most of our Pakistan travellers are going home for weddings, Eid and family time. In Lahore, the Badshahi Mosque, Lahore Fort and the food streets of the old city are unmissable, and the flag-lowering ceremony at the Wagah border is a famous spectacle. Islamabad has the Faisal Mosque, the Margalla Hills and nearby Murree, while the northern valleys of Hunza and Swat are spectacular in summer.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders usually need a visa for Pakistan, available through the official online visa service. British-Pakistani dual nationals may be able to travel with a NICOP or POC card; check which documents apply to you before you book.",
          govUk("Pakistan", "pakistan"),
        ],
      },
      {
        heading: "Getting around Pakistan and airport transfers",
        paragraphs: [
          "Islamabad International Airport is around 30 km from the city, and Lahore's airport is closer to the centre. Arranging pickups with family is common; ride-hailing apps also operate in the main cities.",
          "The M-2 motorway links Islamabad and Lahore in around four to five hours, and domestic flights and trains connect the major cities.",
        ],
      },
      {
        heading: "Practical travel tips for Pakistan",
        paragraphs: ["Before you fly to Islamabad or Lahore:"],
        points: [
          "Taking wedding gifts or clothes? Check the baggage allowance in your quote before you pack.",
          "Pakistan mainly uses two-pin round plugs (types C and D), so pack an adaptor.",
          "Carry some rupees in cash for markets and small shops.",
          "Book Eid and December travel early, as these dates fill up quickly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are there direct flights from the UK to Pakistan?",
        a: "Yes. Direct flights to Pakistan restarted in late 2025 from Manchester and in 2026 from London Heathrow, on selected days. Many journeys still connect once, and we check both for your dates.",
      },
      {
        q: "Can you quote flights from Manchester or Birmingham to Islamabad?",
        a: "Yes. We quote flights to Islamabad and Lahore from London and from regional UK airports such as Manchester, Birmingham and Leeds Bradford.",
      },
      {
        q: "When should I book flights for Eid?",
        a: "As early as you can. Eid, December and the UK summer holidays are the busiest periods for flights to Pakistan.",
      },
      {
        q: "Do I need a visa for Pakistan?",
        a: "British passport holders usually need a visa, while dual nationals may travel with a NICOP or POC. Check GOV.UK and the official Pakistani visa service for your situation.",
      },
    ],
  },

  // ---------------------------------------------------------------- India
  india: {
    description:
      "Flights from the UK to Delhi and Mumbai for family visits, Diwali and holidays. Seasons, entry tips and travel within India, plus a free quote.",
    sections: [
      {
        heading: "Flights from the UK to India",
        paragraphs: [
          "Delhi's Indira Gandhi International Airport (DEL) and Mumbai's Chhatrapati Shivaji Maharaj International Airport (BOM) are India's busiest gateways. Direct flights usually leave from London Heathrow and take around nine hours; from Manchester, Birmingham and other UK airports, most journeys connect once.",
          "We can also quote flights to Amritsar, Ahmedabad, Hyderabad, Bengaluru, Chennai, Kochi, Goa and other Indian cities, either direct where available or with a connection.",
        ],
      },
      {
        heading: "Best time to travel to India",
        paragraphs: [
          "October to March is generally the best time to visit northern India, including Delhi, Agra and Rajasthan, with warm days and cool nights. April to June is very hot, and the south-west monsoon usually brings heavy rain to Mumbai and much of the country from June to September.",
          "Diwali (usually October or November), Christmas and the UK summer holidays are the busiest times for flights from the UK, as many families travel home to celebrate. Holi in spring and the winter wedding season are also popular.",
        ],
      },
      {
        heading: "Family visits, festivals and holidays",
        paragraphs: [
          "Delhi offers the Red Fort, Qutub Minar, Humayun's Tomb and the markets of Chandni Chowk, and the Taj Mahal in Agra is an easy day trip. Mumbai has the Gateway of India, Marine Drive and Bollywood. Beyond the cities, the palaces of Rajasthan, Goa's beaches and Kerala's backwaters are favourite holiday additions to a family visit.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders usually need a visa for India; many visitors use the official e-Visa service. If you hold an Overseas Citizen of India (OCI) card, check that your passport details are up to date.",
          govUk("India", "india"),
        ],
      },
      {
        heading: "Getting around India and airport transfers",
        paragraphs: [
          "In Delhi, the Airport Express metro line runs from the airport to the city centre, and prepaid taxis and ride-hailing apps are available. Mumbai's airport is in the north of the city; road traffic can be heavy, so allow extra time.",
          "India's domestic flight network is extensive, and trains such as the Vande Bharat and Rajdhani services link major cities. We can add domestic flights to your quote.",
        ],
      },
      {
        heading: "Practical travel tips for India",
        paragraphs: ["Before you fly to Delhi or Mumbai:"],
        points: [
          "Plan Diwali and December trips early: these are peak travel times.",
          "India uses several plug types (C, D and M), so pack a universal adaptor.",
          "UPI mobile payments are common; carry some rupees for small purchases.",
          "Drink bottled or filtered water and ask a travel clinic about vaccinations.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Delhi?",
        a: "A direct flight from London Heathrow to Delhi usually takes around nine hours. Mumbai is similar. We confirm the exact times in your quote.",
      },
      {
        q: "Can you quote flights to other cities in India?",
        a: "Yes. As well as Delhi and Mumbai, we quote flights to cities such as Amritsar, Ahmedabad, Hyderabad, Bengaluru, Chennai, Kochi and Goa.",
      },
      {
        q: "When should I book flights for Diwali?",
        a: "As early as possible. Diwali, Christmas and the summer holidays are the busiest times to fly from the UK to India.",
      },
      {
        q: "Do I need a visa for India?",
        a: "British passport holders usually need a visa, and many use India's official e-Visa service. OCI card holders have different arrangements. Check GOV.UK before you travel.",
      },
    ],
  },

  // ---------------------------------------------------------------- United States
  "united-states": {
    description:
      "Flights from the UK to New York and across the USA for city breaks and family visits. Seasons, ESTA tips and getting around, plus a free quote.",
    sections: [
      {
        heading: "Flights from the UK to the United States",
        paragraphs: [
          "New York's John F. Kennedy International Airport (JFK) is one of the busiest routes from the UK, with direct flights from London usually taking around eight hours westbound and around seven hours on the way back. From airports outside London, many journeys connect once; ask us about non-stop options from your nearest airport.",
          "We quote flights to cities right across the USA, including Washington, Boston, Chicago, Orlando, Atlanta, Houston, Los Angeles and San Francisco, either direct or with a connection.",
        ],
      },
      {
        heading: "Best time to visit New York and the USA",
        paragraphs: [
          "Spring (April to June) and autumn (September to November) are the most comfortable seasons for a New York city break. Summers are hot and humid, while winters are cold and can bring snow, along with festive lights, ice skating and holiday shopping in December.",
          "Thanksgiving in late November, Christmas, New Year and the UK school holidays are busy times to fly.",
        ],
      },
      {
        heading: "City breaks, family visits and things to do",
        paragraphs: [
          "In New York, walk the High Line and Central Park, see the city from the Empire State Building or the Top of the Rock, cross the Brooklyn Bridge and catch a Broadway show. The Statue of Liberty, the 9/11 Memorial and the city's museums make even a short break full. Visiting family elsewhere in the USA? We can quote multi-city routes too.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "Most British citizens visiting the USA for a short trip use the Visa Waiver Program, which requires an approved ESTA before you travel. Apply only through the official US government website, and allow time for it to be processed. Some travellers need a full visa instead.",
          govUk("the USA", "usa"),
        ],
      },
      {
        heading: "Getting around and airport transfers",
        paragraphs: [
          "From JFK, the AirTrain connects to the subway and the Long Island Rail Road for Manhattan, and yellow taxis and ride-hailing apps are available at every terminal. Newark and LaGuardia also serve New York.",
          "Domestic flights are the quickest way to cover long distances in the USA, and Amtrak trains link cities along the East Coast, including Boston, New York, Philadelphia and Washington.",
        ],
      },
      {
        heading: "Practical travel tips for the USA",
        paragraphs: ["Before you fly to New York:"],
        points: [
          "Tipping is expected: around 18 to 20 per cent in restaurants is usual.",
          "The USA uses two-pin flat plugs (types A and B) and 120 V power, so pack an adaptor.",
          "Medical care is expensive, so make sure your travel insurance covers it.",
          "Sales tax is usually added at the till, not included in shelf prices.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to New York?",
        a: "A direct flight from London to New York usually takes around eight hours, and around seven hours on the return. We confirm the exact times in your quote.",
      },
      {
        q: "Do I need an ESTA to visit the USA?",
        a: "Most British citizens travelling for a short visit need an approved ESTA under the Visa Waiver Program. Apply only through the official US government website and check GOV.UK for the latest rules.",
      },
      {
        q: "Can you quote flights to other US cities?",
        a: "Yes. We quote flights from the UK to cities across the USA, as well as multi-city trips and open-jaw routes.",
      },
      {
        q: "When is the best time for a New York city break?",
        a: "Spring and autumn are the most comfortable. December is popular for festive shopping and lights, so book early for those dates.",
      },
    ],
  },

  // ---------------------------------------------------------------- Canada
  canada: {
    description:
      "Flights from the UK to Toronto and across Canada for family visits, study and holidays. Seasons, eTA tips and getting around, plus a free quote.",
    sections: [
      {
        heading: "Flights from the UK to Canada",
        paragraphs: [
          "Toronto Pearson International Airport (YYZ) is Canada's busiest airport. Direct flights from London Heathrow usually take around eight hours, and from other UK airports we compare non-stop and one-stop options for your dates.",
          "For Vancouver, Calgary, Montreal, Ottawa, Halifax and other Canadian cities, we compare direct flights and connections, including onward flights from Toronto.",
        ],
      },
      {
        heading: "Best time to travel to Canada",
        paragraphs: [
          "Summer (June to August) is warm in Toronto and the most popular time for family visits and trips to Niagara Falls. Autumn brings famous colours from late September to October. Winters are long and cold, with snow from roughly December to March, so pack proper winter clothing.",
          "Christmas, the UK summer holidays and the start of the academic year in late August and September are busy times to fly, especially for students.",
        ],
      },
      {
        heading: "Family visits, study and things to do",
        paragraphs: [
          "Many of our Canada travellers are visiting family or flying out to study. In Toronto, the CN Tower, the Distillery District, Kensington Market and the Toronto Islands are all worth seeing, and Niagara Falls is around 90 minutes away by road. Further afield, Canada's Rocky Mountains, Montreal's old town and Vancouver's coastline make memorable add-ons.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British citizens flying to Canada for a short visit usually need an Electronic Travel Authorization (eTA), applied for online before you travel through the official Government of Canada website. Students and workers need the right permit for their purpose.",
          govUk("Canada", "canada"),
        ],
      },
      {
        heading: "Getting around Canada and airport transfers",
        paragraphs: [
          "The UP Express train runs from Toronto Pearson to Union Station in downtown Toronto in around 25 minutes, and taxis, limousines and ride-hailing apps are available at both terminals.",
          "Canada is huge, so domestic flights are the usual way to travel between regions. VIA Rail trains link Toronto with Ottawa and Montreal.",
        ],
      },
      {
        heading: "Practical travel tips for Canada",
        paragraphs: ["Before you fly to Toronto:"],
        points: [
          "Canada uses two-pin flat plugs (types A and B), so pack an adaptor.",
          "Tipping of around 15 to 20 per cent is normal in restaurants.",
          "Sales tax is added at the till in most provinces.",
          "In winter, pack warm layers, a waterproof coat and good boots.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Toronto?",
        a: "A direct flight from London Heathrow to Toronto usually takes around eight hours. We confirm the exact times in your quote.",
      },
      {
        q: "Do I need an eTA to fly to Canada?",
        a: "British citizens flying to Canada for a short visit usually need an Electronic Travel Authorization. Apply through the official Government of Canada website and check GOV.UK before you travel.",
      },
      {
        q: "Can you quote flights for students going to Canada?",
        a: "Yes. Tell us your university city and start date, and we will quote flights for the start of term. Make sure your study permit is in place before you fly.",
      },
      {
        q: "Can you quote flights to Vancouver or Montreal?",
        a: "Yes. We quote flights from the UK to cities across Canada, direct where available or with a connection.",
      },
    ],
  },

  // ---------------------------------------------------------------- Thailand
  thailand: {
    description:
      "Flights from the UK to Bangkok, with onward options to Phuket, Krabi and Chiang Mai. Monsoon seasons, entry tips and island travel, plus a free quote.",
    sections: [
      {
        heading: "Flights from the UK to Thailand",
        paragraphs: [
          "Bangkok's Suvarnabhumi Airport (BKK) is Thailand's main international gateway. Direct flights from London Heathrow usually take around 11 and a half to 12 hours, and one-stop options are available from London and other UK airports.",
          "From Bangkok, short domestic flights reach Phuket, Krabi, Koh Samui and Chiang Mai, and we can quote your whole journey together, including an open-jaw return.",
        ],
      },
      {
        heading: "Best time to travel to Thailand",
        paragraphs: [
          "The cool, dry season from around November to February is the most popular time to visit Bangkok, the north and the Andaman coast. March to May is hot. The south-west monsoon usually brings rain to Phuket and Krabi from around May to October, while the Gulf islands, such as Koh Samui, typically see most of their rain from October to December.",
          "Christmas, New Year and Songkran, the Thai New Year water festival in April, are busy times to travel.",
        ],
      },
      {
        heading: "Holidays, islands and things to do",
        paragraphs: [
          "In Bangkok, explore the Grand Palace, Wat Pho and Wat Arun, take a boat along the Chao Phraya River and try the street food in Chinatown. Phuket and Krabi are gateways to the Andaman Sea islands, including Phi Phi and Railay, while Chiang Mai in the north is known for its old-city temples, night markets and mountain scenery.",
        ],
      },
      {
        heading: "Passports and entry requirements",
        paragraphs: [
          "British passport holders can usually visit Thailand for tourism without a visa for a limited stay, but the allowance has changed several times, most recently in 2026. Thailand also uses an online Digital Arrival Card (TDAC) that travellers complete before arrival.",
          govUk("Thailand", "thailand"),
        ],
      },
      {
        heading: "Getting around Thailand and airport transfers",
        paragraphs: [
          "The Airport Rail Link runs from Suvarnabhumi into central Bangkok, connecting with the BTS Skytrain and MRT metro. Public taxis and ride-hailing apps are also available.",
          "Domestic flights are the quickest way to the islands and the north, while overnight sleeper trains run between Bangkok and Chiang Mai. Ferries and speedboats connect the islands.",
        ],
      },
      {
        heading: "Practical travel tips for Thailand",
        paragraphs: ["Before you fly to Bangkok:"],
        points: [
          "Cover your shoulders and knees when visiting temples and the Grand Palace.",
          "Thailand uses several plug types, so a universal adaptor is useful.",
          "Check the weather pattern for the coast you plan to visit, as the two coasts have different rainy seasons.",
          "Make sure your travel insurance covers activities such as diving or riding scooters.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the flight from London to Bangkok?",
        a: "A direct flight from London Heathrow to Bangkok usually takes around 11 and a half to 12 hours. We confirm the exact times in your quote.",
      },
      {
        q: "Can you quote flights to Phuket, Krabi or Chiang Mai?",
        a: "Yes. We quote flights from the UK to Bangkok with domestic connections, or one-stop routes straight to Phuket and other cities.",
      },
      {
        q: "When is the rainy season in Thailand?",
        a: "Phuket and Krabi usually have rain from around May to October, while Koh Samui and the Gulf islands are wettest from around October to December. November to February is generally the driest time overall.",
      },
      {
        q: "Do I need a visa for Thailand?",
        a: "British passport holders can usually visit for tourism without a visa for a limited stay, but the allowance changed again in 2026. Check GOV.UK for the current length of stay before you travel.",
      },
    ],
  },
};
