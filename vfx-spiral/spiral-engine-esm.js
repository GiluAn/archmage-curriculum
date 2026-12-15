/**
 * Spiral-Stylized Fireball VFX Engine (ESM for Live Game Integration)
 * Synthesized from user-selected RealTimeVFX 6-pick references:
 *   #03 Spiral Flame | #11 Vortex Flame | #12 Gunpowder 2D Explosion
 *   #15 Stylized Cloud Explosion | #31 Fire Tornado | #35 Stylized Magic Pack
 *
 * Custom game tuning (daemaebeopsa-lite):
 *   - C -> EX 6-grade escalation keeping unified fire palette and compact spell footprint
 *   - Warm volcanic-ash smoke with crisp amber inner rim & isolated offscreen crescent erosion
 *   - Flared 3D depth-sorted Fire Tornado ribbons for S / SS / EX impacts
 */

import { drawArcaneMagicCircle } from './arcane-circle-esm.js';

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

function mulberry32(seed) {
  let a = (seed >>> 0) || 1337;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const SPIRAL_GRADES = [
  {
    index: 0,
    code: 'C',
    rank: '초급',
    color: '#8fd16a',
    title: '불씨 탄',
    subtitle: '단일 나선 꼬리 / 스냅 화약 2D 착탄',
    arc: 14,
    shake: 2.0,
    scale: 0.92,
    coreRadius: 8.5,
    tailLen: 64,
    tailWidth: 9.5,
    orbitArcs: 1,
    helixRibbons: 1,
    vortexCoreRing: false,
    diagNeedle: false,
    castSwirlRings: 1,
    impactDur: 0.64,
    impactScale: 0.68,
    puffCount: 4,
    streakCount: 3,
    scallopWave: false,
    doubleShockRing: false,
    scorchRadius: 24,
    scorchCracks: 0,
    tornadoHeight: 0,
    tornadoStrands: 0,
    tornadoBaseRings: 0,
    palette: {
      core: '#fffbe8',
      gold: '#ffd24d',
      orange: '#ff6b1a',
      deep: '#c7280e',
      rim: '#ff9b38',
      smokeDark: '#3e2d31',
      smokeMid: '#5c454a',
    },
  },
  {
    index: 1,
    code: 'B',
    rank: '중급',
    color: '#4fb4ff',
    title: '나선 화염구',
    subtitle: '이중 나선 리본 / 스캘롭 지면 충격파',
    arc: 18,
    shake: 3.0,
    scale: 1.0,
    coreRadius: 10.2,
    tailLen: 82,
    tailWidth: 12,
    orbitArcs: 2,
    helixRibbons: 2,
    vortexCoreRing: false,
    diagNeedle: true,
    castSwirlRings: 2,
    impactDur: 0.74,
    impactScale: 0.84,
    puffCount: 6,
    streakCount: 4,
    scallopWave: true,
    doubleShockRing: false,
    scorchRadius: 32,
    scorchCracks: 4,
    tornadoHeight: 0,
    tornadoStrands: 0,
    tornadoBaseRings: 1,
    palette: {
      core: '#fffce8',
      gold: '#ffd64a',
      orange: '#ff6414',
      deep: '#c2220c',
      rim: '#ff9833',
      smokeDark: '#3c2a2f',
      smokeMid: '#5a4248',
    },
  },
  {
    index: 2,
    code: 'A',
    rank: '상급',
    color: '#c98bff',
    title: '폭염 화약구',
    subtitle: '보텍스 코어 / 구름 돔 폭발 + 용암 균열',
    arc: 22,
    shake: 4.4,
    scale: 1.08,
    coreRadius: 11.8,
    tailLen: 98,
    tailWidth: 14.5,
    orbitArcs: 2,
    helixRibbons: 2,
    vortexCoreRing: true,
    diagNeedle: true,
    castSwirlRings: 2,
    impactDur: 0.86,
    impactScale: 1.0,
    puffCount: 8,
    streakCount: 6,
    scallopWave: true,
    doubleShockRing: true,
    scorchRadius: 40,
    scorchCracks: 7,
    tornadoHeight: 0,
    tornadoStrands: 0,
    tornadoBaseRings: 2,
    palette: {
      core: '#fffde8',
      gold: '#ffda45',
      orange: '#ff5c10',
      deep: '#b81d0c',
      rim: '#ffa036',
      smokeDark: '#3a282d',
      smokeMid: '#573f46',
    },
  },
  {
    index: 3,
    code: 'S',
    rank: '특급',
    color: '#ffad42',
    title: '소용돌이 화염구',
    subtitle: '3중 궤도 초승달 / 착탄 미니 화염 회오리',
    arc: 24,
    shake: 5.8,
    scale: 1.15,
    coreRadius: 13.0,
    tailLen: 112,
    tailWidth: 16.5,
    orbitArcs: 3,
    helixRibbons: 3,
    vortexCoreRing: true,
    diagNeedle: true,
    castSwirlRings: 3,
    impactDur: 0.98,
    impactScale: 1.12,
    puffCount: 9,
    streakCount: 7,
    scallopWave: true,
    doubleShockRing: true,
    scorchRadius: 48,
    scorchCracks: 9,
    tornadoHeight: 62,
    tornadoStrands: 3,
    tornadoBaseRings: 2,
    palette: {
      core: '#fffef0',
      gold: '#ffe04d',
      orange: '#ff5a0e',
      deep: '#b4180c',
      rim: '#ffaa3b',
      smokeDark: '#38262b',
      smokeMid: '#543c43',
    },
  },
  {
    index: 4,
    code: 'SS',
    rank: '초월',
    color: '#ff5c7a',
    title: '열풍 회오리 탄',
    subtitle: '역회전 보텍스 / 3D 화염 토네이도 기둥',
    arc: 20,
    shake: 7.4,
    scale: 1.22,
    coreRadius: 14.2,
    tailLen: 124,
    tailWidth: 18.5,
    orbitArcs: 3,
    helixRibbons: 3,
    vortexCoreRing: true,
    diagNeedle: true,
    castSwirlRings: 3,
    impactDur: 1.14,
    impactScale: 1.24,
    puffCount: 11,
    streakCount: 9,
    scallopWave: true,
    doubleShockRing: true,
    scorchRadius: 54,
    scorchCracks: 11,
    tornadoHeight: 94,
    tornadoStrands: 4,
    tornadoBaseRings: 3,
    palette: {
      core: '#ffffff',
      gold: '#ffe45c',
      orange: '#ff4e14',
      deep: '#a81214',
      rim: '#ffb042',
      smokeDark: '#36242a',
      smokeMid: '#523941',
    },
  },
  {
    index: 5,
    code: 'EX',
    rank: '신화',
    color: '#ffe97a',
    title: '홍련 나선염',
    subtitle: '신화 소용돌이 시전진 / 이중 나선 토네이도',
    arc: 16,
    shake: 9.2,
    scale: 1.3,
    coreRadius: 15.6,
    tailLen: 138,
    tailWidth: 20.5,
    orbitArcs: 4,
    helixRibbons: 4,
    vortexCoreRing: true,
    diagNeedle: true,
    castSwirlRings: 4,
    impactDur: 1.28,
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
      core: '#ffffff',
      gold: '#ffeb70',
      orange: '#ff5312',
      deep: '#9e0f14',
      rim: '#ffc14d',
      smokeDark: '#342228',
      smokeMid: '#503740',
    },
  },
];

// ---------------------------------------------------------------------------
// Stylized Primitives
// ---------------------------------------------------------------------------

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

function drawStylizedArcRibbon(ctx, cx, cy, rx, ry, rotCanvas, startAng, sweepAng, peakW, pal, alpha, opts) {
  if (alpha <= 0.005 || Math.abs(sweepAng) < 0.04) return;
  const segs = (opts && opts.segs) || 18;
  const spiralGrow = (opts && opts.spiralGrow) || 0;
  const deepOutline = !opts || opts.deepOutline !== false;

  const outerPts = [];
  const midPts = [];
  const corePts = [];
  const cosR = Math.cos(rotCanvas);
  const sinR = Math.sin(rotCanvas);

  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const a = startAng + sweepAng * u;
    const env = Math.pow(Math.sin(u * PI), 0.72) * (0.45 + 0.55 * (1 - u * 0.45));
    const grow = 1 + spiralGrow * (u - 0.5);
    const lx = Math.cos(a) * rx * grow;
    const ly = Math.sin(a) * ry * grow;
    const px = cx + lx * cosR - ly * sinR;
    const py = cy + lx * sinR + ly * cosR;
    const w = peakW * env;
    outerPts.push({ x: px, y: py, w: w * 1.2 });
    midPts.push({ x: px, y: py, w });
    corePts.push({ x: px, y: py, w: w * 0.44 });
  }

  if (deepOutline) fillTaperedRibbon(ctx, outerPts, pal.deep, alpha * 0.68, 0);
  fillTaperedRibbon(ctx, midPts, pal.orange, alpha * 0.96, 0);
  fillTaperedRibbon(ctx, corePts, pal.gold, alpha * 0.95, peakW * 0.08);
  const headCount = Math.max(3, Math.floor(segs * 0.62));
  const headCore = corePts.slice(0, headCount).map((p, idx, arr) => ({
    x: p.x,
    y: p.y,
    w: p.w * 0.56 * (1 - idx / arr.length),
  }));
  fillTaperedRibbon(ctx, headCore, pal.core, alpha * 0.9, peakW * 0.11);
}

function drawStarFlash(ctx, x, y, rMain, rCross, angle, pal, alpha) {
  if (alpha <= 0.005 || rMain < 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.globalCompositeOperation = 'lighter';

  // Smooth incandescent solar radial bloom (NO pointy cross polygon!)
  const glowR = Math.max(2, rMain * 0.92);
  const g = ctx.createRadialGradient(0, 0, 0.5, 0, 0, glowR);
  g.addColorStop(0, 'rgba(255,252,232,0.96)');
  g.addColorStop(0.28, 'rgba(255,204,76,0.72)');
  g.addColorStop(0.65, 'rgba(255,96,20,0.28)');
  g.addColorStop(1, 'rgba(255,72,12,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, glowR, 0, TAU);
  ctx.fill();

  const coreR = Math.max(1.8, Math.min(rMain, rCross || rMain) * 0.30);
  const cg = ctx.createRadialGradient(0, 0, 0.2, 0, 0, coreR);
  cg.addColorStop(0, pal.core || '#ffffff');
  cg.addColorStop(0.55, pal.gold || '#ffda45');
  cg.addColorStop(1, 'rgba(255,180,50,0)');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(0, 0, coreR, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawScallopedGroundRing(ctx, x, y, radius, squash, thickness, scallops, phase, tNorm, pal, alpha) {
  if (alpha <= 0.005 || radius < 2) return;
  const steps = 56;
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
    ctx.lineWidth = thickness * 1.45;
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
    const cool = clamp((tNorm - 0.36) / 0.64, 0, 1);
    traceScallop(1.0, amp);
    ctx.strokeStyle = cool < 0.35 ? '#e09f67' : '#d5cdc8';
    ctx.lineWidth = Math.max(1.1, thickness * lerp(0.62, 0.26, cool));
    ctx.stroke();
  }
  ctx.restore();
}

function drawCrackedGroundScorch(ctx, x, y, radius, squash, cracks, heat, alpha, pal) {
  if (alpha <= 0.005 || radius < 4) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, squash);

  const rSafe = Math.max(4, radius);
  const g = ctx.createRadialGradient(0, 0, 1, 0, 0, rSafe);
  g.addColorStop(0, 'rgba(30, 18, 22, 0.64)');
  g.addColorStop(0.55, 'rgba(40, 24, 28, 0.36)');
  g.addColorStop(1, 'rgba(40, 24, 28, 0)');
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rSafe, 0, TAU);
  ctx.fill();

  if (cracks && cracks.length && heat > 0.02) {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < cracks.length; i++) {
      const cr = cracks[i];
      ctx.beginPath();
      ctx.moveTo(cr[0].x * rSafe, cr[0].y * rSafe);
      for (let k = 1; k < cr.length; k++) {
        ctx.lineTo(cr[k].x * rSafe, cr[k].y * rSafe);
      }
      ctx.globalAlpha = clamp(alpha * heat * 0.9, 0, 1);
      ctx.strokeStyle = pal.orange;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      ctx.globalAlpha = clamp(alpha * Math.pow(heat, 1.35), 0, 1);
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawFireVortexPillar(ctx, x, y, spec, t, dur, unit, pal) {
  if (spec.tornadoHeight <= 0 || t < 0 || t > dur) return;
  const uLife = clamp(t / dur, 0, 1);
  const rise = easeOutCubic(clamp(uLife / 0.22, 0, 1));
  const fade = uLife < 0.64 ? 1 : 1 - easeInOutQuad((uLife - 0.64) / 0.36);
  if (fade <= 0.01) return;

  const H = spec.tornadoHeight * unit * rise * lerp(1.0, 1.08, uLife);
  const baseR = lerp(24, 36, (spec.index - 3) / 2) * unit * (0.78 + 0.22 * rise);
  const spin = t * (8.2 + spec.index * 0.8);
  const strands = Math.min(4, spec.tornadoStrands);
  const samples = 26;

  const backRuns = [];
  const frontRuns = [];

  for (let s = 0; s < strands; s++) {
    const sOff = (s / strands) * TAU;
    const turns = 0.92 + (s % 2) * 0.22;
    const maxW = lerp(11.5, 16.5, (spec.index - 3) / 2) * unit * (s === 0 ? 1.16 : 0.88) * fade;
    let curRun = [];
    let curFront = null;

    for (let i = 0; i <= samples; i++) {
      const v = i / samples;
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
    if (curRun.length >= 2) (curFront ? frontRuns : backRuns).push(curRun);
  }

  // Base golden radial bloom
  ctx.save();
  const baseGlowR = Math.max(10, baseR * 1.85);
  const bg = ctx.createRadialGradient(x, y - 5 * unit, 2, x, y - 5 * unit, baseGlowR);
  bg.addColorStop(0, 'rgba(255, 245, 195, 0.75)');
  bg.addColorStop(0.42, 'rgba(255, 152, 34, 0.42)');
  bg.addColorStop(1, 'rgba(255, 76, 14, 0)');
  ctx.globalAlpha = fade * 0.9;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.ellipse(x, y - 4 * unit, baseGlowR, baseGlowR * 0.45, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  // Back ribbons
  for (let i = 0; i < backRuns.length; i++) {
    fillTaperedRibbon(ctx, backRuns[i], pal.deep, fade * 0.72, 0);
    const inner = backRuns[i].map((p) => ({ x: p.x, y: p.y, w: p.w * 0.56 }));
    fillTaperedRibbon(ctx, inner, pal.orange, fade * 0.74, 0);
  }

  // Inner glowing flared funnel column
  ctx.save();
  const colGrad = ctx.createLinearGradient(x, y, x, y - Math.max(8, H));
  colGrad.addColorStop(0, 'rgba(255, 250, 210, 0.92)');
  colGrad.addColorStop(0.28, 'rgba(255, 178, 48, 0.68)');
  colGrad.addColorStop(0.72, 'rgba(255, 96, 20, 0.36)');
  colGrad.addColorStop(1, 'rgba(255, 70, 14, 0)');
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

  // Front ribbons
  for (let i = 0; i < frontRuns.length; i++) {
    const run = frontRuns[i];
    const deepRun = run.map((p) => ({ x: p.x, y: p.y, w: p.w * 1.14 }));
    const goldRun = run.map((p) => ({ x: p.x, y: p.y, w: p.w * 0.55 }));
    const whiteRun = run.map((p) => ({ x: p.x, y: p.y, w: p.w * 0.2 }));
    fillTaperedRibbon(ctx, deepRun, pal.deep, fade * 0.48, 0);
    fillTaperedRibbon(ctx, run, pal.orange, fade * 0.92, 0);
    fillTaperedRibbon(ctx, goldRun, pal.gold, fade * 0.94, -1.5 * unit);
    fillTaperedRibbon(ctx, whiteRun, pal.core, fade * 0.85, -2.0 * unit);
  }

  // Ascending spiral sparks
  ctx.save();
  ctx.globalAlpha = fade * 0.92;
  const sparkCount = 4 + spec.tornadoStrands * 2;
  for (let k = 0; k < sparkCount; k++) {
    const v = (uLife * 1.65 + k / sparkCount) % 1;
    const a = k * 2.1 + v * TAU * 1.5 - spin * 1.15;
    const rr = baseR * (0.85 + 0.95 * Math.pow(v - 0.35, 2) + 0.35 * v);
    const sx = x + Math.cos(a) * rr;
    const sy = y - v * H * 1.06 + Math.sin(a) * rr * 0.25;
    const sz = lerp(2.8, 1.0, v) * unit * fade;
    ctx.fillStyle = k % 2 === 0 ? pal.core : pal.gold;
    ctx.beginPath();
    ctx.arc(sx, sy, Math.max(0.6, sz), 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function createSmokeHelper(size = 280) {
  let canvas = null;
  let octx = null;

  function ensure() {
    if (octx || typeof document === 'undefined') return octx;
    canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    octx = canvas.getContext('2d');
    return octx;
  }

  return function drawPuffs(mainCtx, cx, cy, puffs, pal) {
    const ctx2 = ensure();
    if (!ctx2 || !puffs || !puffs.length) return;
    const half = size * 0.5;

    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      if (p.alpha <= 0.01 || p.r < 1.5) continue;

      ctx2.clearRect(0, 0, size, size);
      const px = half;
      const py = half;
      const r = Math.min(half * 0.7, p.r);
      const perpX = -p.inDirY;
      const perpY = p.inDirX;

      function fillCloud(ox, oy, rad) {
        ctx2.beginPath();
        ctx2.arc(ox, oy, rad * 0.92, 0, TAU);
        ctx2.arc(ox + perpX * rad * 0.42, oy + perpY * rad * 0.42, rad * 0.62, 0, TAU);
        ctx2.arc(
          ox - perpX * rad * 0.36 - p.inDirX * rad * 0.16,
          oy - perpY * rad * 0.36 - p.inDirY * rad * 0.16,
          rad * 0.56,
          0,
          TAU
        );
        ctx2.fill();
      }

      ctx2.save();
      ctx2.globalCompositeOperation = 'source-over';

      if (p.fireMix > 0.55) {
        ctx2.fillStyle = pal.deep;
        fillCloud(px, py, r);
        ctx2.fillStyle = pal.orange;
        fillCloud(px + p.inDirX * r * 0.14, py + p.inDirY * r * 0.14, r * 0.84);
        ctx2.fillStyle = pal.gold;
        fillCloud(px + p.inDirX * r * 0.25, py + p.inDirY * r * 0.25, r * 0.56);
        if (p.fireMix > 0.8) {
          ctx2.fillStyle = pal.core;
          ctx2.beginPath();
          ctx2.arc(px + p.inDirX * r * 0.3, py + p.inDirY * r * 0.3, r * 0.3, 0, TAU);
          ctx2.fill();
        }
      } else {
        ctx2.fillStyle = pal.smokeDark;
        fillCloud(px, py, r);
        ctx2.globalCompositeOperation = 'source-atop';
        ctx2.fillStyle = pal.smokeMid;
        fillCloud(px - p.inDirX * r * 0.26, py - p.inDirY * r * 0.26 - r * 0.18, r * 0.82);

        if (p.rimGlow > 0.04) {
          ctx2.fillStyle = pal.orange;
          fillCloud(px + p.inDirX * r * 0.46, py + p.inDirY * r * 0.46, r * 0.84);
          if (p.rimGlow > 0.32) {
            ctx2.fillStyle = pal.gold;
            fillCloud(px + p.inDirX * r * 0.62, py + p.inDirY * r * 0.62, r * 0.68);
          }
          ctx2.fillStyle = pal.smokeDark;
          fillCloud(
            px - p.inDirX * r * lerp(0.1, 0.25, p.rimGlow),
            py - p.inDirY * r * lerp(0.1, 0.25, p.rimGlow),
            r * lerp(0.94, 0.82, p.rimGlow)
          );
        }
      }

      if (p.erode > 0.02) {
        ctx2.globalCompositeOperation = 'destination-out';
        const cutR = r * lerp(0.18, 1.18, p.erode);
        const shift = r * lerp(0.55, 0.22, p.erode);
        ctx2.fillStyle = '#000';
        ctx2.beginPath();
        ctx2.arc(px + p.inDirX * shift, py + p.inDirY * shift, cutR, 0, TAU);
        ctx2.fill();

        if (p.erode > 0.35) {
          ctx2.beginPath();
          ctx2.arc(
            px + perpX * r * 0.55 * p.erodeSide,
            py + perpY * r * 0.55 * p.erodeSide,
            r * (p.erode - 0.3) * 0.65,
            0,
            TAU
          );
          ctx2.fill();
        }
      }
      ctx2.restore();

      mainCtx.save();
      mainCtx.globalAlpha = clamp(p.alpha, 0, 1);
      mainCtx.drawImage(canvas, cx + p.dx - half, cy + p.dy - half);
      mainCtx.restore();
    }
  };
}

// ---------------------------------------------------------------------------
// Live Game Engine Factory (Matches src/fireball-vfx.ts Adapter Contract)
// ---------------------------------------------------------------------------

export function createSpiralFireballEngine(baseUnit = 0.84) {
  let clock = 0;
  const casts = [];
  const impacts = [];
  const trailSparks = [];
  const drawSmokePuffs = createSmokeHelper(280);

  function clear() {
    casts.length = 0;
    impacts.length = 0;
    trailSparks.length = 0;
  }

  function update(dt) {
    clock += dt;
    for (let i = casts.length - 1; i >= 0; i--) {
      casts[i].age += dt;
      if (casts[i].age >= casts[i].dur) casts.splice(i, 1);
    }
    for (let i = impacts.length - 1; i >= 0; i--) {
      impacts[i].age += dt;
      if (impacts[i].age >= impacts[i].dur) impacts.splice(i, 1);
    }
    for (let i = trailSparks.length - 1; i >= 0; i--) {
      const sp = trailSparks[i];
      sp.age += dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vx *= 0.94;
      sp.vy *= 0.94;
      if (sp.age >= sp.life) trailSparks.splice(i, 1);
    }
  }

  function spawnCast(gradeIndex, groundPt, castPt, targetPt, seed) {
    const spec = SPIRAL_GRADES[clamp(gradeIndex | 0, 0, 5)];
    const ang = Math.atan2(targetPt.y - castPt.y, targetPt.x - castPt.x);
    casts.push({
      spec,
      gx: groundPt.x,
      gy: groundPt.y,
      x: castPt.x,
      y: castPt.y,
      angle: ang,
      age: 0,
      dur: 0.28 + spec.index * 0.03,
      seed,
    });
    if (casts.length > 10) casts.shift();
  }

  function emitFlightTrail(x, y, angle, gradeIndex, scale, seed, dt) {
    if (dt <= 0) return;
    const spec = SPIRAL_GRADES[clamp(gradeIndex | 0, 0, 5)];
    const u = baseUnit * Math.max(0.6, scale || 1);
    const rate = 24 + spec.index * 7;
    const count = Math.random() < rate * dt ? 1 : 0;
    if (!count) return;
    const perpX = -Math.sin(angle);
    const perpY = Math.cos(angle);
    const side = Math.random() > 0.5 ? 1 : -1;
    const spread = (Math.random() - 0.5) * 14 * u;
    trailSparks.push({
      x: x - Math.cos(angle) * (8 + Math.random() * 16) * u + perpX * spread,
      y: y - Math.sin(angle) * (8 + Math.random() * 16) * u + perpY * spread,
      vx: -Math.cos(angle) * (16 + Math.random() * 24) * u + perpX * side * (14 + Math.random() * 24) * u,
      vy: -Math.sin(angle) * (16 + Math.random() * 24) * u + perpY * side * (14 + Math.random() * 24) * u,
      size: (1.5 + Math.random() * 1.8) * u,
      age: 0,
      life: 0.16 + Math.random() * 0.16,
      pal: spec.palette,
    });
    if (trailSparks.length > 72) trailSparks.shift();
  }

  function drawProjectile(ctx, x, y, angle, gradeIndex, scale, seed, distFromStart) {
    const spec = SPIRAL_GRADES[clamp(gradeIndex | 0, 0, 5)];
    const pal = spec.palette;
    const u = baseUnit * Math.max(0.65, scale || 1);
    const dirX = Math.cos(angle);
    const dirY = Math.sin(angle);
    const perpX = -dirY;
    const perpY = dirX;
    const tAnim = clock + (seed || 0) * 0.17;

    const coreR = spec.coreRadius * u;
    const maxTail = spec.tailLen * u;
    const actualTailLen =
      distFromStart !== undefined ? Math.min(maxTail, Math.max(16 * u, distFromStart * 0.92)) : maxTail;

    // 1) Sleek Tapered S-Wave Ribbon Stream Tail (#15 f7)
    const tailSegs = 20;
    const deepTail = [];
    const bodyTail = [];
    const goldTail = [];
    const whiteTail = [];

    for (let i = 0; i <= tailSegs; i++) {
      const v = i / tailSegs;
      const back = v * actualTailLen;
      const wave =
        Math.sin(v * PI * 2.2 - tAnim * 25) * (3.0 + spec.index * 0.65) * u * Math.pow(v, 0.85) * (1 - v * 0.25);
      const px = x - dirX * back + perpX * wave;
      const py = y - dirY * back + perpY * wave;
      const taper = Math.pow(1 - v, 1.38) * (0.28 + 0.72 * Math.sin(clamp(v * 6.5, 0, 1) * PI * 0.5));
      const w = spec.tailWidth * u * taper;
      deepTail.push({ x: px, y: py, w: w * 1.24 });
      bodyTail.push({ x: px, y: py, w });
      goldTail.push({ x: px, y: py, w: w * 0.56 * Math.pow(1 - v, 0.3) });
      whiteTail.push({ x: px, y: py, w: w * 0.26 * Math.pow(1 - v, 0.7) });
    }

    fillTaperedRibbon(ctx, deepTail, pal.deep, 0.72, 0);
    fillTaperedRibbon(ctx, bodyTail, pal.orange, 0.96, 0);
    fillTaperedRibbon(ctx, goldTail, pal.gold, 0.96, 0);
    fillTaperedRibbon(ctx, whiteTail, pal.core, 0.94, 0);

    // 2) Helical Coiling Flame Ribbons (#03 + #31 + #35)
    for (let h = 0; h < spec.helixRibbons; h++) {
      const hPhase = (h / spec.helixRibbons) * TAU - tAnim * (20 + h * 3);
      const hLen = actualTailLen * (0.86 - h * 0.08);
      const hPts = [];
      const hCore = [];
      const hSegs = 18;
      const amp = coreR * 0.95 + h * 2.4 * u;
      for (let i = 0; i <= hSegs; i++) {
        const v = i / hSegs;
        const back = v * hLen;
        const ang = hPhase + v * TAU * 1.35;
        const lat = Math.sin(ang) * amp * Math.pow(1 - v * 0.72, 0.7) * Math.sin(clamp(v * 5, 0, 1) * PI * 0.5);
        const depthBoost = Math.cos(ang) >= 0 ? 1.0 : 0.55;
        const px = x - dirX * back + perpX * lat;
        const py = y - dirY * back + perpY * lat;
        const rw = (3.3 + spec.index * 0.44) * u * Math.pow(Math.sin(v * PI), 0.65) * depthBoost;
        hPts.push({ x: px, y: py, w: rw });
        hCore.push({ x: px, y: py, w: rw * 0.45 });
      }
      fillTaperedRibbon(ctx, hPts, pal.orange, 0.88, 0);
      fillTaperedRibbon(ctx, hCore, pal.gold, 0.92, 0);
    }

    // 3) Orbital Spiral Crescent Arcs Encircling the Head (#03 f2 + #11 f68 + #35)
    for (let o = 0; o < spec.orbitArcs; o++) {
      const spinDir = o % 2 === 0 ? 1 : -1;
      const a = tAnim * (13 + o * 2.4) * spinDir + (o * TAU) / spec.orbitArcs;
      const rx = coreR * (1.35 + o * 0.25);
      const ry = rx * (0.62 + (o % 2) * 0.22);
      drawStylizedArcRibbon(
        ctx,
        x,
        y,
        rx,
        ry,
        angle + (o % 2 === 0 ? 0.32 : -0.36),
        a,
        PI * (0.95 + o * 0.12),
        (3.0 + spec.index * 0.4) * u,
        pal,
        0.94,
        { segs: 14, spiralGrow: 0.14 }
      );
    }

    // 4) Compact Glowing Fireball Core (#11 + #15 f7)
    ctx.save();
    const haloR = Math.max(4, coreR * 2.3);
    const hg = ctx.createRadialGradient(x, y, 1, x, y, haloR);
    hg.addColorStop(0, 'rgba(255, 250, 215, 0.96)');
    hg.addColorStop(0.32, 'rgba(255, 185, 54, 0.72)');
    hg.addColorStop(0.68, 'rgba(255, 82, 16, 0.24)');
    hg.addColorStop(1, 'rgba(255, 82, 16, 0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(x, y, haloR, 0, TAU);
    ctx.fill();

    if (spec.vortexCoreRing) {
      ctx.fillStyle = pal.deep;
      ctx.beginPath();
      ctx.arc(x, y, coreR * 1.06, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = pal.orange;
    ctx.beginPath();
    ctx.arc(x + dirX * u, y + dirY * u, coreR * 0.92, 0, TAU);
    ctx.fill();
    ctx.fillStyle = pal.gold;
    ctx.beginPath();
    ctx.arc(x + dirX * 1.8 * u, y + dirY * 1.8 * u, coreR * 0.68, 0, TAU);
    ctx.fill();
    ctx.fillStyle = pal.core;
    ctx.beginPath();
    ctx.arc(x + dirX * 2.2 * u, y + dirY * 2.2 * u, coreR * 0.42, 0, TAU);
    ctx.fill();
    ctx.restore();

    // 5) Balanced Diagonal Flare Needle (#03 f2)
    if (spec.diagNeedle) {
      drawStarFlash(
        ctx,
        x + dirX * 2 * u,
        y + dirY * 2 * u,
        coreR * (1.42 + spec.index * 0.15),
        coreR * 0.75,
        angle - 0.58 + Math.sin(tAnim * 18) * 0.08,
        pal,
        0.78,
        true
      );
    }
  }

  function spawnImpact(gradeIndex, x, y, angle, seed, onBeat) {
    const spec = SPIRAL_GRADES[clamp(gradeIndex | 0, 0, 5)];
    const rand = mulberry32(seed || ((gradeIndex + 1) * 7919 + Math.floor(clock * 100)));
    const u = baseUnit;

    const puffs = [];
    for (let i = 0; i < spec.puffCount; i++) {
      const isLarge = i < Math.max(2, Math.floor(spec.puffCount * 0.32));
      const isSmall = i >= Math.floor(spec.puffCount * 0.7);
      const tierMult = isLarge ? lerp(1.15, 1.4, rand()) : isSmall ? lerp(0.45, 0.72, rand()) : lerp(0.8, 1.04, rand());
      const baseA = (i / spec.puffCount) * TAU + (rand() - 0.5) * 0.42 - PI * 0.5;
      puffs.push({
        ang: baseA,
        speed: lerp(24, 54, rand()) * spec.impactScale * u * (isSmall ? 1.24 : 0.92),
        rise: lerp(14, 40, rand()) * spec.impactScale * u,
        maxR: lerp(15, 23, rand()) * spec.impactScale * u * tierMult,
        delay: rand() * 0.04,
        life: lerp(0.44, 0.76, rand()) * (0.9 + spec.index * 0.05),
        erodeSide: rand() > 0.5 ? 1 : -1,
        offY: -lerp(4, 15, rand()) * spec.impactScale * u,
      });
    }

    const streaks = [];
    for (let i = 0; i < spec.streakCount; i++) {
      const spread = lerp(-PI * 0.92, -PI * 0.08, (i + 0.5) / spec.streakCount) + (rand() - 0.5) * 0.18;
      const spd = lerp(115, 235, rand()) * u * (0.78 + spec.index * 0.09);
      streaks.push({
        vx: Math.cos(spread) * spd,
        vy: Math.sin(spread) * spd - lerp(15, 50, rand()) * u,
        gravity: lerp(260, 400, rand()) * u,
        life: lerp(0.28, 0.5, rand()),
        width: lerp(2.5, 4.2, rand()) * u * (0.85 + spec.index * 0.06),
        tailDt: lerp(0.055, 0.09, rand()),
      });
    }

    const cracks = [];
    for (let i = 0; i < spec.scorchCracks; i++) {
      const a0 = (i / spec.scorchCracks) * TAU + (rand() - 0.5) * 0.35;
      const pts = [{ x: Math.cos(a0) * 0.08, y: Math.sin(a0) * 0.08 }];
      let a = a0;
      let rr = 0.08;
      const segs = 3 + (rand() > 0.5 ? 1 : 0);
      for (let k = 1; k <= segs; k++) {
        rr += lerp(0.18, 0.28, rand());
        a += (rand() - 0.5) * 0.55;
        pts.push({ x: Math.cos(a) * Math.min(0.96, rr), y: Math.sin(a) * Math.min(0.96, rr) });
      }
      cracks.push(pts);
    }

    impacts.push({
      spec,
      x,
      y,
      groundY: y + 14 * spec.impactScale * u,
      angle,
      age: 0,
      dur: spec.impactDur,
      puffs,
      streaks,
      cracks,
      unit: u,
    });
    if (impacts.length > 12) impacts.shift();

    if (typeof onBeat === 'function' && spec.shake > 0) {
      onBeat({ shake: spec.shake });
    }
  }

  // Ground-layer FX (drawn UNDER characters & monsters!)
  function drawBack(ctx) {
    // 1) Cast ground arcane solar magic circle beneath hero!
    for (let i = 0; i < casts.length; i++) {
      const c = casts[i];
      const u = clamp(c.age / c.dur, 0, 1);
      const open = clamp(u / 0.22, 0, 1);
      const fade = u < 0.35 ? 1 : 1 - clamp((u - 0.35) / 0.65, 0, 1);
      const s = c.spec;
      if (s.index >= 1) {
        drawArcaneMagicCircle(ctx, {
          x: c.gx, y: c.gy,
          radius: (20 + s.index * 3.4) * baseUnit,
          squash: 0.40,
          element: 'fire',
          grade: s.index,
          open,
          fade: fade * 0.90,
          time: c.age,
          unit: baseUnit,
          pulse: u < 0.25 ? 1 - u / 0.25 : 0,
        });
      }
    }

    // 2) Impact ground scorch, Solar Hexagram Magic Circle, scalloped ground shockwave (#15 + #31)
    for (let i = 0; i < impacts.length; i++) {
      const imp = impacts[i];
      const s = imp.spec;
      const pal = s.palette;
      const u = imp.unit;
      const tImp = imp.age;
      const uImp = clamp(tImp / imp.dur, 0, 1);

      // High-Craft Solar Arcane Magic Circle etched into the impact ground (replaces crude base rings!)
      const mcOpen = clamp(uImp / 0.14, 0, 1);
      const mcFade = uImp < 0.62 ? 1 : 1 - (uImp - 0.62) / 0.38;
      drawArcaneMagicCircle(ctx, {
        x: imp.x, y: imp.groundY,
        radius: (34 + s.index * 8.0) * u,
        squash: 0.39,
        element: 'fire',
        grade: s.index,
        open: mcOpen,
        fade: mcFade * 0.92,
        time: tImp,
        unit: u,
        pulse: uImp < 0.2 ? 1 - uImp / 0.2 : 0,
      });

      const scorchAlpha =
        uImp < 0.12 ? easeOutCubic(uImp / 0.12) : uImp < 0.72 ? 1 : 1 - (uImp - 0.72) / 0.28;
      const scorchHeat = clamp(1 - uImp * 1.18, 0, 1);
      drawCrackedGroundScorch(
        ctx,
        imp.x,
        imp.groundY,
        s.scorchRadius * u * lerp(0.55, 1.0, easeOutCubic(clamp(uImp * 4, 0, 1))),
        0.38,
        imp.cracks,
        scorchHeat,
        scorchAlpha * 0.86,
        pal
      );

      const waveDur = 0.56;
      if (tImp < waveDur) {
        const wU = tImp / waveDur;
        const wR = lerp(14, 70 * s.impactScale, easeOutQuint(wU)) * u;
        const wAlpha = (1 - Math.pow(wU, 1.45)) * 0.92;
        if (s.scallopWave) {
          drawScallopedGroundRing(
            ctx,
            imp.x,
            imp.groundY,
            wR,
            0.38,
            lerp(7.2, 2.0, wU) * s.impactScale * u,
            10 + s.index,
            s.index * 0.7,
            wU,
            pal,
            wAlpha
          );
        } else {
          ctx.save();
          ctx.translate(imp.x, imp.groundY);
          ctx.scale(1, 0.38);
          ctx.globalAlpha = wAlpha * 0.78;
          ctx.strokeStyle = wU < 0.3 ? pal.gold : '#d4cbc6';
          ctx.lineWidth = lerp(4.8, 1.4, wU) * u;
          ctx.beginPath();
          ctx.arc(0, 0, wR * 0.75, 0, TAU);
          ctx.stroke();
          ctx.restore();
        }

        if (s.doubleShockRing && tImp > 0.06 && tImp < waveDur + 0.14) {
          const w2 = clamp((tImp - 0.06) / (waveDur + 0.08), 0, 1);
          const r2 = lerp(18, 90 * s.impactScale, easeOutCubic(w2)) * u;
          drawScallopedGroundRing(
            ctx,
            imp.x,
            imp.groundY,
            r2,
            0.38,
            lerp(4.0, 1.3, w2) * u,
            12 + s.index,
            2.1,
            Math.min(1, w2 + 0.25),
            pal,
            (1 - w2) * 0.62
          );
        }
      }
    }
  }

  // Foreground FX (drawn OVER characters & monsters!)
  function drawFront(ctx) {
    // 1) Cast wand muzzle rings & flare (#03)
    for (let i = 0; i < casts.length; i++) {
      const c = casts[i];
      const u = clamp(c.age / c.dur, 0, 1);
      const fade = 1 - easeInOutQuad(u);
      const s = c.spec;
      if (fade <= 0.02) continue;

      for (let r = 0; r < Math.min(2, s.castSwirlRings); r++) {
        const rad = (12 + r * 8) * baseUnit * lerp(0.85, 1.45, easeOutCubic(u));
        drawStylizedArcRibbon(
          ctx,
          c.x,
          c.y,
          rad,
          rad * 0.84,
          c.angle + (r % 2 === 0 ? 1 : -1) * u * 4.5,
          0,
          PI * 1.1,
          (4.2 - r * 0.8) * baseUnit * fade,
          s.palette,
          fade * 0.82,
          { segs: 14 }
        );
      }

      if (u < 0.45) {
        const fu = u / 0.45;
        drawStarFlash(
          ctx,
          c.x,
          c.y,
          s.coreRadius * baseUnit * lerp(2.1, 0.7, fu),
          s.coreRadius * baseUnit * lerp(1.4, 0.5, fu),
          c.angle + fu * 1.2,
          s.palette,
          (1 - fu) * 0.88,
          false
        );
      }
    }

    // 2) Trailing flight sparks
    if (trailSparks.length) {
      ctx.save();
      for (let i = 0; i < trailSparks.length; i++) {
        const sp = trailSparks[i];
        const u = clamp(sp.age / sp.life, 0, 1);
        ctx.globalAlpha = (1 - u) * 0.9;
        ctx.fillStyle = u < 0.4 ? sp.pal.core : sp.pal.gold;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, Math.max(0.5, sp.size * (1 - u * 0.7)), 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3) Impact Clouds + Crescent Erosion + 3D Fire Vortex + Hit-Flash + Ember Streaks
    for (let i = 0; i < impacts.length; i++) {
      const imp = impacts[i];
      const s = imp.spec;
      const pal = s.palette;
      const u = imp.unit;
      const tImp = imp.age;

      // S-M-L warm volcanic clouds with amber inner rim & crescent erosion
      const renderPuffs = [];
      for (let k = 0; k < imp.puffs.length; k++) {
        const pf = imp.puffs[k];
        const pt = tImp - pf.delay;
        if (pt < 0 || pt > pf.life) continue;
        const pu = pt / pf.life;
        const expand = easeOutQuint(clamp(pu / 0.28, 0, 1));
        const dist = pf.speed * easeOutCubic(pu);
        const dx = Math.cos(pf.ang) * dist;
        const dy = Math.sin(pf.ang) * dist * 0.65 - pf.rise * easeOutCubic(pu) + pf.offY;
        const len = Math.hypot(dx, dy) || 1;
        const fireMix = clamp(1 - pu / 0.32, 0, 1);
        const rimGlow = clamp(1 - (pu - 0.12) / 0.56, 0, 1);
        const erode = clamp((pu - 0.3) / 0.66, 0, 1);
        const baseAlpha = fireMix > 0.5 ? 0.94 : 0.78;
        const alpha = pu < 0.7 ? baseAlpha : (1 - (pu - 0.7) / 0.3) * baseAlpha;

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
      drawSmokePuffs(ctx, imp.x, imp.y, renderPuffs, pal);

      // Compact flared 3D Fire Tornado for S / SS / EX (#31)
      if (s.tornadoHeight > 0 && tImp >= 0.04) {
        drawFireVortexPillar(ctx, imp.x, imp.groundY, s, tImp - 0.04, imp.dur * 0.86, u, pal);
      }

      // 2-frame crisp impact slash ring + starburst (#12 f2 + #11 f10)
      if (tImp < 0.2) {
        const fU = tImp / 0.2;
        const fAlpha = 1 - easeInOutQuad(fU);
        const ringR = lerp(10, 46 * s.impactScale, easeOutQuint(fU)) * u;
        drawStylizedArcRibbon(
          ctx,
          imp.x,
          imp.y - 4 * u,
          ringR,
          ringR * 0.88,
          -0.45 + fU * 0.9,
          0,
          PI * 1.78,
          lerp(9.0, 1.5, fU) * s.impactScale * u,
          pal,
          fAlpha * 0.95,
          { segs: 20 }
        );

        if (tImp < 0.12) {
          const pU = tImp / 0.12;
          const flashR = lerp(18, 60 * s.impactScale, easeOutCubic(pU)) * u;
          drawStarFlash(ctx, imp.x, imp.y - 4 * u, flashR, flashR * 0.74, 0.38, pal, (1 - pU) * 0.98, false);
        }
      }

      // Sleek parabolic arcing ember streaks (#15 f20)
      for (let k = 0; k < imp.streaks.length; k++) {
        const st = imp.streaks[k];
        if (tImp > st.life + st.tailDt) continue;
        const segs = 9;
        const sPts = [];
        const sCore = [];
        for (let j = 0; j <= segs; j++) {
          const v = j / segs;
          const tk = clamp(tImp - v * st.tailDt, 0, st.life);
          const sx = imp.x + st.vx * tk;
          const sy = imp.y - 6 * u + st.vy * tk + 0.5 * st.gravity * tk * tk;
          const fadeHead = 1 - clamp(tImp / (st.life + st.tailDt), 0, 1);
          const w = st.width * Math.pow(1 - v, 1.15) * (0.35 + 0.65 * fadeHead);
          sPts.push({ x: sx, y: sy, w });
          sCore.push({ x: sx, y: sy, w: w * 0.46 });
        }
        const a = clamp(1 - Math.max(0, tImp - st.life * 0.55) / (st.life * 0.45 + st.tailDt), 0, 1);
        fillTaperedRibbon(ctx, sPts, pal.orange, a * 0.95, 0);
        fillTaperedRibbon(ctx, sCore, pal.core, a * 0.95, 0);
      }
    }
  }

  return {
    clear,
    update,
    spawnCast,
    emitFlightTrail,
    drawProjectile,
    spawnImpact,
    drawBack,
    drawFront,
  };
}
