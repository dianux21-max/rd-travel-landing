"use client";

import { openCookiePreferences } from "@/lib/consent";

// Footer link that reopens the cookie banner to change the decision.
export default function CookiePreferencesLink({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openCookiePreferences} className={className}>
      Preferencias de cookies
    </button>
  );
}
