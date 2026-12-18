"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/portfolio";
import { useResumeModal } from "@/components/ResumeModal";

export function Header() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const { openResume } = useResumeModal();
  const menuOpen = openForPath === pathname;
  const isCaseDetail = pathname.startsWith("/work/") && pathname !== "/work";

  const closeMenu = () => setOpenForPath(null);
  const toggleMenu = () => setOpenForPath((prev) => (prev === pathname ? null : pathname));

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`topbar ${menuOpen ? "is-open" : ""}`}>
        <Link
          href="/"
          className="topbar-mark"
          aria-label={`${PROFILE.name} — Home`}
          onClick={closeMenu}
        >
          <span className="topbar-wordmark" aria-hidden="true">
            ARUSH
          </span>
          <span className="topbar-surname">Srivastava</span>
        </Link>

        {isCaseDetail && !menuOpen && (
          <Link href="/work" className="topbar-chip topbar-back">
            BACK
          </Link>
        )}

        <div className="topbar-right">
          <button
            type="button"
            className="topbar-chip"
            aria-expanded={menuOpen}
            aria-controls="site-menu-overlay"
            onClick={toggleMenu}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </header>

      <div
        id="site-menu-overlay"
        className={`menu-overlay ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="menu-overlay-nav" aria-label="Full-screen Navigation">
          <Link href="/" className="menu-overlay-link" onClick={closeMenu}>
            Home
          </Link>
          <Link href="/work" className="menu-overlay-link" onClick={closeMenu}>
            Work
          </Link>
          <Link href="/#approach" className="menu-overlay-link" onClick={closeMenu}>
            About
          </Link>
          <button
            type="button"
            className="menu-overlay-link menu-overlay-btn"
            onClick={() => {
              closeMenu();
              openResume();
            }}
          >
            Resume <span className="menu-overlay-arrow">↗</span>
          </button>
          <Link href="/#contact" className="menu-overlay-link" onClick={closeMenu}>
            Contact
          </Link>
        </nav>

        <div className="menu-overlay-meta">
          <a href={`mailto:${PROFILE.contact.email}`} className="menu-overlay-sub">
            {PROFILE.contact.email}
          </a>
          <span className="menu-overlay-dot" aria-hidden="true">
            ·
          </span>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="menu-overlay-sub"
          >
            LINKEDIN ↗
          </a>
          <span className="menu-overlay-dot" aria-hidden="true">
            ·
          </span>
          <span className="menu-overlay-sub">{PROFILE.location}</span>
        </div>
      </div>
    </>
  );
}
