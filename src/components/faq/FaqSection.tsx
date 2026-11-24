import { ChevronDown } from "lucide-react";

export type Faq = { q: string; a: string };

/**
 * Compact FAQ section: heading column + native <details> accordion. Sharing one `name` makes it
 * exclusive (one answer open at a time) in current browsers, with built-in keyboard support
 * (Tab, Enter/Space) and no JavaScript. Answers fade in via `.faq-answer` (globals.css).
 * Add FAQPage JSON-LD on the page only when it is indexable and the questions match.
 */
export default function FaqSection({
  id,
  eyebrow,
  title,
  faqs,
  group,
  aside,
  asideAfterOnMobile = false,
  className = "bg-mist py-12 sm:py-16",
}: {
  id: string;
  eyebrow: string;
  title: string;
  faqs: Faq[];
  /** Accordion group name (one open at a time within the group). */
  group: string;
  /** Optional content under the heading (e.g. a phone link). */
  aside?: React.ReactNode;
  /** Below lg, show the aside AFTER the accordion (questions first, then the call to action). */
  asideAfterOnMobile?: boolean;
  /** Background + vertical padding (replaces the default, so a page can join it to the next section). */
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={className}>
      <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-14">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
            {eyebrow}
          </p>
          <h2 id={id} className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
            {title}
          </h2>
          {asideAfterOnMobile ? <div className="hidden lg:block">{aside}</div> : aside}
        </div>

        <div className="divide-y divide-line self-start rounded-3xl bg-white px-5 shadow-sm ring-1 ring-line sm:px-6">
          {faqs.map((f, i) => (
            <details key={f.q} name={group} open={i === 0} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-navy transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-primary transition-[transform,background-color] duration-300 group-open:rotate-180 group-open:bg-primary group-open:text-white motion-reduce:transition-none"
                >
                  <ChevronDown className="size-4" />
                </span>
              </summary>
              <p className="faq-answer pb-5 pr-10 text-sm leading-6 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        {asideAfterOnMobile && <div className="-mt-2 lg:hidden">{aside}</div>}
      </div>
    </section>
  );
}
