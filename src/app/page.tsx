import Link from "next/link";
import { CASE_STUDIES, PROFILE, type CaseStudy } from "@/data/portfolio";
import { HeroRotator } from "@/components/HeroRotator";
import { HalftoneCard } from "@/components/HalftoneCard";
import { ScrollReveal } from "@/components/ScrollReveal";

function getCategoryBadge(cs: CaseStudy) {
  if (cs.filterGroup === "live") return { label: "LIVE PRODUCT", cls: "cat--lime" };
  if (cs.filterGroup === "web") return { label: "UX REDESIGN", cls: "cat--orange" };
  return { label: "CASE STUDY", cls: "cat--violet" };
}

export default function HomePage() {
  // Featured alternating 12-col showcases (3 flagship case studies/redesigns)
  const featuredIds = ["medtrack", "harvestly", "specscart"];
  const featured = featuredIds
    .map((id) => CASE_STUDIES.find((c) => c.id === id))
    .filter((c): c is CaseStudy => Boolean(c));

  // Asymmetric 3-column bento showcase (remaining 3: Days Ahead, SKINQ, Pawsitively Perfect)
  const bentoIds = ["days-ahead", "skinq", "pawsitively-perfect"];
  const bento = bentoIds
    .map((id) => CASE_STUDIES.find((c) => c.id === id))
    .filter((c): c is CaseStudy => Boolean(c));

  const [bentoWide, bentoTall, bentoThird] = bento;

  return (
    <main>
      {/* 1. Centered 100svh Editorial Hero with Rotating Masked Phrases */}
      <HeroRotator />

      {/* 2. Statement 1 — About Me */}
      <section id="about" className="f-statement">
        <ScrollReveal className="f-statement-inner">
          <p className="f-mono-eyebrow">ABOUT ME</p>
          <h2 className="f-statement-title">
            I’m a UX &amp; product designer in Gurugram. I pair structured research with business
            clarity to craft calm, high-impact digital products.
          </h2>
          <p className="f-statement-body">{PROFILE.bio}</p>

          <div className="f-meta-strip">
            <div className="f-meta-cell">
              <span className="f-meta-label">BASED</span>
              <span className="f-meta-value">{PROFILE.location}</span>
            </div>
            <div className="f-meta-cell">
              <span className="f-meta-label">DISCIPLINE</span>
              <span className="f-meta-value">UX Research, Flows &amp; UI Systems</span>
            </div>
            <div className="f-meta-cell">
              <span className="f-meta-label">BACKGROUND</span>
              <span className="f-meta-value">Product Design &amp; Business Graduate</span>
            </div>
            <div className="f-meta-cell">
              <span className="f-meta-label">KEY IMPACT</span>
              <span className="f-meta-value">9→5 Checkout · 90% Validated · 6 Audits</span>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Featured Projects — Mockup on Top, Editorial Details Below */}
      <section id="work" className="f-featured-stack" aria-label="Featured Case Studies">
        <ScrollReveal className="f-section-header f-section-header--featured">
          <div className="f-section-header-left">
            <span className="f-cat-line">
              <span className="f-cat-sq cat--violet" aria-hidden="true" />
              <span className="f-mono-eyebrow">SELECTED WORK · 01 — 03</span>
            </span>
            <h2 className="f-section-heading">Featured Case Studies &amp; Redesigns</h2>
          </div>
          <Link href="/work" className="f-project-title-link">
            VIEW ALL 06 PROJECTS ↗
          </Link>
        </ScrollReveal>

        {featured.map((cs, idx) => {
          const badge = getCategoryBadge(cs);

          return (
            <article key={cs.id} className="f-project-section">
              <ScrollReveal className="f-project-stack">
                <div className="f-project-kicker">
                  <span className="f-mono-eyebrow">
                    CASE {cs.order} / {cs.title.toUpperCase()}
                  </span>
                  <span className="f-cat-line">
                    <span className={`f-cat-sq ${badge.cls}`} aria-hidden="true" />
                    <span className="f-cat-strong">{badge.label}</span>
                  </span>
                </div>

                <Link
                  href={`/work/${cs.slug}`}
                  className="f-project-media-link"
                  aria-label={`Explore ${cs.fullTitle}`}
                >
                  <HalftoneCard id={cs.id} priority={idx === 0} label="EXPLORE PROJECT" />
                </Link>

                <div className="f-project-info">
                  <div className="f-project-info-main">
                    <p className="f-project-lead">{cs.summary}</p>
                    <div className="f-bento-title-row">
                      <Link href={`/work/${cs.slug}`} className="f-project-title-link">
                        {cs.fullTitle}
                      </Link>
                      <span className="f-cat-line">
                        <span className={`f-cat-sq ${badge.cls}`} aria-hidden="true" />
                        <span className="f-cat-strong">{badge.label}</span>
                        <span className="f-cat-sub">{cs.category}</span>
                      </span>
                    </div>
                  </div>

                  <dl className="f-credits f-project-credits">
                    <dt>ROLE</dt>
                    <dd>{cs.roleLabel ?? "End-to-End UX & UI Designer"}</dd>
                    <dt>IMPACT</dt>
                    <dd>{cs.keyMetric}</dd>
                    <dt>SKILLS</dt>
                    <dd>{cs.tags.slice(0, 4).join(" · ")}</dd>
                  </dl>
                </div>
              </ScrollReveal>
            </article>
          );
        })}
      </section>

      {/* 4. Statement 2 — Philosophy & Approach */}
      <section id="approach" className="f-statement f-statement--approach">
        <ScrollReveal className="f-statement-inner">
          <p className="f-mono-eyebrow">MY APPROACH</p>
          <h2 className="f-statement-title">
            Design is not where I stop. It’s where measurable user &amp; business clarity begins.
          </h2>
          <p className="f-statement-body">
            Good product design sits at the intersection of calm user workflows and measurable
            business outcomes. Every project starts with structured user research and ends with
            clear, testable interfaces.
          </p>

          <div className="f-approach-pillars">
            <div className="f-pillar">
              <div className="f-pillar-head">
                <span className="f-cat-sq cat--violet" aria-hidden="true" />
                <span className="f-mono-eyebrow">01 · RESEARCH OVER ASSUMPTIONS</span>
              </div>
              <h3>Evidence shapes every screen</h3>
              <p>
                Google Forms surveys, Play Store review audits, and structured user interviews
                shape scope—including deciding what to leave out when data flags user risk, such as
                omitting heavy clinical descriptions in MedTrack.
              </p>
            </div>

            <div className="f-pillar">
              <div className="f-pillar-head">
                <span className="f-cat-sq cat--orange" aria-hidden="true" />
                <span className="f-mono-eyebrow">02 · TASK EFFICIENCY FIRST</span>
              </div>
              <h3>Zero unnecessary friction</h3>
              <p>
                Whether cutting discovery-to-checkout from 9 steps to 5 in Harvestly or pairing AI
                prescription scanning with manual control in MedTrack, every flow minimizes
                friction and cognitive load.
              </p>
            </div>

            <div className="f-pillar">
              <div className="f-pillar-head">
                <span className="f-cat-sq cat--lime" aria-hidden="true" />
                <span className="f-mono-eyebrow">03 · BUSINESS-AWARE CRAFT</span>
              </div>
              <h3>Designed for trust &amp; conversion</h3>
              <p>
                Trained as a business graduate, I align UX heuristics, transparent pricing, and
                scannable hierarchy directly with trust, retention, and conversion growth.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Asymmetric Showcase Bento Grid — Live Products + Pawsitively Perfect + Violet "See all projects" */}
      <section id="live-projects" className="f-showcase" aria-label="Live Products and More Case Studies">
        <ScrollReveal className="f-section-header f-section-header--showcase">
          <div className="f-section-header-left">
            <span className="f-cat-line">
              <span className="f-cat-sq cat--lime" aria-hidden="true" />
              <span className="f-mono-eyebrow">SHIPPED IN PRODUCTION &amp; MORE</span>
            </span>
            <h2 className="f-section-heading">Live Products &amp; More Case Studies</h2>
          </div>
          <span className="f-mono-eyebrow">DAYS AHEAD · SKINQ · PAWSITIVELY PERFECT</span>
        </ScrollReveal>

        <ScrollReveal className="f-showcase-grid">
          {bentoWide && (
            <Link href={`/work/${bentoWide.slug}`} className="f-bento-card is-wide">
              <HalftoneCard
                id={bentoWide.id}
                tall
                label="VIEW LIVE CASE"
              />
              <div className="f-bento-info">
                <p className="f-bento-lead is-large">{bentoWide.summary}</p>
                <div className="f-bento-title-row">
                  <span className="f-project-title-link">{bentoWide.fullTitle}</span>
                  <span className="f-cat-line">
                    <span className="f-cat-sq cat--lime" aria-hidden="true" />
                    <span className="f-cat-strong">LIVE PRODUCT</span>
                    <span className="f-cat-sub">{bentoWide.category}</span>
                  </span>
                </div>
                <dl className="f-credits">
                  <dt>ROLE</dt>
                  <dd>{bentoWide.roleLabel ?? "UI/UX Product Designer"}</dd>
                  <dt>SKILLS</dt>
                  <dd>{bentoWide.tags.slice(0, 4).join(" · ")}</dd>
                </dl>
              </div>
            </Link>
          )}

          {bentoTall && (
            <Link href={`/work/${bentoTall.slug}`} className="f-bento-card">
              <HalftoneCard
                id={bentoTall.id}
                compact
                tall
                label="VIEW LIVE CASE"
              />
              <div className="f-bento-info">
                <p className="f-bento-lead">{bentoTall.summary}</p>
                <span className="f-project-title-link">{bentoTall.fullTitle}</span>
                <div className="f-cat-line">
                  <span className="f-cat-sq cat--lime" aria-hidden="true" />
                  <span className="f-cat-strong">LIVE PRODUCT</span>
                  <span className="f-cat-sub">{bentoTall.category}</span>
                </div>
                <dl className="f-credits">
                  <dt>ROLE</dt>
                  <dd>{bentoTall.roleLabel ?? "UI/UX Product Designer"}</dd>
                  <dt>SKILLS</dt>
                  <dd>{bentoTall.tags.slice(0, 3).join(" · ")}</dd>
                </dl>
              </div>
            </Link>
          )}

          {bentoThird && (
            <Link href={`/work/${bentoThird.slug}`} className="f-bento-card">
              <HalftoneCard
                id={bentoThird.id}
                compact
                label="EXPLORE PROJECT"
              />
              <div className="f-bento-info">
                <p className="f-bento-lead">{bentoThird.summary}</p>
                <span className="f-project-title-link">{bentoThird.fullTitle}</span>
                <div className="f-cat-line">
                  <span className="f-cat-sq cat--violet" aria-hidden="true" />
                  <span className="f-cat-strong">CASE STUDY</span>
                  <span className="f-cat-sub">{bentoThird.category}</span>
                </div>
                <dl className="f-credits">
                  <dt>ROLE</dt>
                  <dd>{bentoThird.roleLabel ?? "End-to-End UX & UI Designer"}</dd>
                  <dt>IMPACT</dt>
                  <dd>{bentoThird.keyMetric}</dd>
                </dl>
              </div>
            </Link>
          )}

          {/* Signature 2-Column Electric Violet Architectural CTA Block */}
          <Link
            href="/work"
            className="f-bento-all"
            data-cursor-card="true"
            data-cursor-label="ALL 6 PROJECTS"
          >
            <span className="f-bento-all-inner">
              <span>See all projects</span>
              <span className="f-bento-all-arrow">↗</span>
            </span>
            <span className="f-bento-all-sub">
              ALL · LIVE PRODUCTS · CASE STUDIES · REDESIGNS
            </span>
          </Link>
        </ScrollReveal>
      </section>
    </main>
  );
}
