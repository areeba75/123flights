import { Plane } from "lucide-react";
import { cn } from "@/lib/utils";

/** Dashed flight path with a loop and a plane, used beside section headings. Decorative only. */
export function FlightPath({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute hidden h-28 w-72 lg:block", className)}>
      <svg viewBox="0 0 288 112" fill="none" className="size-full text-primary/45">
        <path
          d="M4 106 C 40 104, 70 96, 60 74 C 50 52, 18 62, 30 80 C 44 100, 120 96, 170 76 C 210 60, 240 40, 262 20"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
      </svg>
      <Plane className="absolute -right-3 -top-3 size-10 fill-primary text-primary" />
    </div>
  );
}

/** Hand-drawn underline under a highlighted heading word. Parent must be `relative inline-block`. */
export function Swoosh({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 12" preserveAspectRatio="none" className={cn("absolute -bottom-3 left-[8%] h-3 w-[84%]", className)}>
      <path d="M3 10 Q 60 0 117 9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
