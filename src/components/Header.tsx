"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/portfolio";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isWorkActive = pathname === "/" || pathname.startsWith("/work");

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <div className="brand-group">
          <Link href="/" className="brand-name">
            {PROFILE.name}
          </Link>
          <span className="brand-role">{PROFILE.role}</span>
        </div>

        <nav className="nav-right" aria-label="Primary Navigation">
          <div className="nav-links">
            <Link href="/work" className={`nav-link ${isWorkActive ? "active" : ""}`}>
              Work
            </Link>
            <Link href="/#approach" className="nav-link">
              About
            </Link>
            <Link href="#contact" className="nav-link">
              Contact
            </Link>
          </div>
          <div className="nav-pills">
            <a
              href={PROFILE.resumeUrl}
              className="pill pill-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
            <Link href="#contact" className="pill pill-solid">
              Get in touch
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
