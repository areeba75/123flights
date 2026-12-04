import { Award, Globe2, Headset, ShieldCheck, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Trust strip directly under the hero enquiry card (4 Dec 2026, client). Factual statements only
 * (CLAUDE.md rule 4): the ATOL and IATA items render only while that scheme is listed in
 * `siteConfig.accreditations` (supplied and verified by the lead); the ATOL line names the licence and
 * says "eligible" bookings, since not every product sold is ATOL-protected.
 */
export default function TrustStrip() {
  const accredited = (name: string) => siteConfig.accreditations.find((a) => a.name === name);
  const atol = accredited("ATOL");

  const points: { icon: LucideIcon; title: string; body: string }[] = [
    ...(atol ? [{ icon: ShieldCheck, title: "ATOL Protected", body: `${atol.number ?? "ATOL"}: protection on eligible bookings.` }] : []),
    ...(accredited("IATA") ? [{ icon: Globe2, title: "IATA Affiliated", body: "Book with a trusted travel partner." }] : []),
    { icon: Award, title: "UK Travel Experts", body: "Specialist advice and great-value fares." },
    { icon: Headset, title: "Personal Service", body: "Real people, here to help." },
  ];

  return (
    <section aria-label="Why book with 123Flights" className="border-b border-line bg-white">
      <ul className={cn("container-site mt-4 grid grid-cols-2 gap-x-4 gap-y-5 py-7 sm:mt-6 sm:gap-x-6 sm:py-8 lg:mt-8", points.length === 4 && "lg:grid-cols-4", points.length === 3 && "lg:grid-cols-3")}>
        {points.map(({ icon: Icon, title, body }, i) => (
          <li key={title} className={cn("flex items-start gap-3", i > 0 && "lg:border-l lg:border-line lg:pl-6")}>
            <Icon aria-hidden strokeWidth={1.6} className="mt-0.5 size-8 shrink-0 text-primary sm:size-9" />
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
