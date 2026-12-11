"use client";

import { getConsentSnapshot, isTrackingAllowed } from "@/lib/consent";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (...args: unknown[]) => void };
  }
}

/**
 * Fires a standard Meta Pixel event, unless the visitor rejected cookies, once
 * the pixel script is loaded (see MarketingPixels.tsx). Returns false if it
 * couldn't fire (yet). `eventID` lets Meta deduplicate repeats.
 */
export function trackMetaEvent(
  event: string,
  params?: Record<string, string | number>,
  eventID?: string
): boolean {
  if (!isTrackingAllowed(getConsentSnapshot())) return false;
  if (typeof window.fbq !== "function") return false;
  if (eventID) {
    window.fbq("track", event, params, { eventID });
  } else {
    window.fbq("track", event, params);
  }
  return true;
}

/**
 * Lead conversion for Meta Pixel (+ TikTok if loaded). Returns false if the
 * Meta pixel isn't ready yet, so the caller can retry.
 */
export function trackLeadConversion(leadId: string): boolean {
  const fired = trackMetaEvent("Lead", { content_name: "Formulario de cotización" }, `lead_${leadId}`);
  if (fired && typeof window.ttq?.track === "function") {
    window.ttq.track("SubmitForm");
  }
  return fired;
}
