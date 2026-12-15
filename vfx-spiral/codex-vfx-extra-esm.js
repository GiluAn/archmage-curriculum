/**
 * Archmage Codex v2.0 Extra 12 Spells VFX Sub-Engine (ES Module)
 * Completes the full 24-spell roster (6 Rarities x 4 Elements) in archmage-codex.html v2.0.0:
 *   1. arcane_orb   (비전 구체 - 일반/마력)
 *   2. spark_jolt   (정전기 스파크 - 일반/번개)
 *   3. mana_mine    (마력 지뢰 - 고급/번개)
 *   4. frost_thorn  (서리 가시 - 고급/빙결)
 *   5. arcane_haste (마력 가속 - 레어/번개 - 영웅 버프 + 연쇄 전격)
 *   6. mana_shield  (마력 방벽 - 레어/마력 - 영웅 방벽·회복 + 충격파)
 *   7. frost_sanct  (빙결 성역진 - 에픽/빙결 - 치유 성역 + 빙결)
 *   8. familiar_sw  (사역마 군단 - 전설/마력 - 위습 소환 + 유도 연사)
 *   9. glacial_age  (절대영도 빙하 - 전설/빙결 - 빙하 눈보라 관통 빔)
 *  10. apoc_inferno (종말의 홍염성 - 신화/화염 - 홍염 태양운석 대폭격)
 *  11. zeus_wrath   (뇌신 천벌강림 - 신화/번개 - 다중 황금 구전구체 + 천벌 연쇄)
 *  12. eternal_zero (영원한 동토 - 신화/빙결 - 오로라 소용돌이 + 전장 빙결 기둥)
 *
 * Strictly obeys AGENTS.md anti-spike rules:
 *   - ZERO pointy cross/star polygons, ZERO sea-urchin radial needle bursts, ZERO hard angular polygons.
 */

import { drawArcaneMagicCircle } from './arcane-circle-esm.js';

const PI = Math.PI;
const TAU = Math.PI * 2;

function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function easeOutCubic(t) { const u = 1 - clamp(t, 0, 1); return 1 - u * u * u; }
function easeOutQuint(t) { const u = 1 - clamp(t, 0, 1); return 1 - u * u * u * u * u; }
function easeInOutQuad(t) { const x = clamp(t, 0, 1); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }

function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fillTaperedRibbon(ctx, pts, color, alpha) {
  if (!pts || pts.length < 2 || alpha <= 0.005) return;
  const n = pts.length;
  const lx = new Float32Array(n), ly = new Float32Array(n);
  const rx = new Float32Array(n), ry = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = pts[i > 0 ? i - 1 : i];
    const nxP = pts[i < n - 1 ? i + 1 : i];
    let tx = nxP.x - p.x, ty = nxP.y - p.y;
    const len = Math.hypot(tx, ty) || 1;
    tx /= len; ty /= len;
    const hw = Math.max(0.14, pts[i].w * 0.5);
    lx[i] = pts[i].x - ty * hw; ly[i] = pts[i].y + tx * hw;
    rx[i] = pts[i].x + ty * hw; ry[i] = pts[i].y - tx * hw;
  }
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(lx[0], ly[0]);
  for (let i = 1; i < n; i++) ctx.lineTo(lx[i], ly[i]);
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(rx[i], ry[i]);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawArcRibbon(ctx, cx, cy, rx, ry, rot, a0, sweep, peakW, cols, alpha, segs = 18) {
  if (alpha <= 0.005 || peakW < 0.35) return;
  const ca = Math.cos(rot), sa = Math.sin(rot);
  const outer = [], mid = [], core = [];
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const a = a0 + sweep * u;
    const x0 = Math.cos(a) * rx, y0 = Math.sin(a) * ry;
    const px = cx + x0 * ca - y0 * sa;
    const py = cy + x0 * sa + y0 * ca;
    const w = peakW * Math.pow(Math.sin(u * PI), 0.72) * (0.42 + 0.58 * u);
    outer.push({ x: px, y: py, w: w * 1.3 });
    mid.push({ x: px, y: py, w });
    core.push({ x: px, y: py, w: w * 0.44 });
  }
  if (cols.deep) fillTaperedRibbon(ctx, outer, cols.deep, alpha * 0.62);
  fillTaperedRibbon(ctx, mid, cols.mid, alpha * 0.94);
  fillTaperedRibbon(ctx, core, cols.core, alpha * 0.95);
}

function drawSoftBloom(ctx, x, y, r, c0, c1, c2, alpha) {
  if (alpha <= 0.005 || r < 1.2) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0.3, x, y, r);
  g.addColorStop(0, c0);
  g.addColorStop(0.32, c1);
  g.addColorStop(0.72, c2);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawGlowingOrb(ctx, x, y, r, coreCol, midCol, alpha) {
  if (alpha <= 0.01 || r < 0.7) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.globalCompositeOperation = 'lighter';
  const hr = r * 2.5;
  const g = ctx.createRadialGradient(x, y, 0.2, x, y, hr);
  g.addColorStop(0, coreCol);
  g.addColorStop(0.42, midCol);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, hr, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawShadowBed(ctx, x, y, rx, ry, innerRgba, midRgba, alpha) {
  if (alpha <= 0.01 || rx < 4) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / Math.max(1, rx));
  ctx.globalAlpha = clamp(alpha, 0, 1);
  const g = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
  g.addColorStop(0, innerRgba);
  g.addColorStop(0.54, midRgba);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawGroundRipple(ctx, x, y, r, squash, col, coreCol, lw, alpha) {
  if (alpha <= 0.01 || r < 2) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, squash);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.strokeStyle = col;
  ctx.lineWidth = lw * 1.85;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  if (coreCol) {
    ctx.strokeStyle = coreCol;
    ctx.lineWidth = Math.max(0.9, lw * 0.72);
    ctx.stroke();
  }
  ctx.restore();
}

function buildFractalArc(x0, y0, x1, y1, disp, depth, rand) {
  let pts = [{ x: x0, y: y0 }, { x: x1, y: y1 }];
  let d = disp;
  for (let lv = 0; lv < depth; lv++) {
    const next = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      next.push({ x: (a.x + b.x) * 0.5 + nx * (rand() - 0.5) * 2 * d, y: (a.y + b.y) * 0.5 + ny * (rand() - 0.5) * 2 * d });
      next.push(b);
    }
    pts = next;
    d *= 0.53;
  }
  return pts;
}

function strokeFractalArc(ctx, pts, w, outerCol, coreCol, alpha) {
  if (!pts || pts.length < 2 || alpha <= 0.01) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.globalAlpha = clamp(alpha * 0.52, 0, 1);
  ctx.strokeStyle = outerCol;
  ctx.lineWidth = w * 2.8;
  ctx.stroke();
  ctx.globalAlpha = clamp(alpha * 0.96, 0, 1);
  ctx.strokeStyle = coreCol;
  ctx.lineWidth = Math.max(1.0, w * 0.92);
  ctx.stroke();
  ctx.restore();
}

// Curved translucent sculpted glass-ice vine/crystal bind (for Frost Thorn — organic curve, NO dark cartoon outline!)
function drawCurvedFrostBind(ctx, x, y, h, w, lean, open, fade) {
  if (open <= 0.02 || fade <= 0.01) return;
  const curH = h * easeOutQuint(open);
  const tipX = x + lean * curH;
  const tipY = y - curH;
  const midX = x + lean * curH * 0.35;
  const midY = y - curH * 0.54;

  ctx.save();
  ctx.globalAlpha = clamp(fade, 0, 1);
  // Translucent curved ice petal/blade body
  ctx.beginPath();
  ctx.moveTo(x - w * 0.55, y);
  ctx.quadraticCurveTo(midX - w * 0.45, midY, tipX, tipY);
  ctx.quadraticCurveTo(midX + w * 0.55, midY + 2, x + w * 0.55, y);
  ctx.closePath();
  const g = ctx.createLinearGradient(x, y, tipX, tipY);
  g.addColorStop(0, 'rgba(46, 114, 224, 0.82)');
  g.addColorStop(0.55, 'rgba(138, 222, 255, 0.90)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0.98)');
  ctx.fillStyle = g;
  ctx.fill();

  // Additive Fresnel rim highlight
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = 'rgba(235, 252, 255, 0.92)';
  ctx.lineWidth = Math.max(0.9, w * 0.14);
  ctx.beginPath();
  ctx.moveTo(x - w * 0.5, y);
  ctx.quadraticCurveTo(midX - w * 0.42, midY, tipX, tipY);
  ctx.stroke();
  ctx.restore();
}

export function createCodexExtraEngine(baseUnitInit = 0.94) {
  let baseUnit = baseUnitInit;
  const events = [];

  function setUnit(u) { baseUnit = Math.max(0.5, u || 0.94); }
  function clear() { events.length = 0; }
  function aoeMul(tier) { return tier >= 3 ? 1.38 : tier >= 2 ? 1.30 : tier >= 1 ? 1.12 : 1.0; }

  function spawn(id, tier, heroPt, targetPt, seed, onBeat) {
    const u = baseUnit;
    const scale = aoeMul(tier);
    const rand = mulberry32(seed || 5555);
    const hx = heroPt.x, hy = heroPt.y;
    const tx = targetPt.x, ty = targetPt.y;

    if (id === 'arcane_orb') {
      const count = tier === 0 ? 1 : tier <= 2 ? 2 : 3;
      const orbs = [];
      for (let i = 0; i < count; i++) {
        const f = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
        orbs.push({
          delay: i * 0.12,
          y0: hy + f * 12 * u,
          y1: ty + f * 20 * scale * u,
          r: (14 + tier * 2.4) * u,
          hit1: false, hit2: false,
        });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 0.96, hx, hy, tx, ty, orbs, onBeat });
    } else if (id === 'spark_jolt') {
      const hops = tier === 0 ? 3 : tier <= 2 ? 5 : 7;
      const nodes = [{ x: hx + 12 * u, y: hy - 4 * u }];
      for (let i = 0; i < hops; i++) {
        const ang = (i / Math.max(1, hops)) * TAU + rand() * 0.5;
        const rad = lerp(14, 48 * scale, (i % 3) / 2.2) * u;
        nodes.push({ x: tx + Math.cos(ang) * rad, y: ty + Math.sin(ang) * rad * 0.62 });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 0.68, hx, hy, tx, ty, nodes, seed, hitDone: false, onBeat });
    } else if (id === 'mana_mine') {
      const minesCount = tier === 0 ? 1 : tier <= 2 ? 2 : 3;
      const mines = [];
      for (let i = 0; i < minesCount; i++) {
        const f = minesCount === 1 ? 0 : (i / (minesCount - 1)) * 2 - 1;
        const mx = tx + f * 34 * scale * u;
        const my = ty + (i % 2 === 0 ? -8 : 12) * scale * u;
        const orbs = [];
        for (let k = 0; k < 10 + tier * 3; k++) {
          const a = rand() * TAU;
          orbs.push({ vx: Math.cos(a) * lerp(36, 110 * scale, rand()) * u, vy: -lerp(42, 128 * scale, rand()) * u, r: lerp(2.2, 4.4, rand()) * u, life: lerp(0.28, 0.52, rand()) });
        }
        mines.push({ x: mx, y: my, groundY: my + 10 * u, armDur: 0.18 + i * 0.12, boomDur: 0.52, hitDone: false, orbs });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 1.05, hx, hy, tx, ty, mines, onBeat });
    } else if (id === 'frost_thorn') {
      const lanes = tier === 0 ? 3 : tier <= 2 ? 5 : 7;
      const binds = [];
      for (let i = 0; i < lanes; i++) {
        const f = (i / Math.max(1, lanes - 1)) * 2 - 1;
        const bx = tx + f * 42 * scale * u + (rand() - 0.5) * 10 * u;
        const by = ty + (i % 2 === 0 ? -10 : 14) * scale * u + 8 * u;
        binds.push({
          x: bx, y: by,
          delay: 0.10 + Math.abs(f) * 0.08,
          h: lerp(34, 56 * scale, rand()) * u,
          w: lerp(11, 17, rand()) * u,
          lean: f * 0.32 + (rand() - 0.5) * 0.25,
          hitDone: false,
        });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 0.96, hx, hy, tx, ty, binds, onBeat });
    } else if (id === 'arcane_haste') {
      const bolts = tier === 0 ? 4 : tier <= 2 ? 6 : 8;
      const strikes = [];
      for (let i = 0; i < bolts; i++) {
        const a = (i / bolts) * TAU + rand() * 0.4;
        strikes.push({
          tx: tx + Math.cos(a) * lerp(14, 48 * scale, rand()) * u,
          ty: ty + Math.sin(a) * lerp(10, 30 * scale, rand()) * u,
          delay: 0.08 + i * 0.055,
          hitDone: false,
        });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 1.02, hx, hy, tx, ty, strikes, seed, onBeat });
    } else if (id === 'mana_shield') {
      const motes = [];
      for (let i = 0; i < 16 + tier * 5; i++) {
        motes.push({ ox: (rand() - 0.5) * 58 * u, oy: lerp(12, -32, rand()) * u, vy: -lerp(24, 62, rand()) * u, r: lerp(2.0, 4.2, rand()) * u, green: i % 2 === 0 });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 1.05, hx, hy, tx, ty, motes, hit1: false, hit2: false, onBeat });
    } else if (id === 'frost_sanct') {
      const petals = [];
      for (let i = 0; i < 20 + tier * 8; i++) {
        petals.push({
          ox: (rand() - 0.5) * 140 * scale * u,
          oy: (rand() - 0.5) * 60 * scale * u,
          vy: -lerp(18, 48, rand()) * u,
          r: lerp(2.2, 4.6, rand()) * u,
          heal: i % 3 === 0,
        });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 1.15, hx, hy, tx, ty, groundY: ty + 14 * u, petals, hit1: false, hit2: false, onBeat });
    } else if (id === 'familiar_sw') {
      const famCount = tier === 0 ? 3 : tier <= 2 ? 5 : 6;
      const wisps = [];
      for (let i = 0; i < famCount; i++) {
        const f = (i / Math.max(1, famCount - 1)) * 2 - 1;
        const wx = hx + 26 * u + Math.cos(f * 1.15) * 28 * u;
        const wy = hy - 14 * u + f * 44 * u;
        const shots = tier >= 3 ? 2 : 1;
        const bolts = [];
        for (let s = 0; s < shots; s++) {
          bolts.push({
            tx: tx + (rand() - 0.5) * 68 * scale * u,
            ty: ty + (rand() - 0.5) * 44 * scale * u,
            delay: 0.14 + i * 0.055 + s * 0.22,
            flyDur: 0.22,
            hitDone: false,
            arc: (i % 2 === 0 ? 1 : -1) * lerp(18, 36, rand()) * u,
          });
        }
        wisps.push({ x: wx, y: wy, phase: i * 1.3, cyan: i % 2 === 0, bolts });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 1.08, hx, hy, tx, ty, wisps, onBeat });
    } else if (id === 'glacial_age') {
      const lanes = tier === 0 ? 1 : tier <= 2 ? 2 : 3;
      const snow = [];
      for (let i = 0; i < 28 + tier * 10; i++) {
        snow.push({ tFrac: rand(), off: (rand() - 0.5) * 56 * scale * u, r: lerp(2.2, 5.0, rand()) * u, phase: rand() * TAU });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 1.02, hx: hx + 14 * u, hy: hy - 6 * u, tx, ty, lanes, snow, hit1: false, hit2: false, onBeat });
    } else if (id === 'apoc_inferno') {
      const count = tier === 0 ? 3 : 4;
      const suns = [];
      for (let i = 0; i < count; i++) {
        const f = (i / Math.max(1, count - 1)) * 2 - 1;
        const stx = tx + f * 48 * scale * u + (rand() - 0.5) * 14 * u;
        const sty = ty + (i % 2 === 0 ? -12 : 14) * scale * u;
        const orbs = [];
        for (let k = 0; k < 10 + tier * 3; k++) {
          const a = rand() * TAU;
          orbs.push({ vx: Math.cos(a) * lerp(45, 145 * scale, rand()) * u, vy: Math.sin(a) * lerp(28, 92 * scale, rand()) * u - 36 * u, r: lerp(2.6, 5.2, rand()) * u, life: lerp(0.32, 0.62, rand()), gold: k % 2 === 0 });
        }
        suns.push({ sx: stx - 115 * u, sy: sty - 210 * u, tx: stx, ty: sty, groundY: sty + 12 * u, delay: i * 0.11, fallDur: 0.26, boomDur: 0.68, coreR: (20 + tier * 2.5) * u, hitDone: false, orbs });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 1.35, hx, hy, tx, ty, suns, onBeat });
    } else if (id === 'zeus_wrath') {
      const orbCount = tier >= 2 ? 3 : 2;
      const skyY = ty - 166 * u;
      const skyOrbs = [];
      for (let i = 0; i < orbCount; i++) {
        const f = orbCount === 1 ? 0 : (i / (orbCount - 1)) * 2 - 1;
        skyOrbs.push({ x: tx + f * 58 * scale * u, y: skyY + Math.abs(f) * 12 * u, r: (24 + tier * 3) * u });
      }
      const strikeCount = tier === 0 ? 6 : tier === 1 ? 8 : tier === 2 ? 10 : 12;
      const strikes = [];
      for (let i = 0; i < strikeCount; i++) {
        const a = (i / strikeCount) * TAU + rand() * 0.35;
        const dist = lerp(8, 56 * scale, rand()) * u;
        strikes.push({
          orbIdx: i % orbCount,
          tx: tx + Math.cos(a) * dist,
          ty: ty + Math.sin(a) * dist * 0.58,
          delay: 0.06 + i * 0.055,
          dur: 0.32,
          gold: i % 2 === 0,
          hitDone: false,
        });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 1.25, hx, hy, tx, ty, groundY: ty + 14 * u, skyOrbs, strikes, seed, onBeat });
    } else if (id === 'eternal_zero') {
      const beamCount = tier === 0 ? 6 : tier <= 2 ? 8 : 10;
      const skyX = tx, skyY = ty - 168 * u;
      const beams = [];
      for (let i = 0; i < beamCount; i++) {
        const f = (i / Math.max(1, beamCount - 1)) * 2 - 1;
        beams.push({
          tx: tx + f * 82 * scale * u + (rand() - 0.5) * 16 * u,
          ty: ty + ((i % 3) - 1) * 20 * scale * u,
          delay: 0.12 + i * 0.048,
          dur: 0.60,
          w: lerp(11, 18, rand()) * u,
          hitDone: false,
        });
      }
      const flakes = [];
      for (let i = 0; i < 30 + tier * 10; i++) {
        flakes.push({ ox: (rand() - 0.5) * 185 * scale * u, oy: -lerp(10, 140, rand()) * u, vy: lerp(18, 46, rand()) * u, vx: (rand() - 0.5) * 22 * u, r: lerp(2.0, 4.6, rand()) * u, mint: i % 3 === 0 });
      }
      events.push({ id, tier, scale, u, age: 0, dur: 1.38, hx, hy, tx, ty, groundY: ty + 14 * u, skyX, skyY, beams, flakes, onBeat });
    }

    if (events.length > 10) events.shift();
  }

  function update(dt) {
    for (let i = events.length - 1; i >= 0; i--) {
      const ev = events[i];
      ev.age += dt;

      if (ev.id === 'arcane_orb') {
        for (const o of ev.orbs) {
          const t = ev.age - o.delay;
          if (!o.hit1 && t >= 0.24) { o.hit1 = true; ev.onBeat?.({ x: ev.tx, y: o.y1, dmgMul: 0.65 / ev.orbs.length, shake: 2.2 + ev.tier * 0.6, stop: 0.018 }); }
          if (!o.hit2 && t >= 0.42) { o.hit2 = true; ev.onBeat?.({ x: ev.tx + 24 * ev.u, y: o.y1, dmgMul: 0.5 / ev.orbs.length, shake: 2.4, stop: 0, grand: ev.tier >= 3 }); }
        }
      } else if (ev.id === 'spark_jolt') {
        if (!ev.hitDone && ev.age >= 0.08) { ev.hitDone = true; ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 1.0, shake: 2.8 + ev.tier * 0.6, stop: 0.022, grand: ev.tier >= 3 }); }
      } else if (ev.id === 'mana_mine') {
        for (const m of ev.mines) {
          if (!m.hitDone && ev.age >= m.armDur) { m.hitDone = true; ev.onBeat?.({ x: m.x, y: m.y, dmgMul: 1 / ev.mines.length, shake: 3.4 + ev.tier * 0.8, stop: 0.024, grand: ev.tier >= 2 }); }
        }
      } else if (ev.id === 'frost_thorn') {
        for (const b of ev.binds) {
          if (!b.hitDone && ev.age >= b.delay + 0.08) { b.hitDone = true; ev.onBeat?.({ x: b.x, y: b.y, dmgMul: 1 / ev.binds.length, shake: 1.8 + ev.tier * 0.5, stop: 0.014, grand: ev.tier >= 3 }); }
        }
      } else if (ev.id === 'arcane_haste') {
        for (const s of ev.strikes) {
          if (!s.hitDone && ev.age >= s.delay + 0.04) { s.hitDone = true; ev.onBeat?.({ x: s.tx, y: s.ty, dmgMul: 1 / ev.strikes.length, shake: 2.4 + ev.tier * 0.5, stop: 0.016, grand: ev.tier >= 3 }); }
        }
      } else if (ev.id === 'mana_shield') {
        if (!ev.hit1 && ev.age >= 0.22) { ev.hit1 = true; ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: ev.tier >= 1 ? 0.6 : 1.0, shake: 3.2 + ev.tier * 0.7, stop: 0.022 }); }
        if (ev.tier >= 1 && !ev.hit2 && ev.age >= 0.46) { ev.hit2 = true; ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.65, shake: 4.0, stop: 0.026, grand: true }); }
      } else if (ev.id === 'frost_sanct') {
        if (!ev.hit1 && ev.age >= 0.16) { ev.hit1 = true; ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: ev.tier >= 1 ? 0.55 : 1.0, shake: 3.2 + ev.tier * 0.7, stop: 0.024 }); }
        if (ev.tier >= 1 && !ev.hit2 && ev.age >= 0.46) { ev.hit2 = true; ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.65, shake: 4.2, stop: 0.028, grand: true }); }
      } else if (ev.id === 'familiar_sw') {
        for (const w of ev.wisps) {
          for (const b of w.bolts) {
            if (!b.hitDone && ev.age >= b.delay + b.flyDur) { b.hitDone = true; ev.onBeat?.({ x: b.tx, y: b.ty, dmgMul: 0.22, shake: 2.0 + ev.tier * 0.5, stop: 0.012, grand: ev.tier >= 3 }); }
          }
        }
      } else if (ev.id === 'glacial_age') {
        if (!ev.hit1 && ev.age >= 0.16) { ev.hit1 = true; ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.55, shake: 4.0 + ev.tier * 0.8, stop: 0.028, grand: true }); }
        if (!ev.hit2 && ev.age >= 0.44) { ev.hit2 = true; ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.65, shake: 4.8 + ev.tier * 0.8, stop: 0.032, grand: true }); }
      } else if (ev.id === 'apoc_inferno') {
        for (const s of ev.suns) {
          if (!s.hitDone && ev.age >= s.delay + s.fallDur) { s.hitDone = true; ev.onBeat?.({ x: s.tx, y: s.ty, dmgMul: 1.15 / ev.suns.length, shake: 5.5 + ev.tier * 0.8, stop: 0.036, grand: true }); }
        }
      } else if (ev.id === 'zeus_wrath') {
        for (const s of ev.strikes) {
          if (!s.hitDone && ev.age >= s.delay + 0.04) { s.hitDone = true; ev.onBeat?.({ x: s.tx, y: s.ty, dmgMul: 1.2 / ev.strikes.length, shake: 4.2 + ev.tier * 0.7, stop: 0.02, grand: s.gold }); }
        }
      } else if (ev.id === 'eternal_zero') {
        for (const b of ev.beams) {
          if (!b.hitDone && ev.age >= b.delay + 0.05) { b.hitDone = true; ev.onBeat?.({ x: b.tx, y: b.ty, dmgMul: 1.15 / ev.beams.length, shake: 3.6 + ev.tier * 0.6, stop: 0.02, grand: true }); }
        }
      }

      if (ev.age >= ev.dur) events.splice(i, 1);
    }
  }

  function drawBack(ctx) {
    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      const u = ev.u;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const open = easeOutCubic(clamp(ev.age / 0.16, 0, 1));
      const fade = uAll < 0.68 ? 1 : 1 - easeInOutQuad((uAll - 0.68) / 0.32);

      if (ev.id === 'mana_mine') {
        for (const m of ev.mines) {
          if (ev.age < m.armDur) {
            const au = ev.age / m.armDur;
            drawShadowBed(ctx, m.x, m.groundY, 34 * ev.scale * u, 14 * ev.scale * u, 'rgba(14, 24, 60, 0.72)', 'rgba(38, 86, 178, 0.34)', 0.9);
            drawGroundRipple(ctx, m.x, m.groundY, lerp(34, 14, au) * ev.scale * u, 0.40, '#62d4ff', '#fff4b8', 2.4 * u, 0.85);
            drawSoftBloom(ctx, m.x, m.groundY, (14 + au * 10) * u, 'rgba(255,255,244,0.96)', 'rgba(116,226,255,0.78)', 'rgba(255,204,76,0.34)', 0.92);
          } else {
            const bu = clamp((ev.age - m.armDur) / m.boomDur, 0, 1);
            drawShadowBed(ctx, m.x, m.groundY, 54 * ev.scale * u, 22 * ev.scale * u, 'rgba(12, 22, 54, 0.70)', 'rgba(54, 110, 210, 0.30)', 1 - bu);
            drawGroundRipple(ctx, m.x, m.groundY, lerp(14, 62 * ev.scale, easeOutQuint(bu)) * u, 0.40, '#ffd452', '#ffffff', lerp(5.2, 0.9, bu) * u, (1 - bu) * 0.92);
          }
        }
      } else if (ev.id === 'frost_thorn') {
        // Crawling icy mist ribbon along ground from hero to target + dark frost bed
        const crawl = easeOutCubic(clamp(ev.age / 0.24, 0, 1));
        const cx = lerp(ev.hx + 16 * u, ev.tx + 24 * u, crawl);
        drawShadowBed(ctx, ev.tx, ev.ty + 12 * u, 64 * ev.scale * u, 26 * ev.scale * u, 'rgba(10, 26, 62, 0.70)', 'rgba(42, 102, 198, 0.34)', open * fade);
        const pathPts = [
          { x: ev.hx + 18 * u, y: ev.hy + 12 * u, w: 6 * u },
          { x: lerp(ev.hx + 18 * u, cx, 0.5), y: lerp(ev.hy + 12 * u, ev.ty + 12 * u, 0.5), w: 18 * ev.scale * u },
          { x: cx, y: ev.ty + 12 * u, w: 4 * u },
        ];
        fillTaperedRibbon(ctx, pathPts, '#66ccff', fade * 0.52);
      } else if (ev.id === 'arcane_haste') {
        drawArcaneMagicCircle(ctx, { x: ev.hx, y: ev.hy + 16 * u, radius: 44 * u, squash: 0.40, element: 'lightningEx', grade: 4, open, fade: fade * 0.92, time: ev.age * 2.2, unit: u });
        drawGroundRipple(ctx, ev.tx, ev.ty + 12 * u, lerp(14, 58 * ev.scale, easeOutQuint(uAll)) * u, 0.40, '#ffe072', '#ffffff', lerp(4.2, 0.9, uAll) * u, fade * 0.76);
      } else if (ev.id === 'mana_shield') {
        drawArcaneMagicCircle(ctx, { x: ev.hx, y: ev.hy + 16 * u, radius: 48 * u, squash: 0.40, element: 'frost', grade: 4, open, fade: fade * 0.94, time: ev.age * 1.4, unit: u });
        if (ev.age >= 0.16) {
          const wu = clamp((ev.age - 0.16) / 0.62, 0, 1);
          drawGroundRipple(ctx, ev.tx, ev.ty + 12 * u, lerp(18, 78 * ev.scale, easeOutQuint(wu)) * u, 0.40, '#6cf2c6', '#ffffff', lerp(5.4, 1.0, wu) * u, (1 - wu) * 0.88);
        }
      } else if (ev.id === 'frost_sanct') {
        // Sanctuary healing circle on hero + grand frost sanctuary circle on monsters
        drawArcaneMagicCircle(ctx, { x: ev.hx, y: ev.hy + 16 * u, radius: 42 * u, squash: 0.40, element: 'frost', grade: 3, open, fade: fade * 0.88, time: ev.age, unit: u });
        drawArcaneMagicCircle(ctx, { x: ev.tx, y: ev.groundY, radius: (64 + ev.tier * 10) * ev.scale * u, squash: 0.39, element: 'frost', grade: 5, open, fade: fade * 0.95, time: ev.age * 1.2, unit: u, pulse: ev.hit2 ? 0.7 : 0 });
      } else if (ev.id === 'apoc_inferno') {
        for (const s of ev.suns) {
          const a = ev.age - s.delay;
          if (a < 0) continue;
          if (a < s.fallDur) {
            const fu = a / s.fallDur;
            drawShadowBed(ctx, s.tx, s.groundY, lerp(16, 56 * ev.scale, fu) * u, lerp(6, 22 * ev.scale, fu) * u, 'rgba(46, 8, 8, 0.66)', 'rgba(148, 22, 12, 0.32)', fu);
          } else {
            const bu = clamp((a - s.fallDur) / s.boomDur, 0, 1);
            drawShadowBed(ctx, s.tx, s.groundY, 82 * ev.scale * u, 32 * ev.scale * u, 'rgba(48, 8, 10, 0.76)', 'rgba(176, 28, 12, 0.38)', 1 - bu);
            drawGroundRipple(ctx, s.tx, s.groundY, lerp(18, 96 * ev.scale, easeOutQuint(bu)) * u, 0.39, '#ff4218', '#ffec9c', lerp(7.2, 1.2, bu) * u, (1 - bu) * 0.94);
          }
        }
      } else if (ev.id === 'zeus_wrath') {
        drawArcaneMagicCircle(ctx, { x: ev.tx, y: ev.groundY, radius: (68 + ev.tier * 12) * ev.scale * u, squash: 0.39, element: 'lightningEx', grade: 5, open, fade: fade * 0.96, time: ev.age * 1.8, unit: u });
      } else if (ev.id === 'eternal_zero') {
        drawArcaneMagicCircle(ctx, { x: ev.tx, y: ev.groundY, radius: (86 + ev.tier * 14) * ev.scale * u, squash: 0.39, element: 'frost', grade: 5, open, fade: fade * 0.95, time: ev.age * 1.1, unit: u });
      }
    }
  }

  function drawFront(ctx) {
    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      const u = ev.u;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.68 ? 1 : 1 - easeInOutQuad((uAll - 0.68) / 0.32);

      // 1) ARCANE ORB: Gliding Piercing Amethyst-Cyan Orb with Twin Orbital Rings
      if (ev.id === 'arcane_orb') {
        for (const o of ev.orbs) {
          const t = ev.age - o.delay;
          if (t < 0 || t > 0.68) continue;
          const pu = t / 0.68;
          const pf = pu < 0.78 ? 1 : 1 - (pu - 0.78) / 0.22;
          const ox = lerp(ev.hx + 12 * u, ev.tx + 76 * ev.scale * u, easeOutCubic(pu));
          const oy = lerp(o.y0, o.y1, pu);
          // Flowing wake ribbon
          const tail = [
            { x: ox, y: oy, w: o.r * 1.25 },
            { x: ox - 34 * u, y: oy, w: o.r * 0.75 },
            { x: ox - 74 * u, y: oy, w: 1.0 },
          ];
          fillTaperedRibbon(ctx, tail, '#9a54ff', pf * 0.62);
          // Twin counter-rotating orbital energy rings
          drawArcRibbon(ctx, ox, oy, o.r * 1.45, o.r * 0.62, ev.age * 6, 0, PI * 1.55, 3.6 * u, { deep: '#341484', mid: '#64dfff', core: '#ffffff' }, pf * 0.94, 16);
          drawArcRibbon(ctx, ox, oy, o.r * 1.32, o.r * 0.72, -ev.age * 5 + 1.1, 0.5, PI * 1.45, 3.2 * u, { deep: '#42127a', mid: '#d67eff', core: '#ffffff' }, pf * 0.92, 16);
          // Smooth luminous orb nucleus
          drawSoftBloom(ctx, ox, oy, o.r * 1.85, 'rgba(255,255,255,0.99)', 'rgba(182,118,255,0.82)', 'rgba(84,210,255,0.34)', pf);
        }
      }

      // 2) SPARK JOLT: Snappy Horizontal Wand-to-Monster Chain Lightning Hop
      else if (ev.id === 'spark_jolt') {
        const rand = mulberry32(ev.seed + Math.floor(ev.age * 28) * 17);
        const hopFade = 1 - Math.pow(uAll, 1.35);
        for (let k = 0; k < ev.nodes.length - 1; k++) {
          const a = ev.nodes[k], b = ev.nodes[k + 1];
          const pts = buildFractalArc(a.x, a.y, b.x, b.y, 11 * u, 3, rand);
          strokeFractalArc(ctx, pts, lerp(2.8, 1.4, uAll) * u, '#44b8ff', '#ffffff', hopFade * 0.96);
          drawSoftBloom(ctx, b.x, b.y, lerp(22, 10, uAll) * u, 'rgba(255,255,255,0.96)', 'rgba(116,222,255,0.74)', 'rgba(56,142,255,0.26)', hopFade);
        }
      }

      // 3) MANA MINE: Upward Golden-Cyan Plasma Geyser Detonations
      else if (ev.id === 'mana_mine') {
        for (const m of ev.mines) {
          if (ev.age < m.armDur) continue;
          const bt = ev.age - m.armDur;
          if (bt > m.boomDur) continue;
          const bu = bt / m.boomDur;
          const bf = 1 - Math.pow(bu, 1.3);
          const colH = lerp(24, 96 * ev.scale, easeOutQuint(clamp(bu * 2.2, 0, 1))) * u;
          const colW = lerp(26, 6, bu) * ev.scale * u;
          const pts = [
            { x: m.x, y: m.groundY, w: colW * 1.1 },
            { x: m.x, y: m.groundY - colH * 0.55, w: colW * 0.92 },
            { x: m.x, y: m.groundY - colH, w: colW * 0.22 },
          ];
          fillTaperedRibbon(ctx, pts.map((p) => ({ x: p.x, y: p.y, w: p.w * 1.55 })), '#2666d8', bf * 0.56);
          fillTaperedRibbon(ctx, pts, '#62dcff', bf * 0.90);
          fillTaperedRibbon(ctx, pts.map((p) => ({ x: p.x, y: p.y, w: p.w * 0.48 })), '#fffbe0', bf * 0.96);
          drawSoftBloom(ctx, m.x, m.y, lerp(20, 56 * ev.scale, easeOutCubic(bu)) * u, 'rgba(255,255,244,0.98)', 'rgba(255,214,82,0.76)', 'rgba(84,210,255,0.32)', bf);
          for (const ob of m.orbs) {
            if (bt > ob.life) continue;
            const ou = bt / ob.life;
            drawGlowingOrb(ctx, m.x + ob.vx * easeOutCubic(ou) * ob.life, m.groundY + ob.vy * easeOutCubic(ou) * ob.life, ob.r * (1 - ou * 0.45), '#ffffff', '#6ee2ff', (1 - ou) * 0.92);
          }
        }
      }

      // 4) FROST THORN: Sculpted Translucent Curved Glass-Ice Binds + Frost Mist
      else if (ev.id === 'frost_thorn') {
        for (const b of ev.binds) {
          const t = ev.age - b.delay;
          if (t < 0) continue;
          const open = clamp(t / 0.16, 0, 1);
          drawCurvedFrostBind(ctx, b.x, b.y, b.h, b.w, b.lean, open, fade * 0.96);
          if (open > 0.3 && t < 0.32) {
            drawSoftBloom(ctx, b.x, b.y - b.h * 0.35, 22 * u, 'rgba(255,255,255,0.90)', 'rgba(156,232,255,0.62)', 'rgba(82,158,255,0.22)', (1 - t / 0.32) * 0.85);
          }
        }
      }

      // 5) ARCANE HASTE: Golden-Cyan Speed Aura on Hero + Rapid Electric Bolts to Monsters
      else if (ev.id === 'arcane_haste') {
        const rand = mulberry32(ev.seed + Math.floor(ev.age * 24) * 13);
        // Ascending orbital speed ribbons around Hero
        for (let r = 0; r < 3; r++) {
          const h = ((ev.age * 1.9 + r / 3) % 1);
          drawArcRibbon(ctx, ev.hx, ev.hy + 12 * u - h * 54 * u, 30 * u, 11 * u, 0, ev.age * 9 + r * 2, PI * 1.35, 4.2 * u, { deep: '#2458b8', mid: r % 2 === 0 ? '#ffe066' : '#64e2ff', core: '#ffffff' }, Math.sin(h * PI) * fade * 0.94, 16);
        }
        drawSoftBloom(ctx, ev.hx, ev.hy - 8 * u, 42 * u, 'rgba(255,254,238,0.92)', 'rgba(255,216,88,0.62)', 'rgba(92,216,255,0.24)', fade * 0.88);
        // Rapid lightning strikes arcing out from hero aura to monsters
        for (const s of ev.strikes) {
          const st = ev.age - s.delay;
          if (st < 0 || st > 0.28) continue;
          const su = st / 0.28;
          const pts = buildFractalArc(ev.hx + 16 * u, ev.hy - 8 * u, s.tx, s.ty, 14 * u, 3, rand);
          strokeFractalArc(ctx, pts, lerp(2.8, 1.1, su) * u, '#ffe066', '#ffffff', (1 - su) * 0.94);
          drawSoftBloom(ctx, s.tx, s.ty, lerp(26, 12, su) * u, 'rgba(255,255,244,0.96)', 'rgba(116,226,255,0.74)', 'rgba(255,210,72,0.28)', 1 - su);
        }
      }

      // 6) MANA SHIELD: Luminous Iridescent Barrier Dome on Hero + Sweeping Shockwave
      else if (ev.id === 'mana_shield') {
        const domeR = (38 + ev.tier * 3) * u * easeOutCubic(clamp(ev.age / 0.16, 0, 1));
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = fade * 0.86;
        const dg = ctx.createRadialGradient(ev.hx - domeR * 0.2, ev.hy - 16 * u, domeR * 0.15, ev.hx, ev.hy - 10 * u, domeR);
        dg.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
        dg.addColorStop(0.65, 'rgba(96, 242, 204, 0.34)');
        dg.addColorStop(0.92, 'rgba(164, 126, 255, 0.68)');
        dg.addColorStop(1, 'rgba(130, 224, 255, 0)');
        ctx.fillStyle = dg;
        ctx.beginPath(); ctx.arc(ev.hx, ev.hy - 10 * u, domeR, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#d4fff4';
        ctx.lineWidth = 2.2 * u;
        ctx.beginPath(); ctx.arc(ev.hx, ev.hy - 10 * u, domeR * 0.96, 0, TAU); ctx.stroke();
        ctx.restore();
        for (const m of ev.motes) {
          drawGlowingOrb(ctx, ev.hx + m.ox, ev.hy + m.oy + m.vy * ev.age, m.r, '#ffffff', m.green ? '#5cf2b8' : '#b88cff', fade * 0.9);
        }
        // Expanding protective shockwave wave slamming monsters
        if (ev.age >= 0.18) {
          const wu = clamp((ev.age - 0.18) / 0.45, 0, 1);
          drawArcRibbon(ctx, ev.tx, ev.ty, lerp(16, 68 * ev.scale, easeOutQuint(wu)) * u, lerp(12, 46 * ev.scale, easeOutQuint(wu)) * u, -0.3 + wu * 1.1, 0, PI * 1.75, lerp(9.0, 1.4, wu) * u, { deep: '#1e6e62', mid: '#5ef2c8', core: '#ffffff' }, (1 - wu) * 0.94, 20);
          drawSoftBloom(ctx, ev.tx, ev.ty, lerp(20, 56 * ev.scale, easeOutCubic(wu)) * u, 'rgba(255,255,255,0.96)', 'rgba(104,244,204,0.72)', 'rgba(156,118,255,0.28)', 1 - wu);
        }
      }

      // 7) FROST SANCTUARY: Healing Emerald-Aqua Motes + Soft Feathered Elliptical Sanctuary Dome (NO rectangular fillRect!)
      else if (ev.id === 'frost_sanct') {
        const veilR = (66 + ev.tier * 11) * ev.scale * u;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = fade * 0.62;
        const vg = ctx.createRadialGradient(ev.tx, ev.groundY - 12 * u, veilR * 0.12, ev.tx, ev.groundY - 18 * u, veilR * 1.15);
        vg.addColorStop(0, 'rgba(220, 255, 252, 0.56)');
        vg.addColorStop(0.45, 'rgba(116, 238, 224, 0.36)');
        vg.addColorStop(0.78, 'rgba(104, 198, 255, 0.16)');
        vg.addColorStop(1, 'rgba(104, 198, 255, 0)');
        ctx.fillStyle = vg;
        ctx.beginPath();
        ctx.ellipse(ev.tx, ev.groundY - 18 * u, veilR * 1.15, veilR * 0.78, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
        // Gentle ascending curved sanctuary frost-heal ribbons
        for (let r = 0; r < 2; r++) {
          const h = ((ev.age * 1.3 + r * 0.5) % 1);
          drawArcRibbon(ctx, ev.tx, ev.groundY - h * 54 * u, veilR * lerp(0.92, 0.52, h), veilR * 0.34, 0, ev.age * 3.8 + r * PI, PI * 1.35, 3.6 * u, { mid: r === 0 ? '#74e8ff' : '#6ef4c4', core: '#ffffff' }, Math.sin(h * PI) * fade * 0.88, 16);
        }
        // Healing glow on hero + floating sanctuary bokeh orbs
        drawSoftBloom(ctx, ev.hx, ev.hy - 12 * u, 38 * u, 'rgba(248,255,252,0.92)', 'rgba(98,246,204,0.62)', 'rgba(116,214,255,0.22)', fade * 0.85);
        for (const pt of ev.petals) {
          drawGlowingOrb(ctx, (pt.heal ? ev.hx : ev.tx) + pt.ox * (pt.heal ? 0.35 : 1), ev.ty + pt.oy + pt.vy * ev.age, pt.r, '#ffffff', pt.heal ? '#64f5b8' : '#8ee4ff', fade * 0.92);
        }
      }

      // 8) FAMILIAR SWARM: Glowing Floating Arcane Wisp Familiars Firing Curved Homing Spirit Bolts
      else if (ev.id === 'familiar_sw') {
        const wOpen = easeOutCubic(clamp(ev.age / 0.14, 0, 1));
        for (const w of ev.wisps) {
          const wy = w.y + Math.sin(ev.age * 8 + w.phase) * 5 * u;
          // Adorable glowing round spirit wisp body + bobbing halo
          drawSoftBloom(ctx, w.x, wy, 18 * wOpen * u, 'rgba(255,255,255,0.98)', w.cyan ? 'rgba(104,232,255,0.82)' : 'rgba(210,126,255,0.82)', 'rgba(116,74,255,0.28)', fade);
          drawArcRibbon(ctx, w.x, wy, 12 * u, 5 * u, ev.age * 5 + w.phase, 0, PI * 1.4, 2.2 * u, { mid: w.cyan ? '#7cecff' : '#e49cff', core: '#ffffff' }, fade * 0.9, 12);

          for (const b of w.bolts) {
            const bt = ev.age - b.delay;
            if (bt < 0) continue;
            if (bt < b.flyDur) {
              const fu = bt / b.flyDur;
              const inv = 1 - fu;
              const mx = (w.x + b.tx) * 0.5;
              const my = (wy + b.ty) * 0.5 + b.arc;
              const px = inv * inv * w.x + 2 * inv * fu * mx + fu * fu * b.tx;
              const py = inv * inv * wy + 2 * inv * fu * my + fu * fu * b.ty;
              const tail = [];
              for (let s = 0; s <= 7; s++) {
                const tv = clamp(fu - s * 0.06, 0, 1), ti = 1 - tv;
                tail.push({ x: ti * ti * w.x + 2 * ti * tv * mx + tv * tv * b.tx, y: ti * ti * wy + 2 * ti * tv * my + tv * tv * b.ty, w: 6.2 * (1 - s / 7) * u });
              }
              fillTaperedRibbon(ctx, tail, w.cyan ? '#66dcff' : '#cc78ff', 0.92);
              drawGlowingOrb(ctx, px, py, 4.2 * u, '#ffffff', w.cyan ? '#7cecff' : '#ea9cff', 0.96);
            } else if (bt < b.flyDur + 0.30) {
              const bu = (bt - b.flyDur) / 0.30;
              drawSoftBloom(ctx, b.tx, b.ty, lerp(14, 34 * ev.scale, easeOutCubic(bu)) * u, 'rgba(255,255,255,0.96)', w.cyan ? 'rgba(116,228,255,0.74)' : 'rgba(208,124,255,0.74)', 'rgba(120,76,255,0.22)', 1 - bu);
            }
          }
        }
      }

      // 9) GLACIAL AGE: Colossal Blizzard-Wrapped Piercing Glacial Beam!
      else if (ev.id === 'glacial_age') {
        const reach = easeOutQuint(clamp(ev.age / 0.22, 0, 1));
        const dx = ev.tx - ev.hx, dy = ev.ty - ev.hy;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist, uy = dy / dist;
        const nx = -uy, ny = ux;
        const total = (dist + 86 * ev.scale * u) * reach;

        for (let l = 0; l < ev.lanes; l++) {
          const f = ev.lanes === 1 ? 0 : (l / (ev.lanes - 1)) * 2 - 1;
          const sx = ev.hx, sy = ev.hy + f * 8 * u;
          const ex = ev.hx + ux * total, ey = ev.hy + uy * total + f * 24 * ev.scale * u;
          const w = (24 + ev.tier * 3) * ev.scale * u * (0.48 + 0.52 * fade);
          const pts = [
            { x: sx, y: sy, w: w * 0.72 },
            { x: lerp(sx, ex, 0.35), y: lerp(sy, ey, 0.35), w: w * 1.05 },
            { x: lerp(sx, ex, 0.88), y: lerp(sy, ey, 0.88), w: w * 0.96 },
            { x: ex, y: ey, w: w * 0.65 },
          ];
          fillTaperedRibbon(ctx, pts.map((p) => ({ x: p.x, y: p.y, w: p.w * 1.48 })), '#1c56b8', fade * 0.62);
          fillTaperedRibbon(ctx, pts, '#62d4ff', fade * 0.90);
          fillTaperedRibbon(ctx, pts.map((p) => ({ x: p.x, y: p.y, w: p.w * 0.48 })), '#f5fdff', fade * 0.98);
          // Rounded misty cap at beam end (never a sharp arrow point!)
          drawSoftBloom(ctx, ex, ey, w * 1.25, 'rgba(255,255,255,0.96)', 'rgba(136,228,255,0.74)', 'rgba(64,152,255,0.26)', fade);

          // Swirling blizzard snow ribbons wrapping the glacial torrent
          const rPts = [];
          for (let s = 0; s <= 22; s++) {
            const v = s / 22;
            const wave = Math.sin(v * 10 - ev.age * 24 + l * 2.1) * w * 0.82;
            rPts.push({ x: lerp(sx, ex, v) + nx * wave, y: lerp(sy, ey, v) + ny * wave, w: 4.8 * u * Math.sin(v * PI) });
          }
          fillTaperedRibbon(ctx, rPts, '#dbf7ff', fade * 0.92);
        }
        drawSoftBloom(ctx, ev.tx, ev.ty, (54 + ev.tier * 8) * ev.scale * u, 'rgba(255,255,255,0.96)', 'rgba(138,228,255,0.78)', 'rgba(64,148,255,0.28)', fade);
        for (const sn of ev.snow) {
          const v = (sn.tFrac + ev.age * 1.35) % 1;
          const px = ev.hx + ux * total * v + nx * sn.off;
          const py = ev.hy + uy * total * v + ny * sn.off;
          drawGlowingOrb(ctx, px, py, sn.r * Math.sin(v * PI), '#ffffff', '#8ce4ff', fade * 0.9);
        }
      }

      // 10) APOCALYPSE INFERNO: Mythic Crimson-Gold Sun Meteors + Volcanic Super-Shockwaves
      else if (ev.id === 'apoc_inferno') {
        for (const s of ev.suns) {
          const a = ev.age - s.delay;
          if (a < 0) continue;
          if (a < s.fallDur) {
            const fu = a / s.fallDur;
            const x = lerp(s.sx, s.tx, fu * fu * 0.35 + fu * 0.65);
            const y = lerp(s.sy, s.ty, fu * fu * 0.35 + fu * 0.65);
            const ang = Math.atan2(s.ty - s.sy, s.tx - s.sx);
            const dx = Math.cos(ang), dy = Math.sin(ang);
            const tOut = [], tMid = [], tCore = [];
            for (let j = 0; j <= 10; j++) {
              const v = j / 10;
              const w = s.coreR * 1.9 * Math.pow(1 - v, 0.82);
              const px = x - dx * 124 * u * v, py = y - dy * 124 * u * v;
              tOut.push({ x: px, y: py, w: w * 1.35 });
              tMid.push({ x: px, y: py, w });
              tCore.push({ x: px, y: py, w: w * 0.48 });
            }
            fillTaperedRibbon(ctx, tOut, '#6e0810', 0.78);
            fillTaperedRibbon(ctx, tMid, '#ff2e14', 0.96);
            fillTaperedRibbon(ctx, tCore, '#ffeb94', 0.98);
            drawSoftBloom(ctx, x, y, s.coreR * 2.5, 'rgba(255,254,234,0.99)', 'rgba(255,112,26,0.88)', 'rgba(204,16,18,0.38)', 0.98);
          } else {
            const bt = a - s.fallDur;
            if (bt > s.boomDur) continue;
            const bu = bt / s.boomDur;
            const bf = 1 - Math.pow(bu, 1.3);
            drawSoftBloom(ctx, s.tx, s.ty - 8 * u, lerp(30, 92 * ev.scale, easeOutQuint(clamp(bu * 1.8, 0, 1))) * u, 'rgba(255,254,238,0.99)', 'rgba(255,118,28,0.84)', 'rgba(196,14,18,0.36)', bf);
            if (bu < 0.48) {
              const au = bu / 0.48;
              drawArcRibbon(ctx, s.tx, s.ty - 4 * u, lerp(18, 72 * ev.scale, easeOutQuint(au)) * u, lerp(12, 48 * ev.scale, easeOutQuint(au)) * u, -0.4 + au * 1.3, 0, PI * 1.75, lerp(11.5, 1.4, au) * u, { deep: '#6e0810', mid: '#ff3616', core: '#fff2a6' }, (1 - au) * 0.96, 20);
            }
            for (const ob of s.orbs) {
              if (bt > ob.life) continue;
              const ou = bt / ob.life;
              drawGlowingOrb(ctx, s.tx + ob.vx * easeOutCubic(ou) * ob.life, s.ty + ob.vy * easeOutCubic(ou) * ob.life, ob.r * (1 - ou * 0.45), '#fffbe6', ob.gold ? '#ffda56' : '#ff3a1a', (1 - ou) * 0.94);
            }
          }
        }
      }

      // 11) ZEUS WRATH: Multiple Golden Sky Plasma Orbs + Rapid Divine Golden-Blue Bolts
      else if (ev.id === 'zeus_wrath') {
        const rand = mulberry32(ev.seed + Math.floor(ev.age * 24) * 19);
        // First draw bolts so sky plasma orbs sit cleanly OVER bolt roots (zero cutoff seam!)
        for (const s of ev.strikes) {
          const st = ev.age - s.delay;
          if (st < 0 || st > s.dur) continue;
          const su = st / s.dur;
          const orb = ev.skyOrbs[s.orbIdx];
          const pts = buildFractalArc(orb.x, orb.y, s.tx, s.ty, 16 * u, 4, rand);
          strokeFractalArc(ctx, pts, lerp(4.2, 1.4, su) * u, s.gold ? '#ffd652' : '#58ccff', '#ffffff', (1 - su) * 0.98);
          drawSoftBloom(ctx, s.tx, s.ty, lerp(44, 16, su) * ev.scale * u, 'rgba(255,255,246,0.98)', s.gold ? 'rgba(255,214,76,0.82)' : 'rgba(96,214,255,0.82)', 'rgba(64,132,255,0.28)', 1 - su);
        }
        // Draw blazing #5 Ball-Lightning Golden Plasma Orbs OVER bolt roots!
        for (const orb of ev.skyOrbs) {
          const r = orb.r * easeOutCubic(clamp(ev.age / 0.14, 0, 1));
          drawSoftBloom(ctx, orb.x, orb.y, r * 1.9, 'rgba(255,255,248,0.99)', 'rgba(255,216,82,0.86)', 'rgba(84,186,255,0.36)', fade);
          for (let a = 0; a < 3; a++) {
            const ang = ev.age * 8 + a * 2.1;
            const x0 = orb.x + Math.cos(ang) * r * 0.9, y0 = orb.y + Math.sin(ang) * r * 0.9;
            const x1 = orb.x + Math.cos(ang + 2.2) * r * 0.9, y1 = orb.y + Math.sin(ang + 2.2) * r * 0.9;
            strokeFractalArc(ctx, buildFractalArc(x0, y0, x1, y1, 5 * u, 2, rand), 1.6 * u, a % 2 === 0 ? '#ffd858' : '#66d6ff', '#ffffff', fade * 0.92);
          }
        }
      }

      // 12) ETERNAL ZERO: Overhead Borealis Aurora Vortex + Battlefield Frost-Light Pillars
      else if (ev.id === 'eternal_zero') {
        // Draw descending frost-light pillars FIRST so the aurora vortex caps them cleanly!
        for (const b of ev.beams) {
          const ba = ev.age - b.delay;
          if (ba < 0 || ba > b.dur) continue;
          const bu = ba / b.dur;
          const drop = easeOutQuint(clamp(bu / 0.18, 0, 1));
          const bf = bu < 0.56 ? 1 : 1 - easeInOutQuad((bu - 0.56) / 0.44);
          const topX = lerp(ev.skyX, b.tx, 0.45);
          const topY = ev.skyY;
          const curX = lerp(topX, b.tx, drop);
          const curY = lerp(topY, b.ty, drop);
          const w = b.w * (0.48 + 0.52 * bf);
          const pts = [
            { x: topX, y: topY, w: w * 0.25 },
            { x: lerp(topX, curX, 0.48), y: lerp(topY, curY, 0.48), w: w * 0.98 },
            { x: curX, y: curY, w: w * 1.15 },
          ];
          fillTaperedRibbon(ctx, pts.map((p) => ({ x: p.x, y: p.y, w: p.w * 1.65 })), '#2662c8', bf * 0.50);
          fillTaperedRibbon(ctx, pts, '#72e6ff', bf * 0.88);
          fillTaperedRibbon(ctx, pts.map((p) => ({ x: p.x, y: p.y, w: p.w * 0.46 })), '#ffffff', bf * 0.98);
          if (drop > 0.72) {
            drawSoftBloom(ctx, b.tx, b.ty, lerp(20, 48 * ev.scale, easeOutCubic(bu)) * u, 'rgba(255,255,255,0.98)', 'rgba(134,234,255,0.78)', 'rgba(98,242,208,0.28)', bf);
          }
        }
        // Overhead Borealis Aurora Spiral Portal drawn OVER pillar tops (seamless fusion!)
        const pR = (68 + ev.tier * 12) * ev.scale * u * easeOutCubic(clamp(ev.age / 0.2, 0, 1));
        ctx.save();
        ctx.translate(ev.skyX, ev.skyY);
        ctx.scale(1, 0.42);
        drawSoftBloom(ctx, 0, 0, pR * 1.25, 'rgba(248,255,255,0.95)', 'rgba(104,236,255,0.72)', 'rgba(116,246,196,0.32)', fade);
        for (let a = 0; a < 4; a++) {
          drawArcRibbon(ctx, 0, 0, pR * (0.72 + (a % 2) * 0.24), pR * (0.72 + (a % 2) * 0.24), ev.age * 3.4 + a * 1.57, 0, PI * 1.35, (8.5 + ev.tier) * u, { mid: a % 2 === 0 ? '#68e2ff' : '#74f5c8', core: '#ffffff' }, fade * 0.92, 18);
        }
        ctx.restore();
        // Drifting shimmering aurora snow bokeh across battlefield
        for (const fl of ev.flakes) {
          drawGlowingOrb(ctx, ev.tx + fl.ox + fl.vx * ev.age, ev.ty + fl.oy + fl.vy * ev.age, fl.r, '#ffffff', fl.mint ? '#7ef8cf' : '#94e4ff', fade * 0.88);
        }
      }
    }
  }

  return {
    setUnit, clear, spawn, update, drawBack, drawFront,
    activeCount() { return events.length; },
  };
}
