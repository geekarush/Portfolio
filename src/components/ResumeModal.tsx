"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { PROFILE } from "@/data/portfolio";

interface ResumeModalContextValue {
  openResume: () => void;
  closeResume: () => void;
}

const ResumeModalContext = createContext<ResumeModalContextValue | null>(null);

export function useResumeModal() {
  const ctx = useContext(ResumeModalContext);
  if (!ctx) {
    throw new Error("useResumeModal must be used inside ResumeModalProvider");
  }
  return ctx;
}

export function ResumeModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const openResume = useCallback(() => {
    setZoomed(false);
    setOpen(true);
  }, []);
  const closeResume = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <ResumeModalContext.Provider value={{ openResume, closeResume }}>
      {children}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="resume-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Arush Srivastava Resume Preview"
            onClick={closeResume}
          >
            <div className="resume-modal-panel" onClick={(e) => e.stopPropagation()}>
              <div className="resume-modal-head">
                <div className="resume-modal-title-group">
                  <span className="eyebrow" style={{ color: "var(--color-lime)" }}>
                    RESUME · PDF PREVIEW
                  </span>
                  <span className="resume-modal-filename">{PROFILE.resumeFileName}</span>
                </div>
                <div className="resume-modal-actions">
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="pill filter-pill active"
                  >
                    DOWNLOAD PDF ↓
                  </a>
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill pill-outline"
                  >
                    OPEN PDF ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="pill pill-outline"
                  >
                    {zoomed ? "FIT PAGE" : "ZOOM +"}
                  </button>
                  <button
                    type="button"
                    onClick={closeResume}
                    className="pill pill-outline"
                    aria-label="Close resume preview"
                  >
                    CLOSE ✕
                  </button>
                </div>
              </div>

              <div className={`resume-modal-body ${zoomed ? "is-zoomed" : ""}`}>
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="resume-sheet-btn"
                  title={zoomed ? "Click to fit page" : "Click to zoom in"}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/resume/Arush-Srivastava-Resume-preview.png"
                    alt="Arush Srivastava UI/UX Designer Resume Preview"
                    className={`resume-sheet-img ${zoomed ? "is-zoomed" : ""}`}
                  />
                </button>
              </div>

              <div className="resume-modal-foot">
                <span>1 PAGE · CLICK SHEET TO {zoomed ? "FIT" : "ZOOM"}</span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </ResumeModalContext.Provider>
  );
}
