"use client";

import { useState } from "react";
import Link from "next/link";
import { CASE_STUDIES, type FilterGroup } from "@/data/portfolio";
import { HalftoneCard } from "./HalftoneCard";

type FilterValue = "all" | FilterGroup;

function getCategoryMeta(group: FilterGroup) {
  if (group === "live") return { label: "LIVE PRODUCT", cls: "cat--lime" };
  if (group === "web") return { label: "UX REDESIGN", cls: "cat--orange" };
  return { label: "CASE STUDY", cls: "cat--violet" };
}

export function WorkGrid() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered =
    filter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.filterGroup === filter);

  return (
    <section id="work-index" className="f-work-index">
      <div className="f-container">
        <div className="f-filter-row" role="tablist" aria-label="Filter projects">
          {(
            [
              ["all", "All", null],
              ["live", "Live", "cat--lime"],
              ["mobile", "Case Studies", "cat--violet"],
              ["web", "Redesigns", "cat--orange"],
            ] as [FilterValue, string, string | null][]
          ).map(([val, label, dotCls]) => (
            <button
              key={val}
              type="button"
              role="tab"
              aria-selected={filter === val}
              onClick={() => setFilter(val)}
              className={`f-filter-btn ${filter === val ? "is-active" : ""}`}
            >
              {dotCls && <span className={`f-cat-sq ${dotCls}`} aria-hidden="true" />}
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="f-index-grid">
          {filtered.map((cs, idx) => {
            const cat = getCategoryMeta(cs.filterGroup);
            const isWide = filter === "all" && (idx === 0 || idx === 3);

            return (
              <Link
                key={cs.id}
                href={`/work/${cs.slug}`}
                className={`f-bento-card ${isWide ? "is-wide" : ""}`}
              >
                <HalftoneCard
                  id={cs.id}
                  compact={!isWide}
                  priority={idx < 2}
                  tall={isWide}
                  label={cs.filterGroup === "live" ? "VIEW LIVE CASE" : "EXPLORE PROJECT"}
                />

                <div className="f-bento-info">
                  <p className="f-bento-lead">{cs.summary}</p>
                  <div className="f-bento-title-row">
                    <span className="f-project-title-link">{cs.fullTitle}</span>
                    <span className="f-mono-order">CASE {cs.order}</span>
                  </div>
                  <div className="f-cat-line">
                    <span className={`f-cat-sq ${cat.cls}`} aria-hidden="true" />
                    <span className="f-cat-strong">{cat.label}</span>
                    <span className="f-cat-sub">{cs.category}</span>
                  </div>
                  <dl className="f-credits">
                    <dt>ROLE</dt>
                    <dd>{cs.roleLabel ?? "End-to-End UX & UI Designer"}</dd>
                    <dt>IMPACT</dt>
                    <dd>{cs.keyMetric}</dd>
                  </dl>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
