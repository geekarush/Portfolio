"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";

// MedTrack assets (1 Lo-Fi paper sketch, 1 Mid-Fi digital wireframe, 5 Hi-Fi screens)
import mtLofi from "../../public/case-studies/medtrack/01-lofi-sketches.png";
import mtMidfi from "../../public/case-studies/medtrack/midfi-01-wireframes.png";
import mtHifi1 from "../../public/case-studies/medtrack/02-hifi-home-annotated.png";
import mtHifi2 from "../../public/case-studies/medtrack/03-hifi-reminders-annotated.png";
import mtHifi3 from "../../public/case-studies/medtrack/04-hifi-details-annotated.png";
import mtOther from "../../public/case-studies/medtrack/05-hifi-other-screens.png";
import mtFull from "../../public/case-studies/medtrack/06-hifi-full-screen-view.png";

// Harvestly assets (3 Lo-Fi paper sketches, 3 Mid-Fi digital wireframes, 10 Hi-Fi screens)
import hvLofi1 from "../../public/case-studies/harvestly/01-lofi-onboarding-home.png";
import hvLofi2 from "../../public/case-studies/harvestly/02-lofi-sheet-2.png";
import hvLofi3 from "../../public/case-studies/harvestly/03-lofi-sheet-3.png";
import hvMidfi1 from "../../public/case-studies/harvestly/midfi-01-onboarding-home.png";
import hvMidfi2 from "../../public/case-studies/harvestly/midfi-02-browse-cart.png";
import hvMidfi3 from "../../public/case-studies/harvestly/midfi-03-checkout-tracking.png";
import hvHifi1 from "../../public/case-studies/harvestly/04-hifi-splash-onboarding.png";
import hvHifi2 from "../../public/case-studies/harvestly/05-hifi-phone-otp.png";
import hvHifi3 from "../../public/case-studies/harvestly/06-hifi-otp-home.png";
import hvHifi4 from "../../public/case-studies/harvestly/07-hifi-product-list-deals.png";
import hvHifi5 from "../../public/case-studies/harvestly/08-hifi-product-details.png";
import hvHifi6 from "../../public/case-studies/harvestly/09-hifi-cart-location.png";
import hvHifi7 from "../../public/case-studies/harvestly/10-hifi-address-payment.png";
import hvHifi8 from "../../public/case-studies/harvestly/11-hifi-payment-confirmation.png";
import hvHifi9 from "../../public/case-studies/harvestly/12-hifi-history-profile.png";
import hvHifi10 from "../../public/case-studies/harvestly/13-hifi-settings-tracking.png";

// Pawsitively Perfect assets (4 Lo-Fi paper sketches, 4 Mid-Fi digital wireframes, 16 Hi-Fi screens)
import ppLofi1 from "../../public/case-studies/pawsitively-perfect/01-lofi-splash-signup-otp.png";
import ppLofi2 from "../../public/case-studies/pawsitively-perfect/02-lofi-sheet-2.png";
import ppLofi3 from "../../public/case-studies/pawsitively-perfect/03-lofi-sheet-3.png";
import ppLofi4 from "../../public/case-studies/pawsitively-perfect/04-lofi-offer-checkout-payment.png";
import ppMidfi1 from "../../public/case-studies/pawsitively-perfect/midfi-01-onboarding.png";
import ppMidfi2 from "../../public/case-studies/pawsitively-perfect/midfi-02-home-adopt.png";
import ppMidfi3 from "../../public/case-studies/pawsitively-perfect/midfi-03-supplies-vet.png";
import ppMidfi4 from "../../public/case-studies/pawsitively-perfect/midfi-04-offer-payment.png";
import ppHifi1 from "../../public/case-studies/pawsitively-perfect/05-hifi-splash-onboarding.png";
import ppHifi2 from "../../public/case-studies/pawsitively-perfect/06-hifi-onboarding-otp.png";
import ppHifi3 from "../../public/case-studies/pawsitively-perfect/07-hifi-otp-home.png";
import ppHifi4 from "../../public/case-studies/pawsitively-perfect/08-hifi-buy-adopt.png";
import ppHifi5 from "../../public/case-studies/pawsitively-perfect/09-hifi-brands-products.png";
import ppHifi6 from "../../public/case-studies/pawsitively-perfect/10-hifi-product-details-cart.png";
import ppHifi7 from "../../public/case-studies/pawsitively-perfect/11-hifi-apply-coupon.png";
import ppHifi8 from "../../public/case-studies/pawsitively-perfect/12-hifi-location-address.png";
import ppHifi9 from "../../public/case-studies/pawsitively-perfect/13-hifi-delivery-details.png";
import ppHifi10 from "../../public/case-studies/pawsitively-perfect/14-hifi-order-history-details.png";
import ppHifi11 from "../../public/case-studies/pawsitively-perfect/15-hifi-track-rating.png";
import ppHifi12 from "../../public/case-studies/pawsitively-perfect/16-hifi-rated-vet-profile.png";
import ppHifi13 from "../../public/case-studies/pawsitively-perfect/17-hifi-vet-booking-form.png";
import ppHifi14 from "../../public/case-studies/pawsitively-perfect/18-hifi-vet-chat-video.png";
import ppHifi15 from "../../public/case-studies/pawsitively-perfect/19-hifi-profile-confirmation.png";
import ppHifi16 from "../../public/case-studies/pawsitively-perfect/20-hifi-empty-states.png";

export type WireframeProjectId = "medtrack" | "harvestly" | "pawsitively-perfect";
type Fidelity = "lo-fi" | "mid-fi" | "hi-fi";
type FidelityFilter = "all" | Fidelity;

export interface WireframeArtifact {
  id: string;
  fidelity: Fidelity;
  title: string;
  caption: string;
  src: StaticImageData;
  wide?: boolean;
}

const GALLERY_DATA: Record<WireframeProjectId, WireframeArtifact[]> = {
  medtrack: [
    {
      id: "mt-lofi",
      fidelity: "lo-fi",
      title: "Paper Sketches · 7 Mobile Screens",
      caption: "Original hand-drawn pencil sketches mapping onboarding, AI prescription scan, reminders, and navigation.",
      src: mtLofi,
    },
    {
      id: "mt-midfi",
      fidelity: "mid-fi",
      title: "Digital Wireframes · 7-Screen Architecture",
      caption: "Structured dark-mode mid-fidelity wireframes defining exact component spacing, flows, and copy hierarchy.",
      src: mtMidfi,
    },
    {
      id: "mt-hifi-home",
      fidelity: "hi-fi",
      title: "Annotated Hi-Fi · Home Screen",
      caption: "Focused 2-action home entry balancing AI prescription scanning with manual reminder creation.",
      src: mtHifi1,
    },
    {
      id: "mt-hifi-reminders",
      fidelity: "hi-fi",
      title: "Annotated Hi-Fi · Reminders & Restock",
      caption: "Notification toggle, upcoming dose cards with swipe controls, and low-inventory restock suggestions.",
      src: mtHifi2,
    },
    {
      id: "mt-hifi-details",
      fidelity: "hi-fi",
      title: "Annotated Hi-Fi · Reminder Details",
      caption: "Granular adherence metrics (100% Success Rate, Next take countdown, dosage breakdown, and quick edit).",
      src: mtHifi3,
    },
    {
      id: "mt-hifi-other",
      fidelity: "hi-fi",
      title: "Hi-Fi Screen System · Supporting Views",
      caption: "Full set of supporting reminder cards, schedules, and medication management states.",
      src: mtOther,
      wide: true,
    },
    {
      id: "mt-hifi-full",
      fidelity: "hi-fi",
      title: "Hi-Fi Showcase · AI Scan & Full Flow",
      caption: "End-to-end full-screen view covering onboarding, live prescription camera scanner, and scan history.",
      src: mtFull,
      wide: true,
    },
  ],
  harvestly: [
    {
      id: "hv-lofi-1",
      fidelity: "lo-fi",
      title: "Paper Sketches · Splash, Onboarding, OTP & Home",
      caption: "Original hand-drawn notebook sketches exploring phone login, 4-digit OTP, and category-first home discovery.",
      src: hvLofi1,
    },
    {
      id: "hv-lofi-2",
      fidelity: "lo-fi",
      title: "Paper Sketches · Product List, Deals, Details & Cart",
      caption: "Early pencil IA sketches for category filtering, special deals rail, sticky Add to Cart, and Bill Details.",
      src: hvLofi2,
    },
    {
      id: "hv-lofi-3",
      fidelity: "lo-fi",
      title: "Paper Sketches · Payment, Confirmation, History & Tracking",
      caption: "Checkout & post-order sketches covering UPI/Card grouping, order confirmation, ratings, and live ETA map.",
      src: hvLofi3,
    },
    {
      id: "hv-midfi-1",
      fidelity: "mid-fi",
      title: "Mid-Fi Wireframes · Splash, Onboarding, OTP & Home",
      caption: "Refined digital wireframe architecture establishing clean phone sign-in, OTP verification, and home grids.",
      src: hvMidfi1,
    },
    {
      id: "hv-midfi-2",
      fidelity: "mid-fi",
      title: "Mid-Fi Wireframes · Product List, Deals, Details & Cart",
      caption: "Structured digital layouts for sidebar filtering, produce cards, product detail sheet, and transparent billing.",
      src: hvMidfi2,
    },
    {
      id: "hv-midfi-3",
      fidelity: "mid-fi",
      title: "Mid-Fi Wireframes · Payment, Confirmation, History & Tracking",
      caption: "Streamlined 5-step checkout flow, grouped payment selectors, reorder history, and 10-minute map tracking.",
      src: hvMidfi3,
    },
    {
      id: "hv-hifi-1",
      fidelity: "hi-fi",
      title: "Splash & Onboarding",
      caption: "Freshness-first green brand entry transitioning smoothly into mobile number onboarding.",
      src: hvHifi1,
    },
    {
      id: "hv-hifi-2",
      fidelity: "hi-fi",
      title: "Phone Entry & OTP Verification",
      caption: "Streamlined +91 phone input and 4-digit OTP verification with minimal cognitive friction.",
      src: hvHifi2,
    },
    {
      id: "hv-hifi-3",
      fidelity: "hi-fi",
      title: "OTP Verified & Home Discovery",
      caption: "Immediate produce discovery with location header, seasonal highlights, and scannable category tiles.",
      src: hvHifi3,
    },
    {
      id: "hv-hifi-4",
      fidelity: "hi-fi",
      title: "Product List & Special Deals",
      caption: "Vertical sub-category rail alongside 1-tap ADD cards, Deals on Fruits banner, and floating cart pill.",
      src: hvHifi4,
    },
    {
      id: "hv-hifi-5",
      fidelity: "hi-fi",
      title: "Product Details",
      caption: "High-clarity produce photography, discount breakdown, health benefits, and sticky Add to Cart action.",
      src: hvHifi5,
    },
    {
      id: "hv-hifi-6",
      fidelity: "hi-fi",
      title: "Cart & Select Delivery Location",
      caption: "Zero-surprise bill breakdown paired with 1-tap GPS detection and saved address tags.",
      src: hvHifi6,
    },
    {
      id: "hv-hifi-7",
      fidelity: "hi-fi",
      title: "Delivery Address & Payment Method",
      caption: "Structured address entry and visually grouped Credit/Debit Cards, UPI, and Net Banking options.",
      src: hvHifi7,
    },
    {
      id: "hv-hifi-8",
      fidelity: "hi-fi",
      title: "Checkout & Order Confirmation",
      caption: "Confident payment review leading into instant order confirmation.",
      src: hvHifi8,
    },
    {
      id: "hv-hifi-9",
      fidelity: "hi-fi",
      title: "Order History & Profile",
      caption: "Quick 1-tap reorder history, delivery ratings, and clean account management.",
      src: hvHifi9,
    },
    {
      id: "hv-hifi-10",
      fidelity: "hi-fi",
      title: "Settings & 10-Minute Live Tracking",
      caption: "Live rider map (Arriving in 10 minutes), delivery partner card, and quick rider tipping controls.",
      src: hvHifi10,
    },
  ],
  "pawsitively-perfect": [
    {
      id: "pp-lofi-1",
      fidelity: "lo-fi",
      title: "Paper Sketches · Splash, Sign Up & Verify OTP",
      caption: "Hand-drawn onboarding sketches uniting Google, Facebook, and phone OTP sign-in options.",
      src: ppLofi1,
    },
    {
      id: "pp-lofi-2",
      fidelity: "lo-fi",
      title: "Paper Sketches · Home, Buy Pet & Pet Adoption",
      caption: "Original notebook sketches for the 4 core pillars, breed category cards, and adoptable pet grid.",
      src: ppLofi2,
    },
    {
      id: "pp-lofi-3",
      fidelity: "lo-fi",
      title: "Paper Sketches · Supplies, Vet Consultation & Pet Details",
      caption: "Pencil explorations for pet food/accessory detail views, vet booking, and medical intake form.",
      src: ppLofi3,
    },
    {
      id: "pp-lofi-4",
      fidelity: "lo-fi",
      title: "Paper Sketches · Apply Offer, Checkout & Payment",
      caption: "Hand-drawn flow mapping coupon discovery, checkout totals, and streamlined payment confirmation.",
      src: ppLofi4,
    },
    {
      id: "pp-midfi-1",
      fidelity: "mid-fi",
      title: "Mid-Fi Wireframes · Splash, Sign Up & Verify OTP",
      caption: "Clean digital wireframes formalizing social login, phone entry, and 4-digit OTP hierarchy.",
      src: ppMidfi1,
    },
    {
      id: "pp-midfi-2",
      fidelity: "mid-fi",
      title: "Mid-Fi Wireframes · Home, Buy Pet & Pet Adoption",
      caption: "Structured digital IA for the 4-pillar home dashboard, breed listing cards, and adoption browse grid.",
      src: ppMidfi2,
    },
    {
      id: "pp-midfi-3",
      fidelity: "mid-fi",
      title: "Mid-Fi Wireframes · Supplies, Vet Consultation & Pet Details",
      caption: "Digital layouts for product detail screens, 24x7 vet discovery carousel, and symptom booking form.",
      src: ppMidfi3,
    },
    {
      id: "pp-midfi-4",
      fidelity: "mid-fi",
      title: "Mid-Fi Wireframes · Offer, Checkout & Payment",
      caption: "Refined digital wireframes for SAVE25 coupon selection, itemized checkout, and card/UPI payment.",
      src: ppMidfi4,
    },
    {
      id: "pp-hifi-1",
      fidelity: "hi-fi",
      title: "Splash & Onboarding",
      caption: "Warm earthy-brown brand splash screen leading into quick phone sign-in.",
      src: ppHifi1,
    },
    {
      id: "pp-hifi-2",
      fidelity: "hi-fi",
      title: "Onboarding & OTP Verification",
      caption: "Active phone login state and 4-digit OTP entry screen.",
      src: ppHifi2,
    },
    {
      id: "pp-hifi-3",
      fidelity: "hi-fi",
      title: "OTP Entered & Home Screen",
      caption: "Location-aware home hub uniting Pet Buying, Accessories, Adoption, and 24x7 Vet access.",
      src: ppHifi3,
    },
    {
      id: "pp-hifi-4",
      fidelity: "hi-fi",
      title: "Buy Pet & Pet Adoption",
      caption: "Dedicated species categories (Dogs, Cats, Reptiles, Birds) alongside a warm Pet Adoption gallery.",
      src: ppHifi4,
    },
    {
      id: "pp-hifi-5",
      fidelity: "hi-fi",
      title: "Trusted Brands & Product List",
      caption: "Top pet care brands (Pedigree, Royal Canin, Zoetis, Virbac) and scannable supplies catalog.",
      src: ppHifi5,
    },
    {
      id: "pp-hifi-6",
      fidelity: "hi-fi",
      title: "Product Details & Cart",
      caption: "Transparent medication/food specifications paired with a clean cart summary.",
      src: ppHifi6,
    },
    {
      id: "pp-hifi-7",
      fidelity: "hi-fi",
      title: "Apply Coupon (SAVE25)",
      caption: "Frictionless coupon entry supporting both instant discount validation and skip-offer checkout.",
      src: ppHifi7,
    },
    {
      id: "pp-hifi-8",
      fidelity: "hi-fi",
      title: "Delivery Location & Map Selector",
      caption: "Saved addresses paired with interactive pin-drop location selection.",
      src: ppHifi8,
    },
    {
      id: "pp-hifi-9",
      fidelity: "hi-fi",
      title: "Delivery Details Form",
      caption: "Clean empty and filled delivery detail states with clear field hierarchy.",
      src: ppHifi9,
    },
    {
      id: "pp-hifi-10",
      fidelity: "hi-fi",
      title: "Order History & Order Details",
      caption: "Complete order timeline and itemized receipt views.",
      src: ppHifi10,
    },
    {
      id: "pp-hifi-11",
      fidelity: "hi-fi",
      title: "Track Order & Add Rating",
      caption: "Live delivery status tracker and quick post-delivery star rating flow.",
      src: ppHifi11,
    },
    {
      id: "pp-hifi-12",
      fidelity: "hi-fi",
      title: "Rated Confirmation & Vet Profile",
      caption: "Feedback confirmation and verified veterinarian profile with ratings and transparent fee.",
      src: ppHifi12,
    },
    {
      id: "pp-hifi-13",
      fidelity: "hi-fi",
      title: "24x7 Vet Services Booking Form",
      caption: "Dr. Kapoor Vet Services booking screen with pet type selector and symptom photo upload.",
      src: ppHifi13,
    },
    {
      id: "pp-hifi-14",
      fidelity: "hi-fi",
      title: "In-App Vet Chat & Live Video Call",
      caption: "Real-time text chat with pet photo sharing transitioning into a 24x7 live video consultation.",
      src: ppHifi14,
    },
    {
      id: "pp-hifi-15",
      fidelity: "hi-fi",
      title: "Profile & Order Confirmation",
      caption: "User account hub and reassuring order confirmation state.",
      src: ppHifi15,
    },
    {
      id: "pp-hifi-16",
      fidelity: "hi-fi",
      title: "Empty & No-Data States",
      caption: "Thoughtful fallback states guiding users cleanly when lists or searches are empty.",
      src: ppHifi16,
    },
  ],
};

function getFidelityBadge(fidelity: Fidelity, accentColor: string): { label: string; color: string } {
  if (fidelity === "lo-fi") {
    return { label: "Lo-Fi Sketch", color: "var(--color-champagne)" };
  }
  if (fidelity === "mid-fi") {
    return { label: "Mid-Fi Wireframe", color: "var(--color-lavender)" };
  }
  return { label: "Hi-Fi UI", color: accentColor };
}

export function WireframeGallery({
  projectId,
  accentColor,
  stepLabel,
  heading,
  subtitle,
}: {
  projectId: WireframeProjectId;
  accentColor: string;
  stepLabel: string;
  heading: string;
  subtitle: string;
}) {
  const items = GALLERY_DATA[projectId];
  const [filter, setFilter] = useState<FidelityFilter>("all");
  const [expanded, setExpanded] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lofiCount = items.filter((i) => i.fidelity === "lo-fi").length;
  const midfiCount = items.filter((i) => i.fidelity === "mid-fi").length;
  const hifiCount = items.filter((i) => i.fidelity === "hi-fi").length;

  const filtered = filter === "all" ? items : items.filter((i) => i.fidelity === filter);
  const initialLimit = 6;
  const showExpandButton = !expanded && filtered.length > initialLimit;
  const visibleItems = showExpandButton ? filtered.slice(0, initialLimit) : filtered;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, filtered.length]);

  const activeLightboxItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;
  const activeBadge = activeLightboxItem
    ? getFidelityBadge(activeLightboxItem.fidelity, accentColor)
    : null;

  return (
    <section className="cs-block-grid">
      <div className="cs-block-head">
        <p className="eyebrow">{stepLabel}</p>
        <h2>{heading}</h2>
        <p style={{ margin: "12px 0 0", fontSize: "0.86rem", color: "var(--color-text-muted)", lineHeight: 1.55 }}>
          {subtitle}
        </p>
      </div>

      <div className="cs-block-body">
        <div className="tab-strip">
          <button
            type="button"
            onClick={() => {
              setFilter("all");
              setExpanded(false);
            }}
            className={`pill filter-pill ${filter === "all" ? "active" : ""}`}
          >
            All ({items.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setFilter("lo-fi");
              setExpanded(true);
            }}
            className={`pill filter-pill ${filter === "lo-fi" ? "active" : ""}`}
          >
            Lo-Fi ({lofiCount})
          </button>
          <button
            type="button"
            onClick={() => {
              setFilter("mid-fi");
              setExpanded(true);
            }}
            className={`pill filter-pill ${filter === "mid-fi" ? "active" : ""}`}
          >
            Mid-Fi ({midfiCount})
          </button>
          <button
            type="button"
            onClick={() => {
              setFilter("hi-fi");
              setExpanded(false);
            }}
            className={`pill filter-pill ${filter === "hi-fi" ? "active" : ""}`}
          >
            Hi-Fi ({hifiCount})
          </button>
        </div>

        <div className="wf-grid">
          {visibleItems.map((item, idx) => {
            const badge = getFidelityBadge(item.fidelity, accentColor);
            const stageClass =
              item.fidelity === "hi-fi"
                ? "is-hifi"
                : item.fidelity === "mid-fi"
                  ? "is-midfi"
                  : "is-sketch";

            return (
              <article
                key={item.id}
                className={`wf-card ${item.wide ? "wf-card-wide" : ""}`}
              >
                <button
                  type="button"
                  className="wf-card-btn"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Inspect ${item.title} full screen`}
                >
                  <div className="wf-card-bar">
                    <div className="wf-card-tags">
                      <span className="eyebrow" style={{ color: badge.color }}>
                        {String(idx + 1).padStart(2, "0")} · {badge.label}
                      </span>
                    </div>
                    <span className="audit-zoom-hint">Expand ↗</span>
                  </div>

                  <div className={`wf-stage ${stageClass}`}>
                    <Image
                      src={item.src}
                      alt={item.title}
                      placeholder="blur"
                      sizes={
                        item.wide
                          ? "(max-width: 767px) 100vw, 960px"
                          : "(max-width: 767px) 100vw, 480px"
                      }
                      className={`wf-img ${item.fidelity === "hi-fi" ? "wf-img-hifi" : "wf-img-sketch"}`}
                    />
                  </div>

                  <div className="wf-card-meta">
                    <h3>{item.title}</h3>
                    <p>{item.caption}</p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {showExpandButton && (
          <div style={{ marginTop: 20, display: "flex", justifyContent: "center" }}>
            <button
              type="button"
              className="pill pill-outline"
              onClick={() => setExpanded(true)}
            >
              Show all {filtered.length}{" "}
              {filter === "hi-fi" ? "Hi-Fi screens" : "Lo-Fi, Mid-Fi & Hi-Fi boards"} ↓
            </button>
          </div>
        )}
      </div>

      {activeLightboxItem &&
        activeBadge &&
        lightboxIdx !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="audit-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeLightboxItem.title} preview`}
            onClick={() => setLightboxIdx(null)}
          >
            <div className="audit-lightbox-inner" onClick={(e) => e.stopPropagation()}>
              <div className="audit-lightbox-head">
                <div>
                  <span className="eyebrow" style={{ color: activeBadge.color }}>
                    {activeBadge.label} · {lightboxIdx + 1} / {filtered.length}
                  </span>
                  <div style={{ fontSize: "1rem", fontWeight: 500, marginTop: 4 }}>
                    {activeLightboxItem.title}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                    }
                    className="pill pill-outline"
                    style={{ height: 32, fontSize: "0.78rem" }}
                    aria-label="Previous wireframe"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                    className="pill pill-outline"
                    style={{ height: 32, fontSize: "0.78rem" }}
                    aria-label="Next wireframe"
                  >
                    Next →
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(null)}
                    className="pill pill-outline"
                    style={{ height: 32, fontSize: "0.78rem" }}
                    aria-label="Close preview"
                  >
                    Close ✕
                  </button>
                </div>
              </div>

              <div
                className={`audit-lightbox-body ${
                  activeLightboxItem.fidelity === "hi-fi" ? "wf-lightbox-hifi" : "wf-lightbox-sketch"
                }`}
              >
                <Image
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  sizes="92vw"
                  className="audit-lightbox-img"
                />
              </div>

              <p style={{ margin: "12px 0 0", fontSize: "0.86rem", color: "var(--color-text-muted)" }}>
                {activeLightboxItem.caption}
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
