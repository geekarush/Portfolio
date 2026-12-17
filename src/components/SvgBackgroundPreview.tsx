"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type InfiniteBgId = "contours" | "mesh" | "kinetic-grid" | "aurora" | "isometric";

const OPTIONS: { id: InfiniteBgId; name: string; desc: string }[] = [
  {
    id: "contours",
    name: "Flowing Silk Contours",
    desc: "Continuous organic vector ribbons & champagne light trails running hero to footer",
  },
  {
    id: "mesh",
    name: "Living Vector Mesh",
    desc: "Full-page generative node constellation with drifting clusters & flowing journey paths",
  },
  {
    id: "kinetic-grid",
    name: "Kinetic Blueprint",
    desc: "Full-height architectural grid with drifting interference dots & sweeping light waves",
  },
  {
    id: "aurora",
    name: "Champagne Aurora",
    desc: "Slow-breathing champagne & ivory light fields interlaced with flowing diagonal hairlines",
  },
  {
    id: "isometric",
    name: "Isometric Flow",
    desc: "Full-page isometric lattice with staggered breathing facets & gliding axis streaks",
  },
];

// Deterministic PRNG so layout stays identical across SSR/CSR without jitter
function seeded(index: number, salt = 1): number {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// Smooth cubic spline path builder from sampled points
function buildSmoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function SvgBackgroundPreview() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<InfiniteBgId>("contours");
  const [collapsed, setCollapsed] = useState(false);
  const [docSize, setDocSize] = useState<{ w: number; h: number }>({ w: 1440, h: 3400 });
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const measure = () => {
      const parent = el.parentElement;
      const w = Math.max(360, Math.round(parent?.clientWidth || window.innerWidth));
      const h = Math.max(
        900,
        Math.round(parent?.scrollHeight || document.documentElement.scrollHeight)
      );
      setDocSize((prev) =>
        Math.abs(prev.w - w) > 8 || Math.abs(prev.h - h) > 24 ? { w, h } : prev
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (el.parentElement) ro.observe(el.parentElement);
    window.addEventListener("resize", measure, { passive: true });
    const t = window.setTimeout(measure, 350);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(t);
    };
  }, [pathname]);

  const { w: W, h: H } = docSize;

  // 1. Flowing Silk Contours geometry (unique organic flow from hero to footer)
  const contourData = useMemo(() => {
    const stepY = 180;
    const steps = Math.ceil((H + 240) / stepY) + 1;
    const linesCount = 10;

    const ribbons = Array.from({ length: linesCount }, (_, i) => {
      const t = i / (linesCount - 1);
      const baseX = W * (0.04 + t * 0.92);
      const amp1 = 44 + seeded(i, 2) * 86;
      const amp2 = 22 + seeded(i, 3) * 48;
      const freq1 = 0.0014 + seeded(i, 4) * 0.0011;
      const freq2 = 0.0031 + seeded(i, 5) * 0.0017;
      const phase1 = seeded(i, 6) * Math.PI * 2;
      const phase2 = seeded(i, 7) * Math.PI * 2;

      const pts = Array.from({ length: steps }, (_, s) => {
        const y = -120 + s * stepY;
        const x =
          baseX +
          Math.sin(y * freq1 + phase1) * amp1 +
          Math.cos(y * freq2 + phase2) * amp2;
        return { x, y };
      });

      const isAccent = i === 2 || i === 5 || i === 7 || i === 8;
      const isPulse = i === 2 || i === 5 || i === 8;
      return {
        id: i,
        d: buildSmoothPath(pts),
        isAccent,
        isPulse,
        group: i % 2 === 0 ? "a" : "b",
        streamClass: i === 2 ? "bg-stream" : i === 5 ? "bg-stream-rev" : "bg-stream-slow",
        opacity: isAccent ? 0.24 : 0.08 + (i % 3) * 0.025,
      };
    });

    const glowCount = Math.max(3, Math.ceil(H / 950));
    const glows = Array.from({ length: glowCount }, (_, i) => ({
      id: i,
      cx: i % 2 === 0 ? W * 0.78 : W * 0.2,
      cy: 340 + i * (H / glowCount),
      r: Math.min(540, W * 0.44),
    }));

    return { ribbons, glows };
  }, [W, H]);

  // 2. Living Vector Mesh geometry (full-page organic node graph + journey spine)
  const meshData = useMemo(() => {
    const rowSpacing = 220;
    const rows = Math.max(5, Math.ceil(H / rowSpacing) + 1);
    const cols = W < 640 ? 3 : 5;

    const nodes: {
      id: number;
      x: number;
      y: number;
      accent: boolean;
      orbit: "a" | "b";
      pulseClass: string;
      r: number;
    }[] = [];

    let id = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cellW = W / cols;
        const jx = (seeded(id, 11) - 0.5) * cellW * 0.68;
        const jy = (seeded(id, 12) - 0.5) * rowSpacing * 0.62;
        const x = Math.max(36, Math.min(W - 36, (c + 0.5) * cellW + jx));
        const y = Math.max(36, Math.min(H - 36, r * rowSpacing + 90 + jy));
        const accent = seeded(id, 13) > 0.62;
        nodes.push({
          id,
          x,
          y,
          accent,
          orbit: id % 2 === 0 ? "a" : "b",
          pulseClass: id % 3 === 0 ? "bg-pulse-1" : id % 3 === 1 ? "bg-pulse-2" : "bg-pulse-3",
          r: accent ? 3.2 : 2,
        });
        id++;
      }
    }

    const maxDist = Math.min(360, W * 0.36);
    const edges: { id: string; x1: number; y1: number; x2: number; y2: number; accent: boolean }[] =
      [];

    for (let i = 0; i < nodes.length; i++) {
      let links = 0;
      for (let j = i + 1; j < nodes.length && links < 3; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (Math.abs(dy) > maxDist) continue;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist && dist > 70) {
          edges.push({
            id: `${i}-${j}`,
            x1: nodes[i].x,
            y1: nodes[i].y,
            x2: nodes[j].x,
            y2: nodes[j].y,
            accent: nodes[i].accent && nodes[j].accent,
          });
          links++;
        }
      }
    }

    // Continuous sinuous champagne "UX flow spine" running top-to-bottom through page
    const spineA: { x: number; y: number }[] = [];
    const spineB: { x: number; y: number }[] = [];
    for (let r = 0; r < rows; r++) {
      const rowSlice = nodes.slice(r * cols, (r + 1) * cols);
      if (rowSlice.length > 0) {
        const pickA = rowSlice[Math.min(rowSlice.length - 1, (r * 2 + 1) % rowSlice.length)];
        const pickB = rowSlice[Math.min(rowSlice.length - 1, (r + cols - 1) % rowSlice.length)];
        spineA.push({ x: pickA.x, y: pickA.y });
        spineB.push({ x: pickB.x, y: pickB.y });
      }
    }

    return {
      nodes,
      edges,
      spinePathA: buildSmoothPath(spineA),
      spinePathB: buildSmoothPath(spineB),
    };
  }, [W, H]);

  // 3. Kinetic Blueprint Wave geometry (full-height grid + staggered animated crosshairs)
  const blueprintData = useMemo(() => {
    const cell = 64;
    const major = 256;
    const cols = Math.floor(W / cell);
    const rows = Math.floor(H / cell);

    const crosshairs: {
      id: number;
      x: number;
      y: number;
      pulseClass: string;
      tag?: string;
    }[] = [];

    const totalBands = Math.max(8, Math.floor(rows / 3));
    for (let b = 0; b < totalBands; b++) {
      const gx = (Math.floor(seeded(b, 21) * Math.max(2, cols - 2)) + 1) * cell;
      const gy = (b * 3 + 1 + Math.floor(seeded(b, 22) * 2)) * cell;
      if (gy > H - 40) continue;
      crosshairs.push({
        id: b,
        x: gx,
        y: gy,
        pulseClass: b % 3 === 0 ? "bg-pulse-1" : b % 3 === 1 ? "bg-pulse-2" : "bg-pulse-3",
        tag: b % 3 === 0 ? `${gx}·${gy}` : undefined,
      });
    }

    const verticals = Array.from({ length: Math.ceil(W / major) + 1 }, (_, i) => i * major);
    return { crosshairs, verticals };
  }, [W, H]);

  // 4. Champagne Aurora Ribbons geometry (soft breathing light pools + sweeping hairlines)
  const auroraData = useMemo(() => {
    const bandHeight = 680;
    const count = Math.max(4, Math.ceil(H / bandHeight) + 1);

    const blobs = Array.from({ length: count }, (_, i) => {
      const side = i % 2 === 0 ? 0.74 + (seeded(i, 31) - 0.5) * 0.16 : 0.24 + (seeded(i, 32) - 0.5) * 0.16;
      return {
        id: i,
        cx: W * side,
        cy: 220 + i * bandHeight,
        rx: Math.min(620, W * (0.34 + seeded(i, 33) * 0.14)),
        ry: 280 + seeded(i, 34) * 140,
        warm: i % 3 !== 1,
        cls: i % 2 === 0 ? "bg-aurora-a" : "bg-aurora-b",
      };
    });

    const hairlineCount = Math.max(6, Math.ceil(H / 420));
    const hairlines = Array.from({ length: hairlineCount }, (_, i) => {
      const yStart = i * 420 - 60;
      const flip = i % 2 === 0;
      const x0 = flip ? -40 : W + 40;
      const x3 = flip ? W + 40 : -40;
      const c1x = W * (flip ? 0.34 : 0.66);
      const c2x = W * (flip ? 0.68 : 0.32);
      const yEnd = yStart + 260 + seeded(i, 35) * 140;
      const d = `M ${x0} ${yStart} C ${c1x.toFixed(1)} ${(yStart + 190).toFixed(1)}, ${c2x.toFixed(1)} ${(yEnd - 150).toFixed(1)}, ${x3} ${yEnd.toFixed(1)}`;
      return {
        id: i,
        d,
        streamClass: i % 2 === 0 ? "bg-stream-slow" : "bg-stream-rev",
      };
    });

    return { blobs, hairlines };
  }, [W, H]);

  // 5. Isometric Flow Tiles geometry (aligned to TW=96, TH=56 isometric lattice)
  const isoData = useMemo(() => {
    const TW = 96;
    const TH = 56;
    const cols = Math.ceil(W / TW) + 1;
    const rows = Math.ceil(H / (TH / 2)) + 1;

    const facets: { id: number; points: string; cls: string }[] = [];
    let fId = 0;

    for (let r = 1; r < rows; r += 2) {
      const perRow = W < 640 ? 1 : 2;
      for (let k = 0; k < perRow; k++) {
        const c = Math.floor(seeded(fId + r * 7, 41) * cols);
        const cx = c * TW + (r % 2 === 0 ? TW / 2 : 0);
        const cy = r * (TH / 2);
        if (cy < 20 || cy > H - 20) continue;
        const points = `${cx},${cy - TH / 2} ${cx + TW / 2},${cy} ${cx},${cy + TH / 2} ${cx - TW / 2},${cy}`;
        facets.push({
          id: fId,
          points,
          cls: fId % 3 === 0 ? "bg-facet-1" : fId % 3 === 1 ? "bg-facet-2" : "bg-facet-3",
        });
        fId++;
      }
    }

    // Diagonal champagne light streaks aligned strictly along ±(TH/TW) isometric edges
    const streakCount = Math.max(6, Math.ceil(H / 460));
    const streaks = Array.from({ length: streakCount }, (_, i) => {
      const startRow = Math.floor((i * 460) / TH);
      const y0 = startRow * TH + TH / 2;
      const goingRight = i % 2 === 0;
      const spanSteps = Math.ceil(W / (TW / 2)) + 2;
      const x0 = goingRight ? 0 : Math.ceil(W / TW) * TW;
      const x1 = goingRight ? spanSteps * (TW / 2) : x0 - spanSteps * (TW / 2);
      const y1 = y0 + spanSteps * (TH / 2);
      return {
        id: i,
        d: `M ${x0} ${y0} L ${x1} ${y1}`,
        cls: i % 3 === 0 ? "bg-stream" : i % 3 === 1 ? "bg-stream-slow" : "bg-stream-rev",
      };
    });

    return { TW, TH, facets, streaks };
  }, [W, H]);

  const current = OPTIONS.find((o) => o.id === activeId) ?? OPTIONS[0];

  return (
    <>
      <div ref={layerRef} aria-hidden="true" className="svg-bg-layer">
        {/* 1. Flowing Silk Contours */}
        {activeId === "contours" && (
          <svg
            className="svg-bg-graphic"
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
          >
            <defs>
              <radialGradient id="contour-warm-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#dfc48c" stopOpacity="0.085" />
                <stop offset="100%" stopColor="#121417" stopOpacity="0" />
              </radialGradient>
            </defs>

            {contourData.glows.map((g) => (
              <circle key={g.id} cx={g.cx} cy={g.cy} r={g.r} fill="url(#contour-warm-glow)" />
            ))}

            <g className="bg-drift-a" fill="none">
              {contourData.ribbons
                .filter((r) => r.group === "a")
                .map((r) => (
                  <g key={r.id}>
                    <path
                      d={r.d}
                      stroke={r.isAccent ? "#dfc48c" : "#fdfdfd"}
                      strokeOpacity={r.opacity}
                      strokeWidth={r.isAccent ? 1.2 : 1}
                    />
                    {r.isPulse && (
                      <path
                        d={r.d}
                        stroke="#dfc48c"
                        strokeOpacity="0.52"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeDasharray="90 330"
                        className={r.streamClass}
                      />
                    )}
                  </g>
                ))}
            </g>

            <g className="bg-drift-b" fill="none">
              {contourData.ribbons
                .filter((r) => r.group === "b")
                .map((r) => (
                  <g key={r.id}>
                    <path
                      d={r.d}
                      stroke={r.isAccent ? "#dfc48c" : "#fdfdfd"}
                      strokeOpacity={r.opacity}
                      strokeWidth={r.isAccent ? 1.15 : 0.95}
                    />
                    {r.isPulse && (
                      <path
                        d={r.d}
                        stroke="#f5efe2"
                        strokeOpacity="0.44"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        strokeDasharray="70 350"
                        className={r.streamClass}
                      />
                    )}
                  </g>
                ))}
            </g>
          </svg>
        )}

        {/* 2. Living Vector Mesh */}
        {activeId === "mesh" && (
          <svg
            className="svg-bg-graphic"
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
          >
            <defs>
              <radialGradient id="mesh-warm-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#dfc48c" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#121417" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx={W * 0.76} cy={360} r={Math.min(480, W * 0.38)} fill="url(#mesh-warm-glow)" />
            <circle
              cx={W * 0.24}
              cy={Math.min(H - 360, H * 0.56)}
              r={Math.min(520, W * 0.4)}
              fill="url(#mesh-warm-glow)"
            />

            {/* Base constellation hairlines */}
            <g fill="none">
              {meshData.edges.map((e) => (
                <line
                  key={e.id}
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke={e.accent ? "#dfc48c" : "#fdfdfd"}
                  strokeOpacity={e.accent ? 0.19 : 0.075}
                  strokeWidth={e.accent ? 1.05 : 0.85}
                />
              ))}
            </g>

            {/* Infinite flowing champagne user-journey paths from hero to footer */}
            <g fill="none">
              <path
                d={meshData.spinePathA}
                stroke="#dfc48c"
                strokeOpacity="0.2"
                strokeWidth="1.15"
              />
              <path
                d={meshData.spinePathA}
                stroke="#dfc48c"
                strokeOpacity="0.62"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="78 342"
                className="bg-stream"
              />
              <path
                d={meshData.spinePathB}
                stroke="#f5efe2"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <path
                d={meshData.spinePathB}
                stroke="#f5efe2"
                strokeOpacity="0.45"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeDasharray="55 365"
                className="bg-stream-rev"
              />
            </g>

            {/* Slowly orbiting node clusters */}
            <g className="bg-orbit-a">
              {meshData.nodes
                .filter((n) => n.orbit === "a")
                .map((n) => (
                  <g key={n.id}>
                    {n.accent && (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="8"
                        fill="none"
                        stroke="#dfc48c"
                        strokeOpacity="0.32"
                        strokeWidth="1"
                        className={n.pulseClass}
                      />
                    )}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={n.r}
                      fill={n.accent ? "#dfc48c" : "#fdfdfd"}
                      fillOpacity={n.accent ? 0.65 : 0.24}
                    />
                  </g>
                ))}
            </g>

            <g className="bg-orbit-b">
              {meshData.nodes
                .filter((n) => n.orbit === "b")
                .map((n) => (
                  <g key={n.id}>
                    {n.accent && (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="7"
                        fill="none"
                        stroke="#f5efe2"
                        strokeOpacity="0.28"
                        strokeWidth="1"
                        className={n.pulseClass}
                      />
                    )}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={n.r}
                      fill={n.accent ? "#dfc48c" : "#fdfdfd"}
                      fillOpacity={n.accent ? 0.58 : 0.22}
                    />
                  </g>
                ))}
            </g>
          </svg>
        )}

        {/* 3. Kinetic Blueprint Wave */}
        {activeId === "kinetic-grid" && (
          <>
            <div className="bg-shimmer-wrap">
              <div className="bg-shimmer-band" />
            </div>
            <div className="bg-shimmer-wrap" style={{ animationDelay: "-10s" }}>
              <div className="bg-shimmer-band" />
            </div>
            <svg
              className="svg-bg-graphic"
              xmlns="http://www.w3.org/2000/svg"
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
            >
              <defs>
                <pattern id="bp-minor" width="64" height="64" patternUnits="userSpaceOnUse">
                  <path
                    d="M 64 0 L 0 0 0 64"
                    fill="none"
                    stroke="#fdfdfd"
                    strokeOpacity="0.045"
                    strokeWidth="1"
                  />
                </pattern>
                <pattern id="bp-major" width="256" height="256" patternUnits="userSpaceOnUse">
                  <path
                    d="M 256 0 L 0 0 0 256"
                    fill="none"
                    stroke="#dfc48c"
                    strokeOpacity="0.09"
                    strokeWidth="1"
                  />
                </pattern>
                <pattern id="bp-drift-dots" width="48" height="48" patternUnits="userSpaceOnUse">
                  <circle cx="24" cy="24" r="1.15" fill="#dfc48c" fillOpacity="0.16" />
                </pattern>
              </defs>

              <rect width={W} height={H} fill="url(#bp-minor)" />
              <rect width={W} height={H} fill="url(#bp-major)" />

              {/* Infinitely gliding secondary interference dot layer */}
              <g className="bg-pattern-drift">
                <rect x="-48" y="-48" width={W + 96} height={H + 96} fill="url(#bp-drift-dots)" />
              </g>

              {/* Vertical architectural light pulses running down the page */}
              <g fill="none">
                {blueprintData.verticals
                  .filter((_, idx) => idx % 2 === 1)
                  .map((vx, idx) => (
                    <line
                      key={vx}
                      x1={vx}
                      y1={0}
                      x2={vx}
                      y2={H}
                      stroke="#dfc48c"
                      strokeOpacity="0.34"
                      strokeWidth="1.2"
                      strokeDasharray="64 356"
                      className={idx % 2 === 0 ? "bg-stream" : "bg-stream-rev"}
                    />
                  ))}
              </g>

              {/* Staggered breathing champagne crosshairs from hero to footer */}
              {blueprintData.crosshairs.map((ch) => (
                <g key={ch.id} className={ch.pulseClass}>
                  <path
                    d={`M ${ch.x - 8} ${ch.y} h 16 M ${ch.x} ${ch.y - 8} v 16`}
                    stroke="#dfc48c"
                    strokeOpacity="0.62"
                    strokeWidth="1.1"
                  />
                  {ch.tag && (
                    <text
                      x={ch.x + 12}
                      y={ch.y - 6}
                      fill="#dfc48c"
                      fillOpacity="0.45"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="10"
                      letterSpacing="1"
                    >
                      {ch.tag}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </>
        )}

        {/* 4. Champagne Aurora Ribbons */}
        {activeId === "aurora" && (
          <svg
            className="svg-bg-graphic"
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
          >
            <defs>
              <radialGradient id="aurora-gold" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#dfc48c" stopOpacity="0.14" />
                <stop offset="48%" stopColor="#dfc48c" stopOpacity="0.045" />
                <stop offset="100%" stopColor="#121417" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="aurora-ivory" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f5efe2" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#dfc48c" stopOpacity="0.03" />
                <stop offset="100%" stopColor="#121417" stopOpacity="0" />
              </radialGradient>
            </defs>

            {auroraData.blobs.map((b) => (
              <ellipse
                key={b.id}
                cx={b.cx}
                cy={b.cy}
                rx={b.rx}
                ry={b.ry}
                fill={b.warm ? "url(#aurora-gold)" : "url(#aurora-ivory)"}
                className={b.cls}
              />
            ))}

            {/* Sweeping diagonal vector hairlines flowing across sections */}
            <g fill="none">
              {auroraData.hairlines.map((hl) => (
                <g key={hl.id}>
                  <path d={hl.d} stroke="#fdfdfd" strokeOpacity="0.075" strokeWidth="1" />
                  <path
                    d={hl.d}
                    stroke="#dfc48c"
                    strokeOpacity="0.4"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeDasharray="110 310"
                    className={hl.streamClass}
                  />
                </g>
              ))}
            </g>
          </svg>
        )}

        {/* 5. Isometric Flow Tiles */}
        {activeId === "isometric" && (
          <svg
            className="svg-bg-graphic"
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
          >
            <defs>
              <pattern
                id="iso-lattice"
                width={isoData.TW}
                height={isoData.TH}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d={`M ${isoData.TW / 2} 0 L ${isoData.TW} ${isoData.TH / 2} L ${isoData.TW / 2} ${isoData.TH} L 0 ${isoData.TH / 2} Z`}
                  fill="none"
                  stroke="#fdfdfd"
                  strokeOpacity="0.06"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <rect width={W} height={H} fill="url(#iso-lattice)" />

            {/* Staggered breathing champagne facets across the full scroll height */}
            {isoData.facets.map((f) => (
              <polygon
                key={f.id}
                points={f.points}
                fill="#dfc48c"
                stroke="#dfc48c"
                strokeWidth="1"
                className={f.cls}
              />
            ))}

            {/* Infinite champagne light streaks gliding strictly along isometric axes */}
            <g fill="none">
              {isoData.streaks.map((s) => (
                <path
                  key={s.id}
                  d={s.d}
                  stroke="#dfc48c"
                  strokeOpacity="0.46"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeDasharray="72 348"
                  className={s.cls}
                />
              ))}
            </g>
          </svg>
        )}
      </div>

      {collapsed ? (
        <button
          type="button"
          className="svg-dock-toggle"
          onClick={() => setCollapsed(false)}
          aria-label="Open infinite background previewer"
        >
          <span className="svg-dock-dot" />
          <span>BG Pattern: {current.name}</span>
        </button>
      ) : (
        <aside className="svg-dock" aria-label="Infinite animated background previewer">
          <div className="svg-dock-meta">
            <span className="eyebrow" style={{ color: "var(--color-accent)" }}>
              Full-Page Infinite Patterns
            </span>
            <span className="svg-dock-desc">{current.desc}</span>
          </div>
          <div className="svg-dock-row">
            {OPTIONS.map((opt) => {
              const isActive = opt.id === activeId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveId(opt.id)}
                  className={`svg-opt-pill ${isActive ? "active" : ""}`}
                >
                  {opt.name}
                </button>
              );
            })}
            <button
              type="button"
              className="svg-close-btn"
              onClick={() => setCollapsed(true)}
              aria-label="Minimize previewer"
              title="Minimize"
            >
              ✕
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
