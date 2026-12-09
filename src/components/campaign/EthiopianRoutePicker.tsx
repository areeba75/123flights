"use client";

import { useId, useState } from "react";
import { MapPin } from "lucide-react";
import AfricaQuoteButton from "@/components/africa/AfricaQuoteButton";
import { airportLabel, type Airport } from "@/data/airports";
import { cn } from "@/lib/utils";

const departureName = (airport: Airport) =>
  airport.city === airport.name ? airport.city : `${airport.city} ${airport.name}`;

export default function EthiopianRoutePicker({
  origins,
  destinations,
  formId,
}: {
  origins: Airport[];
  destinations: Airport[];
  formId: string;
}) {
  const [from, setFrom] = useState(origins[0]);
  const [to, setTo] = useState(destinations[0]);
  const destinationId = useId();

  return (
    <div className="min-w-0 bg-white p-5 sm:p-8">
      <div className="grid gap-5">
        <div>
          <p className="mb-2 text-sm font-bold text-navy">Flying from</p>
          <div role="group" aria-label="Flying from" className="flex flex-wrap gap-2">
            {origins.map((airport) => (
              <button
                key={airport.code}
                type="button"
                aria-pressed={airport.code === from.code}
                onClick={() => setFrom(airport)}
                className={cn(
                  "min-h-11 rounded-full border px-3 text-sm font-semibold transition-colors",
                  airport.code === from.code ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-primary",
                )}
              >
                {departureName(airport)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor={destinationId} className="mb-2 block text-sm font-bold text-navy">Flying to</label>
          <select
            id={destinationId}
            value={to.code}
            onChange={(event) => {
              const destination = destinations.find(({ code }) => code === event.target.value);
              if (destination) setTo(destination);
            }}
            className="min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-navy"
          >
            {destinations.map((airport) => <option key={airport.code} value={airport.code}>{airport.city}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-mist p-4">
        <p aria-live="polite" className="flex items-start gap-1.5 text-sm font-semibold text-navy">
          <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
          {departureName(from)} to {to.city}
        </p>
        <p className="mt-1 pl-5 text-sm text-muted">We’ll check Ethiopian Airlines options for your dates.</p>
      </div>
      <AfricaQuoteButton
        to={airportLabel(to)}
        from={airportLabel(from)}
        formId={formId}
        label="Request a personalised quote"
        srLabel={`${departureName(from)} to ${to.city}`}
        variant="solid"
        className="mt-5 w-full whitespace-normal py-2 text-center"
      />
    </div>
  );
}
