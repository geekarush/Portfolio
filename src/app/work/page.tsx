import type { Metadata } from "next";
import { PROFILE } from "@/data/portfolio";
import { WorkGrid } from "@/components/WorkGrid";

export const metadata: Metadata = {
  title: "Work — Arush Srivastava",
  description: "Selected UI/UX, live product, and redesign case studies by Arush Srivastava.",
};

export default function WorkPage() {
  return (
    <main>
      <section className="f-work-hero">
        <div className="f-container f-work-hero-inner">
          <p className="f-mono-eyebrow">SELECTED WORK · 06 PROJECTS</p>
          <h1 className="f-work-h1">Case studies, live products &amp; UX redesigns.</h1>
          <p className="f-work-lead">{PROFILE.bio}</p>
        </div>
      </section>

      <WorkGrid />
    </main>
  );
}
