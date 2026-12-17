"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import type { CaseStudy, SpecscartAudit } from "@/data/portfolio";
import { WireframeGallery } from "./WireframeGallery";

import landingBefore from "../../public/specscart/01-landing-before.png";
import landingAfter from "../../public/specscart/01-landing-after.png";
import styleBefore from "../../public/specscart/02-style-before.png";
import styleAfter from "../../public/specscart/02-style-after.png";
import offersBefore from "../../public/specscart/03-offers-before.png";
import offersAfter from "../../public/specscart/03-offers-after.png";
import videosBefore from "../../public/specscart/04-videos-before.png";
import videosAfter from "../../public/specscart/04-videos-after.png";
import faqsBefore from "../../public/specscart/05-faqs-before.png";
import faqsAfter from "../../public/specscart/05-faqs-after.png";
import footerBefore from "../../public/specscart/06-footer-before.png";
import footerAfter from "../../public/specscart/06-footer-after.png";

import daHero from "../../public/case-studies/days-ahead/01-hero.png";
import daRituals from "../../public/case-studies/days-ahead/02-quick-rituals.png";
import daProof from "../../public/case-studies/days-ahead/03-proof-over-puff.png";
import daResults from "../../public/case-studies/days-ahead/04-our-results.png";
import daPdp from "../../public/case-studies/days-ahead/05-pdp.png";

import sqHero from "../../public/case-studies/skinq/01-hero.png";
import sqProof from "../../public/case-studies/skinq/02-proof-over-promise.png";
import sqBestsellers from "../../public/case-studies/skinq/03-bestsellers.png";
import sqConcerns from "../../public/case-studies/skinq/04-concerns.png";
import sqAi from "../../public/case-studies/skinq/05-ai-assessment.png";
import sqPdp from "../../public/case-studies/skinq/06-pdp.png";

const LIVE_SCREEN_IMAGES: Record<string, Record<string, StaticImageData>> = {
  "days-ahead": {
    hero: daHero,
    rituals: daRituals,
    proof: daProof,
    results: daResults,
    pdp: daPdp,
  },
  skinq: {
    hero: sqHero,
    proof: sqProof,
    bestsellers: sqBestsellers,
    concerns: sqConcerns,
    ai: sqAi,
    pdp: sqPdp,
  },
};

const SPECSCART_IMAGES: Record<
  string,
  { before: StaticImageData; after: StaticImageData; beforeAlt: string; afterAlt: string }
> = {
  landing: {
    before: landingBefore,
    after: landingAfter,
    beforeAlt: "Specscart original landing page before redesign",
    afterAlt: "Specscart redesigned landing page with Summertime Hues hero and prominent Log In / Sign Up pills",
  },
  style: {
    before: styleBefore,
    after: styleAfter,
    beforeAlt: "Specscart original Choose Style plain text strip before redesign",
    afterAlt: "Specscart redesigned Choose Your Style horizontal frame carousel",
  },
  offers: {
    before: offersBefore,
    after: offersAfter,
    beforeAlt: "Specscart original offers paragraph and purple promotional banners before redesign",
    afterAlt: "Specscart redesigned offers section with 3 scannable value pillars and clean product cards",
  },
  videos: {
    before: videosBefore,
    after: videosAfter,
    beforeAlt: "Specscart original video player with horizontal thumbnail strip before redesign",
    afterAlt: "Specscart redesigned teal video block with vertical thumbnail rail and centered copy",
  },
  faqs: {
    before: faqsBefore,
    after: faqsAfter,
    beforeAlt: "Specscart original rectangular FAQ rows with plus icons before redesign",
    afterAlt: "Specscart redesigned rounded FAQ accordion rows with downward chevron indicators",
  },
  footer: {
    before: footerBefore,
    after: footerAfter,
    beforeAlt: "Specscart original footer layout before redesign",
    afterAlt: "Specscart redesigned symmetrical footer with centered logo and 5 clean columns",
  },
};

function DonutSvg({ pct, color }: { pct: number; color: string }) {
  const r = 24;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" style={{ flexShrink: 0 }} aria-label={`${pct}% Yes`}>
      <circle cx="30" cy="30" r={r} fill="none" stroke="rgba(255, 183, 77, 0.25)" strokeWidth="6" />
      <circle
        cx="30"
        cy="30"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeDasharray={`${dash.toFixed(1)} ${c.toFixed(1)}`}
        strokeLinecap="round"
        transform="rotate(-90 30 30)"
      />
      <text x="30" y="34" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">
        {pct}%
      </text>
    </svg>
  );
}

function MedTrackView({ cs }: { cs: CaseStudy }) {
  const s = cs.medtrack!;
  const [flowKey, setFlowKey] = useState<"ai" | "manual">("ai");
  const [screenId, setScreenId] = useState(s.screenWalkthrough[0].id);

  const activeFlow = s.taskFlows[flowKey];
  const activeScreen = s.screenWalkthrough.find((x) => x.id === screenId) ?? s.screenWalkthrough[0];

  return (
    <div className="container cs-sections">
      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">01 / Overview</p>
          <h2>Problem &amp; Approach</h2>
        </div>
        <div className="cs-block-body grid-3">
          <div className="cs-panel">
            <h3>Problem Statement</h3>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-muted)" }}>{s.problemStatement}</p>
          </div>
          <div className="cs-panel">
            <h3>Possible Solution</h3>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-muted)" }}>{s.possibleSolution}</p>
          </div>
          <div className="cs-panel">
            <h3>The Approach</h3>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-muted)" }}>{s.approach}</p>
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">02 / Methodology</p>
          <h2>Design Process</h2>
        </div>
        <div className="cs-block-body grid-5">
          {s.designProcess.map((p) => (
            <div key={p.step} className="cs-panel" style={{ padding: 18 }}>
              <div className="eyebrow" style={{ color: cs.accent, marginBottom: 8 }}>
                {p.step}
              </div>
              <h3 style={{ marginBottom: 8 }}>{p.name}</h3>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: "0.8rem", color: "var(--color-text-muted)", display: "grid", gap: 4 }}>
                {p.activities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">03 / Empathize</p>
          <h2>User Survey (90% Validation)</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="grid-3">
            {s.surveyStats.map((st) => (
              <div key={st.label} className="donut-card">
                <div className="donut-head">
                  <DonutSvg pct={st.yes} color={cs.accent} />
                  <div>
                    <strong style={{ fontSize: "0.9rem", fontWeight: 500 }}>{st.label}</strong>
                    <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>
                      Yes {st.yes}% · No {st.no}%
                    </div>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--color-text-muted)" }}>{st.insight}</p>
              </div>
            ))}
          </div>

          <div className="cs-panel" style={{ borderLeft: "3px solid #FFB74D" }}>
            <p className="eyebrow" style={{ color: "#FFB74D", marginBottom: 8 }}>
              Research-Driven Restraint
            </p>
            <h3>{s.counterInsight.title}</h3>
            <p className="cs-prose" style={{ fontSize: "0.94rem" }}>
              {s.counterInsight.body}
            </p>
          </div>

          <div className="grid-2">
            <div className="cs-panel">
              <h3>6 Key Features Derived</h3>
              <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: "0.88rem", color: "var(--color-text-muted)", display: "grid", gap: 6 }}>
                {s.keyFeaturesDerived.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="cs-panel">
              <h3>All 8 Survey Questions</h3>
              <ol style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: "0.84rem", color: "var(--color-text-muted)", display: "grid", gap: 6 }}>
                {s.surveyQuestions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">04 / Define</p>
          <h2>Personas &amp; Empathy Map</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="grid-2">
            {s.personas.map((p) => (
              <div
                key={p.name}
                className="cs-panel"
                style={{ borderTop: `2px solid ${p.tone === "lavender" ? "#AEA8FE" : "#00897B"}` }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
                  <h3 style={{ margin: 0 }}>
                    {p.name} — {p.archetype}
                  </h3>
                  <span className="tag-chip">
                    {p.age} · {p.role}
                  </span>
                </div>
                <p style={{ fontSize: "0.88rem", color: "var(--color-text-muted)", margin: "0 0 8px" }}>
                  <strong style={{ color: "var(--color-text)" }}>Challenges:</strong> {p.challenges}
                </p>
                <p style={{ fontSize: "0.88rem", color: "var(--color-text-muted)", margin: "0 0 8px" }}>
                  <strong style={{ color: "var(--color-text)" }}>Goals:</strong> {p.goals}
                </p>
                <p style={{ fontSize: "0.88rem", color: "var(--color-text-muted)", margin: 0 }}>
                  <strong style={{ color: "var(--color-text)" }}>Why MedTrack?</strong> {p.whyApp}
                </p>
              </div>
            ))}
          </div>

          <div className="grid-4">
            {(
              [
                ["Says", s.empathyMap.says],
                ["Thinks", s.empathyMap.thinks],
                ["Does", s.empathyMap.does],
                ["Feels", s.empathyMap.feels],
              ] as [string, string[]][]
            ).map(([quad, items]) => (
              <div key={quad} className="cs-panel" style={{ padding: 18 }}>
                <p className="eyebrow" style={{ color: cs.accent, marginBottom: 10 }}>
                  {quad}
                </p>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: "0.82rem", color: "var(--color-text-muted)", display: "grid", gap: 7 }}>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">05 / Architecture</p>
          <h2>AI vs. Manual Task Flows</h2>
        </div>
        <div className="cs-block-body">
          <div className="tab-strip">
            <button
              type="button"
              onClick={() => setFlowKey("ai")}
              className={`pill filter-pill ${flowKey === "ai" ? "active" : ""}`}
            >
              AI Prescription Scan
            </button>
            <button
              type="button"
              onClick={() => setFlowKey("manual")}
              className={`pill filter-pill ${flowKey === "manual" ? "active" : ""}`}
            >
              Manual Input
            </button>
          </div>
          <div className="cs-panel">
            <h3 style={{ marginBottom: 4 }}>{activeFlow.title}</h3>
            <p style={{ margin: "0 0 16px", fontSize: "0.86rem", color: "var(--color-text-muted)" }}>
              {activeFlow.subtitle}
            </p>
            <div className="flow-steps">
              {activeFlow.steps.map((st, idx) => (
                <span key={st} className="flow-item">
                  {idx > 0 && <span className="flow-arrow">→</span>}
                  <span
                    className="flow-node"
                    style={
                      idx === activeFlow.steps.length - 1
                        ? { background: "#00897B", color: "#fff", borderColor: "#00897B" }
                        : undefined
                    }
                  >
                    {idx + 1}. {st}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">06 / Interface</p>
          <h2>Annotated Hi-Fi Walkthrough</h2>
        </div>
        <div className="cs-block-body">
          <div className="tab-strip">
            {s.screenWalkthrough.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScreenId(sc.id)}
                className={`pill filter-pill ${screenId === sc.id ? "active" : ""}`}
              >
                {sc.label}
              </button>
            ))}
          </div>
          <div className="cs-panel">
            <div className="walkthrough-split">
              <div>
                <p className="eyebrow" style={{ color: cs.accent, marginBottom: 8 }}>
                  {activeScreen.label}
                </p>
                <h3 style={{ fontSize: "1.15rem", marginBottom: 12 }}>{activeScreen.title}</h3>
                <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 10, color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
                  {activeScreen.annotations.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
              <div className="phone-device">
                <div className="phone-notch" />
                {screenId === "home" && (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, color: "#00897B", marginBottom: 12 }}>
                      <span>MedTracK</span>
                      <span>12:30</span>
                    </div>
                    <div style={{ background: "#F0FAF8", borderRadius: 12, padding: 16, textAlign: "center", marginBottom: 12, fontWeight: 600 }}>
                      Let&apos;s get started with MedTrack by adding your medication reminders.
                    </div>
                    <div style={{ background: "#00897B", color: "#fff", textAlign: "center", padding: 10, borderRadius: 10, fontWeight: 600, marginBottom: 8 }}>
                      Add Reminders with AI
                    </div>
                    <div style={{ border: "1.5px solid #00897B", color: "#00897B", textAlign: "center", padding: 10, borderRadius: 10, fontWeight: 600 }}>
                      Add Reminders Manually
                    </div>
                  </>
                )}
                {screenId === "reminders" && (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <div>
                        <strong>Upcoming</strong>
                        <div style={{ fontSize: "0.68rem", color: "#696B79" }}>at 1:30 PM</div>
                      </div>
                      <span style={{ background: "#FFB74D", color: "#121C1B", padding: "3px 9px", borderRadius: 99, fontSize: "0.66rem", fontWeight: 700 }}>
                        Alerts ON
                      </span>
                    </div>
                    <div style={{ background: "#00897B", color: "#fff", padding: "8px 10px", borderRadius: 9, marginBottom: 6, display: "flex", justifyContent: "space-between" }}>
                      <span>Sinarest</span>
                      <strong>2/3 ✓</strong>
                    </div>
                    <div style={{ background: "#00897B", color: "#fff", padding: "8px 10px", borderRadius: 9, marginBottom: 6, display: "flex", justifyContent: "space-between" }}>
                      <span>Cetjoint</span>
                      <strong>2/2</strong>
                    </div>
                    <div style={{ background: "#F4F6F8", padding: "7px 10px", borderRadius: 8, marginBottom: 8, display: "flex", justifyContent: "space-between", fontSize: "0.7rem" }}>
                      <span>Gutokay · 1/3</span>
                      <span style={{ color: "#00897B", fontWeight: 600 }}>3:00 PM</span>
                    </div>
                    <div style={{ background: "#FFF8EC", padding: "7px 9px", borderRadius: 8, display: "flex", justifyContent: "space-between", fontSize: "0.7rem" }}>
                      <span>Dolo 650 (12% OFF)</span>
                      <strong style={{ color: "#00897B" }}>₹29 +</strong>
                    </div>
                  </>
                )}
                {screenId === "details" && (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <strong>← Paracetamol</strong>
                      <span style={{ color: "#00897B", fontWeight: 600 }}>Edit</span>
                    </div>
                    <div style={{ fontSize: "0.7rem", color: "#696B79", marginBottom: 8 }}>500mg · Progress 2 / 45</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 5, marginBottom: 10, textAlign: "center" }}>
                      <div style={{ background: "#00897B", color: "#fff", padding: "6px 4px", borderRadius: 8, fontSize: "0.65rem" }}>1 Tablet</div>
                      <div style={{ background: "#00897B", color: "#fff", padding: "6px 4px", borderRadius: 8, fontSize: "0.65rem" }}>3x / Day</div>
                      <div style={{ background: "#00897B", color: "#fff", padding: "6px 4px", borderRadius: 8, fontSize: "0.65rem" }}>15 Days</div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, textAlign: "center" }}>
                      <div style={{ background: "#F2F6F5", padding: 8, borderRadius: 8 }}>
                        <div style={{ fontSize: "0.64rem", color: "#696B79" }}>Success Rate</div>
                        <strong style={{ color: "#00897B" }}>100%</strong>
                      </div>
                      <div style={{ background: "#FFF8EC", padding: 8, borderRadius: 8 }}>
                        <div style={{ fontSize: "0.64rem", color: "#696B79" }}>Next take</div>
                        <strong style={{ color: "#B45309" }}>2h 25m</strong>
                      </div>
                    </div>
                  </>
                )}
                {screenId === "scan" && (
                  <>
                    <div style={{ fontWeight: 700, marginBottom: 8 }}>Scan Your Prescription</div>
                    <div style={{ background: "#121C1B", color: "#fff", borderRadius: 10, padding: 16, textAlign: "center", marginBottom: 10, border: "1px dashed #FFB74D" }}>
                      Rx Camera Viewfinder
                      <div style={{ fontSize: "0.66rem", opacity: 0.75, marginTop: 4 }}>Tap to scan prescription</div>
                    </div>
                    <div style={{ background: "#F2F6F5", borderRadius: 8, padding: 8, fontSize: "0.7rem", marginBottom: 6 }}>
                      Previously Scanned Prescriptions →
                    </div>
                    <div style={{ fontSize: "0.68rem", color: "#475569" }}>Inventory alert: 30 pills · Remind at 10 remaining</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WireframeGallery
        projectId="medtrack"
        accentColor="#5EEAD4"
        stepLabel="07 / Wireframes"
        heading="Lo-Fi, Mid-Fi & Hi-Fi Evolution"
        subtitle="Progression from hand-drawn paper sketches to structured digital mid-fi wireframes and final high-fidelity MedTrack screens."
      />

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">08 / Design System</p>
          <h2>Branding, Grid &amp; Figtree</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="grid-5">
            {s.designSystem.colors.map((c) => (
              <div key={c.hex} className="swatch-box">
                <div className="swatch-color" style={{ background: c.hex }} />
                <div className="swatch-info">
                  <strong>{c.name}</strong>
                  <code>{c.hex}</code>
                </div>
              </div>
            ))}
          </div>
          <div className="grid-2">
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Figtree Style</th>
                    <th>Size</th>
                    <th>Line Height</th>
                  </tr>
                </thead>
                <tbody>
                  {s.designSystem.typography.scale.map((r) => (
                    <tr key={r.name}>
                      <td>{r.name}</td>
                      <td>
                        <code>{r.size}</code>
                      </td>
                      <td>
                        <code>{r.lineHeight}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="cs-panel">
              <h3>Layout Grid &amp; Reflection</h3>
              <p style={{ margin: "0 0 14px", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
                {s.designSystem.grid.columns} Columns ({s.designSystem.grid.type}) · Margin {s.designSystem.grid.margin} · Gutter{" "}
                {s.designSystem.grid.gutter} · 17 Custom UI Icons
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 6, height: 40, marginBottom: 18 }}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} style={{ background: "rgba(0,137,123,0.22)" }} />
                ))}
              </div>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-soft)", paddingTop: 16, borderTop: "1px solid var(--color-border)" }}>
                {s.conclusion}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function HarvestlyView({ cs }: { cs: CaseStudy }) {
  const s = cs.harvestly!;
  const [tab, setTab] = useState(s.uiWalkthrough[0].id);
  const item = s.uiWalkthrough.find((w) => w.id === tab) ?? s.uiWalkthrough[0];

  return (
    <div className="container cs-sections">
      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">01 / Overview</p>
          <h2>Problem &amp; Objectives</h2>
        </div>
        <div className="cs-block-body grid-2">
          <div className="cs-panel">
            <h3>Problem Statement</h3>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--color-text-muted)" }}>{s.problemStatement}</p>
          </div>
          <div className="cs-panel">
            <h3>4 Core UX Objectives</h3>
            <ol style={{ margin: "8px 0 0", paddingLeft: 18, display: "grid", gap: 8, fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
              {s.uxObjectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">02 / Measurable Impact</p>
          <h2>Checkout 9 → 5 Steps</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="grid-4">
            {s.keyOutcomes.map((k) => (
              <div key={k.title} className="cs-panel" style={{ padding: 18 }}>
                <div className="stat-ratio gradient-tag">{k.metric}</div>
                <h3 style={{ margin: "10px 0 6px", fontSize: "0.92rem" }}>{k.title}</h3>
                <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--color-text-muted)" }}>{k.desc}</p>
              </div>
            ))}
          </div>
          <div className="grid-2">
            <div className="cs-panel">
              <p className="eyebrow" style={{ marginBottom: 10 }}>
                Before · Traditional E-Grocery (9 Steps)
              </p>
              <ol style={{ margin: 0, paddingLeft: 18, fontSize: "0.86rem", color: "var(--color-text-muted)", display: "grid", gap: 5 }}>
                {s.checkoutComparison.before.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ol>
            </div>
            <div className="cs-panel" style={{ borderColor: "rgba(129, 199, 132, 0.45)" }}>
              <p className="eyebrow" style={{ color: "#81C784", marginBottom: 10 }}>
                After · Harvestly Flow (5 Steps · −44%)
              </p>
              <ol style={{ margin: 0, paddingLeft: 18, fontSize: "0.9rem", color: "var(--color-text)", display: "grid", gap: 8 }}>
                {s.checkoutComparison.after.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">03 / UI Walkthrough</p>
          <h2>5-Module Shopping Journey</h2>
        </div>
        <div className="cs-block-body">
          <div className="tab-strip">
            {s.uiWalkthrough.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setTab(w.id)}
                className={`pill filter-pill ${tab === w.id ? "active" : ""}`}
              >
                {w.step}. {w.label}
              </button>
            ))}
          </div>
          <div className="cs-panel">
            <div className="walkthrough-split">
              <div>
                <p className="eyebrow" style={{ color: "#81C784", marginBottom: 8 }}>
                  Module {item.step} · {item.label}
                </p>
                <h3 style={{ fontSize: "1.2rem", marginBottom: 10 }}>{item.title}</h3>
                <p className="cs-prose" style={{ fontSize: "0.94rem" }}>
                  {item.description}
                </p>
              </div>
              <div className="phone-device">
                <div className="phone-notch" />
                {tab === "homepage" && (
                  <>
                    <div style={{ fontSize: "0.68rem", color: "#696B79", marginBottom: 8 }}>Gurugram · Sector 12</div>
                    <div style={{ background: "#2E7D32", color: "#fff", padding: 11, borderRadius: 10, marginBottom: 9 }}>
                      <div style={{ fontSize: "0.6rem", opacity: 0.85 }}>ONLY TODAY · VEGAN DAY</div>
                      <div style={{ fontWeight: 700, fontSize: "0.86rem" }}>Big Sale Up To 50% Off</div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, marginBottom: 9, textAlign: "center", fontSize: "0.7rem", fontWeight: 600, color: "#2E7D32" }}>
                      <div style={{ background: "#ECF7ED", padding: "7px 2px", borderRadius: 7 }}>Fruits</div>
                      <div style={{ background: "#ECF7ED", padding: "7px 2px", borderRadius: 7 }}>Veggies</div>
                      <div style={{ background: "#ECF7ED", padding: "7px 2px", borderRadius: 7 }}>Spices</div>
                    </div>
                    <div style={{ background: "#121417", color: "#fff", padding: "8px 11px", borderRadius: 99, display: "flex", justifyContent: "space-between", fontSize: "0.7rem", fontWeight: 600 }}>
                      <span>View Cart · 1 Item</span>
                      <span>→</span>
                    </div>
                  </>
                )}
                {tab === "product" && (
                  <>
                    <div style={{ background: "#ECF7ED", borderRadius: 10, padding: 16, textAlign: "center", marginBottom: 9, fontSize: "1.8rem" }}>🍋</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <strong>Lemon (220g–250g)</strong>
                      <span style={{ color: "#2E7D32", fontWeight: 700, fontSize: "0.66rem" }}>21% OFF</span>
                    </div>
                    <div style={{ margin: "4px 0 9px" }}>
                      <strong style={{ color: "#2E7D32" }}>₹16</strong> <s style={{ color: "#696B79", fontSize: "0.7rem" }}>MRP ₹22</s>
                    </div>
                    <div style={{ background: "#F4F6F8", padding: 8, borderRadius: 7, fontSize: "0.68rem", color: "#475569", marginBottom: 9 }}>
                      <strong>Health Benefits:</strong> Rich in Vitamin C.
                    </div>
                    <div style={{ background: "#2E7D32", color: "#fff", textAlign: "center", padding: 8, borderRadius: 9, fontWeight: 600 }}>
                      Add to Cart
                    </div>
                  </>
                )}
                {tab === "cart" && (
                  <>
                    <div style={{ fontWeight: 700, marginBottom: 8 }}>My Cart · Garden Tomato</div>
                    <div style={{ fontSize: "0.72rem", display: "grid", gap: 5, marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span>Items total</span>
                        <span>
                          <s>₹65</s> <strong>₹51</strong>
                        </span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", color: "#696B79" }}>
                        <span>Delivery charge</span>
                        <span>₹30</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", color: "#696B79" }}>
                        <span>Handling charge</span>
                        <span>₹11</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #E2E8F0", paddingTop: 6, fontWeight: 700 }}>
                        <span>Grand total</span>
                        <span style={{ color: "#2E7D32" }}>₹72</span>
                      </div>
                    </div>
                    <div style={{ background: "#2E7D32", color: "#fff", textAlign: "center", padding: 8, borderRadius: 9, fontWeight: 600 }}>
                      Buy Now
                    </div>
                  </>
                )}
                {tab === "address" && (
                  <>
                    <div style={{ fontWeight: 700, marginBottom: 8 }}>Select Delivery Location</div>
                    <div style={{ background: "#ECF7ED", color: "#2E7D32", padding: 8, borderRadius: 8, fontWeight: 600, fontSize: "0.7rem", marginBottom: 8 }}>
                      ◎ Use Current Location ›<div style={{ fontWeight: 400, fontSize: "0.64rem", color: "#475569" }}>Sector 12, Gurugram</div>
                    </div>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 8 }}>
                      <span style={{ background: "#2E7D32", color: "#fff", padding: "3px 9px", borderRadius: 99, fontSize: "0.66rem" }}>Home</span>
                      <span style={{ background: "#F1F5F9", padding: "3px 9px", borderRadius: 99, fontSize: "0.66rem" }}>Work</span>
                      <span style={{ background: "#F1F5F9", padding: "3px 9px", borderRadius: 99, fontSize: "0.66rem" }}>Hotel</span>
                      <span style={{ background: "#F1F5F9", padding: "3px 9px", borderRadius: 99, fontSize: "0.66rem" }}>Other</span>
                    </div>
                    <div style={{ fontSize: "0.68rem", color: "#475569" }}>Ordering for: Myself · 246/56A, Sector 16</div>
                  </>
                )}
                {tab === "payment" && (
                  <>
                    <div style={{ background: "#FEF3C7", borderRadius: 9, padding: 10, textAlign: "center", marginBottom: 9 }}>
                      <span style={{ background: "#2E7D32", color: "#fff", padding: "3px 9px", borderRadius: 99, fontSize: "0.66rem", fontWeight: 600 }}>
                        Arriving in 10 minutes
                      </span>
                      <div style={{ fontSize: "0.68rem", marginTop: 6, fontWeight: 600 }}>Gaurav Jamini · Delivery Partner</div>
                    </div>
                    <div style={{ fontSize: "0.68rem", color: "#475569", marginBottom: 6 }}>Visa •••• 8932 · Paytm / GPay / PhonePe</div>
                    <div style={{ display: "flex", gap: 6, fontSize: "0.68rem" }}>
                      <span style={{ border: "1px solid #2E7D32", color: "#2E7D32", padding: "3px 8px", borderRadius: 6 }}>₹10</span>
                      <span style={{ background: "#2E7D32", color: "#fff", padding: "3px 8px", borderRadius: 6 }}>₹50</span>
                      <span style={{ border: "1px solid #CBD5E1", padding: "3px 8px", borderRadius: 6 }}>₹75</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WireframeGallery
        projectId="harvestly"
        accentColor="#81C784"
        stepLabel="04 / Wireframes"
        heading="Lo-Fi, Mid-Fi & Hi-Fi Evolution"
        subtitle="All 3 paper sketch sheets, 3 structured digital mid-fi wireframe boards, and 10 high-fidelity Harvestly app boards."
      />

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">05 / Process &amp; System</p>
          <h2>Wireframes &amp; Brand Identity</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="grid-5">
            {s.designProcess.map((p) => (
              <div key={p.step} className="cs-panel" style={{ padding: 18 }}>
                <div className="eyebrow" style={{ color: "#81C784", marginBottom: 6 }}>
                  {p.step}
                </div>
                <h3>{p.name}</h3>
                <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted)" }}>{p.activities.join(" · ")}</div>
              </div>
            ))}
          </div>
          <div className="grid-2">
            <div className="cs-panel" style={{ borderLeft: "3px solid #2E7D32" }}>
              <h3>Why Green as a Primary Color?</h3>
              <p style={{ margin: "0 0 14px", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
                {s.designSystem.primaryRationale}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <span className="tag-chip" style={{ borderColor: "#2E7D32", color: "#81C784" }}>
                  Fresh Leaf Green #2E7D32
                </span>
                <span className="tag-chip">Lato · 10–32 pt</span>
                <span className="tag-chip">Regular · Medium · Semi Bold</span>
              </div>
            </div>
            <div className="cs-panel">
              <h3>12 Paper Wireframes &amp; Tools</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                {s.designSystem.wireframeScreens.map((w) => (
                  <span key={w} className="tag-chip">
                    {w}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: "0.82rem", color: "var(--color-text-muted)", borderTop: "1px solid var(--color-border)", paddingTop: 10 }}>
                Tools: {s.tools.map((t) => `${t.name} (${t.role})`).join(" · ")}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PawsitivelyView({ cs }: { cs: CaseStudy }) {
  const s = cs.pawsitively!;
  const affinityKeys = Object.keys(s.affinityMap);
  const [affFilter, setAffFilter] = useState<string>("all");
  const [branchIdx, setBranchIdx] = useState(0);

  const visibleAffKeys = affFilter === "all" ? affinityKeys : [affFilter];
  const branch = s.userFlow.branches[branchIdx];
  const flowSteps = ["Home Page", branch.name, ...branch.steps];

  return (
    <div className="container cs-sections">
      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">01 / Overview</p>
          <h2>Problem &amp; Hypothesis</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 18 }}>
          <div className="cs-panel">
            <h3>Problem Statement</h3>
            <p className="cs-prose" style={{ fontSize: "0.94rem" }}>
              {s.problemStatement}
            </p>
          </div>
          <div className="grid-2">
            {s.hypothesisPoints.map((pt, i) => (
              <div key={pt} className="cs-panel" style={{ padding: 18 }}>
                <span className="eyebrow" style={{ color: "#D7A86E" }}>
                  0{i + 1}
                </span>
                <p style={{ margin: "8px 0 0", fontSize: "0.88rem", color: "var(--color-text-soft)" }}>{pt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">02 / Research</p>
          <h2>Play Store Audit &amp; Survey Metrics</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="grid-3">
            {s.secondaryResearch.appsAudited.map((a) => (
              <div key={a.name} className="cs-panel" style={{ padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <strong style={{ fontSize: "0.88rem", fontWeight: 500 }}>{a.name}</strong>
                  <span className="tag-chip">{a.rating}</span>
                </div>
                <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--color-text-muted)" }}>{a.issues}</p>
              </div>
            ))}
          </div>

          <div className="grid-3">
            {s.surveyStats.map((st) => (
              <div key={st.label} className="cs-panel" style={{ padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span className="stat-ratio" style={{ color: "#D7A86E" }}>
                    {st.ratio}
                  </span>
                  <span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>{st.pct}%</span>
                </div>
                <div className="stat-track">
                  <div className="stat-fill" style={{ width: `${st.pct}%`, background: "#D7A86E" }} />
                </div>
                <div style={{ fontSize: "0.84rem", color: "var(--color-text-soft)" }}>{st.label}</div>
              </div>
            ))}
          </div>

          <div className="cs-panel" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <div style={{ maxWidth: "36rem" }}>
              <h3>5 In-Depth User Interviews (18+ Diverse Ages)</h3>
              <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: "0.86rem", color: "var(--color-text-muted)", display: "grid", gap: 4 }}>
                {s.interviewInsights.map((ins) => (
                  <li key={ins}>{ins}</li>
                ))}
              </ul>
            </div>
            {cs.externalLinks && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <a className="pill pill-outline" href={cs.externalLinks.survey} target="_blank" rel="noopener noreferrer">
                  Survey Form ↗
                </a>
                <a className="pill pill-outline" href={cs.externalLinks.interviewGuide} target="_blank" rel="noopener noreferrer">
                  Interview Guide ↗
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">03 / Analyze</p>
          <h2>Persona, Affinity &amp; Competitors</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="cs-panel" style={{ borderLeft: "3px solid #D7A86E" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: "1.15rem" }}>{s.persona.name}</h3>
                <div style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
                  {s.persona.age} · {s.persona.occupation} · Pet: {s.persona.petName}
                </div>
              </div>
              <span className="tag-chip" style={{ borderColor: "var(--color-border-strong)", color: "var(--color-text)" }}>
                &ldquo;{s.persona.quote}&rdquo;
              </span>
            </div>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-soft)" }}>{s.persona.bio}</p>
          </div>

          <div>
            <div className="tab-strip">
              <button
                type="button"
                onClick={() => setAffFilter("all")}
                className={`pill filter-pill ${affFilter === "all" ? "active" : ""}`}
              >
                All Affinity Notes
              </button>
              {affinityKeys.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setAffFilter(k)}
                  className={`pill filter-pill ${affFilter === k ? "active" : ""}`}
                >
                  {k}
                </button>
              ))}
            </div>
            <div className="grid-2">
              {visibleAffKeys.map((k) => (
                <div key={k} className="cs-panel" style={{ padding: 18 }}>
                  <p className="eyebrow" style={{ color: "#D7A86E", marginBottom: 8 }}>
                    {k}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: 16, display: "grid", gap: 7, fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                    {s.affinityMap[k].map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  {s.competitiveAnalysis.competitors.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.competitiveAnalysis.rows.map((r) => (
                  <tr key={r.feature}>
                    <td>{r.feature}</td>
                    {r.values.map((v, idx) => (
                      <td
                        key={idx}
                        style={
                          idx === 3
                            ? { background: "rgba(112, 80, 255, 0.12)", color: "var(--color-text)", fontWeight: 500 }
                            : { color: "var(--color-text-muted)" }
                        }
                      >
                        {v ? "✓ Included" : "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">04 / Ideate &amp; System</p>
          <h2>Features, Flows &amp; Brand</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="grid-2">
            {s.features.map((f, i) => (
              <div key={f.title} className="cs-panel">
                <p className="eyebrow" style={{ color: "#D7A86E", marginBottom: 6 }}>
                  Feature 0{i + 1}
                </p>
                <h3>{f.title}</h3>
                <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--color-text-muted)" }}>{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="cs-panel">
            <h3>Interactive User Flow Explorer</h3>
            <p style={{ margin: "0 0 14px", fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
              Entry: {s.userFlow.entry.join(" → ")}
            </p>
            <div className="tab-strip">
              {s.userFlow.branches.map((b, i) => (
                <button
                  key={b.name}
                  type="button"
                  onClick={() => setBranchIdx(i)}
                  className={`pill filter-pill ${branchIdx === i ? "active" : ""}`}
                >
                  {b.name}
                </button>
              ))}
            </div>
            <div className="flow-steps">
              {flowSteps.map((st, i) => (
                <span key={`${st}-${i}`} className="flow-item">
                  {i > 0 && <span className="flow-arrow">→</span>}
                  <span
                    className="flow-node"
                    style={
                      i === flowSteps.length - 1
                        ? { background: "#795548", color: "#fff", borderColor: "#795548" }
                        : undefined
                    }
                  >
                    {st}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="cs-panel" style={{ borderLeft: "3px solid #795548" }}>
            <h3>Warm Earthy Brown + Roboto (10–32 pt) · 32 Hi-Fi Screens</h3>
            <p style={{ margin: "0 0 12px", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
              {s.designSystem.primaryRationale}
            </p>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-soft)", paddingTop: 12, borderTop: "1px solid var(--color-border)" }}>
              {s.conclusion}
            </p>
          </div>
        </div>
      </section>
      <WireframeGallery
        projectId="pawsitively-perfect"
        accentColor="#D7A86E"
        stepLabel="05 / Wireframes"
        heading="Lo-Fi, Mid-Fi & Hi-Fi Evolution"
        subtitle="All 4 paper sketch sheets, 4 structured mid-fi wireframe boards, and 16 high-fidelity screen boards across 32 app screens."
      />
    </div>
  );
}

function SpecscartAuditCard({ audit }: { audit: SpecscartAudit }) {
  const [mode, setMode] = useState<"before" | "after" | "compare">("before");
  const [lightboxSide, setLightboxSide] = useState<"before" | "after" | null>(null);

  const images = SPECSCART_IMAGES[audit.id];

  useEffect(() => {
    if (!lightboxSide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSide(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxSide]);

  return (
    <article className="cs-panel">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <div>
          <span className="eyebrow" style={{ color: "#0D9488" }}>
            Heuristic {audit.number}
          </span>
          <h3 style={{ fontSize: "1.15rem", margin: "4px 0 0" }}>{audit.title}</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          <button
            type="button"
            onClick={() => setMode("before")}
            className={`pill filter-pill ${mode === "before" ? "active" : ""}`}
            style={{ height: 32, fontSize: "0.78rem" }}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => setMode("after")}
            className={`pill filter-pill ${mode === "after" ? "active" : ""}`}
            style={{ height: 32, fontSize: "0.78rem" }}
          >
            After Redesign
          </button>
          <button
            type="button"
            onClick={() => setMode("compare")}
            className={`pill filter-pill ${mode === "compare" ? "active" : ""}`}
            style={{ height: 32, fontSize: "0.78rem" }}
          >
            Compare
          </button>
        </div>
      </div>

      <ol style={{ margin: "0 0 18px", paddingLeft: 18, fontSize: "0.88rem", color: "var(--color-text-muted)", display: "grid", gap: 5 }}>
        {audit.findings.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ol>

      {images && mode !== "compare" && (
        <div className="audit-media-wrap">
          <button
            type="button"
            className={`audit-media-frame ${mode === "after" ? "is-after" : ""}`}
            onClick={() => setLightboxSide(mode)}
            aria-label={`Expand ${audit.title} ${mode === "before" ? "Before" : "After Redesign"} screenshot`}
          >
            <div className="audit-media-bar">
              <span className="eyebrow" style={{ color: mode === "after" ? "#5EEAD4" : "var(--color-text-muted)" }}>
                {mode === "before" ? "Before · Original Site" : "After · Redesign"}
              </span>
              <span className="audit-zoom-hint">Click to expand ↗</span>
            </div>
            <div className="audit-media-img-box">
              <Image
                src={mode === "before" ? images.before : images.after}
                alt={mode === "before" ? images.beforeAlt : images.afterAlt}
                placeholder="blur"
                sizes="(max-width: 767px) 100vw, 960px"
                className="audit-media-img"
              />
            </div>
          </button>

          <p style={{ margin: "12px 0 0", fontSize: "0.84rem", color: "var(--color-text-muted)" }}>
            <strong style={{ color: "var(--color-text)" }}>{mode === "before" ? "Before:" : "After:"}</strong>{" "}
            {mode === "before" ? audit.beforeSummary : audit.afterSummary}
          </p>
        </div>
      )}

      {images && mode === "compare" && (
        <div className="grid-2" style={{ gap: 16 }}>
          <div className="audit-media-wrap">
            <button
              type="button"
              className="audit-media-frame"
              onClick={() => setLightboxSide("before")}
              aria-label={`Expand ${audit.title} Before screenshot`}
            >
              <div className="audit-media-bar">
                <span className="eyebrow">Before · Original</span>
                <span className="audit-zoom-hint">Expand ↗</span>
              </div>
              <div className="audit-media-img-box">
                <Image
                  src={images.before}
                  alt={images.beforeAlt}
                  placeholder="blur"
                  sizes="(max-width: 767px) 100vw, 480px"
                  className="audit-media-img"
                />
              </div>
            </button>
            <p style={{ margin: "10px 0 0", fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
              <strong style={{ color: "var(--color-text)" }}>Before:</strong> {audit.beforeSummary}
            </p>
          </div>

          <div className="audit-media-wrap">
            <button
              type="button"
              className="audit-media-frame is-after"
              onClick={() => setLightboxSide("after")}
              aria-label={`Expand ${audit.title} After Redesign screenshot`}
            >
              <div className="audit-media-bar">
                <span className="eyebrow" style={{ color: "#5EEAD4" }}>
                  After · Redesign
                </span>
                <span className="audit-zoom-hint">Expand ↗</span>
              </div>
              <div className="audit-media-img-box">
                <Image
                  src={images.after}
                  alt={images.afterAlt}
                  placeholder="blur"
                  sizes="(max-width: 767px) 100vw, 480px"
                  className="audit-media-img"
                />
              </div>
            </button>
            <p style={{ margin: "10px 0 0", fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
              <strong style={{ color: "var(--color-text)" }}>After:</strong> {audit.afterSummary}
            </p>
          </div>
        </div>
      )}

      {images &&
        lightboxSide &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="audit-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${audit.title} screenshot preview`}
            onClick={() => setLightboxSide(null)}
          >
            <div className="audit-lightbox-inner" onClick={(e) => e.stopPropagation()}>
              <div className="audit-lightbox-head">
                <div>
                  <span className="eyebrow" style={{ color: "#5EEAD4" }}>
                    Heuristic {audit.number} · {audit.title}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setLightboxSide("before")}
                    className={`pill filter-pill ${lightboxSide === "before" ? "active" : ""}`}
                    style={{ height: 32, fontSize: "0.78rem" }}
                  >
                    Before
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxSide("after")}
                    className={`pill filter-pill ${lightboxSide === "after" ? "active" : ""}`}
                    style={{ height: 32, fontSize: "0.78rem" }}
                  >
                    After Redesign
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxSide(null)}
                    className="pill pill-outline"
                    style={{ height: 32, fontSize: "0.78rem" }}
                    aria-label="Close preview"
                  >
                    Close ✕
                  </button>
                </div>
              </div>
              <div className="audit-lightbox-body">
                <Image
                  src={lightboxSide === "before" ? images.before : images.after}
                  alt={lightboxSide === "before" ? images.beforeAlt : images.afterAlt}
                  sizes="92vw"
                  className="audit-lightbox-img"
                />
              </div>
              <p style={{ margin: "12px 0 0", fontSize: "0.86rem", color: "var(--color-text-muted)" }}>
                <strong style={{ color: "var(--color-text)" }}>
                  {lightboxSide === "before" ? "Before:" : "After:"}
                </strong>{" "}
                {lightboxSide === "before" ? audit.beforeSummary : audit.afterSummary}
              </p>
            </div>
          </div>,
          document.body
        )}
    </article>
  );
}

function SpecscartView({ cs }: { cs: CaseStudy }) {
  const s = cs.specscart!;
  return (
    <div className="container cs-sections">
      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">01 / Context</p>
          <h2>About &amp; Brief</h2>
        </div>
        <div className="cs-block-body grid-2">
          <div className="cs-panel">
            <h3>About Specscart</h3>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--color-text-muted)" }}>{s.about}</p>
          </div>
          <div className="cs-panel">
            <h3>My Role</h3>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--color-text-muted)" }}>{s.role}</p>
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">02 / Evaluation</p>
          <h2>6 Heuristic Audits</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 22 }}>
          {s.audits.map((audit) => (
            <SpecscartAuditCard key={audit.id} audit={audit} />
          ))}
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">03 / Outcome</p>
          <h2>Conclusion</h2>
        </div>
        <div className="cs-block-body">
          <div className="cs-panel">
            <p className="cs-prose">{s.conclusion}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function LiveProjectView({ cs }: { cs: CaseStudy }) {
  const s = cs.liveProject!;
  const screenMap = LIVE_SCREEN_IMAGES[cs.id] ?? {};
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % s.screens.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + s.screens.length) % s.screens.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, s.screens.length]);

  const activeScreen = lightboxIdx !== null ? s.screens[lightboxIdx] : null;
  const activeImg = activeScreen ? screenMap[activeScreen.id] : undefined;

  return (
    <div className="container cs-sections">
      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">01 / Overview</p>
          <h2>Product &amp; My Role</h2>
        </div>
        <div className="cs-block-body grid-2">
          <div className="cs-panel">
            <p className="eyebrow" style={{ color: cs.accent, marginBottom: 8 }}>
              About the Product
            </p>
            <h3>What is {cs.title}?</h3>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--color-text-muted)", lineHeight: 1.62 }}>
              {s.productOverview}
            </p>
          </div>
          <div className="cs-panel" style={{ borderLeft: `3px solid ${cs.accent}` }}>
            <p className="eyebrow" style={{ color: cs.accent, marginBottom: 8 }}>
              Design Ownership
            </p>
            <h3>Designing Within Brand Guidelines</h3>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--color-text-soft)", lineHeight: 1.62 }}>
              {s.myRole}
            </p>
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">02 / Experience</p>
          <h2>Key Highlights &amp; UX Pillars</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="grid-4">
            {s.highlights.map((h) => (
              <div key={h.title} className="cs-panel" style={{ padding: 18 }}>
                <div className="stat-ratio gradient-tag">{h.metric}</div>
                <h3 style={{ margin: "10px 0 6px", fontSize: "0.92rem" }}>{h.title}</h3>
                <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--color-text-muted)" }}>{h.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid-2">
            {s.designPillars.map((pillar) => (
              <div key={pillar.num} className="cs-panel">
                <span className="eyebrow" style={{ color: cs.accent }}>
                  Pillar {pillar.num}
                </span>
                <h3 style={{ margin: "8px 0 8px", fontSize: "1.02rem" }}>{pillar.title}</h3>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--color-text-muted)", lineHeight: 1.6 }}>
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">03 / Live Product</p>
          <h2>Live Storefront Showcase</h2>
          <p style={{ margin: "12px 0 18px", fontSize: "0.86rem", color: "var(--color-text-muted)", lineHeight: 1.55 }}>
            Real desktop screens captured directly from the live production experience. Click any frame to inspect full-size.
          </p>
          {cs.liveSiteUrl && (
            <a
              href={cs.liveSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-outline"
            >
              {cs.liveSiteLabel ?? "Visit Live Site ↗"}
            </a>
          )}
        </div>
        <div className="cs-block-body">
          <div className="wf-grid">
            {s.screens.map((sc, idx) => {
              const img = screenMap[sc.id];
              if (!img) return null;
              return (
                <article
                  key={sc.id}
                  className={`wf-card ${idx === 0 ? "wf-card-wide" : ""}`}
                >
                  <button
                    type="button"
                    className="wf-card-btn"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Inspect ${sc.title} full screen`}
                  >
                    <div className="wf-card-bar">
                      <span className="eyebrow" style={{ color: cs.accent }}>
                        {sc.label}
                      </span>
                      <span className="audit-zoom-hint">Expand ↗</span>
                    </div>
                    <div className="live-screen-stage">
                      <Image
                        src={img}
                        alt={sc.title}
                        placeholder="blur"
                        sizes={idx === 0 ? "(max-width: 767px) 100vw, 960px" : "(max-width: 767px) 100vw, 480px"}
                        className="audit-media-img"
                      />
                    </div>
                    <div className="wf-card-meta">
                      <h3>{sc.title}</h3>
                      <p>{sc.caption}</p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cs-block-grid">
        <div className="cs-block-head">
          <p className="eyebrow">04 / Brand System</p>
          <h2>Brand Guidelines Applied</h2>
        </div>
        <div className="cs-block-body" style={{ display: "grid", gap: 20 }}>
          <div className="grid-4">
            {s.brandSystem.colors.map((c) => (
              <div key={c.hex} className="swatch-box">
                <div className="swatch-color" style={{ background: c.hex }} />
                <div className="swatch-info">
                  <strong>{c.name}</strong>
                  <code>{c.hex}</code>
                  <span style={{ display: "block", marginTop: 4, fontSize: "0.74rem", color: "var(--color-text-muted)" }}>
                    {c.role}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid-2">
            <div className="cs-panel">
              <h3>Typography &amp; Brand Motifs</h3>
              <p style={{ margin: "0 0 12px", fontSize: "0.86rem", color: "var(--color-text-muted)" }}>
                <strong style={{ color: "var(--color-text)" }}>Headings:</strong> {s.brandSystem.headingFont}
                <br />
                <strong style={{ color: "var(--color-text)" }}>Body &amp; UI:</strong> {s.brandSystem.bodyFont}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {s.brandSystem.signatureMotifs.map((m) => (
                  <span key={m} className="tag-chip">
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <div className="cs-panel" style={{ borderLeft: `3px solid ${cs.accent}` }}>
              <h3>Design Alignment &amp; Outcome</h3>
              <p style={{ margin: "0 0 12px", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
                {s.brandSystem.rationale}
              </p>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-soft)", paddingTop: 12, borderTop: "1px solid var(--color-border)" }}>
                {s.conclusion}
              </p>
            </div>
          </div>
        </div>
      </section>

      {activeScreen &&
        activeImg &&
        lightboxIdx !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="audit-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeScreen.title} preview`}
            onClick={() => setLightboxIdx(null)}
          >
            <div className="audit-lightbox-inner" onClick={(e) => e.stopPropagation()}>
              <div className="audit-lightbox-head">
                <div>
                  <span className="eyebrow" style={{ color: cs.accent }}>
                    {activeScreen.label} · {lightboxIdx + 1} / {s.screens.length}
                  </span>
                  <div style={{ fontSize: "1rem", fontWeight: 500, marginTop: 4 }}>
                    {activeScreen.title}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + s.screens.length) % s.screens.length)
                    }
                    className="pill pill-outline"
                    style={{ height: 32, fontSize: "0.78rem" }}
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % s.screens.length)}
                    className="pill pill-outline"
                    style={{ height: 32, fontSize: "0.78rem" }}
                  >
                    Next →
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(null)}
                    className="pill pill-outline"
                    style={{ height: 32, fontSize: "0.78rem" }}
                  >
                    Close ✕
                  </button>
                </div>
              </div>
              <div className="audit-lightbox-body">
                <Image
                  src={activeImg}
                  alt={activeScreen.title}
                  sizes="92vw"
                  className="audit-lightbox-img"
                />
              </div>
              <p style={{ margin: "12px 0 0", fontSize: "0.86rem", color: "var(--color-text-muted)" }}>
                {activeScreen.caption}
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

export function CaseStudySections({ cs }: { cs: CaseStudy }) {
  if (cs.id === "medtrack") return <MedTrackView cs={cs} />;
  if (cs.id === "harvestly") return <HarvestlyView cs={cs} />;
  if (cs.id === "pawsitively-perfect") return <PawsitivelyView cs={cs} />;
  if (cs.liveProject) return <LiveProjectView cs={cs} />;
  return <SpecscartView cs={cs} />;
}
