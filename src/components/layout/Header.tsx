import Link from "next/link";
import { Phone } from "lucide-react";
import { mainNav, routes, siteConfig } from "@/config/site";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 text-navy backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-mist"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${siteConfig.contact.phoneIntl}`}
            aria-label={`${siteConfig.contact.phoneLabel}: ${siteConfig.contact.phone}`}
            className="hidden min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold hover:bg-mist xl:inline-flex"
          >
            <Phone size={16} aria-hidden className="text-sky-strong" />
            {siteConfig.contact.phone}
          </a>
          <Link
            href={routes.quote}
            className="hidden min-h-11 items-center rounded-full bg-sky px-5 text-sm font-semibold text-navy transition-colors hover:bg-sky-strong hover:text-white sm:inline-flex"
          >
            Get a flight quote
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
