"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const LIME = "#d0ff00";
const VIOLET = "#7050ff";
const VERMILION = "#ff5428";
const INK = "#ece9e4";

function seeded(n: number, salt = 1): number {
  const x = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function createGrainDataUrl(): string {
  const size = 148;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = Math.floor(Math.random() * 255);
    d[i] = v;
    d[i + 1] = v;
    d[i + 2] = v;
    d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL("image/png");
}

function drawArcRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  thickness: number,
  startAngle: number,
  endAngle: number,
  color: string,
  perforated = false
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAngle, endAngle);
  ctx.strokeStyle = color;
  ctx.lineWidth = thickness;
  ctx.lineCap = "butt";
  ctx.stroke();

  if (perforated) {
    // Subtle dark halftone dots punched across the violet ring (like Fausto's bottom-right arc)
    ctx.fillStyle = "rgba(23, 23, 23, 0.34)";
    const rows = 4;
    const steps = 22;
    for (let r = 0; r < rows; r++) {
      const rr = radius - thickness * 0.34 + (r / (rows - 1)) * thickness * 0.68;
      for (let s = 0; s <= steps; s++) {
        const a = startAngle + (s / steps) * (endAngle - startAngle);
        const px = cx + Math.cos(a) * rr;
        const py = cy + Math.sin(a) * rr;
        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function drawHalftoneWave(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  bendY: number,
  spread: number,
  cols: number,
  rows: number,
  time: number,
  phase: number,
  intensity = 1
) {
  ctx.save();
  ctx.fillStyle = INK;

  for (let c = 0; c < cols; c++) {
    const u = c / (cols - 1);
    // Smooth quadratic curve spine
    const midX = (x0 + x1) * 0.5;
    const midY = (y0 + y1) * 0.5 + bendY;
    const inv = 1 - u;

    const sx = inv * inv * x0 + 2 * inv * u * midX + u * u * x1;
    const sy =
      inv * inv * y0 +
      2 * inv * u * midY +
      u * u * y1 +
      Math.sin(u * Math.PI * 2.4 + time * 1.65 + phase) * 14;

    // Approximate tangent for perpendicular ribbon thickness
    const tx = 2 * inv * (midX - x0) + 2 * u * (x1 - midX);
    const ty = 2 * inv * (midY - y0) + 2 * u * (y1 - midY);
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;

    // Gentle longitudinal taper so ends dissolve into dust
    const endFade = Math.sin(u * Math.PI);

    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1) - 0.5; // -0.5 .. 0.5
      const ribWave = Math.sin(u * Math.PI * 1.8 + v * 2.4 + time * 1.35 + phase) * 0.15;
      const offset = (v + ribWave) * spread * (0.65 + 0.55 * endFade);
      const px = sx + nx * offset;
      const py = sy + ny * offset;

      // Center dots larger, edge dots fine halftone dust with subtle traveling pulse
      const rowFalloff = 1 - Math.abs(v) * 1.65;
      const dotBreath = 1 + Math.sin(u * Math.PI * 3.2 - time * 2.0 + v * 2.0 + phase) * 0.14;
      const radius = Math.max(
        0.45,
        (0.65 + Math.max(0, rowFalloff) * 2.2) * (0.45 + 0.65 * endFade) * dotBreath
      );
      const alpha =
        Math.max(0.06, Math.min(0.84, (0.18 + Math.max(0, rowFalloff) * 0.64) * (0.35 + 0.7 * endFade))) *
        intensity;

      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawDotMatrix(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  cols: number,
  rows: number,
  gap: number,
  alpha = 0.5
) {
  ctx.save();
  ctx.fillStyle = INK;
  ctx.globalAlpha = alpha;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.beginPath();
      ctx.arc(x + c * gap, y + r * gap, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawCrosshair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  arm: number,
  angle: number,
  withCircle = false
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.strokeStyle = "rgba(236, 233, 228, 0.42)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-arm, 0);
  ctx.lineTo(arm, 0);
  ctx.moveTo(0, -arm);
  ctx.lineTo(0, arm);
  ctx.stroke();

  if (withCircle) {
    ctx.beginPath();
    ctx.arc(0, 0, arm * 0.58, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = "rgba(236, 233, 228, 0.65)";
    ctx.beginPath();
    ctx.arc(0, 0, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPixelCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  scale = 1,
  variant = 0
) {
  ctx.save();
  ctx.fillStyle = color;

  if (variant === 0) {
    // Crisp, grid-snapped symmetrical 5x5 geometric pixel-X motif
    const u = Math.max(14, Math.round(22 * scale));
    const ox = Math.round(x);
    const oy = Math.round(y);
    const cells: [number, number][] = [
      [0, 0],
      [4, 0],
      [1, 1],
      [3, 1],
      [2, 2],
      [1, 3],
      [3, 3],
      [0, 4],
      [4, 4],
    ];
    for (const [col, row] of cells) {
      ctx.fillRect(ox + col * u, oy + row * u, u, u);
    }
  } else {
    const u = Math.max(6, Math.round(8 * scale));
    const ox = Math.round(x);
    const oy = Math.round(y);
    const cells: [number, number][] = [
      [0, 0],
      [1, 1],
      [2, 2],
      [0, 2],
    ];
    for (const [col, row] of cells) {
      ctx.fillRect(ox + col * u, oy + row * u, u, u);
    }
  }

  ctx.restore();
}

export function DarkEditorialBackground() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const grainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (grainRef.current && !grainRef.current.style.backgroundImage) {
      const url = createGrainDataUrl();
      if (url) {
        grainRef.current.style.backgroundImage = `url(${url})`;
      }
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let docH = Math.max(vh * 2, document.documentElement.scrollHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      docH = Math.max(vh * 2, document.documentElement.scrollHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
    };

    resize();

    let scrollY = window.scrollY;
    let smoothScrollY = scrollY;
    let rafId = 0;
    const startTime = performance.now();

    const particles = Array.from({ length: 22 }, (_, i) => ({
      xNorm: seeded(i, 1),
      yNorm: seeded(i, 2),
      size: 2 + seeded(i, 3) * 2.8,
      speed: 0.25 + seeded(i, 4) * 0.45,
      phase: seeded(i, 5) * Math.PI * 2,
      color: i % 5 === 0 ? LIME : i % 5 === 1 ? VIOLET : i % 5 === 2 ? VERMILION : INK,
      alpha: i % 5 < 3 ? 0.55 : 0.28,
    }));

    const render = (now: number) => {
      const t = reduced ? 0 : (now - startTime) * 0.0005;
      scrollY = window.scrollY;
      smoothScrollY = reduced ? scrollY : smoothScrollY + (scrollY - smoothScrollY) * 0.14;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      const scale = Math.min(1.15, Math.max(0.62, vw / 1280));
      const parallax = smoothScrollY * 0.88;
      const isHome = pathname === "/";

      // ---------- Band 0: Hero Framing (vivid on Home Hero, softer on reading-heavy inner pages) ----------
      const heroBaseY = -parallax;
      if (heroBaseY > -1100 && heroBaseY < vh + 600) {
        const heroAlpha = isHome ? 1 : 0.45;
        ctx.save();
        ctx.globalAlpha = heroAlpha;

        // Top-left thin arc hairline + crisp violet pixel-X + 4x5 dot grid + crosshair circle
        const topLeftY = heroBaseY + (isHome ? Math.max(92, 108 * scale) : 78);
        ctx.save();
        ctx.strokeStyle = "rgba(236, 233, 228, 0.22)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(-40 * scale, topLeftY - 30 * scale, 290 * scale, 0.1, 1.45);
        ctx.stroke();
        ctx.restore();

        drawDotMatrix(ctx, 20 * scale, topLeftY + 26 * scale, 5, 4, 18 * scale, 0.36 * heroAlpha);
        drawPixelCluster(
          ctx,
          Math.max(36, 62 * scale),
          topLeftY,
          VIOLET,
          scale * (isHome ? 0.92 : 0.78),
          0
        );
        drawCrosshair(ctx, Math.max(190, 240 * scale), topLeftY - 12 * scale, 15 * scale, t * 0.12, true);
        drawCrosshair(ctx, vw * 0.42, heroBaseY + 135 * scale, 10 * scale, -t * 0.08, false);

        // Top-right cropped Acid Lime thick ring + halftone wave
        drawArcRing(
          ctx,
          vw + (isHome ? 28 : 66) * scale,
          heroBaseY + 158 * scale,
          158 * scale,
          54 * scale,
          Math.PI * 0.48,
          Math.PI * 1.58,
          LIME
        );
        drawHalftoneWave(
          ctx,
          vw * 0.48,
          heroBaseY + 250 * scale,
          vw + 40,
          heroBaseY + 200 * scale,
          -145 * scale,
          88 * scale,
          42,
          7,
          t,
          0.3,
          0.8 * heroAlpha
        );

        // Lower-left cropped Vermilion ring + sweeping diagonal halftone ribbon
        drawArcRing(
          ctx,
          -(isHome ? 28 : 74) * scale,
          heroBaseY + vh * 0.9,
          128 * scale,
          48 * scale,
          -Math.PI * 0.45,
          Math.PI * 0.3,
          VERMILION
        );
        drawHalftoneWave(
          ctx,
          -40,
          heroBaseY + vh * 0.64,
          vw * 0.4,
          heroBaseY + vh * 0.98,
          50 * scale,
          76 * scale,
          38,
          6,
          t,
          2.1,
          0.7 * heroAlpha
        );

        // Lower-right cropped perforated Violet arc + subtle dotted matrix + crosshair
        drawArcRing(
          ctx,
          vw + (isHome ? 28 : 74) * scale,
          heroBaseY + vh * 0.96,
          136 * scale,
          48 * scale,
          Math.PI * 0.9,
          Math.PI * 1.56,
          VIOLET,
          true
        );
        drawHalftoneWave(
          ctx,
          vw * 0.66,
          heroBaseY + vh * 1.0,
          vw + 40,
          heroBaseY + vh * 0.72,
          -65 * scale,
          68 * scale,
          32,
          6,
          t,
          4.2,
          0.7 * heroAlpha
        );
        drawDotMatrix(ctx, vw * 0.72, heroBaseY + vh * 0.82, 5, 3, 18 * scale, 0.28 * heroAlpha);
        drawCrosshair(ctx, vw * 0.93, heroBaseY + vh * 0.54, 12 * scale, t * 0.14, false);
        ctx.restore();
      }

      // ---------- Subsequent Full-Page Bands (Subtle, edge-tucked so body text is always effortless to read) ----------
      const bandHeight = 920;
      const totalBands = Math.max(4, Math.ceil((docH + 400) / bandHeight));
      const ringPalette = [LIME, VIOLET, VERMILION];
      const ringAlpha = isHome ? 0.42 : 0.22;
      const waveIntensity = isHome ? 0.32 : 0.18;
      const detailAlpha = isHome ? 0.3 : 0.16;

      for (let b = 1; b <= totalBands; b++) {
        const wy = b * bandHeight - parallax;
        if (wy < -650 || wy > vh + 650) continue;

        const rightSide = b % 2 === 1;
        const ringColor = ringPalette[(b - 1) % ringPalette.length];
        // Pushed well into the outer edges so rings frame the viewport without crossing headings or prose
        const edgeInset = (isHome ? 84 : 104) * scale;
        const ringX = rightSide ? vw + edgeInset : -edgeInset;
        const ringY = wy + 220 * scale;

        ctx.save();
        ctx.globalAlpha = ringAlpha;
        drawArcRing(
          ctx,
          ringX,
          ringY,
          136 * scale,
          42 * scale,
          rightSide ? Math.PI * 0.58 : -Math.PI * 0.42,
          rightSide ? Math.PI * 1.42 : Math.PI * 0.42,
          ringColor,
          ringColor === VIOLET
        );
        ctx.restore();

        // Calm sweeping halftone dot-wave ribbon
        if (rightSide) {
          drawHalftoneWave(
            ctx,
            -30,
            wy + 720 * scale,
            vw + 30,
            wy + 540 * scale,
            95 * scale,
            96 * scale,
            46,
            6,
            t,
            b * 1.4,
            waveIntensity
          );
        } else {
          drawHalftoneWave(
            ctx,
            -30,
            wy + 520 * scale,
            vw + 30,
            wy + 700 * scale,
            -95 * scale,
            94 * scale,
            44,
            6,
            t,
            b * 1.7,
            waveIntensity
          );
        }

        // Quiet outer-margin accents (never sitting behind text columns)
        const matX = rightSide ? 10 * scale : vw - 76 * scale;
        drawDotMatrix(ctx, matX, wy + 80 * scale, 4, 3, 15 * scale, detailAlpha);

        const pixColor = b % 3 === 1 ? INK : b % 3 === 2 ? VIOLET : LIME;
        ctx.save();
        ctx.globalAlpha = detailAlpha;
        drawPixelCluster(
          ctx,
          rightSide ? 14 * scale : vw - 40 * scale,
          wy + 400 * scale,
          pixColor,
          scale * 0.8,
          1
        );
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = detailAlpha + 0.1;
        drawCrosshair(
          ctx,
          rightSide ? 24 * scale : vw - 24 * scale,
          wy + 590 * scale,
          24 * scale,
          0.35 + t * (rightSide ? 0.09 : -0.09) + b,
          false
        );
        ctx.restore();
      }

      // ---------- Subtle Floating Ambient Particles ----------
      for (const p of particles) {
        const px = p.xNorm * vw + Math.sin(t * p.speed + p.phase) * 9;
        const py =
          ((p.yNorm * vh * 1.6 - smoothScrollY * 0.14 + t * p.speed * 7) % (vh + 80) + (vh + 80)) %
            (vh + 80) -
          40;
        ctx.save();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (isHome ? 1 : 0.45);
        ctx.fillRect(px, py, p.size, p.size);
        ctx.restore();
      }

      if (!reduced && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onScroll = () => {
      if (reduced) render(performance.now());
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(render);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(document.documentElement);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    render(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [pathname]);

  return (
    <div aria-hidden="true" className="fausto-bg">
      <canvas ref={canvasRef} className="fausto-bg-canvas" />
      <div ref={grainRef} className="fausto-bg-grain" />
    </div>
  );
}
