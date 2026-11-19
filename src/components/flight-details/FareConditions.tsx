import { Ban, Check, ChevronDown, CircleHelp, PoundSterling } from "lucide-react";
import type { FareRule, Offer } from "@/data/offers";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Status is always icon + words, never colour alone (WCAG 1.4.1). */
const badge = {
  included: { label: "Included", icon: Check, cls: "bg-emerald-50 text-emerald-800" },
  charge: { label: "Additional charge", icon: PoundSterling, cls: "bg-amber-50 text-amber-900" },
  "not-included": { label: "Not included", icon: Ban, cls: "bg-slate-100 text-slate-700" },
  confirm: { label: "Subject to confirmation", icon: CircleHelp, cls: "bg-mist text-muted" },
} as const;

function Row({ title, rule }: { title: string; rule?: FareRule }) {
  const b = badge[rule?.status ?? "confirm"];
  const Icon = b.icon;
  return (
    <li className="grid gap-2 py-4 sm:grid-cols-[11rem_1fr] sm:items-start sm:gap-6">
      <p className="font-semibold text-navy">{title}</p>
      <div>
        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", b.cls)}>
          <Icon aria-hidden className="size-3.5" /> {b.label}
        </span>
        <p className="mt-1.5 text-sm text-muted">{rule?.detail ?? "We'll confirm this with your quotation."}</p>
      </div>
    </li>
  );
}

/**
 * Refunds, changes, seats, meals and checked bags. Statuses come only from the fare's data;
 * anything missing shows "Subject to confirmation". Never claims a fare is refundable or flexible
 * without data.
 */
export default function FareConditions({ offer }: { offer: Offer }) {
  const c = offer.conditions;
  const checked = offer.baggageDetail?.checked;
  const checkedRule: FareRule | undefined =
    checked?.pieces != null
      ? checked.pieces > 0
        ? { status: "included", detail: checked.weightKg != null ? `${checked.pieces} × ${checked.weightKg} kg per person` : `${checked.pieces} bag${checked.pieces > 1 ? "s" : ""} per person; weight confirmed with your quote` }
        : { status: "not-included" }
      : offer.baggage
        ? { status: "included", detail: `${offer.baggage} per person, as listed on this fare` }
        : undefined;

  return (
    <section aria-labelledby="conditions-title" className="rounded-3xl border border-line bg-white p-5 sm:p-7">
      <h2 id="conditions-title" className="font-display text-2xl text-navy">Fare conditions</h2>
      <ul className="mt-2 divide-y divide-line">
        <Row title="Refunds and cancellation" rule={c?.refund} />
        <Row title="Date changes" rule={c?.changes} />
        <Row title="Seat selection" rule={c?.seatSelection} />
        <Row title="Meals" rule={c?.meals} />
        <Row title="Checked baggage" rule={checkedRule} />
        {c?.ticketingDeadline && (
          <li className="grid gap-2 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <p className="font-semibold text-navy">Ticketing deadline</p>
            <p className="text-sm text-navy">{formatDate(c.ticketingDeadline)}</p>
          </li>
        )}
      </ul>

      {c?.fullText ? (
        <details className="group mt-2 rounded-2xl bg-mist">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
            Full fare conditions
            <ChevronDown aria-hidden className="size-5 transition-transform group-open:rotate-180" />
          </summary>
          <p className="px-4 pb-4 text-sm leading-6 text-muted">{c.fullText}</p>
        </details>
      ) : (
        <p className="mt-2 rounded-2xl bg-mist px-4 py-3 text-sm text-muted">The full fare rules are sent with your quotation.</p>
      )}
    </section>
  );
}
