"use client";

import { trackMetaEvent } from "@/lib/analytics";
import { useFireWhenPixelReady } from "@/components/usePixelReady";

/**
 * Campaign pages: Meta Pixel ViewContent (content_name = package name) once
 * per page load, consent-gated. PageView comes from MarketingPixels and
 * Contact (WhatsApp clicks) from AnalyticsTracker, site-wide.
 */
export default function MetaPixelCampaignEvents({ contentName }: { contentName: string }) {
  useFireWhenPixelReady(() =>
    trackMetaEvent("ViewContent", { content_name: contentName, content_type: "product" })
  );
  return null;
}
