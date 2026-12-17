"use client";

import type { CaseStudy } from "@/data/portfolio";
import { ProjectArtboard, getFrameBackground } from "./ProjectArtboard";

export function HalftoneCard({
  id,
  compact = false,
  priority = false,
  tall = false,
  label = "EXPLORE PROJECT",
}: {
  id: CaseStudy["id"];
  compact?: boolean;
  priority?: boolean;
  tall?: boolean;
  label?: string;
}) {
  return (
    <div
      className={`f-media-card ${tall ? "is-tall" : ""}`}
      style={{ background: getFrameBackground(id) }}
      data-cursor-card="true"
      data-cursor-label={label}
    >
      <div className="f-media-stage">
        <ProjectArtboard id={id} compact={compact} priority={priority} />
      </div>
      {/* Signature diagonal halftone dot-matrix veil that dissolves smoothly on hover */}
      <div className="f-halftone-veil" aria-hidden="true" />
      <div className="f-halftone-accent-dots" aria-hidden="true" />
    </div>
  );
}
