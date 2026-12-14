import {
  BadgeCheck,
  BadgePoundSterling,
  CalendarDays,
  ChevronDown,
  Clock,
  FileText,
  HelpCircle,
  Luggage,
  Mail,
  MapPin,
  MousePointerClick,
  Plane,
  PlaneTakeoff,
  Plus,
  Minus,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type Faq = { q: string; a: string; icon?: LucideIcon };

/**
 * Picks an icon from the question's wording, so content files (src/data, airline guides, Sanity later)
 * stay plain { q, a }. First match wins; set `icon` on a Faq to override. Decorative only.
 */
const ICON_RULES: [RegExp, LucideIcon][] = [
  [/confirm|guarantee|protect|atol|safe/i, ShieldCheck],
  [/bag|luggage|baggage|kg\b/i, Luggage],
  [/date|when|season|time of year|flexible/i, CalendarDays],
  [/family|children|child|infant|group|everyone|travellers?\b/i, Users],
  [/quot|email|contact|speak|agent|hear back|reach/i, Mail],
  [/quick|how long|fast|hours?\b/i, Clock],
  [/stop|direct|connect|route|via|nonstop|transit/i, Route],
  [/price|cost|cheap|fare|pay|£|charge|free/i, BadgePoundSterling],
  [/airport|depart|fly from|terminal/i, PlaneTakeoff],
  [/book|online|reserve/i, MousePointerClick],
  [/visa|passport|document|esta|entry/i, FileText],
  [/where|destination|countr|city|fly to/i, MapPin],
  [/cabin|class|seat|wi-?fi|meal|onboard|lounge|a380/i, Sparkles],
  [/airline|loyalty|miles|alliance/i, Plane],
  [/holiday|package|hotel|all-inclusive/i, BadgeCheck],
];
const iconFor = (f: Faq) => f.icon ?? ICON_RULES.find(([re]) => re.test(f.q))?.[1] ?? HelpCircle;

/**
 * The 123Flights FAQ design (client, 25 Nov 2026), used by every FAQ on the site: a white panel with a
 * soft sky header (eyebrow, H2, intro, optional extra), then one rounded row per question with an icon
 * tile and a chevron. The open row is tinted. Native <details> sharing one `name`: one answer open at a
 * time, keyboard-operable (Tab, Enter/Space) with no JavaScript. Answers fade in via `.faq-answer`.
 * FAQPage JSON-LD stays with the page that owns the questions (only on indexable pages).
 */
export default function FaqPanel({
  id,
  eyebrow = "FAQ",
  title,
  intro,
  faqs,
  group,
  headerExtra,
  className,
  compact = false,
  editorial = false,
  openFirst = true,
}: {
  /** id of the H2 (the section's aria-labelledby). */
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  faqs: Faq[];
  /** Accordion group name (one open at a time within the group). */
  group: string;
  /** Optional content under the intro (e.g. a call link or CTA row). */
  headerExtra?: React.ReactNode;
  className?: string;
  compact?: boolean;
  editorial?: boolean;
  openFirst?: boolean;
}) {
  return (
    <div className={cn(editorial ? "grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14" : compact ? "rounded-xl border border-line bg-white" : "relative isolate overflow-hidden rounded-3xl bg-white p-4 shadow-sm ring-1 ring-line sm:p-6 lg:p-8", className)}>
      {compact ? <h2 id={id} className="sr-only">{title}</h2> : <>
      {/* Soft sky wash behind the header. Decorative. */}
      {!editorial && <span aria-hidden className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-accent-soft/80 via-accent-soft/30 to-transparent" />}

      <div className={editorial ? "min-w-0 lg:self-center" : "px-1 sm:px-2"}>
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
          {eyebrow}
          <span aria-hidden className="h-0.5 w-10 rounded-full bg-gradient-to-r from-primary to-green" />
        </p>
        <h2 id={id} className={cn("mt-2 text-balance font-display leading-tight text-navy", editorial ? "mt-3 text-3xl tracking-tight sm:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl")}>
          {title}
        </h2>
        {intro && <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">{intro}</p>}
        {headerExtra}
      </div>
      </>}

      <div className={editorial ? "min-w-0 divide-y divide-line border-y border-line" : compact ? "divide-y divide-line" : "mt-5 grid gap-2.5 sm:mt-6 sm:gap-3"}>
        {faqs.map((f, i) => {
          const Icon = iconFor(f);
          return (
            <details
              key={f.q}
              name={group}
              open={openFirst && !editorial && i === 0}
              className={cn("group transition-colors", editorial ? "open:bg-mist" : cn("open:bg-accent-soft/40", compact ? "first:rounded-t-xl last:rounded-b-xl" : "rounded-2xl border border-line bg-white open:border-primary/30 hover:border-primary/30"))}
            >
              <summary className={cn("flex cursor-pointer list-none items-center gap-3 font-semibold text-navy outline-offset-2 [&::-webkit-details-marker]:hidden", editorial ? "min-h-14 justify-between px-2 py-3 hover:text-primary sm:min-h-16 sm:px-3 sm:text-lg" : cn("px-4 py-2.5", compact ? "min-h-11 rounded-xl text-sm" : "min-h-14 rounded-2xl sm:gap-4"))}>
                {!editorial && <span aria-hidden className={cn("flex shrink-0 items-center justify-center text-primary", compact ? "size-5" : "size-10 rounded-xl bg-accent-soft group-open:bg-white")}>
                  <Icon className="size-5" />
                </span>}
                <span className="min-w-0 flex-1">{f.q}</span>
                {editorial ? (
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-primary group-open:border-primary/30 group-open:bg-white">
                    <Plus className="size-4 group-open:hidden" />
                    <Minus className="hidden size-4 group-open:block" />
                  </span>
                ) : <span
                  aria-hidden
                  className={cn("flex shrink-0 items-center justify-center rounded-full text-primary transition-[transform,background-color] duration-300 group-open:rotate-180 motion-reduce:transition-none", compact ? "size-5" : "size-8 group-open:bg-white")}
                >
                  <ChevronDown className="size-5" />
                </span>}
              </summary>
              {/* Indented to line up with the question text (icon 2.5rem + gap). */}
              <p className={cn("faq-answer pb-4 text-sm leading-6 text-muted", editorial ? "px-2 sm:pl-3 sm:pr-12" : compact ? "pl-12 pr-4" : "pl-16 pr-4 sm:pl-[4.5rem] sm:pr-12")}>{f.a}</p>
            </details>
          );
        })}
      </div>
    </div>
  );
}
