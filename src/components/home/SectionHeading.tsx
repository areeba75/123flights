import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

export default function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  className,
  tone = "light",
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Reveal className={cn("mb-8 max-w-2xl sm:mb-10", className)}>
      <p className={cn("mb-2 text-sm font-semibold", tone === "dark" ? "text-sky" : "text-sky-strong")}>{eyebrow}</p>
      <h2 id={id} className="font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-3 text-base leading-7", tone === "dark" ? "text-white/80" : "text-muted")}>{intro}</p>
      )}
    </Reveal>
  );
}
