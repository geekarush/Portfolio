"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

const HERO_PHRASES = [
  "Hi, I’m Arush",
  "I research. I design. I simplify.",
  "Scroll to see more ↓",
];

export function HeroRotator() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    }, 3400);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="f-hero">
      <div className="f-hero-inner">
        <p className="f-mono-eyebrow">
          {PROFILE.role} · {PROFILE.location}
        </p>

        <h1 className="f-rotator" aria-live="polite">
          {HERO_PHRASES.map((phrase, idx) => (
            <span
              key={phrase}
              className={`f-rotator-line ${idx === activeIndex ? "is-active" : "is-hidden"}`}
              aria-hidden={idx !== activeIndex}
            >
              <span className="f-rotator-mask">{phrase}</span>
            </span>
          ))}
        </h1>

        <div className="f-hero-actions">
          <Link href="#work" className="f-btn">
            <span>DISCOVER MY WORK</span>
          </Link>
        </div>
      </div>

      <a href="#about" className="f-scroll-hint" aria-label="Scroll to About section">
        SCROLL
      </a>
    </section>
  );
}
