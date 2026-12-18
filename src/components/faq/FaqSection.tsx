import { cn } from "@/lib/utils";
import FaqPanel, { type Faq } from "./FaqPanel";

export type { Faq };

export default function FaqSection({
  id,
  eyebrow,
  title,
  intro,
  faqs,
  group,
  aside,
  sectionId,
  className = "bg-white py-16 sm:pb-24",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  faqs: Faq[];
  group: string;
  aside?: React.ReactNode;
  sectionId?: string;
  className?: string;
}) {
  return (
    <section id={sectionId} aria-labelledby={id} className={cn("scroll-mt-20", className)}>
      <div className="container-site">
        <FaqPanel id={id} eyebrow={eyebrow} title={title} intro={intro} faqs={faqs} group={group} headerExtra={aside} />
      </div>
    </section>
  );
}
