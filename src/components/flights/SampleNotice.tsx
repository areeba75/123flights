import { FlaskConical } from "lucide-react";
import { OFFERS_ARE_SAMPLE } from "@/data/offers";

/** Visible while offers are dummy data, so sample prices can never ship unnoticed. */
export default function SampleNotice() {
  if (!OFFERS_ARE_SAMPLE) return null;
  return (
    <p role="note" className="flex items-start gap-3 rounded-xl border border-dashed border-navy/30 bg-accent-soft px-4 py-3 text-sm font-medium">
      <FlaskConical size={18} aria-hidden className="mt-0.5 shrink-0" />
      Sample fares for design and testing only. These are not real prices.
    </p>
  );
}
