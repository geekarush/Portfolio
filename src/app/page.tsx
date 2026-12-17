import { PROFILE } from "@/data/portfolio";
import { WorkGrid } from "@/components/WorkGrid";
import { EmailCta } from "@/components/EmailCta";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Namaste · Selected Work</p>
          <h1 className="hero-title">
            Digital products shaped with clarity in{" "}
            <em className="editorial-highlight">Gurugram</em>.
          </h1>
          <p className="hero-lead">{PROFILE.bio}</p>

          <div className="meta-bar">
            <div className="meta-cell">
              <span className="meta-label">Based</span>
              <span className="meta-value">{PROFILE.location}</span>
            </div>
            <div className="meta-cell">
              <span className="meta-label">Discipline</span>
              <span className="meta-value">UX Research, Flows &amp; UI Systems</span>
            </div>
            <div className="meta-cell">
              <span className="meta-label">Background</span>
              <span className="meta-value">Product Design &amp; Business Graduate</span>
            </div>
            <div className="meta-cell">
              <span className="meta-label">Key Impact</span>
              <span className="meta-value">9→5 Checkout · 90% Validated · 6 Audits</span>
            </div>
          </div>
        </div>
      </section>

      <WorkGrid />

      <section id="approach" className="editorial-section">
        <div className="container">
          <div className="editorial-split">
            <div className="editorial-left">
              <p className="eyebrow">Philosophy</p>
              <h2 className="section-serif">Approach</h2>
            </div>
            <div className="editorial-right">
              <p className="editorial-intro">
                Good product design sits at the intersection of calm user workflows and measurable
                business outcomes. Every project starts with structured user research and ends with
                clear, testable interfaces.
              </p>
              <div className="approach-list">
                <div className="approach-row">
                  <span className="approach-num">01</span>
                  <div>
                    <h3>Research over assumptions</h3>
                    <p>
                      Google Forms surveys, Play Store review audits, and structured user interviews
                      shape scope—including deciding what to leave out when data flags user risk,
                      such as omitting heavy clinical descriptions in MedTrack.
                    </p>
                  </div>
                </div>
                <div className="approach-row">
                  <span className="approach-num">02</span>
                  <div>
                    <h3>Task efficiency first</h3>
                    <p>
                      Whether cutting discovery-to-checkout from 9 steps to 5 in Harvestly or
                      pairing AI prescription scanning with manual control in MedTrack, every flow
                      minimizes friction and cognitive load.
                    </p>
                  </div>
                </div>
                <div className="approach-row">
                  <span className="approach-num">03</span>
                  <div>
                    <h3>Business-aware craft</h3>
                    <p>
                      Trained as a business graduate, I align UX heuristics, transparent pricing,
                      and scannable hierarchy directly with trust, retention, and conversion growth.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EmailCta />
    </main>
  );
}
