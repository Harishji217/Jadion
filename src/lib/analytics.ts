export type LeadMethod = "inquiry_form" | "whatsapp_cta";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Pushes a GA4/GTM-compatible lead generation event to window.dataLayer.
 */
export function trackGenerateLead(method: LeadMethod): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "generate_lead",
    method,
  });
}
