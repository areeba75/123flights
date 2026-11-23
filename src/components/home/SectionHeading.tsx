import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

/**
 * The ONE section header used across the site (design system):
 * eyebrow (small caps + short rule) → H2 in the display face → optional intro → optional action.
 * The action sits beside the heading on desktop and below it on mobile. Every section needs a CTA.
 * Keep headings plain: no underline swooshes or doodles (the photography carries the emotion).
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  action,
  className,
  tone = "light",
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("mb-8 flex flex-col gap-5 sm:mb-10 md:flex-row md:items-end md:justify-between md:gap-10", className)}>
      <div className="max-w-2xl">
        <p className={cn("flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em]", dark ? "text-accent" : "text-primary")}>
          <span aria-hidden className={cn("h-0.5 w-6 rounded-full", dark ? "bg-green" : "bg-gradient-to-r from-primary to-green")} />
          {eyebrow}
        </p>
        <h2 id={id} className={cn("mt-3 text-balance font-display text-3xl leading-tight sm:text-4xl lg:text-5xl", dark ? "text-white" : "text-navy")}>
          {title}
        </h2>
        {intro && <p className={cn("mt-4 max-w-xl text-base leading-7", dark ? "text-white/80" : "text-muted")}>{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

/** Standard CTA button. `solid` for the main action, `outline` for secondary. Same shape everywhere. */
export function SectionCta({
  href,
  children,
  variant = "solid",
  tone = "light",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-bold transition-[color,background-color,border-color,box-shadow,transform] duration-200",
        variant === "solid" && "bg-primary text-white shadow-md shadow-primary/25 hover:-translate-y-0.5 hover:bg-primary-strong hover:shadow-lg motion-reduce:hover:translate-y-0",
        variant === "outline" &&
          (tone === "dark"
            ? "border-2 border-accent text-accent hover:bg-white/10"
            : "border-2 border-primary bg-white text-primary hover:bg-accent-soft"),
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
