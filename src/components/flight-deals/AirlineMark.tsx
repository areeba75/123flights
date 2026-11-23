import Image from "next/image";
import type { AirlineLogo } from "@/data/airlines";
import { cn } from "@/lib/utils";

/**
 * Airline identity plate. Shows the client-supplied logo when we have one; otherwise a neutral
 * typographic plate with the IATA code (never a recreated logo). Decorative: the airline's name is
 * always printed next to it, so the image has alt="".
 */
export default function AirlineMark({
  logo,
  iata,
  size = "md",
  className,
}: {
  logo?: AirlineLogo;
  iata: string;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-line",
        size === "md" ? "h-14 w-32 px-3" : "h-11 w-20 px-2",
        className,
      )}
    >
      {logo ? (
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          sizes={size === "md" ? "6.5rem" : "4rem"}
          className={cn("h-auto max-w-full object-contain", size === "md" ? "max-h-9" : "max-h-7")}
        />
      ) : (
        <span className={cn("font-display tracking-wider text-primary-strong", size === "md" ? "text-2xl" : "text-lg")}>{iata}</span>
      )}
    </span>
  );
}
