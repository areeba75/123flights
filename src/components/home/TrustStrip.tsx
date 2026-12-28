import Image from "next/image";
import { Award, Headset, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export default function TrustStrip() {
  const accredited = (name: string) => siteConfig.accreditations.find((a) => a.name === name);
  const atol = accredited("ATOL");
  const iata = accredited("IATA");

  const points: { icon?: LucideIcon; logo?: { src: string; width: number; height: number }; title: string; body: string }[] = [
    ...(atol ? [{ logo: atol.logo, title: atol.label, body: `${atol.number ?? "ATOL"}. We confirm what protection applies to your booking.` }] : []),
    ...(iata ? [{ logo: iata.logo, title: iata.label, body: "Flights with major international airlines." }] : []),
    { icon: Award, title: "UK Travel Experts", body: "Specialist advice and great-value fares." },
    { icon: Headset, title: "Personal Service", body: "Real people, here to help." },
  ];

  return (
    <section aria-label="Why book with 123Flights" className="border-b border-line bg-white">
      <ul className={cn("container-site mt-4 grid grid-cols-2 gap-x-4 gap-y-5 py-7 sm:mt-6 sm:gap-x-6 sm:py-8 lg:mt-8", points.length === 4 && "lg:grid-cols-4", points.length === 3 && "lg:grid-cols-3")}>
        {points.map(({ icon: Icon, logo, title, body }, i) => (
          <li key={title} className={cn("flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3", i > 0 && "lg:border-l lg:border-line lg:pl-6")}>
            {logo ? (
              <Image {...logo} alt="" className="size-16 shrink-0 object-contain sm:size-20" />
            ) : Icon && (
              <Icon aria-hidden strokeWidth={1.6} className="size-16 shrink-0 p-3 text-primary sm:size-12 sm:p-1" />
            )}
            <span>
              <span className="block text-sm font-bold text-navy sm:text-base">{title}</span>
              <span className="mt-0.5 block text-xs leading-5 text-muted sm:text-sm">{body}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
