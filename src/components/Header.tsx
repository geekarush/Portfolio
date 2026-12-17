"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/portfolio";
import { BrandWordmark } from "./BrandWordmark";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const [clock, setClock] = useState("GURUGRAM · IST");

  // Sync persisted theme on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("arush-theme");
      if (saved === "dark") {
        document.documentElement.classList.add("theme-dark");
        setIsDark(true);
      }
    } catch {
      // ignore
    }
  }, []);

  // Close menu on route change & ESC
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Live Gurugram clock
  useEffect(() => {
    const tick = () => {
      try {
        const time = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setClock(`GURUGRAM · ${time}`);
      } catch {
        setClock("GURUGRAM · IST");
      }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Detect footer visibility so bottom chrome + topbar ink adapt smoothly
  useEffect(() => {
    const checkFooter = () => {
      const footer = document.querySelector<HTMLElement>(".f-footer");
      if (!footer) {
        setAtFooter(false);
        return;
      }
      const rect = footer.getBoundingClientRect();
      setAtFooter(rect.top < window.innerHeight * 0.72);
    };

    checkFooter();
    window.addEventListener("scroll", checkFooter, { passive: true });
    window.addEventListener("resize", checkFooter, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkFooter);
      window.removeEventListener("resize", checkFooter);
    };
  }, [pathname]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("theme-dark", next);
    try {
      localStorage.setItem("arush-theme", next ? "dark" : "light");
    } catch {
      // ignore
    }
  };

  const isSubpage = pathname !== "/";
  const backHref = pathname.startsWith("/work/") ? "/work" : "/";
  const hideBottomChrome = atFooter || menuOpen;

  return (
    <>
      <header
        className={`f-topbar ${menuOpen ? "is-menu-open" : ""} ${
          atFooter && !isDark ? "is-over-dark" : ""
        }`}
      >
        <Link href="/" className="f-brand" aria-label={`${PROFILE.name} Home`}>
          <BrandWordmark size="sm" />
          <span className="f-brand-last">Srivastava</span>
        </Link>

        {isSubpage && (
          <Link href={backHref} className="f-topbar-back">
            BACK
          </Link>
        )}

        <div className="f-topbar-right">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="f-topbar-link"
          >
            RESUME
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="f-theme-btn"
            aria-label={isDark ? "Switch to light paper theme" : "Switch to dark charcoal theme"}
            title={isDark ? "Light paper mode" : "Dark mode"}
          >
            <span className={`f-theme-disc ${isDark ? "is-dark" : ""}`} />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="f-topbar-link f-menu-trigger"
            aria-expanded={menuOpen}
            aria-controls="site-menu-overlay"
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </header>

      {/* Full-Screen Frosted Overlay Menu */}
      <div
        id="site-menu-overlay"
        className={`f-menu-overlay ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="f-menu-nav" aria-label="Full Screen Navigation">
          {[
            { label: "Home", href: "/", external: false },
            { label: "About me", href: "/#about", external: false },
            { label: "Work", href: "/work", external: false },
            { label: "Approach", href: "/#approach", external: false },
            { label: "Resume ↗", href: PROFILE.resumeUrl, external: true },
            { label: "Contact", href: "#contact", external: false },
          ].map((item, idx) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="f-menu-link"
                style={{ transitionDelay: `${80 + idx * 45}ms` }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="f-menu-link"
                style={{ transitionDelay: `${80 + idx * 45}ms` }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="f-menu-meta">
          <a href={`mailto:${PROFILE.contact.email}`}>{PROFILE.contact.email}</a>
          <a href={PROFILE.contact.linkedin} target="_blank" rel="noopener noreferrer">
            LINKEDIN ↗
          </a>
        </div>
      </div>

      {/* Bottom Floating Corner Chrome */}
      <div className={`f-bottom-chrome ${hideBottomChrome ? "is-hidden" : ""}`}>
        <Link href="/work" className="f-corner-pill">
          SEE ALL PROJECTS ↗
        </Link>
        <span className="f-corner-pill f-clock-pill" aria-label="Local time in Gurugram">
          <span className="f-live-pulse" aria-hidden="true" />
          {clock}
        </span>
      </div>
    </>
  );
}
