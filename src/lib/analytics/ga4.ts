"use client";

import { getConsentSnapshot, isTrackingAllowed } from "@/lib/consent";

type Gtag = (...args: unknown[]) => void;

// window.gtag exists once MarketingPixels has loaded GA4 (on entry, unless
// the visitor rejected cookies). If they reject mid-visit gtag stays defined,
// so the consent check is explicit.
// `opcion` (optional) = which package/option the visitor picked, set via a
// data-ga-option attribute on the clicked link.
export function trackWhatsAppClick(ubicacion: string, opcion?: string) {
  if (typeof window === "undefined") return;
  if (!isTrackingAllowed(getConsentSnapshot())) return;
  const gtag = (window as typeof window & { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", "clic_whatsapp", opcion ? { ubicacion, opcion } : { ubicacion });
}
