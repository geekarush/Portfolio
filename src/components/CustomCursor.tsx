"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"default" | "over" | "card">("default");
  const [label, setLabel] = useState("EXPLORE PROJECT");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cardEl = target?.closest<HTMLElement>("[data-cursor-card]");
      if (cardEl) {
        setMode("card");
        setLabel(cardEl.getAttribute("data-cursor-label") || "EXPLORE PROJECT");
        return;
      }
      const interactive = target?.closest("a, button, [role='tab'], [role='button']");
      setMode(interactive ? "over" : "default");
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`f-cursor ${visible ? "is-visible" : ""} ${
        mode === "over" ? "is-over" : mode === "card" ? "is-card" : ""
      }`}
    >
      <span className="f-cursor-dot" />
      <span className="f-cursor-badge">{label}</span>
    </div>
  );
}
