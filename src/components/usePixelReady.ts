"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { subscribeConsent, getConsentSnapshot, getConsentServerSnapshot } from "@/lib/consent";

/**
 * Runs `fire` once, as soon as marketing consent is granted and the pixel
 * script has loaded. The pixel <Script> mounts at the same moment consent
 * flips (or right after hydration), so `fire` is retried briefly until it
 * returns true. If consent is granted later on the same page, it fires then.
 */
export function useFireWhenPixelReady(fire: () => boolean, enabled = true) {
  const consent = useSyncExternalStore(subscribeConsent, getConsentSnapshot, getConsentServerSnapshot);
  const doneRef = useRef(false);
  const fireRef = useRef(fire);
  useEffect(() => {
    fireRef.current = fire;
  });

  useEffect(() => {
    if (!enabled || consent !== "granted" || doneRef.current) return;

    const attempt = () => {
      if (doneRef.current) return true;
      if (fireRef.current()) doneRef.current = true;
      return doneRef.current;
    };
    if (attempt()) return;

    let tries = 0;
    const interval = setInterval(() => {
      tries += 1;
      if (attempt() || tries >= 40) clearInterval(interval);
    }, 250);
    return () => clearInterval(interval);
  }, [consent, enabled]);
}
