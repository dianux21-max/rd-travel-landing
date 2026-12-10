"use client";

import { trackLeadConversion } from "@/lib/analytics";
import { useFireWhenPixelReady } from "@/components/usePixelReady";

const STORAGE_PREFIX = "rdtravel_lead_fired_";

function alreadyFired(leadId: string) {
  try {
    return localStorage.getItem(STORAGE_PREFIX + leadId) === "1";
  } catch {
    return false;
  }
}

function markFired(leadId: string) {
  try {
    localStorage.setItem(STORAGE_PREFIX + leadId, "1");
  } catch {
    // Storage blocked: Meta still dedupes via eventID = lead id.
  }
}

/**
 * Meta Pixel "Lead", once per submitted form: only when /gracias has a real
 * lead id, never again on reload (localStorage + eventID dedupe).
 */
export default function FireLeadConversion({ leadId }: { leadId: string | null }) {
  useFireWhenPixelReady(() => {
    if (!leadId) return true;
    if (alreadyFired(leadId)) return true;
    const fired = trackLeadConversion(leadId);
    if (fired) markFired(leadId);
    return fired;
  }, Boolean(leadId));
  return null;
}
