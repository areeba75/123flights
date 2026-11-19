import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Section heading with an optional CTA (`action`), shown beside the heading on desktop and below it
 * on mobile. Every section should have a CTA (client requirement) — use `action` or `SectionCta`.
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
  intro?: string;
  action?: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Reveal className={cn("mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        <p className={cn("mb-2 text-sm font-semibold", tone === "dark" ? "text-accent" : "text-primary")}>{eyebrow}</p>
        <h2 id={id} className="text-balance font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {intro && (
          <p className={cn("mt-3 text-base leading-7", tone === "dark" ? "text-white/80" : "text-muted")}>{intro}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

/** Standard section CTA button. `variant="solid"` for the main action, `"outline"` for secondary. */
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
        "group inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-bold transition-colors",
        variant === "solid" && "bg-primary text-white hover:bg-primary-strong",
        variant === "outline" &&
          (tone === "dark"
            ? "border border-white/40 text-white hover:border-white hover:bg-white/10"
            : "border border-navy/25 text-navy hover:border-navy hover:bg-mist"),
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
