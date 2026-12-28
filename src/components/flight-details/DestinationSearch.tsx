import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { airportLabel, type Airport } from "@/data/airports";

export default function DestinationSearch({ airports }: { airports: Airport[] }) {
  return (
    <div id="flight-quote" className="scroll-mt-24">
      <EnquiryForm
        destinationPage
        tone="light"
        defaultValues={{ to: airportLabel(airports[0]) }}
        destinationAirports={airports}
        className="shadow-xl"
      />
    </div>
  );
}
