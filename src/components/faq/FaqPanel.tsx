import { Minus, Plus } from "lucide-react";

export type Faq = { q: string; a: string };

/** Shared homepage FAQ layout, with native single-open disclosures. */
export default function FaqPanel({
  id,
  eyebrow = "FAQ",
  title,
  intro,
  faqs,
  group,
  headerExtra,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  faqs: Faq[];
  group: string;
  headerExtra?: React.ReactNode;
}) {
  return (
    <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
      <div className="min-w-0 lg:self-center">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
          {eyebrow}
          <span aria-hidden className="h-0.5 w-10 rounded-full bg-gradient-to-r from-primary to-green" />
        </p>
        <h2 id={id} className="mt-3 text-balance font-display text-3xl leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">{intro}</p>}
        {headerExtra}
      </div>

      <div className="min-w-0 divide-y divide-line border-y border-line">
        {faqs.map((faq) => (
          <details key={faq.q} name={group} className="group transition-colors open:bg-mist">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-2 py-3 font-semibold text-navy outline-offset-2 hover:text-primary sm:min-h-16 sm:px-3 sm:text-lg [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">{faq.q}</span>
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-primary group-open:border-primary/30 group-open:bg-white">
                <Plus className="size-4 group-open:hidden" />
                <Minus className="hidden size-4 group-open:block" />
              </span>
            </summary>
            <p className="faq-answer px-2 pb-4 text-sm leading-6 text-muted sm:pl-3 sm:pr-12">{faq.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
