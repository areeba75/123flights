import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * TODO(logo): replace this text wordmark with the supplied logo SVG/PNG.
 * Do not redraw, retype or recolour the real logo.
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="123Flights home"
      className={cn("inline-flex min-h-11 items-center text-xl font-bold tracking-tight", className)}
    >
      123Flights
    </Link>
  );
}
