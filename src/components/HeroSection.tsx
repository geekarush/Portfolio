"use client";

import { useEffect, useState } from "react";

const HEADLINES = ["Hi, I’m Arush", "I research. I design. I solve."] as const;

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let swapTimer = 0;
    const interval = window.setInterval(() => {
      setPhase("out");
      swapTimer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % HEADLINES.length);
        setPhase("in");
      }, 360);
    }, 4200);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(swapTimer);
    };
  }, []);

  return (
    <section className="hero-stage" aria-label="Introduction">
      <div className="hero-center">
        <p className="hero-mono-eyebrow">USER EXPERIENCE &amp; PRODUCT DESIGNER</p>

        <h1 className={`hero-display-h1 ${phase === "out" ? "is-exiting" : "is-entering"}`}>
          {HEADLINES[index]}
        </h1>

        <a href="#work" className="hero-cta-rect">
          DISCOVER MY WORK
        </a>
      </div>

      <a href="#work-meta" className="hero-scroll-hint" aria-label="Scroll to selected work">
        SCROLL
      </a>
    </section>
  );
}
