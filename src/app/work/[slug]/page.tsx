import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/portfolio";
import { ProjectArtboard, getFrameBackground } from "@/components/ProjectArtboard";
import { CaseStudySections } from "@/components/CaseStudySections";
import { HalftoneCard } from "@/components/HalftoneCard";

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

  const currentIdx = CASE_STUDIES.findIndex((o) => o.id === cs.id);
  const nextProject = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];
  const others = CASE_STUDIES.filter((o) => o.id !== cs.id).slice(0, 3);

  const catCls =
    cs.filterGroup === "live"
      ? "cat--lime"
      : cs.filterGroup === "web"
        ? "cat--orange"
        : "cat--violet";
  const catName =
    cs.filterGroup === "live"
      ? "LIVE PRODUCT"
      : cs.filterGroup === "web"
        ? "UX REDESIGN"
        : "CASE STUDY";

  return (
    <main>
      <section className="f-case-hero">
        <div className="f-container">
          <div className="f-case-head">
            <div className="f-cat-line f-cat-line--center">
              <span className={`f-cat-sq ${catCls}`} aria-hidden="true" />
              <span className="f-cat-strong">{catName}</span>
              <span className="f-cat-sub">
                {cs.category} · CASE {cs.order}
              </span>
            </div>

            <h1 className="f-case-h1">{cs.fullTitle}</h1>
            <p className="f-case-tagline">{cs.tagline}</p>

            {cs.liveSiteUrl && (
              <div className="f-case-live-wrap">
                <a
                  href={cs.liveSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="f-project-title-link"
                >
                  {cs.liveSiteLabel ?? "VISIT THE WEBSITE ↗"}
                </a>
              </div>
            )}
          </div>

          <div className="f-meta-strip f-meta-strip--case">
            <div className="f-meta-cell">
              <span className="f-meta-label">SCOPE</span>
              <span className="f-meta-value">{cs.category}</span>
            </div>
            <div className="f-meta-cell">
              <span className="f-meta-label">ROLE</span>
              <span className="f-meta-value">
                {cs.roleLabel ?? "End-to-End UX & UI Designer"}
              </span>
            </div>
            <div className="f-meta-cell">
              <span className="f-meta-label">KEY OUTCOME</span>
              <span className="f-meta-value">{cs.keyMetric}</span>
            </div>
            <div className="f-meta-cell">
              <span className="f-meta-label">STATUS</span>
              <span className="f-meta-value">{cs.status}</span>
            </div>
          </div>

          <div className="cs-hero-stage" style={{ background: getFrameBackground(cs.id) }}>
            <ProjectArtboard id={cs.id} variant="hero" priority />
          </div>
        </div>
      </section>

      <CaseStudySections cs={cs} />

      {/* Next Project Highlight */}
      <section className="f-case-next">
        <div className="f-container f-case-next-inner">
          <span className="f-mono-eyebrow">NEXT PROJECT</span>
          <Link href={`/work/${nextProject.slug}`} className="f-case-next-link">
            {nextProject.fullTitle} →
          </Link>
        </div>
      </section>

      {/* More Projects 3-Column Grid */}
      <section className="more-projects">
        <div className="container">
          <h2>More projects</h2>
          <div className="more-grid">
            {others.map((o) => (
              <Link key={o.id} href={`/work/${o.slug}`} className="more-card">
                <HalftoneCard id={o.id} compact label="EXPLORE PROJECT" />
                <div className="work-meta">
                  <div>
                    <h3 className="work-title">{o.title}</h3>
                    <p className="work-sub">{o.category}</p>
                  </div>
                  <span className="work-year">CASE {o.order}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
