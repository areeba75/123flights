import SectionHeading from "@/components/home/SectionHeading";

const jump = [
  { href: "#itinerary-title", label: "Itinerary" },
  { href: "#baggage-title", label: "Baggage" },
  { href: "#conditions-title", label: "Fare conditions" },
];

/**
 * Fare details area: one heading and jump links for the itinerary, baggage and fare-condition
 * cards (passed as children, unchanged). Plain anchor links: no client JavaScript.
 */
export default function FareDetails({ children, verified = true }: { children: React.ReactNode; verified?: boolean }) {
  return (
    <section aria-labelledby="fare-details-title">
      <SectionHeading
        id="fare-details-title"
        eyebrow="Fare details"
        title={verified ? "What this fare includes" : "What we confirm with your quote"}
        intro={
          verified
            ? "Times, baggage and conditions as seen on this fare. Anything not listed is confirmed with your quote."
            : "Times, baggage and fare conditions depend on your dates and the fare available. We confirm them all in your quote."
        }
        className="mb-5 sm:mb-6"
      />
      <nav aria-label="Fare details" className="mb-5 flex flex-wrap gap-2">
        {jump.map((j) => (
          <a
            key={j.href}
            href={j.href}
            className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary"
          >
            {j.label}
          </a>
        ))}
      </nav>
      <div className="grid gap-5 [&_h2]:scroll-mt-28 [&>section]:shadow-sm">{children}</div>
    </section>
  );
}
