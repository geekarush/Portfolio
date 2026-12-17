"use client";

import { useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { BrandWordmark } from "./BrandWordmark";

// Deterministic stepped pixel wall transitioning light paper into dark charcoal footer
const PIXEL_COLS = 36;
const PIXEL_PATTERN: { col: number; row: number }[] = [
  { col: 0, row: 1 }, { col: 0, row: 2 }, { col: 1, row: 2 }, { col: 2, row: 0 },
  { col: 2, row: 2 }, { col: 3, row: 1 }, { col: 4, row: 2 }, { col: 5, row: 0 },
  { col: 5, row: 1 }, { col: 5, row: 2 }, { col: 6, row: 2 }, { col: 7, row: 1 },
  { col: 8, row: 2 }, { col: 9, row: 1 }, { col: 9, row: 2 }, { col: 10, row: 0 },
  { col: 11, row: 2 }, { col: 12, row: 1 }, { col: 12, row: 2 }, { col: 13, row: 1 },
  { col: 14, row: 2 }, { col: 15, row: 0 }, { col: 16, row: 2 }, { col: 17, row: 1 },
  { col: 17, row: 2 }, { col: 18, row: 2 }, { col: 19, row: 1 }, { col: 20, row: 0 },
  { col: 20, row: 1 }, { col: 21, row: 2 }, { col: 22, row: 1 }, { col: 23, row: 2 },
  { col: 24, row: 0 }, { col: 24, row: 2 }, { col: 25, row: 1 }, { col: 26, row: 2 },
  { col: 27, row: 1 }, { col: 27, row: 2 }, { col: 28, row: 2 }, { col: 29, row: 0 },
  { col: 30, row: 1 }, { col: 30, row: 2 }, { col: 31, row: 2 }, { col: 32, row: 1 },
  { col: 33, row: 2 }, { col: 34, row: 0 }, { col: 34, row: 1 }, { col: 35, row: 2 },
];

const MARQUEE_WORDS = [
  { text: "UX RESEARCH", color: "#7050ff" },
  { text: "UI SYSTEMS", color: "#ff5428" },
  { text: "PROTOTYPING", color: "#7050ff" },
  { text: "PRODUCT", color: "#ff5428" },
];

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.contact.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="f-footer-shell">
      {/* Stepped Pixelated Block-Dithered Transition Band */}
      <div className="f-pixel-transition" aria-hidden="true">
        <svg
          className="f-pixel-transition-svg"
          viewBox={`0 0 ${PIXEL_COLS * 32} 128`}
          preserveAspectRatio="none"
        >
          {PIXEL_PATTERN.map((cell, idx) => (
            <rect
              key={idx}
              x={cell.col * 32}
              y={cell.row * 32}
              width={33}
              height={33}
              fill="#171717"
            />
          ))}
          {/* Solid base row connecting seamlessly into footer */}
          <rect x={0} y={96} width={PIXEL_COLS * 32} height={33} fill="#171717" />
        </svg>
      </div>

      <footer id="contact" className="f-footer">
        <div className="f-footer-center">
          <h2 className="f-footer-title">Let’s make something meaningful.</h2>
          <p className="f-footer-sub">
            Open to UX &amp; product design roles, live product audits, and building calm,
            conversion-focused digital experiences.
          </p>

          <div className="f-footer-cta-row">
            <a href={`mailto:${PROFILE.contact.email}`} className="f-btn f-btn--solid">
              <span>GET IN TOUCH ↗</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="f-btn f-btn--dark-outline"
            >
              <span>{copied ? "EMAIL COPIED ✓" : "COPY EMAIL"}</span>
            </button>
          </div>

          <div className="f-footer-wordmark">
            <BrandWordmark size="lg" monochrome />
          </div>

          <nav className="f-footer-nav" aria-label="Footer Navigation">
            <Link href="/">HOME</Link>
            <Link href="/#about">ABOUT ME</Link>
            <Link href="/work">WORK</Link>
            <Link href="/#approach">APPROACH</Link>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
              RESUME
            </a>
          </nav>
        </div>

        <div className="f-footer-bar">
          <div className="f-footer-bar-left">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="f-footer-mono-link"
              title="Click to copy email"
            >
              {PROFILE.contact.email.toUpperCase()}
            </button>
            <a href={PROFILE.contact.phoneHref} className="f-footer-mono-link">
              {PROFILE.contact.phone}
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="f-footer-top"
            aria-label="Back to top"
            title="Back to top"
          >
            <span>↑</span>
          </button>

          <div className="f-footer-bar-right">
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="f-footer-mono-link"
            >
              LINKEDIN
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="f-footer-mono-link"
            >
              RESUME
            </a>
            <a href={`mailto:${PROFILE.contact.email}`} className="f-footer-mono-link">
              EMAIL
            </a>
          </div>
        </div>
      </footer>

      {/* Signature Neon-Lime Scrolling Marquee Band */}
      <div className="f-marquee-band" aria-hidden="true">
        <div className="f-marquee-track">
          {[0, 1].map((dup) => (
            <ul key={dup} className="f-marquee-list">
              {MARQUEE_WORDS.map((item) => (
                <li key={`${dup}-${item.text}`} className="f-marquee-item">
                  <span className="f-marquee-word">{item.text}</span>
                  <span className="f-marquee-pixels">
                    <span style={{ background: item.color }} />
                    <span style={{ background: item.color }} />
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {copied && (
        <div className="f-toast" role="status" aria-live="polite">
          COPIED · {PROFILE.contact.email.toUpperCase()}
        </div>
      )}
    </div>
  );
}
