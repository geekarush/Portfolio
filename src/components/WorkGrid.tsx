"use client";

import { useState } from "react";
import Link from "next/link";
import { CASE_STUDIES, type FilterGroup } from "@/data/portfolio";
import { ProjectArtboard, getFrameBackground } from "./ProjectArtboard";

type FilterValue = "all" | FilterGroup;

export function WorkGrid({
  eyebrow,
  heading,
}: {
  eyebrow?: string;
  heading?: string;
} = {}) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered =
    filter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.filterGroup === filter);

  const spanPatternAll = ["span-8", "span-4", "span-4", "span-8", "span-8", "span-4"];

  return (
    <section id="work" className="work-section">
      <div className="container">
        {(eyebrow || heading) && (
          <div className="work-head">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {heading && <h2 className="section-serif">{heading}</h2>}
          </div>
        )}

        <div className="filter-row" role="tablist" aria-label="Filter projects">
          {(
            [
              ["all", "All"],
              ["live", "Live"],
              ["mobile", "Case Studies"],
              ["web", "Redesigns"],
            ] as [FilterValue, string][]
          ).map(([val, label]) => {
            const count =
              val === "all"
                ? CASE_STUDIES.length
                : CASE_STUDIES.filter((cs) => cs.filterGroup === val).length;
            return (
              <button
                key={val}
                type="button"
                role="tab"
                aria-selected={filter === val}
                onClick={() => setFilter(val)}
                className={`pill filter-pill ${filter === val ? "active" : ""}`}
              >
                <span>{label}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="work-grid">
          {filtered.map((cs, idx) => {
            const spanClass =
              filter === "all"
                ? spanPatternAll[idx] || "span-6"
                : filtered.length === 1
                  ? "span-8"
                  : filtered.length === 2
                    ? "span-6"
                    : idx === 0
                      ? "span-8"
                      : "span-4";
            const isCompact = spanClass === "span-4";

            return (
              <Link
                key={cs.id}
                href={`/work/${cs.slug}`}
                className={`work-card ${spanClass}`}
              >
                <div
                  className="work-media"
                  style={{ background: getFrameBackground(cs.id) }}
                >
                  <div className="work-media-inner">
                    <ProjectArtboard id={cs.id} compact={isCompact} priority={idx < 2} />
                  </div>
                </div>
                <div className="work-meta">
                  <div>
                    <h3 className="work-title">{cs.fullTitle}</h3>
                    <p className="work-sub">
                      {cs.category} · {cs.keyMetric}
                    </p>
                  </div>
                  <span className="work-year">
                    {cs.filterGroup === "live" ? (
                      <span className="live-indicator">
                        <span className="live-dot" aria-hidden="true" />
                        Live · {cs.order}
                      </span>
                    ) : (
                      `Case ${cs.order}`
                    )}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
