"use client";

import { useEffect, useRef } from "react";

export function EditorialCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let smoothMx = 0.5;
    let smoothMy = 0.5;
    let rafId = 0;

    // Pre-generate subtle scattered dust/pixel coordinates in normalized world space
    const particles = Array.from({ length: 58 }, (_, i) => {
      const s1 = Math.sin(i * 127.1 + 11.3) * 43758.5453;
      const s2 = Math.sin(i * 269.5 + 37.7) * 43758.5453;
      const s3 = Math.sin(i * 419.2 + 73.1) * 43758.5453;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rs = s3 - Math.floor(s3);
      return {
        nx: rx,
        ny: ry * 4.8, // spans ~4.8 viewports vertically
        size: 1.5 + rs * 3.8,
        speed: 0.45 + rs * 0.45,
        kind: i % 9 === 0 ? "violet" : i % 11 === 0 ? "orange" : i % 13 === 0 ? "lime" : "ink",
        square: i % 5 === 0,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onPointer = (e: PointerEvent) => {
      mouseX = e.clientX / Math.max(1, width);
      mouseY = e.clientY / Math.max(1, height);
    };

    // Draw a sweeping 3D-like halftone dot-matrix wave ribbon (soft & readable behind text)
    const drawHalftoneWave = (
      baseY: number,
      xStart: number,
      xEnd: number,
      amp: number,
      tilt: number,
      t: number,
      phase: number,
      dotColor: string,
      maxAlpha = 0.24
    ) => {
      if (baseY < -280 || baseY > height + 280) return;
      const cols = Math.min(54, Math.max(26, Math.round((xEnd - xStart) / 15)));
      const rows = 8;
      ctx.fillStyle = dotColor;

      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        const x = xStart + u * (xEnd - xStart);
        const envelope = Math.sin(u * Math.PI);
        if (envelope < 0.04) continue;

        const spineY =
          baseY +
          (u - 0.5) * tilt +
          Math.sin(u * 4.2 + t * 0.7 + phase) * amp +
          Math.cos(u * 2.1 - t * 0.42 + phase) * (amp * 0.4);

        for (let r = 0; r < rows; r++) {
          const v = r / (rows - 1) - 0.5;
          const spread = 52 + Math.sin(u * 3.4 + t * 0.5 + phase) * 20;
          const dy = v * spread + Math.sin(u * 5.6 + r * 0.45 + t * 0.85) * 6;
          const y = spineY + dy;
          if (y < -20 || y > height + 20) continue;

          const rowWeight = 1 - Math.abs(v) * 1.45;
          const radius = Math.max(0.5, (0.55 + rowWeight * 1.45) * (0.45 + envelope * 0.7));
          const alpha = (0.12 + rowWeight * 0.72) * envelope * maxAlpha;
          ctx.globalAlpha = Math.min(maxAlpha, Math.max(0.03, alpha));
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    // Draw the signature violet pixel-X motif
    const drawPixelX = (cx: number, cy: number, unit: number, color: string, t: number) => {
      if (cy < -220 || cy > height + 220) return;
      const drift = Math.sin(t * 0.8) * 3;
      ctx.save();
      ctx.translate(cx, cy + drift);
      ctx.fillStyle = color;

      // Center solid 2x2 block
      ctx.fillRect(-unit, -unit, unit * 2, unit * 2);
      // 4 stepped arms
      const steps: [number, number, number][] = [
        [-2.1, -2.1, 1.1],
        [-3.5, -3.5, 1.5],
        [1.0, -2.1, 1.1],
        [2.0, -3.5, 1.5],
        [-2.1, 1.0, 1.1],
        [-3.4, 2.0, 1.3],
        [1.0, 1.0, 1.1],
        [2.1, 2.0, 1.3],
      ];
      for (const [ox, oy, sz] of steps) {
        ctx.fillRect(ox * unit, oy * unit, sz * unit, sz * unit);
      }
      ctx.restore();
    };

    // Draw thick Bauhaus ring / arc
    const drawThickArc = (
      cx: number,
      cy: number,
      radius: number,
      lineWidth: number,
      startAngle: number,
      endAngle: number,
      color: string
    ) => {
      if (cy < -radius - 120 || cy > height + radius + 120) return;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = "butt";
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.stroke();
      ctx.restore();
    };

    // Draw 5x5 technical dot matrix
    const drawDotGrid = (x: number, y: number, cols: number, rows: number, gap: number, color: string) => {
      if (y < -150 || y > height + 150) return;
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.24;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx.beginPath();
          ctx.arc(x + c * gap, y + r * gap, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    // Draw rotating technical crosshair / reticle
    const drawReticle = (cx: number, cy: number, size: number, color: string, angle: number, ringed: boolean) => {
      if (cy < -100 || cy > height + 100) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.24;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
      ctx.moveTo(0, -size);
      ctx.lineTo(0, size);
      ctx.stroke();
      if (ringed) {
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.62, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      ctx.globalAlpha = 1;
    };

    const render = (now: number) => {
      const t = reduced ? 0 : now * 0.001;

      if (reduced) {
        smoothScroll = scrollY;
        smoothMx = mouseX;
        smoothMy = mouseY;
      } else {
        smoothScroll += (scrollY - smoothScroll) * 0.11;
        smoothMx += (mouseX - smoothMx) * 0.06;
        smoothMy += (mouseY - smoothMy) * 0.06;
      }

      const isDark = document.documentElement.classList.contains("theme-dark");
      const footerEl = document.querySelector<HTMLElement>(".f-footer");
      const footerTop = footerEl ? footerEl.getBoundingClientRect().top : height + 999;

      const inkColor = isDark ? "#ece9e4" : "#3a3936";
      const violet = "#7050ff";
      const lime = "#d0ff00";
      const orange = "#ff5428";
      const heroWaveAlpha = isDark ? 0.34 : 0.25;
      const bodyWaveAlpha = isDark ? 0.2 : 0.14;

      const px = (smoothMx - 0.5) * 22;
      const py = (smoothMy - 0.5) * 16;

      ctx.clearRect(0, 0, width, height);

      // Helper to map world Y (in viewport multiples) into screen Y with parallax
      const sy = (vhMult: number, parallax = 0.72) =>
        vhMult * height - smoothScroll * parallax + py * (parallax * 0.7);

      const waveColorForY = (screenY: number) => (screenY > footerTop - 20 ? "#ece9e4" : inkColor);

      // ---- CHAPTER 1: HERO (0.0 – 1.0 vh) ----
      const heroLimeY = sy(0.06, 0.55);
      drawThickArc(
        width * 0.96 + px * 0.8,
        heroLimeY,
        Math.min(185, width * 0.16),
        Math.min(54, width * 0.045),
        0.15 + Math.sin(t * 0.45) * 0.08,
        Math.PI * 1.48 + Math.sin(t * 0.45) * 0.08,
        lime
      );

      // Top-right sweeping halftone wave
      const w1y = sy(0.16, 0.62);
      drawHalftoneWave(
        w1y,
        width * 0.46 + px * 0.4,
        width * 1.06 + px * 0.4,
        42,
        125,
        t,
        0.4,
        waveColorForY(w1y),
        heroWaveAlpha
      );

      // Top-left violet Pixel X + subtle orbital arc + 5x5 grid + reticles
      const pixelXY = sy(0.18, 0.68);
      drawPixelX(width * 0.13 - px * 0.6, pixelXY, Math.min(20, width * 0.015), violet, t);
      drawDotGrid(width * 0.025, sy(0.13, 0.58), 4, 6, 13, inkColor);
      drawReticle(width * 0.24, sy(0.085, 0.65), 14, inkColor, t * 0.25, true);
      drawReticle(width * 0.42, sy(0.17, 0.52), 10, inkColor, -t * 0.2, false);

      // Bottom-left signal orange arc + sweeping halftone wave
      drawThickArc(
        width * 0.01 - px * 0.7,
        sy(0.97, 0.6),
        Math.min(135, width * 0.12),
        Math.min(46, width * 0.04),
        -Math.PI * 0.58 + Math.cos(t * 0.4) * 0.06,
        Math.PI * 0.12 + Math.cos(t * 0.4) * 0.06,
        orange
      );
      const w2y = sy(0.76, 0.66);
      drawHalftoneWave(
        w2y,
        -width * 0.06 - px * 0.3,
        width * 0.54 - px * 0.3,
        38,
        195,
        t,
        2.1,
        waveColorForY(w2y),
        heroWaveAlpha
      );

      // Bottom-right violet corner arc + subtle 6x4 dot grid
      drawThickArc(
        width * 0.99 + px * 0.6,
        sy(0.99, 0.58),
        Math.min(125, width * 0.11),
        Math.min(44, width * 0.038),
        Math.PI * 0.88,
        Math.PI * 1.62,
        violet
      );
      drawDotGrid(width * 0.68, sy(0.84, 0.62), 6, 4, 13, inkColor);

      // ---- CHAPTER 2: ABOUT & FEATURED PROJECTS (1.1 – 3.6 vh) ----
      const w3y = sy(1.48, 0.7);
      drawHalftoneWave(w3y, -40, width + 40, 32, -80, t, 3.6, waveColorForY(w3y), bodyWaveAlpha);

      drawThickArc(
        width * 0.96 + px * 0.5,
        sy(1.92, 0.66),
        Math.min(125, width * 0.11),
        Math.min(38, width * 0.032),
        0.5 + t * 0.12,
        Math.PI * 1.75 + t * 0.12,
        lime
      );

      drawReticle(width * 0.08, sy(2.25, 0.68), 24, inkColor, 0.35 + t * 0.14, false);

      drawThickArc(
        width * 0.03 - px * 0.6,
        sy(2.75, 0.65),
        Math.min(115, width * 0.1),
        Math.min(36, width * 0.03),
        -Math.PI * 0.45,
        Math.PI * 0.48,
        violet
      );

      const w4y = sy(2.92, 0.72);
      drawHalftoneWave(
        w4y,
        width * 0.18,
        width * 1.05,
        36,
        -120,
        t,
        5.1,
        waveColorForY(w4y),
        bodyWaveAlpha
      );

      // ---- CHAPTER 3: APPROACH & BENTO SHOWCASE (3.6 – 5.4 vh) ----
      drawPixelX(width * 0.91 + px * 0.5, sy(3.65, 0.68), Math.min(14, width * 0.012), orange, t + 1.5);
      drawDotGrid(width * 0.04, sy(3.85, 0.64), 5, 5, 13, inkColor);

      drawThickArc(
        width * 0.01,
        sy(4.45, 0.68),
        Math.min(108, width * 0.09),
        Math.min(32, width * 0.028),
        -Math.PI * 0.45,
        Math.PI * 0.52,
        violet
      );

      // ---- FOOTER ACCENTS (anchored dynamically to actual footerTop!) ----
      if (footerTop < height + 240) {
        drawThickArc(
          width * 0.96 + px * 0.5,
          footerTop + 145,
          Math.min(155, width * 0.13),
          Math.min(44, width * 0.038),
          0.35,
          Math.PI * 1.45,
          lime
        );
        drawThickArc(
          width * 0.01 - px * 0.4,
          footerTop + 420,
          Math.min(110, width * 0.095),
          Math.min(36, width * 0.032),
          -Math.PI * 0.55,
          Math.PI * 0.55,
          orange
        );
        drawHalftoneWave(
          footerTop + 310,
          width * 0.52,
          width * 1.04,
          34,
          -55,
          t,
          1.2,
          "#ece9e4",
          0.32
        );
      }

      // ---- SCATTERED MINIMALIST PIXELS & INK SPECKS ACROSS FULL PAGE ----
      for (const p of particles) {
        const pyScreen = p.ny * height - smoothScroll * p.speed + Math.sin(t * 0.7 + p.nx * 10) * 6;
        if (pyScreen < -20 || pyScreen > height + 20) continue;
        const pxScreen = p.nx * width + px * (p.speed * 0.4);
        const onFooter = pyScreen > footerTop;

        ctx.fillStyle =
          p.kind === "violet"
            ? violet
            : p.kind === "orange"
              ? orange
              : p.kind === "lime"
                ? lime
                : onFooter
                  ? "#ece9e4"
                  : inkColor;
        ctx.globalAlpha = p.kind === "ink" ? 0.16 : 0.62;
        if (p.square) {
          ctx.fillRect(pxScreen, pyScreen, p.size * 1.6, p.size * 1.6);
        } else {
          ctx.beginPath();
          ctx.arc(pxScreen, pyScreen, p.size * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="f-webgl-canvas" aria-hidden="true" />;
}
