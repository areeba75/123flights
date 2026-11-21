/**
 * Cross-section hand-off into the /holidays enquiry form (client-side only).
 * Any section (destination gallery, style selector, future holiday pages) calls planHoliday();
 * HolidayEnquiryForm listens for the event, sets ONLY the given fields (everything else the customer
 * typed is kept), and the page scrolls to the form. No URLs or query strings: nothing is navigated.
 */

export const HOLIDAY_PREFILL_EVENT = "holiday-prefill";
export const HOLIDAY_FORM_ID = "holiday-form";

export type HolidayPrefill = { destination?: string; holidayStyle?: string };

export function planHoliday(prefill: HolidayPrefill) {
  window.dispatchEvent(new CustomEvent<HolidayPrefill>(HOLIDAY_PREFILL_EVENT, { detail: prefill }));
  scrollToForm();
}

function scrollToForm() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(HOLIDAY_FORM_ID)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

/**
 * Scroll to the holiday form WITHOUT changing any values (e.g. "Plan my holiday" buttons further down
 * the page), then move keyboard focus to the first field of the step the customer is on.
 */
export function scrollToHolidayForm() {
  scrollToForm();
  document
    .getElementById(HOLIDAY_FORM_ID)
    ?.querySelector<HTMLElement>("fieldset:not([hidden]) input, fieldset:not([hidden]) select")
    ?.focus({ preventScroll: true });
}
