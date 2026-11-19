import { Backpack, BriefcaseBusiness, Luggage } from "lucide-react";
import type { Allowance, Offer } from "@/data/offers";

const TBC = "Allowance to be confirmed with your quotation.";

function describe(a?: Allowance) {
  if (!a) return undefined;
  const main = [a.pieces != null ? `${a.pieces} ×` : undefined, a.weightKg != null ? `${a.weightKg} kg` : a.pieces != null ? "item" : undefined]
    .filter(Boolean)
    .join(" ");
  return { main: main || undefined, dimensions: a.dimensions, note: a.note };
}

/**
 * Personal item, cabin bag and checked bags, from the fare's own data only. The legacy `baggage`
 * text (e.g. "2 × 23 kg") is the checked allowance listed on the fare, so it is used for checked bags
 * when no breakdown exists. Never filled from generic airline policy.
 */
export default function Baggage({ offer }: { offer: Offer }) {
  const d = offer.baggageDetail;
  const items = [
    { icon: Backpack, title: "Personal item", info: describe(d?.personal) },
    { icon: BriefcaseBusiness, title: "Cabin bag", info: describe(d?.cabin) },
    { icon: Luggage, title: "Checked baggage", info: describe(d?.checked) ?? (offer.baggage ? { main: offer.baggage, dimensions: undefined, note: "As listed on this fare" } : undefined) },
  ];

  return (
    <section aria-labelledby="baggage-title" className="rounded-3xl border border-line bg-white p-5 sm:p-7">
      <h2 id="baggage-title" className="font-display text-2xl text-navy">Baggage allowance</h2>
      <p className="mt-1 text-sm text-muted">Per person.</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {items.map(({ icon: Icon, title, info }) => (
          <li key={title} className="rounded-2xl border border-line p-4">
            <span aria-hidden className="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-primary">
              <Icon className="size-5" />
            </span>
            <h3 className="mt-3 text-sm font-semibold text-muted">{title}</h3>
            {info?.main ? (
              <>
                <p className="mt-0.5 font-display text-xl tabular-nums text-navy">{info.main}</p>
                {info.dimensions && <p className="mt-1 text-sm tabular-nums text-muted">Up to {info.dimensions}</p>}
                {info.note && <p className="mt-1 text-sm text-muted">{info.note}</p>}
              </>
            ) : info?.note ? (
              <p className="mt-0.5 text-sm text-navy">{info.note}</p>
            ) : (
              <p className="mt-0.5 text-sm text-navy">{TBC}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
