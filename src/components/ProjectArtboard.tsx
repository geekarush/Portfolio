import Image, { type StaticImageData } from "next/image";
import type { CaseStudy } from "@/data/portfolio";
import medtrackMockup from "../../public/mockups/medtrack.jpg";
import harvestlyMockup from "../../public/mockups/harvestly.jpg";
import pawsitivelyMockup from "../../public/mockups/pawsitively-perfect.jpg";
import specscartMockup from "../../public/mockups/specscart.jpg";
import daysAheadMockup from "../../public/mockups/days-ahead.jpg";
import skinqMockup from "../../public/mockups/skinq.jpg";

interface MockupMeta {
  src: StaticImageData;
  alt: string;
  ratioClass: "mockup-fit-4x3" | "mockup-fit-1x1";
}

const MOCKUPS: Record<CaseStudy["id"], MockupMeta> = {
  medtrack: {
    src: medtrackMockup,
    alt: "MedTrack AI medication adherence mobile app mockup showing upcoming doses and Paracetamol progress screen on dual dark-studio smartphones",
    ratioClass: "mockup-fit-4x3",
  },
  harvestly: {
    src: harvestlyMockup,
    alt: "Harvestly urban fresh-produce grocery app mockup showing 10-minute delivery, Freshness You Can Taste banner, and 5-step checkout",
    ratioClass: "mockup-fit-1x1",
  },
  "pawsitively-perfect": {
    src: pawsitivelyMockup,
    alt: "Pawsitively Perfect pet marketplace and 24x7 online vet consultation app mockup featuring Dr. Kapoor Vet live video consult",
    ratioClass: "mockup-fit-1x1",
  },
  specscart: {
    src: specscartMockup,
    alt: "Specscart.co.uk website UX heuristic redesign mockup on a Space Black MacBook Pro displaying Summertime Hues hero and 3 value pillars",
    ratioClass: "mockup-fit-4x3",
  },
  "days-ahead": {
    src: daysAheadMockup,
    alt: "Days Ahead live clinical haircare e-commerce website mockup on a Space Black MacBook Pro showing CLEAN you can FEEL hero and quick rituals",
    ratioClass: "mockup-fit-4x3",
  },
  skinq: {
    src: skinqMockup,
    alt: "SKINQ dermatologist-formulated live clinical skincare website mockup on a Space Black MacBook Pro showing hero formulations and Proof Over Promise",
    ratioClass: "mockup-fit-4x3",
  },
};

export function getFrameBackground(id: CaseStudy["id"]): string {
  const map: Record<CaseStudy["id"], string> = {
    medtrack: "radial-gradient(95% 85% at 50% 45%, rgba(0, 137, 123, 0.14) 0%, #171717 75%), #171717",
    harvestly: "radial-gradient(95% 85% at 50% 45%, rgba(46, 125, 50, 0.12) 0%, #171717 75%), #171717",
    "pawsitively-perfect":
      "radial-gradient(95% 85% at 50% 45%, rgba(121, 85, 72, 0.14) 0%, #171717 75%), #171717",
    specscart: "radial-gradient(95% 85% at 50% 45%, rgba(13, 148, 136, 0.12) 0%, #171717 75%), #171717",
    "days-ahead": "radial-gradient(95% 85% at 50% 45%, rgba(255, 84, 40, 0.12) 0%, #171717 75%), #171717",
    skinq: "radial-gradient(95% 85% at 50% 45%, rgba(112, 80, 255, 0.12) 0%, #171717 75%), #171717",
  };
  return map[id];
}

export function ProjectArtboard({
  id,
  compact = false,
  variant = "card",
  priority = false,
}: {
  id: CaseStudy["id"];
  compact?: boolean;
  variant?: "card" | "hero";
  priority?: boolean;
}) {
  const mockup = MOCKUPS[id];

  const sizes =
    variant === "hero"
      ? "(max-width: 767px) 100vw, 1100px"
      : compact
        ? "(max-width: 767px) 100vw, 45vw"
        : "(max-width: 767px) 100vw, 68vw";

  return (
    <div className="mockup-stage">
      <div className={`mockup-fit-box ${mockup.ratioClass}`}>
        <Image
          src={mockup.src}
          alt={mockup.alt}
          fill
          priority={priority}
          placeholder="blur"
          sizes={sizes}
          className="mockup-img-clean"
        />
      </div>
    </div>
  );
}
