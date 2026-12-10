"use client";

import { useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";

// Campaign accordion (same look as the FAQ items). The body takes any content
// so itineraries, lists and links fit inside. Closed unless defaultOpen.
export function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyRef = useRef<HTMLDivElement>(null);

  async function toggle() {
    const el = bodyRef.current;
    const nextOpen = !open;
    setOpen(nextOpen);

    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const { gsap } = await import("gsap");
    if (prefersReducedMotion) {
      gsap.set(el, { height: nextOpen ? "auto" : 0 });
      return;
    }

    if (nextOpen) {
      gsap.fromTo(
        el,
        { height: 0 },
        { height: "auto", duration: 0.35, ease: "power2.out" }
      );
    } else {
      gsap.to(el, { height: 0, duration: 0.28, ease: "power2.in" });
    }
  }

  return (
    <div className="glass overflow-hidden rounded-[var(--radius-md)]">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="tap-target flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold"
      >
        {title}
        <Icon
          icon="solar:alt-arrow-down-bold"
          width={20}
          height={20}
          className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div ref={bodyRef} style={{ height: defaultOpen ? "auto" : 0, overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}
