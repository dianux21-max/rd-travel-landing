"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Icon } from "@iconify/react";
import {
  subscribeConsent,
  getConsentSnapshot,
  getConsentServerSnapshot,
  getBannerVisibleSnapshot,
  getBannerVisibleServerSnapshot,
  writeConsent,
  deleteTrackingCookies,
} from "@/lib/consent";

// Cookie notice with opt-out: tracking already runs; "Rechazar" stops it.
export default function CookieConsent() {
  const consent = useSyncExternalStore(subscribeConsent, getConsentSnapshot, getConsentServerSnapshot);
  const visible = useSyncExternalStore(
    subscribeConsent,
    getBannerVisibleSnapshot,
    getBannerVisibleServerSnapshot
  );

  // A visitor who rejected earlier: make sure no leftover _ga/_fbp remain.
  useEffect(() => {
    if (consent === "denied") deleteTrackingCookies();
  }, [consent]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-0 z-50 mx-auto flex max-w-3xl items-center justify-between gap-2.5 rounded-[var(--radius-lg)] border border-[var(--glass-border-strong)] bg-[var(--bg-elevated)] p-2.5 shadow-[var(--shadow-soft)] sm:bottom-3 sm:gap-3 sm:p-4"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <p className="flex items-start gap-2 text-xs text-[var(--ink-muted)] sm:text-sm">
        <Icon icon="solar:cookie-bold-duotone" width={18} height={18} className="shrink-0 text-[var(--amber)] sm:w-[22px] sm:h-[22px]" />
        <span>
          Usamos cookies para medir visitas y mejorar nuestros anuncios. Puedes
          rechazarlas cuando quieras.{" "}
          <a href="/aviso-de-privacidad" className="underline underline-offset-2">
            Más info
          </a>
          .
        </span>
      </p>
      {/* Mobile: buttons stacked on the right to keep the notice short. */}
      <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row sm:gap-2">
        <button
          type="button"
          onClick={() => writeConsent("denied")}
          className="min-h-8 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-[var(--ink-muted)] hover:bg-white/5 sm:min-h-10 sm:py-2"
        >
          Rechazar
        </button>
        <button
          type="button"
          onClick={() => writeConsent("granted")}
          className="min-h-8 rounded-full px-4 py-1.5 text-xs font-bold text-white sm:min-h-10 sm:py-2"
          style={{ background: "linear-gradient(120deg, var(--brand), var(--brand-2))" }}
        >
          Entendido
        </button>
      </div>
    </div>
  );
}
