"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { useResumeModal } from "@/components/ResumeModal";

const MARQUEE_ITEMS = [
  { word: "RESEARCH", dotColor: "#7050ff" },
  { word: "DESIGN", dotColor: "#ff5428" },
  { word: "SYSTEMS", dotColor: "#7050ff" },
  { word: "PRODUCT", dotColor: "#ff5428" },
  { word: "UX/UI", dotColor: "#7050ff" },
] as const;

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="footer-marquee-track" aria-hidden={hidden}>
      {MARQUEE_ITEMS.map((item, idx) => (
        <div key={idx} className="footer-marquee-group">
          <span className="footer-marquee-word">{item.word}</span>
          <span className="footer-marquee-pixel" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <rect x="13" y="0" width="13" height="13" fill={item.dotColor} />
              <rect x="0" y="13" width="13" height="13" fill={item.dotColor} />
            </svg>
          </span>
        </div>
      ))}
    </div>
  );
}

export function Footer() {
  const [clock, setClock] = useState("GURUGRAM, IST");
  const [copied, setCopied] = useState(false);
  const { openResume } = useResumeModal();

  useEffect(() => {
    const tick = () => {
      try {
        const time = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setClock(`GURUGRAM · ${time} IST`);
      } catch {
        setClock("GURUGRAM · IST");
      }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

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
    <footer id="contact" className="fausto-footer">
      <div className="fausto-footer-body">
        <div className="fausto-footer-cta">
          <h2 className="fausto-footer-h2">
            Let’s make
            <br />
            something interesting.
          </h2>
          <p className="fausto-footer-sub">
            I’m always open to new product challenges, thoughtful UX collaborations, and
            opportunities to craft clarity-driven digital experiences.
          </p>
          <a href={`mailto:${PROFILE.contact.email}`} className="fausto-footer-btn">
            <span>GET IN TOUCH</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="fausto-footer-brand-block">
          <Link href="/" className="fausto-footer-mark" aria-label={`${PROFILE.name} — Home`}>
            ARUSH
          </Link>

          <nav className="fausto-footer-nav" aria-label="Footer Navigation">
            <Link href="/" className="fausto-footer-nav-link">
              HOME
            </Link>
            <Link href="/work" className="fausto-footer-nav-link">
              WORK
            </Link>
            <Link href="/#approach" className="fausto-footer-nav-link">
              APPROACH
            </Link>
            <button
              type="button"
              onClick={openResume}
              className="fausto-footer-nav-link fausto-footer-nav-btn"
            >
              RESUME
            </button>
            <a href={`mailto:${PROFILE.contact.email}`} className="fausto-footer-nav-link">
              CONTACT
            </a>
          </nav>

          <div className="fausto-footer-legal">
            <span className="fausto-footer-legal-item">{clock}</span>
            <a href={PROFILE.contact.phoneHref} className="fausto-footer-legal-item is-link">
              {PROFILE.contact.phone}
            </a>
          </div>
        </div>

        <div className="fausto-footer-utility">
          <div className="fausto-footer-util-left">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="fausto-footer-util-link"
              title="Click to copy email address"
            >
              {PROFILE.contact.email}
            </button>
          </div>

          <div className="fausto-footer-util-center">
            <button
              type="button"
              onClick={scrollToTop}
              className="fausto-top-btn"
              aria-label="Back to top"
              title="Back to top"
            >
              ↑
            </button>
          </div>

          <div className="fausto-footer-util-right">
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="fausto-footer-util-link"
            >
              LINKEDIN
            </a>
            <button
              type="button"
              onClick={openResume}
              className="fausto-footer-util-link"
            >
              RESUME
            </button>
            <a href={`mailto:${PROFILE.contact.email}`} className="fausto-footer-util-link">
              EMAIL
            </a>
          </div>
        </div>
      </div>

      <div className="footer-marquee" aria-label="Design disciplines">
        <div className="footer-marquee-rail">
          <MarqueeTrack />
          <MarqueeTrack hidden />
        </div>
      </div>

      {copied && (
        <div className="toast" role="status" aria-live="polite">
          Copied: {PROFILE.contact.email}
        </div>
      )}
    </footer>
  );
}
