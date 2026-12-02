import FaqPanel from "@/components/faq/FaqPanel";

/**
 * Questions about THIS page's fare. Answers describe the real process: indicative fares, a person
 * checks and quotes, nothing is booked until the customer approves. No FAQPage JSON-LD here: the
 * page is noindex and the homepage owns the site's FAQ schema (docs/SEO.md §4).
 */
const faqs = [
  {
    q: "Is this fare confirmed?",
    a: "No. It's an indicative fare our team saw on the date shown. Prices and seats change daily, so we check availability and the exact price for your dates before anything is booked.",
  },
  {
    q: "Can I change my travel dates?",
    a: "Yes. Before you book, just tell us the dates you'd like and we'll quote for them. After booking, changes depend on the fare rules, which we explain with your quotation.",
  },
  {
    q: "Does the fare include baggage?",
    a: "The baggage section shows the allowance listed on this fare. Anything marked 'to be confirmed' is checked and confirmed in your quotation.",
  },
  {
    q: "Can I request a flight for my family?",
    a: "Yes. Add the number of adults, children and infants when you request this flight and we'll quote for everyone travelling.",
  },
  {
    q: "How do I receive my quotation?",
    a: "A travel agent emails or calls you with your options. You decide whether to go ahead; nothing is booked until you approve.",
  },
  {
    q: "Can I request flights with fewer stopovers?",
    a: "Yes. Mention it under special requirements when you request this flight, and we'll look for direct or shorter connections.",
  },
];

export default function FlightFaqs() {
  return (
    <section aria-labelledby="flight-faqs-title">
      <FaqPanel
        id="flight-faqs-title"
        title="Questions about this fare"
        intro="Quick answers to common questions about this flight price, booking and travel options."
        faqs={faqs}
        group="flight-faqs"
      />
    </section>
  );
}
