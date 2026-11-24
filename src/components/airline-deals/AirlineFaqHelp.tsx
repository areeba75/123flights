import { Check, Phone } from "lucide-react";
import AirlineMark from "@/components/flight-deals/AirlineMark";
import { siteConfig } from "@/config/site";
import { airlineGuideLogo, type AirlineGuide } from "@/data/airline-guides";
import QuoteScrollButton from "./QuoteScrollButton";

/** "London Heathrow & Manchester", "A, B & C". */
const listAirports = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} & ${names.at(-1)}`);

/**
 * Compact support card under the airline FAQ heading (FaqSection `aside`), so the left column follows
 * on from the questions: reassurance → action. Facts come only from the guide data (UK airports); the
 * rest are statements about our own service. On phones FaqSection shows it after the accordion (asideAfterOnMobile).
 */
export default function AirlineFaqHelp({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const { phone, phoneIntl } = siteConfig.contact;
  const points = [
    `From ${listAirports(airline.ukAirports.map((a) => a.city))}`,
    "Routes and fares checked for your dates",
    "Independent travel-agent support",
  ];

  return (
    <div className="mt-6 rounded-2xl border border-line bg-white p-5 max-lg:mt-0 sm:p-6">
      <div className="flex items-center gap-3">
        <AirlineMark logo={airlineGuideLogo(airline)} iata={airline.iata} size="sm" className="h-12 w-28" />
        <p className="text-sm font-semibold leading-5 text-navy">Still unsure?</p>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">
        Tell us your route and dates and our team can help you explore {airline.shortName} flight options.
      </p>

      <ul className="mt-4 space-y-2 text-sm text-navy">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
            {p}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
        <QuoteScrollButton targetId={formId} className="px-6 text-sm shadow-none">
          Get my {airline.shortName} quote
        </QuoteScrollButton>
        <a
          href={`tel:${phoneIntl}`}
          className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary bg-white px-6 text-sm font-bold text-primary transition-colors hover:bg-accent-soft"
        >
          <Phone aria-hidden className="size-4" /> Speak to an expert
          <span className="sr-only">: call our London team on {phone}</span>
        </a>
      </div>
    </div>
  );
}
