import { Plane } from "lucide-react";

/**
 * Side card for `FaqSection asidePlacement="side"`. It stretches to the height of the question list (FaqSection
 * gives it the full column), so the column never leaves a blank area: intro at the top, actions pinned to the
 * bottom, a soft glow and watermark plane for depth. Dark navy: actions use `bg-primary` + white text, or
 * `border-2 border-accent text-accent` for a secondary action (see CLAUDE.md CTA rules).
 */
export default function FaqHelpCard({
  lead,
  title,
  text,
  facts,
  children,
}: {
  /** Small element above the title (icon or logo plate). */
  lead?: React.ReactNode;
  title: string;
  text: string;
  /** Optional factual chips under the text (e.g. UK airports, islands). Only data we hold. */
  facts?: { label: string; items: string[] };
  /** Action buttons, pinned to the bottom of the card. */
  children: React.ReactNode;
}) {
  return (
    <div className="relative isolate flex h-full min-h-60 flex-col overflow-hidden rounded-2xl bg-navy p-5 text-white sm:p-6">
      <span aria-hidden className="absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-primary/30 blur-3xl" />
      <Plane aria-hidden className="absolute -bottom-6 -right-6 -z-10 size-40 -rotate-12 text-white/[0.06]" />
      {lead && <div className="mb-4">{lead}</div>}
      <p className="font-display text-2xl leading-tight">{title}</p>
      <p className="mt-2 text-sm leading-6 text-white/85">{text}</p>
      {facts && facts.items.length > 0 && (
        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{facts.label}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {facts.items.map((item) => (
              <li key={item} className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-auto flex flex-col gap-3 pt-6">{children}</div>
    </div>
  );
}
