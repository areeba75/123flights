import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * "Call" + "WhatsApp" pair for quote/ticket cards (client, 16 Dec 2026). Plain links (server component): tel: and
 * wa.me, both using the one number in siteConfig.contact. `topic` ("London to Lagos with Kenya Airways") goes into the
 * prefilled WhatsApp message and the screen-reader text; it never holds personal data. Sits above a card's stretched
 * link (`relative z-10`), so it stays clickable inside fully clickable cards.
 */
export default function CallWhatsApp({ topic, className, variant = "pill", whatsappFirst = false }: { topic: string; className?: string; /** Pill variant: put WhatsApp before Call. */ whatsappFirst?: boolean; /** "text": plain links (homepage fare rows) instead of outlined pills. */ variant?: "pill" | "text" }) {
  const { phoneIntl } = siteConfig.contact;
  const waText = encodeURIComponent(`Hi, I'd like a flight quote: ${topic}.`);
  const text = variant === "text";
  const btn = text
    ? "inline-flex min-h-11 items-center justify-center px-3 text-sm font-bold text-primary underline-offset-4 transition-colors hover:text-primary-strong hover:underline"
    : "inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-primary bg-white px-2 text-sm font-bold text-primary transition-colors hover:bg-accent-soft";
  return (
    <div className={cn("relative z-10", text ? "flex flex-wrap items-center gap-x-1" : "grid grid-cols-2 gap-2", whatsappFirst && "[&>a:first-child]:order-2", className)}>
      <a href={`tel:${phoneIntl}`} className={btn}>
        {!text && <Phone aria-hidden className="size-4 shrink-0" />} Call
        <span className="sr-only"> us about {topic}</span>
      </a>
      <a href={`https://wa.me/${phoneIntl.replace(/\D/g, "")}?text=${waText}`} target="_blank" rel="noopener noreferrer" className={btn}>
        {!text && <MessageCircle aria-hidden className="size-4 shrink-0" />} WhatsApp
        <span className="sr-only"> about {topic} (opens in a new tab)</span>
      </a>
    </div>
  );
}
