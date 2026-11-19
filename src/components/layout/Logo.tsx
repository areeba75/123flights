import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
// Trimmed copy of public/images/logo.png (the original has a 1080×1350 transparent canvas with the
// logo small in the middle). Made with sharp's trim — cropped only, never redrawn or recoloured.
// If the logo file is replaced, regenerate this trimmed copy (see CLAUDE.md).
import logo from "../../../public/images/logo-trimmed.png";

/**
 * Supplied logo (transparent PNG). Never redraw, retype or recolour it.
 * - "header": on the white header.
 * - "footer": the navy "FLIGHTS" text would vanish on the navy footer, so it sits on a white card.
 * TODO: ask the designer for a reversed (white) version for dark backgrounds; then the card can go.
 */
export default function Logo({ variant = "header", className }: { variant?: "header" | "footer"; className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        // Rounded so the keyboard focus ring is a soft pill, not a hard box around the logo.
        "inline-flex shrink-0 items-center rounded-xl focus-visible:outline-offset-4",
        variant === "footer" && "rounded-xl bg-white px-4 py-3",
        className,
      )}
    >
      <Image
        src={logo}
        alt="123Flights – Travel Made Easy. Home"
        // Static import gives intrinsic width/height (no layout shift). Small and above the fold: load eagerly.
        loading="eager"
        sizes="13rem"
        className={variant === "footer" ? "h-auto w-48" : "h-11 w-auto sm:h-12"}
      />
    </Link>
  );
}
