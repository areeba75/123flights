/**
 * Fill fields of the on-page flight EnquiryForm from elsewhere on the page (e.g. airline route cards).
 * EnquiryForm listens for this event and sets ONLY the given fields; everything the customer typed
 * stays. One flight EnquiryForm per page is assumed. Client-side only; nothing goes in the URL.
 */

export const ENQUIRY_PREFILL_EVENT = "enquiry-prefill";

export type EnquiryPrefill = {
  from?: string;
  to?: string;
  route?: {
    airline: string;
    offerId?: string;
    cabin?: import("./enquiry").EnquiryInput["cabin"];
    trip?: "return" | "one-way";
  };
};

export function prefillEnquiry(prefill: EnquiryPrefill, scrollTargetId?: string) {
  window.dispatchEvent(new CustomEvent<EnquiryPrefill>(ENQUIRY_PREFILL_EVENT, { detail: prefill }));
  if (!scrollTargetId) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}
