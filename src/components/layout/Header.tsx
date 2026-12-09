import Link from "next/link";
import { mainNav, routes } from "@/config/site";
import { getAirlineMenu } from "@/data/airline-guides";
import { getFlightMenu } from "@/lib/flight-menu";
import { CountryFlag } from "@/components/destinations/CountryCard";
import { holidayPath } from "@/data/countries";
import { countriesByRegion } from "@/lib/destinations";
import DestinationsMenu, { type DestinationMenuGroup } from "./DestinationsMenu";
import AirlinesMenu from "./AirlinesMenu";
import FlightsMenu from "./FlightsMenu";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import NavLink from "./NavLink";
import TopBar from "./TopBar";

export default async function Header() {
  // Live fares by region for the "Flights" menu (cached; never links to an expired fare). 
  const flightMenu = await getFlightMenu();
  // All airline guides, grouped for the "Airlines" menu (static data).
  const airlineMenu = getAirlineMenu();
  // Every country page for the "Holidays & Destinations" menu: Africa (our focus) first, then the rest.
  // Flags render here on the server, so the flag library never reaches the client bundle.
  const byRegion = countriesByRegion();
  const destinationMenu: DestinationMenuGroup[] = [
    { id: "africa", label: "Africa", note: "Our speciality", items: byRegion.filter((g) => g.region === "Africa").flatMap((g) => g.items) },
    { id: "worldwide", label: "Worldwide", note: "We quote every country", items: byRegion.filter((g) => g.region !== "Africa").flatMap((g) => g.items) },
  ]
    .filter((g) => g.items.length > 0)
    .map((g) => ({
      ...g,
      items: g.items.map((c) => ({ slug: c.slug, name: c.name, line: c.tagline, href: holidayPath(c), flag: <CountryFlag iso={c.iso} className="size-full" /> })),
    }));

  return (
    <>
    {/* Navy utility bar: scrolls away; the white header below stays sticky. */}
    <TopBar />
    <header className="sticky top-0 z-40 border-b border-line bg-white text-navy">
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-green/40" />
      <div className="flex h-16 container-site items-center justify-between gap-3 xl:gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {mainNav.map((item) =>
              item.href === routes.flights && flightMenu.length ? (
                <FlightsMenu key={item.href} groups={flightMenu} label={item.label} />
              ) : item.href === "/holidays" && destinationMenu.length ? (
                <DestinationsMenu key={item.href} groups={destinationMenu} label={item.label} />
              ) : item.href === routes.deals ? (
                <AirlinesMenu key={item.href} groups={airlineMenu} label={item.label} />
              ) : (
                <li key={item.href}>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Phone number now lives in the top bar (TopBar.tsx); not repeated here. */}
          <Link
            href={routes.quote}
            className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-primary px-5 text-sm font-semibold text-white shadow-md shadow-primary/25 transition-[background-color,box-shadow,transform] hover:-translate-y-0.5 hover:bg-primary-strong hover:shadow-lg motion-reduce:hover:translate-y-0 sm:inline-flex"
          >
            Get a flight quote
          </Link>
          <MobileNav flightMenu={flightMenu} airlineMenu={airlineMenu} destinationMenu={destinationMenu} />
        </div>
      </div>
    </header>
    </>
  );
}
 