"use client";

/**
 * Cookie model: notice with opt-out (not prior consent).
 * - No decision yet (null) or "granted" ("Entendido") → GA4 + Meta Pixel run.
 * - "denied" ("Rechazar") → tracking stops now, _ga/_fbp cookies are deleted,
 *   and nothing loads on later visits. The choice lives in a first-party
 *   cookie and can be changed from "Preferencias de cookies" in the footer.
 * Vercel Web Analytics is cookie-free and is not affected.
 */

const COOKIE_NAME = "rdtravel_consent";
const COOKIE_MAX_AGE_DAYS = 180;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Listener = () => void;
const listeners = new Set<Listener>();
let bannerReopened = false;

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribeConsent(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getConsentSnapshot(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${COOKIE_NAME}=`));
  return match ? match.split("=")[1] : null;
}

// Unknown on the server: a non-null placeholder keeps consumers in their
// "nothing yet" state (no scripts, no banner) until the client knows.
export function getConsentServerSnapshot(): string {
  return "pending";
}

/** GA4 / Pixel may run unless the visitor rejected (or we're on the server). */
export function isTrackingAllowed(snapshot: string | null): boolean {
  return snapshot === null || snapshot === "granted";
}

/** Banner shows until the visitor decides, or when reopened from the footer. */
export function getBannerVisibleSnapshot(): boolean {
  return getConsentSnapshot() === null || bannerReopened;
}

export function getBannerVisibleServerSnapshot(): boolean {
  return false;
}

export function openCookiePreferences() {
  bannerReopened = true;
  notify();
}

type TrackingWindow = {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  ttq?: { revokeConsent?: () => void; grantConsent?: () => void };
  [key: string]: unknown;
};

const TRACKING_COOKIE = /^(_ga(_.*)?|_gid|_gat(_.*)?|_fbp|_fbc)$/;

/** Expires _ga*, _gid, _gat*, _fbp and _fbc on every domain level they may use. */
export function deleteTrackingCookies() {
  const names = document.cookie
    .split("; ")
    .map((row) => row.split("=")[0])
    .filter((name) => TRACKING_COOKIE.test(name));
  if (names.length === 0) return;

  const parts = window.location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < parts.length - 1; i++) {
    const domain = parts.slice(i).join(".");
    domains.push(`; domain=${domain}`, `; domain=.${domain}`);
  }
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT${domain}`;
    }
  }
}

function setTracking(allowed: boolean) {
  const w = window as unknown as TrackingWindow;
  const state = allowed ? "granted" : "denied";
  if (GA_ID) w[`ga-disable-${GA_ID}`] = !allowed;
  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", {
      analytics_storage: state,
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
    });
  }
  if (typeof w.fbq === "function") w.fbq("consent", allowed ? "grant" : "revoke");
  if (allowed) w.ttq?.grantConsent?.();
  else w.ttq?.revokeConsent?.();
  if (!allowed) deleteTrackingCookies();
}

export function writeConsent(value: "granted" | "denied") {
  const maxAge = COOKIE_MAX_AGE_DAYS * 24 * 60 * 60;
  document.cookie = `${COOKIE_NAME}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
  bannerReopened = false;
  setTracking(value === "granted");
  notify();
}
