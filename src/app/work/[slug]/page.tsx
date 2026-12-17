import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/portfolio";
import { ProjectArtboard, getFrameBackground } from "@/components/ProjectArtboard";
import { CaseStudySections } from "@/components/CaseStudySections";
import { EmailCta } from "@/components/EmailCta";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return { title: "Case Study Not Found — Arush Srivastava" };
  return {
    title: `${cs.fullTitle} — Arush Srivastava`,
    description: cs.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const others = CASE_STUDIES.filter((o) => o.id !== cs.id).slice(0, 3);

  return (
    <main>
      <section className="cs-hero">
        <div className="container">
          <div className="cs-back-row">
            <Link href="/work" className="pill pill-outline">
              ← All work
            </Link>
            {cs.liveSiteUrl && (
              <a
                href={cs.liveSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill pill-solid"
              >
                {cs.liveSiteLabel ?? "Visit Live Site ↗"}
              </a>
            )}
          </div>

          <p className="eyebrow">
            {cs.title} · Case {cs.order}
          </p>
          <h1 className="cs-h1">{cs.fullTitle}</h1>
          <p className="cs-tagline">{cs.tagline}</p>

          <div className="meta-bar">
            <div className="meta-cell">
              <span className="meta-label">Scope</span>
              <span className="meta-value">{cs.category}</span>
            </div>
            <div className="meta-cell">
              <span className="meta-label">Role</span>
              <span className="meta-value">{cs.roleLabel ?? "End-to-End UX & UI Designer"}</span>
            </div>
            <div className="meta-cell">
              <span className="meta-label">Key Outcome</span>
              <span className="meta-value">{cs.keyMetric}</span>
            </div>
            <div className="meta-cell">
              <span className="meta-label">Status</span>
              <span className="meta-value">{cs.status}</span>
            </div>
          </div>

          <div className="cs-hero-stage" style={{ background: getFrameBackground(cs.id) }}>
            <ProjectArtboard id={cs.id} variant="hero" priority />
          </div>
        </div>
      </section>

      <CaseStudySections cs={cs} />

      <section className="more-projects">
        <div className="container">
          <h2>More projects</h2>
          <div className="more-grid">
            {others.map((o) => (
              <Link key={o.id} href={`/work/${o.slug}`} className="more-card">
                <div className="more-media" style={{ background: getFrameBackground(o.id) }}>
                  <div className="more-media-inner">
                    <ProjectArtboard id={o.id} compact />
                  </div>
                </div>
                <div className="work-meta">
                  <div>
                    <h3 className="work-title">{o.title}</h3>
                    <p className="work-sub">{o.category}</p>
                  </div>
                  <span className="work-year">Case {o.order}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EmailCta />
    </main>
  );
}
