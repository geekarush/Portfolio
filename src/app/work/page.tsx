import type { Metadata } from "next";
import { PROFILE } from "@/data/portfolio";
import { WorkGrid } from "@/components/WorkGrid";
import { EmailCta } from "@/components/EmailCta";

export const metadata: Metadata = {
  title: "Work — Arush Srivastava",
  description: "Selected UI/UX and product design case studies by Arush Srivastava.",
};

export default function WorkPage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Selected Work</p>
          <h1 className="hero-title">Case studies &amp; product design.</h1>
          <p className="hero-lead">{PROFILE.bio}</p>
        </div>
      </section>

      <WorkGrid />
      <EmailCta />
    </main>
  );
}
