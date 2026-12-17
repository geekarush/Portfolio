"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function EmailCta() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.contact.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="cta-section">
      <div className="container">
        <p className="eyebrow">Let’s work together</p>
        <div className="cta-email-wrap">
          <button
            type="button"
            onClick={handleCopy}
            className="cta-email"
            title="Click to copy email address"
          >
            {PROFILE.contact.email}
          </button>
          <span className="cta-copy-hint">
            Click to copy email · or reach out via LinkedIn / Phone below
          </span>
        </div>
      </div>
      {copied && (
        <div className="toast" role="status" aria-live="polite">
          Copied: {PROFILE.contact.email}
        </div>
      )}
    </section>
  );
}
