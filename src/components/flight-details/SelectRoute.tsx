"use client";

import { prefillEnquiry, type EnquiryPrefill } from "@/lib/enquiry-prefill";

export default function SelectRoute({ prefill, children, className }: {
  prefill: EnquiryPrefill;
  children: React.ReactNode;
  className: string;
}) {
  return (
    <button type="button" className={className} onClick={() => prefillEnquiry(prefill, "flight-quote")}>
      {children}
    </button>
  );
}
