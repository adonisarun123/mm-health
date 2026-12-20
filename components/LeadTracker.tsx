"use client";
import { useEffect } from "react";

/**
 * Records the GA4 "generate_lead" conversion from the thank-you page, once per reference,
 * so a refresh or a back-button return does not count the same enquiry twice.
 * Sends purpose and form source only, never personal data.
 */
export function LeadTracker({ reference, kind, from }: { reference: string; kind: string; from: string }) {
  useEffect(() => {
    const key = `mm-lead-${reference}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      /* storage blocked: still record once for this page view */
    }
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", { form_purpose: kind, form_source: from });
  }, [reference, kind, from]);
  return null;
}
