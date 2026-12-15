import { cn } from "@/lib/utils";
import FaqPanel, { type Faq } from "./FaqPanel";

export type { Faq };

/**
 * Full-width FAQ section around the shared FaqPanel (the one FAQ design, src/components/faq/FaqPanel.tsx).
 * - aside "header" (default): small extras (a call line, a CTA row) sit under the panel's intro.
 * - aside "side": a card (e.g. AirlineFaqHelp) beside the panel on desktop, AFTER the questions on phones.
 * Without a side card the panel is centred at a comfortable reading width.
 * Add FAQPage JSON-LD on the page only when it is indexable and the questions match.
 */
export default function FaqSection({
  id,
  eyebrow,
  title,
  intro,
  faqs,
  group,
  aside,
  asidePlacement = "header",
  sectionId,
  editorial = false,
  openFirst = true,
  className = "bg-mist py-12 sm:py-16",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  faqs: Faq[];
  /** Accordion group name (one open at a time within the group). */
  group: string;
  aside?: React.ReactNode;
  asidePlacement?: "header" | "side";
  /** Optional id on the <section> (anchor target, e.g. "faqs"). */
  sectionId?: string;
  editorial?: boolean;
  openFirst?: boolean;
  /** Background + vertical padding (replaces the default, so a page can join it to the next section). */
  className?: string;
}) {
  const side = aside && asidePlacement === "side";
  const panel = (
    <FaqPanel id={id} eyebrow={eyebrow} title={title} intro={intro} faqs={faqs} group={group} headerExtra={side ? undefined : aside} editorial={editorial} openFirst={openFirst} />
  );
  return (
    <section id={sectionId} aria-labelledby={id} className={cn("scroll-mt-20", className)}>
      {side ? (
        <div className="container-site grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
          {panel}
          {/* Stretches to the panel's height; the card fills it (FaqHelpCard), so no blank column is left. */}
          <div>{aside}</div>
        </div>
      ) : (
        <div className="container-site">
          <div className={editorial ? undefined : "mx-auto max-w-4xl"}>{panel}</div>
        </div>
      )}
    </section>
  );
}
