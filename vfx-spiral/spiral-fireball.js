// Spiral-Stylized Fireball VFX Engine (C -> EX)
// Synthesized from user-selected pure VFX references:
//   #03 Spiral Flame (crescent orbital arcs, diagonal flare needle, clean smoke erosion)
//   #11 Vortex Flame (tight luminous core, orbital vortex flame rings, crisp impact flash)
//   #12 Gunpowder 2D Explosion (2-frame impact ring+cross, S-M-L dark smoke + hot rim, crescent erosion)
//   #15 Stylized Cloud Explosion (sleek tapered ribbon tail, boiling cloud burst, scalloped ground wave, cracked ember scorch, arcing ember streaks)
//   #31 Fire Tornado (3D depth-sorted helical flame ribbons + concentric base swirl rings)
//   #35 Stylized Magic Pack (razor-sharp tapered crescent slashes + vortex cast sigil)

(function (global) {
  "use strict";

  const PI = Math.PI;
  const TAU = Math.PI * 2;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeOutCubic(t) {
    const u = 1 - clamp(t, 0, 1);
    return 1 - u * u * u;
  }

  function easeOutQuint(t) {
    const u = 1 - clamp(t, 0, 1);
    return 1 - u * u * u * u * u;
  }

  function easeInOutQuad(t) {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  // Deterministic PRNG for consistent silhouettes per cast
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Grade configuration table (our game's C~EX progression, restrained to Fireball spell budget)
  const GRADE_SPECS = [
    {
      index: 0,
      code: "C",
      rank: "초급",
      name: "불씨 탄",
      badgeColor: "#8fd16a",
      dmgMult: "x1.00",
      summary: "단일 나선 불꽃 꼬리 + 스냅 화약 2D 착탄 (미니멀 기본기)",
      castDur: 0.16,
      flightDur: 0.42,
      impactDur: 0.62,
      coreRadius: 8.5,
      tailLen: 68,
      tailWidth: 9.5,
      orbitArcs: 1,
      helixRibbons: 1,
      vortexCoreRing: false,
      diagNeedle: false,
      castSwirlRings: 1,
      impactScale: 0.68,
      puffCount: 4,
      streakCount: 3,
      scallopWave: false,
      doubleShockRing: false,
      scorchRadius: 22,
      scorchCracks: 0,
      tornadoHeight: 0,
      tornadoStrands: 0,
      tornadoBaseRings: 0,
      palette: {
        core: "#fffbe8",
        gold: "#ffd24d",
        orange: "#ff6b1a",
        deep: "#c7280e",
        rim: "#ff9b38",
        smokeDark: "#3e2d31",
        smokeMid: "#5c454a",
      },
    },
    {
      index: 1,
      code: "B",
      rank: "중급",
      name: "나선 화염구",
      badgeColor: "#4fb4ff",
      dmgMult: "x1.35",
      summary: "이중 나선 리본 궤적 + 스캘롭 지면 충격파 + 불씨 궤적 4줄기",
      castDur: 0.19,
      flightDur: 0.43,
      impactDur: 0.72,
      coreRadius: 10.2,
      tailLen: 88,
      tailWidth: 12,
      orbitArcs: 2,
      helixRibbons: 2,
      vortexCoreRing: false,
      diagNeedle: true,
      castSwirlRings: 2,
      impactScale: 0.84,
      puffCount: 6,
      streakCount: 4,
      scallopWave: true,
      doubleShockRing: false,
      scorchRadius: 30,
      scorchCracks: 4,
      tornadoHeight: 0,
      tornadoStrands: 0,
      tornadoBaseRings: 1,
      palette: {
        core: "#fffce8",
        gold: "#ffd64a",
        orange: "#ff6414",
        deep: "#c2220c",
        rim: "#ff9833",
        smokeDark: "#3c2a2f",
        smokeMid: "#5a4248",
      },
    },
    {
      index: 2,
      code: "A",
      rank: "상급",
      name: "폭염 화약구",
      badgeColor: "#c98bff",
      dmgMult: "x1.85",
      summary: "보텍스 코어 링 + 구름 돔 폭발 + 지면 용암 균열 데칼",
      castDur: 0.21,
      flightDur: 0.44,
      impactDur: 0.84,
      coreRadius: 11.8,
      tailLen: 106,
      tailWidth: 14.5,
      orbitArcs: 2,
      helixRibbons: 2,
      vortexCoreRing: true,
      diagNeedle: true,
      castSwirlRings: 2,
      impactScale: 1.0,
      puffCount: 8,
      streakCount: 6,
      scallopWave: true,
      doubleShockRing: true,
      scorchRadius: 39,
      scorchCracks: 7,
      tornadoHeight: 0,
      tornadoStrands: 0,
      tornadoBaseRings: 2,
      palette: {
        core: "#fffde8",
        gold: "#ffda45",
        orange: "#ff5c10",
        deep: "#b81d0c",
        rim: "#ffa036",
        smokeDark: "#3a282d",
        smokeMid: "#573f46",
      },
    },
    {
      index: 3,
      code: "S",
      rank: "특급",
      name: "소용돌이 화염구",
      badgeColor: "#ffad42",
      dmgMult: "x2.55",
      summary: "3중 궤도 초승달 리본 + 착탄 미니 화염 회오리 기둥 발현",
      castDur: 0.23,
      flightDur: 0.45,
      impactDur: 0.96,
      coreRadius: 13.0,
      tailLen: 120,
      tailWidth: 16.5,
      orbitArcs: 3,
      helixRibbons: 3,
      vortexCoreRing: true,
      diagNeedle: true,
      castSwirlRings: 3,
      impactScale: 1.12,
      puffCount: 9,
      streakCount: 7,
      scallopWave: true,
      doubleShockRing: true,
      scorchRadius: 46,
      scorchCracks: 9,
      tornadoHeight: 62,
      tornadoStrands: 3,
      tornadoBaseRings: 2,
      palette: {
        core: "#fffef0",
        gold: "#ffe04d",
        orange: "#ff5a0e",
        deep: "#b4180c",
        rim: "#ffaa3b",
        smokeDark: "#38262b",
        smokeMid: "#543c43",
      },
    },
    {
      index: 4,
      code: "SS",
      rank: "초월",
      name: "열풍 회오리 탄",
      badgeColor: "#ff5c7a",
      dmgMult: "x3.60",
      summary: "역회전 이중 보텍스 코어 + 입체 3D 화염 토네이도 기둥 & 지면 소용돌이",
      castDur: 0.25,
      flightDur: 0.46,
      impactDur: 1.12,
      coreRadius: 14.2,
      tailLen: 134,
      tailWidth: 18.5,
      orbitArcs: 3,
      helixRibbons: 3,
      vortexCoreRing: true,
      diagNeedle: true,
      castSwirlRings: 3,
      impactScale: 1.24,
      puffCount: 11,
      streakCount: 9,
      scallopWave: true,
      doubleShockRing: true,
      scorchRadius: 53,
      scorchCracks: 11,
      tornadoHeight: 94,
      tornadoStrands: 4,
      tornadoBaseRings: 3,
      palette: {
        core: "#ffffff",
        gold: "#ffe45c",
        orange: "#ff4e14",
        deep: "#a81214",
        rim: "#ffb042",
        smokeDark: "#36242a",
        smokeMid: "#523941",
      },
    },
    {
      index: 5,
      code: "EX",
      rank: "신화",
      name: "홍련 나선염",
      badgeColor: "#ffe97a",
      dmgMult: "x5.20",
      summary: "신화 소용돌이 시전진 + 3중 나선 리본 + 이중 나선 화염 토네이도 & 용암 균열",
      castDur: 0.28,
      flightDur: 0.47,
      impactDur: 1.28,
      coreRadius: 15.6,
      tailLen: 148,
      tailWidth: 20.5,
      orbitArcs: 4,
      helixRibbons: 4,
      vortexCoreRing: true,
      diagNeedle: true,
      castSwirlRings: 4,
      impactScale: 1.36,
      puffCount: 13,
      streakCount: 11,
      scallopWave: true,
      doubleShockRing: true,
      scorchRadius: 62,
      scorchCracks: 14,
      tornadoHeight: 116,
      tornadoStrands: 5,
      tornadoBaseRings: 4,
      palette: {
        core: "#ffffff",
        gold: "#ffeb70",
        orange: "#ff5312",
        deep: "#9e0f14",
        rim: "#ffc14d",
        smokeDark: "#342228",
        smokeMid: "#503740",
      },
    },
  ];

  // ---------------------------------------------------------------------------
  // Core Stylized Geometry Primitives
  // ---------------------------------------------------------------------------

  // Draw a smooth variable-width polygon ribbon along spine [{x, y, w}]
  function fillTaperedRibbon(ctx, pts, fillStyle, alpha, offsetNormal) {
    if (!pts || pts.length < 2 || alpha <= 0.004) return;
    const n = pts.length;
    const leftX = new Float32Array(n);
    const leftY = new Float32Array(n);
    const rightX = new Float32Array(n);
    const rightY = new Float32Array(n);
    const shift = offsetNormal || 0;

    for (let i = 0; i < n; i++) {
      const prev = pts[i > 0 ? i - 1 : i];
      const next = pts[i < n - 1 ? i + 1 : i];
      let dx = next.x - prev.x;
      let dy = next.y - prev.y;
      const len = Math.hypot(dx, dy) || 1;
      dx /= len;
      dy /= len;
      const nx = -dy;
      const ny = dx;
      const hw = Math.max(0, pts[i].w * 0.5);
      const cx = pts[i].x + nx * shift;
      const cy = pts[i].y + ny * shift;
      leftX[i] = cx + nx * hw;
      leftY[i] = cy + ny * hw;
      rightX[i] = cx - nx * hw;
      rightY[i] = cy - ny * hw;
    }

    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    ctx.moveTo(leftX[0], leftY[0]);
    for (let i = 1; i < n; i++) ctx.lineTo(leftX[i], leftY[i]);
    for (let i = n - 1; i >= 0; i--) ctx.lineTo(rightX[i], rightY[i]);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Draw a crisp stylized crescent/slash arc (#03, #35) with outer orange body + inner hot gold-white edge
  function drawStylizedArcRibbon(ctx, cx, cy, rx, ry, rotCanvas, startAng, sweepAng, peakW, pal, alpha, opts) {
    if (alpha <= 0.005 || Math.abs(sweepAng) < 0.04) return;
    const segs = (opts && opts.segs) || 20;
    const waveAmp = (opts && opts.waveAmp) || 0;
    const waveFreq = (opts && opts.waveFreq) || 3;
    const wavePhase = (opts && opts.wavePhase) || 0;
    const spiralGrow = (opts && opts.spiralGrow) || 0;
    const deepOutline = opts && opts.deepOutline !== false;

    const outerPts = [];
    const midPts = [];
    const corePts = [];
    const cosR = Math.cos(rotCanvas);
    const sinR = Math.sin(rotCanvas);

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const a = startAng + sweepAng * u;
      // Sharp tapered crescent profile: thick near front/middle, razor tips at ends
      const env = Math.pow(Math.sin(u * PI), 0.72) * (0.45 + 0.55 * (1 - u * 0.45));
      const grow = 1 + spiralGrow * (u - 0.5);
      const rip = waveAmp ? Math.sin(u * PI * waveFreq + wavePhase) * waveAmp * Math.sin(u * PI) : 0;
      const lx = Math.cos(a) * (rx * grow + rip);
      const ly = Math.sin(a) * (ry * grow + rip * (ry / Math.max(1, rx)));
      const px = cx + lx * cosR - ly * sinR;
      const py = cy + lx * sinR + ly * cosR;
      const w = peakW * env;
      outerPts.push({ x: px, y: py, w: w * 1.22 });
      midPts.push({ x: px, y: py, w: w });
      corePts.push({ x: px, y: py, w: w * 0.44 });
    }

    if (deepOutline) {
      fillTaperedRibbon(ctx, outerPts, pal.deep, alpha * 0.72, 0);
    }
    fillTaperedRibbon(ctx, midPts, pal.orange, alpha * 0.96, 0);
    fillTaperedRibbon(ctx, corePts, pal.gold, alpha * 0.95, peakW * 0.08);
    // Razor white glint on leading half
    const headCore = corePts.slice(0, Math.max(3, Math.floor(segs * 0.62))).map((p, idx, arr) => ({
      x: p.x,
      y: p.y,
      w: p.w * 0.58 * (1 - idx / arr.length),
    }));
    fillTaperedRibbon(ctx, headCore, pal.core, alpha * 0.9, peakW * 0.11);
  }

  // Crisp 4-point starburst & diagonal needle glint (#03 f2, #12 f2, #11 f10)
  function drawStarFlash(ctx, x, y, rMain, rCross, angle, pal, alpha, diagMode) {
    if (alpha <= 0.005 || rMain < 1) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = clamp(alpha, 0, 1);

    // Warm outer soft glow (kept tight, never muddy)
    const glowR = Math.max(2, rMain * 0.85);
    const g = ctx.createRadialGradient(0, 0, 0.5, 0, 0, glowR);
    g.addColorStop(0, "rgba(255,250,220,0.92)");
    g.addColorStop(0.35, "rgba(255,180,52,0.58)");
    g.addColorStop(0.75, "rgba(255,84,18,0.18)");
    g.addColorStop(1, "rgba(255,84,18,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, glowR, 0, TAU);
    ctx.fill();

    // Sharp diamond/needle rays
    function diamond(len, thick, fill) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(-len, 0);
      ctx.lineTo(0, -thick);
      ctx.lineTo(len, 0);
      ctx.lineTo(0, thick);
      ctx.closePath();
      ctx.fill();
    }

    diamond(rMain, Math.max(1.4, rMain * 0.13), pal.orange);
    diamond(rMain * 0.84, Math.max(0.9, rMain * 0.075), pal.core);

    if (!diagMode) {
      ctx.rotate(PI * 0.5);
      diamond(rCross, Math.max(1.2, rCross * 0.13), pal.orange);
      diamond(rCross * 0.82, Math.max(0.8, rCross * 0.07), pal.core);
    }
    ctx.restore();
  }

  // Perspective scalloped star-wave ring on the ground (#15 f20 -> f51)
  function drawScallopedGroundRing(ctx, x, y, radius, squash, thickness, scallops, phase, tNorm, pal, alpha) {
    if (alpha <= 0.005 || radius < 2) return;
    const steps = 64;
    const isHot = tNorm < 0.36;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, squash);
    ctx.globalAlpha = clamp(alpha, 0, 1);

    function traceScallop(rScale, amp) {
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * TAU;
        const wave =
          1 +
          amp * Math.sin(a * scallops + phase) +
          amp * 0.42 * Math.cos(a * scallops * 2 - phase * 1.3);
        const rr = Math.max(1, radius * rScale * wave);
        const px = Math.cos(a) * rr;
        const py = Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    const amp = lerp(0.14, 0.09, tNorm);
    if (isHot) {
      traceScallop(1.03, amp);
      ctx.strokeStyle = pal.deep;
      ctx.lineWidth = thickness * 1.5;
      ctx.stroke();

      traceScallop(1.0, amp);
      ctx.strokeStyle = pal.orange;
      ctx.lineWidth = thickness;
      ctx.stroke();

      traceScallop(0.985, amp * 0.85);
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = Math.max(1, thickness * 0.44);
      ctx.stroke();
    } else {
      // Cools into clean stylized dust ring outline (#15 f51)
      const cool = clamp((tNorm - 0.36) / 0.64, 0, 1);
      traceScallop(1.0, amp);
      ctx.strokeStyle = cool < 0.35 ? "#e09f67" : "#cfc8c4";
      ctx.lineWidth = Math.max(1.1, thickness * lerp(0.65, 0.28, cool));
      ctx.stroke();
    }
    ctx.restore();
  }

  // Cracked molten ground scorch decal (#15 f51 -> f66)
  function drawCrackedGroundScorch(ctx, x, y, radius, squash, cracks, heat, alpha, pal) {
    if (alpha <= 0.005 || radius < 4) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, squash);

    // Dark charred center shadow
    const rSafe = Math.max(4, radius);
    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, rSafe);
    g.addColorStop(0, "rgba(18, 11, 13, 0.72)");
    g.addColorStop(0.55, "rgba(28, 17, 19, 0.45)");
    g.addColorStop(1, "rgba(28, 17, 19, 0)");
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rSafe, 0, TAU);
    ctx.fill();

    // Glowing molten magma cracks
    if (cracks && cracks.length && heat > 0.02) {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 0; i < cracks.length; i++) {
        const cr = cracks[i];
        ctx.beginPath();
        ctx.moveTo(cr[0].x * rSafe, cr[0].y * rSafe);
        for (let k = 1; k < cr.length; k++) {
          ctx.lineTo(cr[k].x * rSafe, cr[k].y * rSafe);
        }
        ctx.globalAlpha = clamp(alpha * heat * 0.9, 0, 1);
        ctx.strokeStyle = pal.orange;
        ctx.lineWidth = 3.2;
        ctx.stroke();

        ctx.globalAlpha = clamp(alpha * Math.pow(heat, 1.35), 0, 1);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // Isolated Offscreen Crescent-Erosion Smoke Cloud Renderer (#12 f5/f9 + #15 f20/f35)
  // ---------------------------------------------------------------------------
  class CrescentSmokeLayer {
    constructor(size) {
      this.size = size || 320;
      this.canvas = document.createElement("canvas");
      this.canvas.width = this.size;
      this.canvas.height = this.size;
      this.ctx = this.canvas.getContext("2d");
    }

    drawPuffs(mainCtx, cx, cy, puffs, pal) {
      if (!puffs || !puffs.length) return;
      const half = this.size * 0.5;
      const octx = this.ctx;

      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        if (p.alpha <= 0.01 || p.r < 1.5) continue;

        octx.clearRect(0, 0, this.size, this.size);
        const px = half;
        const py = half;
        const r = Math.min(half * 0.72, p.r);

        // Helper: trace organic multi-lobe stylized cloud silhouette (never a plain rigid circle!)
        const perpX = -p.inDirY;
        const perpY = p.inDirX;
        function fillCloudSilhouette(ctx2, ox, oy, rad) {
          ctx2.beginPath();
          ctx2.arc(ox, oy, rad * 0.92, 0, TAU);
          ctx2.arc(ox + perpX * rad * 0.42, oy + perpY * rad * 0.42, rad * 0.62, 0, TAU);
          ctx2.arc(ox - perpX * rad * 0.36 - p.inDirX * rad * 0.16, oy - perpY * rad * 0.36 - p.inDirY * rad * 0.16, rad * 0.56, 0, TAU);
          ctx2.fill();
        }

        // 1) Base puff shape (warm volcanic charcoal cloud or hot molten puff early on)
        octx.save();
        octx.globalCompositeOperation = "source-over";

        if (p.fireMix > 0.55) {
          // Boiling fire-cloud stage (#15 f20)
          octx.fillStyle = pal.deep;
          fillCloudSilhouette(octx, px, py, r);

          octx.fillStyle = pal.orange;
          fillCloudSilhouette(octx, px + p.inDirX * r * 0.14, py + p.inDirY * r * 0.14, r * 0.84);

          octx.fillStyle = pal.gold;
          fillCloudSilhouette(octx, px + p.inDirX * r * 0.25, py + p.inDirY * r * 0.25, r * 0.56);

          if (p.fireMix > 0.8) {
            octx.fillStyle = pal.core;
            octx.beginPath();
            octx.arc(px + p.inDirX * r * 0.3, py + p.inDirY * r * 0.3, r * 0.3, 0, TAU);
            octx.fill();
          }
        } else {
          // Stylized warm-charcoal cloud with crisp hot inner rim (#12 f5 + #15 f35)
          octx.fillStyle = pal.smokeDark;
          fillCloudSilhouette(octx, px, py, r);

          // Lighter warm ash highlight on upper/outer billow so smoke has 3D volume on bright meadow!
          octx.globalCompositeOperation = "source-atop";
          octx.fillStyle = pal.smokeMid;
          fillCloudSilhouette(octx, px - p.inDirX * r * 0.26, py - p.inDirY * r * 0.26 - r * 0.18, r * 0.82);

          // Crisp hot orange-amber rim hugging the blast-facing edge (#12 f5!)
          if (p.rimGlow > 0.04) {
            octx.fillStyle = pal.orange;
            fillCloudSilhouette(octx, px + p.inDirX * r * 0.46, py + p.inDirY * r * 0.46, r * 0.84);

            if (p.rimGlow > 0.32) {
              octx.fillStyle = pal.gold;
              fillCloudSilhouette(octx, px + p.inDirX * r * 0.62, py + p.inDirY * r * 0.62, r * 0.68);
            }

            // Re-mask center back to warm smoke so ONLY a razor-sharp crescent rim remains!
            octx.fillStyle = pal.smokeDark;
            fillCloudSilhouette(
              octx,
              px - p.inDirX * r * lerp(0.10, 0.25, p.rimGlow),
              py - p.inDirY * r * lerp(0.10, 0.25, p.rimGlow),
              r * lerp(0.94, 0.82, p.rimGlow)
            );
          }
        }

        // 2) Authentic 2D crescent erosion (#12 f9/f14, #03 f6/f15)!
        // Carve an expanding circle from the inner side so the puff dissolves into a crisp curved sickle!
        if (p.erode > 0.02) {
          octx.globalCompositeOperation = "destination-out";
          const cutR = r * lerp(0.18, 1.18, p.erode);
          const shift = r * lerp(0.55, 0.22, p.erode);
          octx.fillStyle = "#000";
          octx.beginPath();
          octx.arc(px + p.inDirX * shift, py + p.inDirY * shift, cutR, 0, TAU);
          octx.fill();

          // Tiny secondary erosion nibble on the flank for organic hand-drawn feel
          if (p.erode > 0.35) {
            const perpX = -p.inDirY;
            const perpY = p.inDirX;
            octx.beginPath();
            octx.arc(
              px + perpX * r * 0.55 * p.erodeSide,
              py + perpY * r * 0.55 * p.erodeSide,
              r * (p.erode - 0.3) * 0.65,
              0,
              TAU
            );
            octx.fill();
          }
        }
        octx.restore();

        mainCtx.save();
        mainCtx.globalAlpha = clamp(p.alpha, 0, 1);
        mainCtx.drawImage(this.canvas, cx + p.dx - half, cy + p.dy - half);
        mainCtx.restore();
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 3D-Projected Stylized Fire Tornado (#31) for S / SS / EX
  // ---------------------------------------------------------------------------
  function drawFireVortexPillar(ctx, x, y, spec, t, dur, pal) {
    if (spec.tornadoHeight <= 0 || t < 0 || t > dur) return;
    const uLife = clamp(t / dur, 0, 1);

    // Quick dome rise (#31 f83 -> f9), sustained spin (#31 f25), crisp taper out (#31 f44)
    const rise = easeOutCubic(clamp(uLife / 0.22, 0, 1));
    const fade = uLife < 0.64 ? 1 : 1 - easeInOutQuad((uLife - 0.64) / 0.36);
    if (fade <= 0.01) return;

    const H = spec.tornadoHeight * rise * lerp(1.0, 1.08, uLife);
    const baseR = lerp(24, 36, (spec.index - 3) / 2) * (0.78 + 0.22 * rise);
    const spin = t * (8.2 + spec.index * 0.8);
    const strands = Math.min(4, spec.tornadoStrands);
    const samples = 28;

    // Build 3D sweeping funnel ribbons (#31 Fire Tornado: wide flared top & sweeping golden sheets, not tight barber-pole!)
    const backRuns = [];
    const frontRuns = [];

    for (let s = 0; s < strands; s++) {
      const sOff = (s / strands) * TAU;
      const turns = 0.92 + (s % 2) * 0.22;
      const maxW = lerp(11.5, 16.5, (spec.index - 3) / 2) * (s === 0 ? 1.16 : 0.88) * fade;
      let curRun = [];
      let curFront = null;

      for (let i = 0; i <= samples; i++) {
        const v = i / samples; // 0 = base, 1 = top
        // Sweeping trumpet/hourglass funnel profile matching #31 f9/f25!
        const waist = 0.72 + 1.55 * Math.pow(v - 0.36, 2) + 0.34 * v;
        const r = baseR * waist * (0.88 + 0.12 * Math.sin(v * PI * 2 - spin * 0.6));
        const theta = sOff + v * turns * TAU - spin;
        const px = x + Math.cos(theta) * r;
        const py = y - v * H + Math.sin(theta) * r * 0.26;
        const isFront = Math.sin(theta) >= 0;
        const env = Math.pow(Math.sin(v * PI), 0.55) * (1 - uLife * 0.18);
        const pt = { x: px, y: py, w: Math.max(0.5, maxW * env) };

        if (curFront === null) {
          curFront = isFront;
          curRun.push(pt);
        } else if (curFront === isFront) {
          curRun.push(pt);
        } else {
          curRun.push(pt);
          (curFront ? frontRuns : backRuns).push(curRun);
          curRun = [pt];
          curFront = isFront;
        }
      }
      if (curRun.length >= 2) {
        (curFront ? frontRuns : backRuns).push(curRun);
      }
    }

    // 0) Warm golden radial bloom at the base skirt (#31 f9/f83)
    ctx.save();
    const baseGlowR = Math.max(12, baseR * 1.9);
    const bg = ctx.createRadialGradient(x, y - 6, 2, x, y - 6, baseGlowR);
    bg.addColorStop(0, "rgba(255, 245, 195, 0.75)");
    bg.addColorStop(0.42, "rgba(255, 152, 34, 0.42)");
    bg.addColorStop(1, "rgba(255, 76, 14, 0)");
    ctx.globalAlpha = fade * 0.9;
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.ellipse(x, y - 4, baseGlowR, baseGlowR * 0.45, 0, 0, TAU);
    ctx.fill();
    ctx.restore();

    // 1) Back-half sweeping ribbons (behind core, warm molten crimson-orange)
    for (let i = 0; i < backRuns.length; i++) {
      fillTaperedRibbon(ctx, backRuns[i], pal.deep, fade * 0.72, 0);
      const inner = backRuns[i].map((p) => ({ x: p.x, y: p.y, w: p.w * 0.56 }));
      fillTaperedRibbon(ctx, inner, pal.orange, fade * 0.74, 0);
    }

    // 2) Inner glowing translucent flared hourglass heat column (#31 f25)
    ctx.save();
    const colGrad = ctx.createLinearGradient(x, y, x, y - Math.max(8, H));
    colGrad.addColorStop(0, "rgba(255, 250, 210, 0.92)");
    colGrad.addColorStop(0.28, "rgba(255, 178, 48, 0.68)");
    colGrad.addColorStop(0.72, "rgba(255, 96, 20, 0.36)");
    colGrad.addColorStop(1, "rgba(255, 70, 14, 0)");
    ctx.globalAlpha = fade * 0.88;
    ctx.fillStyle = colGrad;
    ctx.beginPath();
    ctx.moveTo(x - baseR * 0.95, y);
    ctx.quadraticCurveTo(x - baseR * 0.46, y - H * 0.42, x - baseR * 1.18, y - H);
    ctx.lineTo(x + baseR * 1.18, y - H);
    ctx.quadraticCurveTo(x + baseR * 0.46, y - H * 0.42, x + baseR * 0.95, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3) Front-half sweeping golden-orange flame ribbons with soft rim highlight
    for (let i = 0; i < frontRuns.length; i++) {
      const run = frontRuns[i];
      const deepRun = run.map((p) => ({ x: p.x, y: p.y, w: p.w * 1.14 }));
      const goldRun = run.map((p) => ({ x: p.x, y: p.y, w: p.w * 0.55 }));
      const whiteRun = run.map((p) => ({ x: p.x, y: p.y, w: p.w * 0.2 }));
      fillTaperedRibbon(ctx, deepRun, pal.deep, fade * 0.48, 0);
      fillTaperedRibbon(ctx, run, pal.orange, fade * 0.92, 0);
      fillTaperedRibbon(ctx, goldRun, pal.gold, fade * 0.94, -1.6);
      fillTaperedRibbon(ctx, whiteRun, pal.core, fade * 0.85, -2.2);
    }

    // 4) Ascending spiral sparks orbiting the funnel (#31 f9/f25)
    ctx.save();
    ctx.globalAlpha = fade * 0.92;
    const sparkCount = 4 + spec.tornadoStrands * 2;
    for (let k = 0; k < sparkCount; k++) {
      const v = ((uLife * 1.65 + k / sparkCount) % 1);
      const a = k * 2.1 + v * TAU * 1.5 - spin * 1.15;
      const rr = baseR * (0.85 + 0.95 * Math.pow(v - 0.35, 2) + 0.35 * v);
      const sx = x + Math.cos(a) * rr;
      const sy = y - v * H * 1.06 + Math.sin(a) * rr * 0.25;
      const sz = lerp(2.8, 1.0, v) * fade;
      ctx.fillStyle = k % 2 === 0 ? pal.core : pal.gold;
      ctx.beginPath();
      ctx.arc(sx, sy, sz, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // Single Fireball Cast Instance
  // ---------------------------------------------------------------------------
  class SpiralFireballShot {
    constructor(gradeIndex, startX, startY, targetX, targetY, seed) {
      this.spec = GRADE_SPECS[clamp(gradeIndex | 0, 0, GRADE_SPECS.length - 1)];
      this.sx = startX;
      this.sy = startY;
      this.tx = targetX;
      this.ty = targetY;
      this.dx = targetX - startX;
      this.dy = targetY - startY;
      this.dist = Math.max(1, Math.hypot(this.dx, this.dy));
      this.angle = Math.atan2(this.dy, this.dx);
      this.t = 0;
      this.totalDur = this.spec.castDur + this.spec.flightDur + this.spec.impactDur;
      this.done = false;
      this.rand = mulberry32(seed || ((gradeIndex + 1) * 7919 + 1337));
      this._buildImpactData();
    }

    _buildImpactData() {
      const s = this.spec;
      const rand = this.rand;

      // S-M-L Asymmetric Stylized Smoke/Fire Puffs (#12 f5 + #15 f20/f35)
      this.puffs = [];
      for (let i = 0; i < s.puffCount; i++) {
        // Distribute cleanly around an upward-biased burst silhouette (S-M-L sizing!)
        const isLarge = i < Math.max(2, Math.floor(s.puffCount * 0.32));
        const isSmall = i >= Math.floor(s.puffCount * 0.7);
        const tierMult = isLarge ? lerp(1.15, 1.42, rand()) : isSmall ? lerp(0.45, 0.72, rand()) : lerp(0.8, 1.05, rand());
        const baseA = (i / s.puffCount) * TAU + (rand() - 0.5) * 0.42 - PI * 0.5;
        const speed = lerp(24, 56, rand()) * s.impactScale * (isSmall ? 1.25 : 0.92);
        const rise = lerp(14, 42, rand()) * s.impactScale;
        const maxR = lerp(15, 24, rand()) * s.impactScale * tierMult;
        this.puffs.push({
          ang: baseA,
          speed,
          rise,
          maxR,
          delay: rand() * 0.045,
          life: lerp(0.44, 0.78, rand()) * (0.9 + s.index * 0.05),
          erodeSide: rand() > 0.5 ? 1 : -1,
          // Slightly bias puff start upward from ground
          offY: -lerp(4, 16, rand()) * s.impactScale,
        });
      }

      // Parabolic Sleek Ember Streaks (#15 f20)
      this.streaks = [];
      for (let i = 0; i < s.streakCount; i++) {
        const spread = lerp(-PI * 0.92, -PI * 0.08, (i + 0.5) / s.streakCount) + (rand() - 0.5) * 0.18;
        const spd = lerp(120, 245, rand()) * (0.78 + s.index * 0.09);
        this.streaks.push({
          vx: Math.cos(spread) * spd,
          vy: Math.sin(spread) * spd - lerp(15, 55, rand()),
          gravity: lerp(260, 410, rand()),
          life: lerp(0.28, 0.52, rand()),
          width: lerp(2.6, 4.4, rand()) * (0.85 + s.index * 0.06),
          tailDt: lerp(0.055, 0.095, rand()),
        });
      }

      // Jagged Molten Cracks on Ground Scorch (#15 f51)
      this.cracks = [];
      for (let i = 0; i < s.scorchCracks; i++) {
        const a0 = (i / s.scorchCracks) * TAU + (rand() - 0.5) * 0.35;
        const pts = [{ x: Math.cos(a0) * 0.08, y: Math.sin(a0) * 0.08 }];
        let a = a0;
        let rr = 0.08;
        const segs = 3 + (rand() > 0.5 ? 1 : 0);
        for (let k = 1; k <= segs; k++) {
          rr += lerp(0.18, 0.28, rand());
          a += (rand() - 0.5) * 0.55;
          pts.push({ x: Math.cos(a) * Math.min(0.96, rr), y: Math.sin(a) * Math.min(0.96, rr) });
        }
        this.cracks.push(pts);
      }

      // Deterministic flight spark specks
      this.flightSparks = [];
      for (let i = 0; i < 8 + s.index * 3; i++) {
        this.flightSparks.push({
          phase: rand(),
          side: rand() > 0.5 ? 1 : -1,
          drift: lerp(8, 26, rand()),
          size: lerp(1.6, 3.2, rand()),
        });
      }
    }

    update(dt) {
      this.t += dt;
      if (this.t >= this.totalDur) {
        this.done = true;
      }
    }

    // Compute projectile head position at normalized flight progress u in [0, 1]
    _flightPos(u) {
      // Slight brisk acceleration (snappy spell launch!) + gentle vertical arc
      const p = lerp(u, u * u, 0.22);
      const arcLift = Math.sin(u * PI) * Math.min(26, this.dist * 0.065);
      return {
        x: lerp(this.sx, this.tx, p),
        y: lerp(this.sy, this.ty, p) - arcLift,
      };
    }

    render(ctx, smokeLayer) {
      const s = this.spec;
      const pal = s.palette;
      const t = this.t;

      // ---------------------------------------------------------------------
      // PHASE 1: CAST ANTICIPATION (Spiral Swirl Snap -> Launch) (#03, #35)
      // ---------------------------------------------------------------------
      if (t <= s.castDur + 0.14) {
        const uCast = clamp(t / s.castDur, 0, 1);
        const postFade = t > s.castDur ? 1 - clamp((t - s.castDur) / 0.14, 0, 1) : 1;
        const snap = easeOutCubic(uCast);

        // Ground or caster-plane swirl rings (#35)
        for (let r = 0; r < s.castSwirlRings; r++) {
          const rad = (14 + r * 9) * lerp(1.38, 0.72, snap) * (0.9 + s.index * 0.08);
          const rot = (r % 2 === 0 ? 1 : -1) * (uCast * 4.8 + r * 1.4);
          drawStylizedArcRibbon(
            ctx,
            this.sx,
            this.sy,
            rad,
            rad * 0.86,
            this.angle + rot,
            0,
            PI * (1.1 + r * 0.15),
            lerp(3.2, 6.2, r / Math.max(1, s.castSwirlRings)) * postFade,
            pal,
            postFade * (0.78 - r * 0.1),
            { segs: 16, spiralGrow: -0.25 }
          );
        }

        // Contracting ember core at wand tip before release
        if (t <= s.castDur) {
          const cr = s.coreRadius * lerp(0.35, 1.08, snap);
          drawStarFlash(ctx, this.sx, this.sy, cr * 2.2, cr * 1.6, uCast * 2.4, pal, 0.9 * snap, false);
        } else {
          // Crisp muzzle launch ring on frame 0 of flight
          const mU = clamp((t - s.castDur) / 0.12, 0, 1);
          const mr = s.coreRadius * lerp(0.7, 2.3, easeOutCubic(mU));
          ctx.save();
          ctx.translate(this.sx, this.sy);
          ctx.rotate(this.angle);
          ctx.scale(0.38, 1);
          ctx.globalAlpha = (1 - mU) * 0.85;
          ctx.strokeStyle = pal.gold;
          ctx.lineWidth = lerp(4, 1, mU);
          ctx.beginPath();
          ctx.arc(0, 0, mr, 0, TAU);
          ctx.stroke();
          ctx.restore();
        }
      }

      // ---------------------------------------------------------------------
      // PHASE 2: FLIGHT (Compact Core + Tapered Ribbon Tail + Orbital Spirals)
      // (#03 Spiral Flame, #11 Vortex Core, #15 f7 Tail, #35 Crescent Slashes)
      // ---------------------------------------------------------------------
      const tFlight = t - s.castDur;
      if (tFlight >= 0 && tFlight <= s.flightDur + 0.06) {
        const uF = clamp(tFlight / s.flightDur, 0, 1);
        const headFade = tFlight > s.flightDur ? 1 - clamp((tFlight - s.flightDur) / 0.06, 0, 1) : 1;
        const head = this._flightPos(uF);
        const prevH = this._flightPos(Math.max(0, uF - 0.02));
        const velAng = Math.atan2(head.y - prevH.y, head.x - prevH.x);
        const dirX = Math.cos(velAng);
        const dirY = Math.sin(velAng);
        const perpX = -dirY;
        const perpY = dirX;

        // 2A) Sleek Tapered Main Ribbon Stream Tail (#15 f7!)
        const tailSegs = 24;
        const actualTailLen = Math.min(s.tailLen, Math.max(22, this.dist * uF * 0.92 + 18));
        const deepTail = [];
        const bodyTail = [];
        const goldTail = [];
        const whiteTail = [];

        for (let i = 0; i <= tailSegs; i++) {
          const v = i / tailSegs; // 0 = head, 1 = tail tip
          const back = v * actualTailLen;
          // Graceful smooth S-wave ripple along tail (#15 f7 + #03)
          const wave =
            Math.sin(v * PI * 2.2 - tFlight * 26) * (3.2 + s.index * 0.7) * Math.pow(v, 0.85) * (1 - v * 0.25);
          const px = head.x - dirX * back + perpX * wave;
          const py = head.y - dirY * back + perpY * wave;
          // Razor-clean teardrop width profile: full right behind core, sharp needle tip at back
          const taper = Math.pow(1 - v, 1.38) * (0.28 + 0.72 * Math.sin(clamp(v * 6.5, 0, 1) * PI * 0.5));
          const w = s.tailWidth * taper;
          deepTail.push({ x: px, y: py, w: w * 1.24 });
          bodyTail.push({ x: px, y: py, w: w });
          goldTail.push({ x: px, y: py, w: w * 0.56 * Math.pow(1 - v, 0.3) });
          whiteTail.push({ x: px, y: py, w: w * 0.26 * Math.pow(1 - v, 0.7) });
        }

        fillTaperedRibbon(ctx, deepTail, pal.deep, 0.72 * headFade, 0);
        fillTaperedRibbon(ctx, bodyTail, pal.orange, 0.96 * headFade, 0);
        fillTaperedRibbon(ctx, goldTail, pal.gold, 0.96 * headFade, 0);
        fillTaperedRibbon(ctx, whiteTail, pal.core, 0.94 * headFade, 0);

        // 2B) Helical Coiling Flame Ribbons Wrapping the Stream (#03 + #31 + #35)
        for (let h = 0; h < s.helixRibbons; h++) {
          const hPhase = (h / s.helixRibbons) * TAU - tFlight * (20 + h * 3);
          const hLen = actualTailLen * (0.86 - h * 0.08);
          const hPts = [];
          const hCore = [];
          const hSegs = 22;
          const amp = (s.coreRadius * 0.95 + h * 2.6);
          for (let i = 0; i <= hSegs; i++) {
            const v = i / hSegs;
            const back = v * hLen;
            const ang = hPhase + v * TAU * 1.35;
            const lat = Math.sin(ang) * amp * Math.pow(1 - v * 0.72, 0.7) * Math.sin(clamp(v * 5, 0, 1) * PI * 0.5);
            const depthBoost = Math.cos(ang) >= 0 ? 1.0 : 0.55;
            const px = head.x - dirX * back + perpX * lat;
            const py = head.y - dirY * back + perpY * lat;
            const rw = (3.4 + s.index * 0.45) * Math.pow(Math.sin(v * PI), 0.65) * depthBoost;
            hPts.push({ x: px, y: py, w: rw });
            hCore.push({ x: px, y: py, w: rw * 0.45 });
          }
          fillTaperedRibbon(ctx, hPts, pal.orange, 0.88 * headFade, 0);
          fillTaperedRibbon(ctx, hCore, pal.gold, 0.92 * headFade, 0);
        }

        // 2C) Crisp Orbital Spiral Crescent Arcs Encircling the Head (#03 f2 + #11 f68 + #35)
        for (let o = 0; o < s.orbitArcs; o++) {
          const spinDir = o % 2 === 0 ? 1 : -1;
          const a = tFlight * (13 + o * 2.5) * spinDir + (o * TAU) / s.orbitArcs;
          const rx = s.coreRadius * (1.35 + o * 0.26);
          const ry = rx * (0.62 + (o % 2) * 0.22);
          drawStylizedArcRibbon(
            ctx,
            head.x,
            head.y,
            rx,
            ry,
            velAng + (o % 2 === 0 ? 0.32 : -0.36),
            a,
            PI * (0.95 + o * 0.12),
            3.0 + s.index * 0.42,
            pal,
            0.94 * headFade,
            { segs: 16, spiralGrow: 0.15 }
          );
        }

        // 2D) Compact Glowing Fireball Core (#11 f68/f110 + #15 f7)
        ctx.save();
        ctx.globalAlpha = headFade;
        // Tight halo
        const haloR = Math.max(4, s.coreRadius * 2.35);
        const hg = ctx.createRadialGradient(head.x, head.y, 1, head.x, head.y, haloR);
        hg.addColorStop(0, "rgba(255, 250, 215, 0.96)");
        hg.addColorStop(0.32, "rgba(255, 185, 54, 0.72)");
        hg.addColorStop(0.68, "rgba(255, 82, 16, 0.24)");
        hg.addColorStop(1, "rgba(255, 82, 16, 0)");
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(head.x, head.y, haloR, 0, TAU);
        ctx.fill();

        // Dark-ember inner vortex eye for A~EX (#11 f68 signature!)
        if (s.vortexCoreRing) {
          ctx.fillStyle = pal.deep;
          ctx.beginPath();
          ctx.arc(head.x, head.y, s.coreRadius * 1.06, 0, TAU);
          ctx.fill();

          ctx.fillStyle = pal.orange;
          ctx.beginPath();
          ctx.arc(head.x + dirX * 1.2, head.y + dirY * 1.2, s.coreRadius * 0.9, 0, TAU);
          ctx.fill();

          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.arc(head.x + dirX * 2.0, head.y + dirY * 2.0, s.coreRadius * 0.68, 0, TAU);
          ctx.fill();

          ctx.fillStyle = pal.core;
          ctx.beginPath();
          ctx.arc(head.x + dirX * 2.4, head.y + dirY * 2.4, s.coreRadius * 0.44, 0, TAU);
          ctx.fill();
        } else {
          ctx.fillStyle = pal.orange;
          ctx.beginPath();
          ctx.arc(head.x, head.y, s.coreRadius * 0.96, 0, TAU);
          ctx.fill();
          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.arc(head.x + dirX * 1.4, head.y + dirY * 1.4, s.coreRadius * 0.7, 0, TAU);
          ctx.fill();
          ctx.fillStyle = pal.core;
          ctx.beginPath();
          ctx.arc(head.x + dirX * 1.8, head.y + dirY * 1.8, s.coreRadius * 0.42, 0, TAU);
          ctx.fill();
        }
        ctx.restore();

        // 2E) Crisp Diagonal Needle Flare (#03 f2 signature, tightly balanced!)
        if (s.diagNeedle) {
          drawStarFlash(
            ctx,
            head.x + dirX * 2,
            head.y + dirY * 2,
            s.coreRadius * (1.42 + s.index * 0.16),
            s.coreRadius * 0.75,
            velAng - 0.58 + Math.sin(tFlight * 18) * 0.08,
            pal,
            0.78 * headFade,
            true
          );
        }

        // 2F) Tiny crisp sparks peeling off the tail
        ctx.save();
        ctx.globalAlpha = 0.9 * headFade;
        for (let i = 0; i < this.flightSparks.length; i++) {
          const sp = this.flightSparks[i];
          const age = (uF * 2.6 + sp.phase) % 1;
          const back = age * actualTailLen * 1.08;
          const lat = sp.side * (5 + age * sp.drift);
          const sx = head.x - dirX * back + perpX * lat;
          const sy = head.y - dirY * back + perpY * lat;
          const r = sp.size * (1 - age * 0.8);
          ctx.fillStyle = age < 0.4 ? pal.core : pal.gold;
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.6, r), 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }

      // ---------------------------------------------------------------------
      // PHASE 3: IMPACT (Hit-Flash -> Ground Scallop & Scorch -> Stylized Cloud
      //          Burst + Crescent Erosion Smoke -> Compact 3D Fire Vortex)
      // (#11 f10, #12 f2/f5/f9, #15 f20/f35/f51, #31 f9/f25/f83, #35)
      // ---------------------------------------------------------------------
      const tImp = t - (s.castDur + s.flightDur);
      if (tImp >= 0 && tImp <= s.impactDur) {
        const uImp = clamp(tImp / s.impactDur, 0, 1);
        const ix = this.tx;
        const iy = this.ty;
        const groundY = iy + 14 * s.impactScale;

        // 3A) Ground Cracked-Lava Scorch Decal (#15 f51/f66)
        const scorchAlpha =
          uImp < 0.12
            ? easeOutCubic(uImp / 0.12)
            : uImp < 0.72
            ? 1
            : 1 - (uImp - 0.72) / 0.28;
        const scorchHeat = clamp(1 - uImp * 1.18, 0, 1);
        drawCrackedGroundScorch(
          ctx,
          ix,
          groundY,
          s.scorchRadius * lerp(0.55, 1.0, easeOutCubic(clamp(uImp * 4, 0, 1))),
          0.38,
          this.cracks,
          scorchHeat,
          scorchAlpha * 0.92,
          pal
        );

        // 3B) Concentric Spinning Ground Swirl Rings (#31 f83 + #35)
        if (s.tornadoBaseRings > 0 && uImp < 0.85) {
          const swFade = uImp < 0.15 ? easeOutCubic(uImp / 0.15) : 1 - clamp((uImp - 0.5) / 0.35, 0, 1);
          for (let b = 0; b < s.tornadoBaseRings; b++) {
            const rad = (24 + b * 14) * s.impactScale * lerp(0.65, 1.08, easeOutCubic(clamp(uImp * 2.2, 0, 1)));
            const spinA = tImp * (8.5 - b * 1.4) * (b % 2 === 0 ? 1 : -1) + b * 1.7;
            drawStylizedArcRibbon(
              ctx,
              ix,
              groundY,
              rad,
              rad * 0.36,
              0,
              spinA,
              PI * 1.22,
              lerp(5.2, 3.0, b / Math.max(1, s.tornadoBaseRings)),
              pal,
              swFade * 0.88,
              { segs: 20, deepOutline: true }
            );
          }
        }

        // 3C) Perspective Scalloped Star-Ring Shockwave on Ground (#15 f20 -> f51)
        const waveDur = 0.58;
        if (tImp < waveDur) {
          const wU = tImp / waveDur;
          const wR = lerp(14, 72 * s.impactScale, easeOutQuint(wU));
          const wAlpha = (1 - Math.pow(wU, 1.45)) * 0.92;
          if (s.scallopWave) {
            drawScallopedGroundRing(
              ctx,
              ix,
              groundY,
              wR,
              0.38,
              lerp(7.5, 2.2, wU) * s.impactScale,
              10 + s.index,
              s.index * 0.7,
              wU,
              pal,
              wAlpha
            );
          } else {
            // Simple clean dust ring for C-grade
            ctx.save();
            ctx.translate(ix, groundY);
            ctx.scale(1, 0.38);
            ctx.globalAlpha = wAlpha * 0.78;
            ctx.strokeStyle = wU < 0.3 ? pal.gold : "#d4cbc6";
            ctx.lineWidth = lerp(5.0, 1.5, wU);
            ctx.beginPath();
            ctx.arc(0, 0, wR * 0.75, 0, TAU);
            ctx.stroke();
            ctx.restore();
          }

          // Second delayed crisp shock ring for A~EX
          if (s.doubleShockRing && tImp > 0.06 && tImp < waveDur + 0.14) {
            const w2 = clamp((tImp - 0.06) / (waveDur + 0.08), 0, 1);
            const r2 = lerp(18, 92 * s.impactScale, easeOutCubic(w2));
            drawScallopedGroundRing(
              ctx,
              ix,
              groundY,
              r2,
              0.38,
              lerp(4.2, 1.4, w2),
              12 + s.index,
              2.1,
              Math.min(1, w2 + 0.25),
              pal,
              (1 - w2) * 0.64
            );
          }
        }

        // 3D) Stylized S-M-L Boiling Fire -> Dark Smoke + Crescent Erosion Puffs (#12 f5/f9 + #15 f20/f35)
        const renderPuffs = [];
        for (let i = 0; i < this.puffs.length; i++) {
          const pf = this.puffs[i];
          const pt = tImp - pf.delay;
          if (pt < 0 || pt > pf.life) continue;
          const pu = pt / pf.life;
          const expand = easeOutQuint(clamp(pu / 0.28, 0, 1));
          const dist = pf.speed * easeOutCubic(pu);
          const dx = Math.cos(pf.ang) * dist;
          const dy = Math.sin(pf.ang) * dist * 0.65 - pf.rise * easeOutCubic(pu) + pf.offY;
          const len = Math.hypot(dx, dy) || 1;
          // Fire cools rapidly into crisp dark charcoal smoke with bright hot inner rim!
          const fireMix = clamp(1 - pu / 0.32, 0, 1);
          const rimGlow = clamp(1 - (pu - 0.12) / 0.56, 0, 1);
          const erode = clamp((pu - 0.30) / 0.66, 0, 1);
          const baseAlpha = fireMix > 0.5 ? 0.94 : 0.78;
          const alpha = pu < 0.70 ? baseAlpha : (1 - (pu - 0.70) / 0.30) * baseAlpha;

          renderPuffs.push({
            dx,
            dy,
            r: pf.maxR * (0.42 + 0.66 * expand) * lerp(1.0, 0.84, erode),
            inDirX: -dx / len,
            inDirY: -dy / len,
            fireMix,
            rimGlow,
            erode,
            erodeSide: pf.erodeSide,
            alpha,
          });
        }
        smokeLayer.drawPuffs(ctx, ix, iy, renderPuffs, pal);

        // 3E) Compact 3D Stylized Fire Tornado Vortex (#31) for S / SS / EX
        if (s.tornadoHeight > 0 && tImp >= 0.04) {
          drawFireVortexPillar(ctx, ix, groundY, s, tImp - 0.04, s.impactDur * 0.86, pal);
        }

        // 3F) Crisp Impact Slash Ring & Hit-Flash (#12 f2 + #11 f10)
        if (tImp < 0.20) {
          const fU = tImp / 0.20;
          const fAlpha = 1 - easeInOutQuad(fU);

          // Offset hot snap ring (#12 f2!)
          const ringR = lerp(10, 48 * s.impactScale, easeOutQuint(fU));
          drawStylizedArcRibbon(
            ctx,
            ix,
            iy - 4,
            ringR,
            ringR * 0.88,
            -0.45 + fU * 0.9,
            0,
            PI * 1.78,
            lerp(9.5, 1.5, fU) * s.impactScale,
            pal,
            fAlpha * 0.95,
            { segs: 22 }
          );

          // Sharp 4-point starburst punch flash (#12 f2 + #11 f10)
          if (tImp < 0.12) {
            const pU = tImp / 0.12;
            const flashR = lerp(18, 62 * s.impactScale, easeOutCubic(pU));
            drawStarFlash(
              ctx,
              ix,
              iy - 4,
              flashR,
              flashR * 0.74,
              0.38,
              pal,
              (1 - pU) * 0.98,
              false
            );
          }
        }

        // 3G) Sleek Parabolic Arcing Ember Streaks (#15 f20!)
        for (let i = 0; i < this.streaks.length; i++) {
          const st = this.streaks[i];
          if (tImp > st.life + st.tailDt) continue;
          const segs = 10;
          const sPts = [];
          const sCore = [];
          for (let k = 0; k <= segs; k++) {
            const v = k / segs; // 0 = head, 1 = tail end
            const tk = clamp(tImp - v * st.tailDt, 0, st.life);
            const sx = ix + st.vx * tk;
            const sy = iy - 6 + st.vy * tk + 0.5 * st.gravity * tk * tk;
            const fadeHead = 1 - clamp(tImp / (st.life + st.tailDt), 0, 1);
            const w = st.width * Math.pow(1 - v, 1.15) * (0.35 + 0.65 * fadeHead);
            sPts.push({ x: sx, y: sy, w: w });
            sCore.push({ x: sx, y: sy, w: w * 0.46 });
          }
          const a = clamp(1 - Math.max(0, tImp - st.life * 0.55) / (st.life * 0.45 + st.tailDt), 0, 1);
          fillTaperedRibbon(ctx, sPts, pal.orange, a * 0.95, 0);
          fillTaperedRibbon(ctx, sCore, pal.core, a * 0.95, 0);
        }
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Stage Controller (Works for Single Showcase & 6-Grade Comparison Grid)
  // ---------------------------------------------------------------------------
  class SpiralFireballStage {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.opts = opts || {};
      this.gradeIndex = clamp(this.opts.gradeIndex | 0, 0, GRADE_SPECS.length - 1);
      this.backdrop = this.opts.backdrop || "dark"; // "dark" | "meadow"
      this.meadowImg = this.opts.meadowImg || null;
      this.speed = this.opts.speed || 1.0;
      this.autoFire = this.opts.autoFire !== false;
      this.shots = [];
      this.cooldown = this.opts.initialDelay != null ? this.opts.initialDelay : 0.08;
      this.seedCounter = (this.gradeIndex + 1) * 101;
      this.smokeLayer = new CrescentSmokeLayer(340);
      this.paused = false;
      this.fixedTime = null; // optional scrub time for deterministic beat inspection
    }

    setGrade(idx) {
      this.gradeIndex = clamp(idx | 0, 0, GRADE_SPECS.length - 1);
      this.shots = [];
      this.cooldown = 0.05;
      this.fire();
    }

    setBackdrop(mode, meadowImg) {
      this.backdrop = mode;
      if (meadowImg) this.meadowImg = meadowImg;
    }

    setSpeed(spd) {
      this.speed = clamp(Number(spd) || 1, 0.1, 2.0);
    }

    fire() {
      const w = this.canvas.width / (window.devicePixelRatio || 1);
      const h = this.canvas.height / (window.devicePixelRatio || 1);
      const sx = w * 0.18;
      const sy = h * 0.62;
      const tx = w * 0.77;
      const ty = h * 0.61;
      this.shots.push(new SpiralFireballShot(this.gradeIndex, sx, sy, tx, ty, ++this.seedCounter));
      if (this.shots.length > 4) this.shots.shift();
    }

    // Jump to an exact normalized phase ("cast" | "flight" | "impact" | "vortex" | "erode") for inspection
    scrubToPhase(phase) {
      const w = this.canvas.width / (window.devicePixelRatio || 1);
      const h = this.canvas.height / (window.devicePixelRatio || 1);
      const shot = new SpiralFireballShot(this.gradeIndex, w * 0.18, h * 0.62, w * 0.77, h * 0.61, (this.gradeIndex + 1) * 777);
      const s = shot.spec;
      if (phase === "cast") shot.t = s.castDur * 0.72;
      else if (phase === "flight") shot.t = s.castDur + s.flightDur * 0.62;
      else if (phase === "impact") shot.t = s.castDur + s.flightDur + 0.09;
      else if (phase === "vortex") shot.t = s.castDur + s.flightDur + 0.26;
      else if (phase === "erode") shot.t = s.castDur + s.flightDur + 0.44;
      this.shots = [shot];
      this.paused = true;
      this.render();
    }

    resume() {
      this.paused = false;
    }

    resize(cssW, cssH) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(120, Math.floor(cssW));
      const h = Math.max(90, Math.floor(cssH));
      if (this.canvas.width !== Math.floor(w * dpr) || this.canvas.height !== Math.floor(h * dpr)) {
        this.canvas.width = Math.floor(w * dpr);
        this.canvas.height = Math.floor(h * dpr);
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }

    step(dt) {
      if (this.paused) return;
      const d = Math.min(0.05, dt) * this.speed;
      for (let i = this.shots.length - 1; i >= 0; i--) {
        this.shots[i].update(d);
        if (this.shots[i].done) this.shots.splice(i, 1);
      }
      if (this.autoFire && this.shots.length === 0) {
        this.cooldown -= d;
        if (this.cooldown <= 0) {
          this.fire();
          this.cooldown = 0.24;
        }
      }
    }

    _drawBackdrop(ctx, w, h) {
      if (this.backdrop === "meadow" && this.meadowImg && this.meadowImg.complete && this.meadowImg.naturalWidth > 0) {
        // Cover-crop meadow smoothly
        const iw = this.meadowImg.naturalWidth;
        const ih = this.meadowImg.naturalHeight;
        const scale = Math.max(w / iw, h / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.drawImage(this.meadowImg, (w - dw) * 0.5, (h - dh) * 0.55, dw, dh);
        // Subtle vignette so FX pops cleanly
        const vg = ctx.createLinearGradient(0, 0, 0, h);
        vg.addColorStop(0, "rgba(12, 18, 28, 0.14)");
        vg.addColorStop(0.65, "rgba(12, 18, 28, 0.04)");
        vg.addColorStop(1, "rgba(10, 14, 20, 0.28)");
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, w, h);
      } else {
        // Clean Dark VFX Studio Arena (#15 / #35 aesthetic)
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#101422");
        bg.addColorStop(0.56, "#141a2b");
        bg.addColorStop(1, "#0b0e18");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Subtle perspective floor grid like #35 Stylized Magic Pack
        const horizon = h * 0.44;
        ctx.save();
        ctx.strokeStyle = "rgba(148, 172, 224, 0.08)";
        ctx.lineWidth = 1;
        for (let r = 1; r <= 5; r++) {
          const fy = horizon + Math.pow(r / 5, 1.45) * (h - horizon);
          ctx.beginPath();
          ctx.moveTo(0, fy);
          ctx.lineTo(w, fy);
          ctx.stroke();
        }
        const cx = w * 0.5;
        for (let k = -5; k <= 5; k++) {
          ctx.beginPath();
          ctx.moveTo(cx + k * (w * 0.06), horizon);
          ctx.lineTo(cx + k * (w * 0.22), h);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Minimal caster & target ground markers (clean, non-distracting)
      const sx = w * 0.18;
      const sy = h * 0.62 + 16;
      const tx = w * 0.77;
      const ty = h * 0.61 + 16;
      ctx.save();
      ctx.fillStyle = this.backdrop === "meadow" ? "rgba(15, 22, 14, 0.28)" : "rgba(255, 255, 255, 0.07)";
      ctx.beginPath();
      ctx.ellipse(sx, sy, 14, 5, 0, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(tx, ty, 20, 7, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    render() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = this.canvas.width / dpr;
      const h = this.canvas.height / dpr;
      const ctx = this.ctx;
      this._drawBackdrop(ctx, w, h);
      for (let i = 0; i < this.shots.length; i++) {
        this.shots[i].render(ctx, this.smokeLayer);
      }
    }
  }

  global.SpiralFireballVFX = {
    GRADE_SPECS,
    SpiralFireballShot,
    SpiralFireballStage,
    CrescentSmokeLayer,
  };
})(window);
