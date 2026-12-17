"use client";

import { useEffect, useState } from "react";
import { BrandWordmark } from "./BrandWordmark";

const PIXEL_COLS = 24;
const STEP_HEIGHTS = [
  24, 12, 36, 12, 24, 48, 24, 12, 36, 24, 12, 36, 48, 12, 24, 36, 12, 24, 48, 12, 36, 24, 12, 24,
];

export function EditorialPreloader() {
  const [phase, setPhase] = useState<"show" | "exit" | "done">("show");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("arush-loader-seen") === "1") {
        setPhase("done");
        return;
      }
      sessionStorage.setItem("arush-loader-seen", "1");
    } catch {
      // ignore storage errors
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("done");
      return;
    }

    const t1 = window.setTimeout(() => setPhase("exit"), 520);
    const t2 = window.setTimeout(() => setPhase("done"), 1180);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`f-loader ${phase === "exit" ? "is-exit" : ""}`}
      aria-hidden="true"
    >
      <div className="f-loader-inner">
        <span className="f-loader-eyebrow">ONE MOMENT</span>
        <div className="f-loader-mark">
          <BrandWordmark size="lg" />
        </div>
        <div className="f-loader-pixels">
          <span className="f-px-sq f-px-violet" />
          <span className="f-px-sq f-px-lime" />
          <span className="f-px-sq f-px-orange" />
        </div>
      </div>

      {/* Stepped pixelated bottom wipe edge */}
      <svg
        className="f-loader-edge"
        viewBox={`0 0 ${PIXEL_COLS * 24} 48`}
        preserveAspectRatio="none"
      >
        {STEP_HEIGHTS.map((h, i) => (
          <rect key={i} x={i * 24} y={0} width={25} height={h} fill="#171717" />
        ))}
      </svg>
    </div>
  );
}
