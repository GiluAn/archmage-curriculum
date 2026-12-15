/**
 * High-Craft Bespoke 3-Spell VFX Engine (Frost, Lightning, Blackhole / C ~ EX)
 * Researched & designed individually per element (ZERO lazy recolored fire tornadoes!):
 *
 *  1) FROST (서리고리 / IceFlower Magic) — Ref: 마리모(Marimo) [Unreal] IceFlower Magic VFX (YouTube UMui4_0kbGc)
 *     - Target-centered snow-flower ground mandala opening directly beneath targets (no horizontal projectile overlap with Fireball)
 *     - Aerial floating diamond crystal seed condensing overhead -> prismatic chromatic plunge starburst (S ~ EX)
 *     - Signature 3D back/front depth-sorted Blooming Ice-Flower Lotus Crown (translucent Fresnel glass-ice crystal bouquets)
 *     - Orbiting C/S-curve stardust filigree swirls + crisp 6-arm snowflakes + luminous frost-mist root cradle
 *     - Final crystalline blossom shatter raining luminous curved ice-flower petals that settle softly on the ground
 *
 *  2) LIGHTNING (연쇄번개) — Ref: Abolfazl Sayadi Sketch #41 + 2D Quick Lightning Animation (f=127)
 *     - True recursive midpoint-displacement high-voltage plasma filaments (wide plasma halo + vivid mid + razor white core)
 *     - Ultra-thin flickering secondary sub-arcs + disconnected snapping mini-arc squiggles around shocked targets
 *     - Sketch #41 rising vertical ionized plasma current filaments + branching Lichtenberg ground veins + Blue-Gold EX Thunder
 *
 *  3) BLACKHOLE (블랙홀) — Ref: Unity VFX & Shader Graph Black Hole Effect (f=100)
 *     - True 3D back/front depth-sorted cosmic accretion disk wrapping behind & in front of pitch-black singularity
 *     - Gravitational-lensed Einstein photon ring (Doppler-bright sides + bent top/bottom halo arcs)
 *     - Logarithmic inward spaghettification star-streaks + polar relativistic jets (EX) + anamorphic crunch -> dimensional rift tear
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

// ---------------------------------------------------------------------------
// Metadata (C ~ EX for Frost, Lightning, Blackhole)
// ---------------------------------------------------------------------------

export const SPIRAL_SPELL_META = {
  frost: {
    name: '서리고리',
    grades: [
      { index: 0, code: 'C', rank: '초급', title: '서리 빙아', desc: '<strong>C 초급 / 서리 빙아 (x1.00)</strong> - 바닥 눈꽃 문양 개방 -> 3부케 반투명 유리 얼음 빙아 돌출 & 눈결정 (IceFlower)' },
      { index: 1, code: 'B', rank: '중급', title: '빙화 개화', desc: '<strong>B 중급 / 빙화 개화 (x1.35)</strong> - 4부케 반투명 빙화 연꽃 개화 + 별가루 소용돌이 2줄기 & 눈결정' },
      { index: 2, code: 'A', rank: '상급', title: '수정 빙화진', desc: '<strong>A 상급 / 수정 빙화진 (x1.85)</strong> - 5부케 입체 빙화 연꽃 & 전면 서리안개 크래들 + 별가루 필리그리 4줄기 -> 발광 꽃잎 산개' },
      { index: 3, code: 'S', rank: '특급', title: '천공 빙정 낙하', desc: '<strong>S 특급 / 천공 빙정 낙하 (x2.55)</strong> - 상공 부유 다이아몬드 빙정 응축 -> 프리즘 광채 낙하 폭발 -> 6부케 빙화 개화' },
      { index: 4, code: 'SS', rank: '초월', title: '만개한 서리연화', desc: '<strong>SS 초월 / 만개한 서리연화 (x3.60)</strong> - 상공 빙정 프리즘 폭발 -> 대형 7부케 서리연화 + 필리그리 6줄기 & 꽃잎비' },
      { index: 5, code: 'EX', rank: '신화', title: '절대영도 빙화 개화', desc: '<strong>EX 신화 / 절대영도 빙화 개화 (x5.20)</strong> - 천공 빙정 프리즘 강하 -> 8부케 유리-수정 빙화 왕관 & 필리그리 7줄기 -> 꽃잎 대산개' },
    ],
  },
  lightning: {
    name: '연쇄번개',
    grades: [
      { index: 0, code: 'C', rank: '초급', title: '구전 낙뢰', desc: '<strong>C 초급 / 구전 낙뢰 (x1.00)</strong> - 상공 순수 구전 플라즈마 구체(#5) -> 고해상도 직하 낙뢰 + 팔각 뇌전 마법진' },
      { index: 1, code: 'B', rank: '중급', title: '고압 구전', desc: '<strong>B 중급 / 고압 구전 (x1.35)</strong> - 이중 전격 링 구전 구체 -> 고압 직하 낙뢰 & 미세 필라멘트 + 바닥 전격 왕관' },
      { index: 2, code: 'A', rank: '상급', title: '삼연 구전진', desc: '<strong>A 상급 / 삼연 구전진 (x1.85)</strong> - 맥동하는 뇌전 구전 구체 -> 3연속 쾌속 직하 낙뢰 + 타격점 연쇄 아크' },
      { index: 3, code: 'S', rank: '특급', title: '과충전 뇌구', desc: '<strong>S 특급 / 과충전 뇌구 (x2.55)</strong> - 3중 전격 아크 과충전 뇌구 -> 선봉 2연타 후 중앙 대낙뢰 & 2차 분기 방전망' },
      { index: 4, code: 'SS', rank: '초월', title: '초고압 뇌구', desc: '<strong>SS 초월 / 초고압 뇌구 (x3.60)</strong> - 4중 역회전 초고압 구전 구체 -> 3연타 후 백광 천둥 기둥 & 프랙탈 전격 폭풍' },
      { index: 5, code: 'EX', rank: '신화', title: '뇌신 강림', desc: '<strong>EX 신화 / 뇌신 강림 (x5.20)</strong> - 청금 백광 뇌신 구전 구체 -> 3연타 전주곡 후 제왕 천둥 기둥 & 신화 룬진' },
    ],
  },
  blackhole: {
    name: '블랙홀',
    grades: [
      { index: 0, code: 'C', rank: '초급', title: '중력 와류', desc: '<strong>C 초급 / 중력 와류 (x1.00)</strong> - 백열 이벤트 호라이즌 + 2중 보라 나선 리본 + 수축 링 1회 (ParticleFX)' },
      { index: 1, code: 'B', rank: '중급', title: '암석 포식 와류', desc: '<strong>B 중급 / 암석 포식 와류 (x1.35)</strong> - 3중 은하 나선 리본 & 성운 먼지 + 회전 암석 파편 6개 흡인 + 수축 링 2회' },
      { index: 2, code: 'A', rank: '상급', title: '강착 공명', desc: '<strong>A 상급 / 강착 공명 (x1.85)</strong> - 렌징 헤일로/링 + 내부 백열 디스크 + 암석 10개 포식 -> 공허 충격파 폭축' },
      { index: 3, code: 'S', rank: '특급', title: '중력 붕괴진', desc: '<strong>S 특급 / 중력 붕괴진 (x2.55)</strong> - 고밀도 3중 나선 폭풍 + 암석 14개 회전 흡인 + 2연 수축 붕괴 & 차원 균열' },
      { index: 4, code: 'SS', rank: '초월', title: '심연의 소용돌이', desc: '<strong>SS 초월 / 심연의 소용돌이 (x3.60)</strong> - 4중 고속 보라-마젠타 나선 + 암석 18개 + 3연 수축 링 & 이중 폭축' },
      { index: 5, code: 'EX', rank: '신화', title: '사건의 지평선', desc: '<strong>EX 신화 / 사건의 지평선 (x5.20)</strong> - 10레이어 풀 ParticleFX 볼텍스 (5중 은하 나선 + 24암석 + 색수차 렌징 링 + 대폭축)' },
    ],
  },
};

// ---------------------------------------------------------------------------
// Shared Geometric Helpers
// ---------------------------------------------------------------------------

function fillTaperedRibbon(ctx, pts, fillStyle, alpha, offsetNormal) {
  if (!pts || pts.length < 2 || alpha <= 0.004) return;
  const n = pts.length;
  const lx = new Float32Array(n);
  const ly = new Float32Array(n);
  const rx = new Float32Array(n);
  const ry = new Float32Array(n);
  const sh = offsetNormal || 0;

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
    const cx = pts[i].x + nx * sh;
    const cy = pts[i].y + ny * sh;
    lx[i] = cx + nx * hw;
    ly[i] = cy + ny * hw;
    rx[i] = cx - nx * hw;
    ry[i] = cy - ny * hw;
  }

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  ctx.moveTo(lx[0], ly[0]);
  for (let i = 1; i < n; i++) ctx.lineTo(lx[i], ly[i]);
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(rx[i], ry[i]);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawArcRibbon(ctx, cx, cy, rx, ry, rotCanvas, startAng, sweepAng, peakW, cols, alpha, segs = 18) {
  if (alpha <= 0.005 || Math.abs(sweepAng) < 0.04) return;
  const outer = [];
  const mid = [];
  const core = [];
  const cosR = Math.cos(rotCanvas);
  const sinR = Math.sin(rotCanvas);
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const a = startAng + sweepAng * u;
    const env = Math.pow(Math.sin(u * PI), 0.72) * (0.45 + 0.55 * (1 - u * 0.4));
    const px = cx + Math.cos(a) * rx * cosR - Math.sin(a) * ry * sinR;
    const py = cy + Math.cos(a) * rx * sinR + Math.sin(a) * ry * cosR;
    const w = peakW * env;
    outer.push({ x: px, y: py, w: w * 1.25 });
    mid.push({ x: px, y: py, w });
    core.push({ x: px, y: py, w: w * 0.4 });
  }
  if (cols.deep) fillTaperedRibbon(ctx, outer, cols.deep, alpha * 0.65, 0);
  fillTaperedRibbon(ctx, mid, cols.mid, alpha * 0.94, 0);
  fillTaperedRibbon(ctx, core, cols.core, alpha * 0.92, peakW * 0.08);
}

// Soft circular glowing sparkle mote (NO pointy 4-point cross/diamond star polygon!)
function drawDiamondStar(ctx, x, y, rMain, rCross, angle, cols, alpha) {
  if (alpha <= 0.005 || rMain < 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.globalCompositeOperation = 'lighter';

  const glowR = Math.max(1.8, rMain * 0.78);
  const g = ctx.createRadialGradient(0, 0, 0.3, 0, 0, glowR);
  g.addColorStop(0, cols.glow0);
  g.addColorStop(0.36, cols.glow1);
  g.addColorStop(0.76, cols.glow2);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, glowR, 0, TAU);
  ctx.fill();

  // Crisp soft circular white sparkle pinpoint
  const coreR = Math.max(1.0, Math.min(rMain, rCross || rMain) * 0.24);
  ctx.fillStyle = cols.core;
  ctx.beginPath();
  ctx.arc(0, 0, coreR, 0, TAU);
  ctx.fill();
  ctx.restore();
}

// Smooth Optical Energy Bloom (NO pointy geometric cross/diamond star polygons — used by Lightning & Blackhole!)
function drawSoftOpticalBloom(ctx, x, y, rMain, cols, alpha) {
  if (alpha <= 0.005 || rMain < 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.globalCompositeOperation = 'lighter';

  const glowR = Math.max(2, rMain * 0.90);
  const g = ctx.createRadialGradient(0, 0, 0.4, 0, 0, glowR);
  g.addColorStop(0, cols.glow0);
  g.addColorStop(0.28, cols.glow1);
  g.addColorStop(0.68, cols.glow2);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, glowR, 0, TAU);
  ctx.fill();

  const coreR = Math.max(1.4, rMain * 0.24);
  const cg = ctx.createRadialGradient(0, 0, 0.2, 0, 0, coreR);
  cg.addColorStop(0, cols.core);
  cg.addColorStop(0.55, cols.glow0);
  cg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(0, 0, coreR, 0, TAU);
  ctx.fill();
  ctx.restore();
}

// ===========================================================================
// 1. FROST / ICEFLOWER MAGIC (서리고리) BESPOKE RENDERERS
//    Ref: 마리모(Marimo) [Unreal] IceFlower Magic VFX (YouTube UMui4_0kbGc)
// ===========================================================================

const ICEFLOWER_COLS = {
  core: '#ffffff',
  snow: '#effaff',
  aqua: '#bfeaff',
  mid: '#6ec4ff',
  facetShadow: '#3c78d4',
  periwinkle: '#8ca6ff',
  deep: '#193a78',
  poolDark: 'rgba(10, 24, 56, 0.74)',
  poolMid: 'rgba(42, 92, 174, 0.46)',
  glow0: 'rgba(255, 255, 255, 0.98)',
  glow1: 'rgba(154, 224, 255, 0.72)',
  glow2: 'rgba(94, 152, 255, 0.28)',
  prismCyan: '#88f4ff',
  prismGold: '#ffe0a6',
  prismLavender: '#d6baff',
};

// Delicate 6-arm geometric snowflake (maxres.jpg!)
function drawCrispSnowflake(ctx, x, y, r, rot, alpha, unit) {
  if (alpha <= 0.01 || r < 1.5) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = clamp(alpha, 0, 1);

  // Soft icy glow
  const g = ctx.createRadialGradient(0, 0, 0.5, 0, 0, r * 1.5);
  g.addColorStop(0, 'rgba(220, 246, 255, 0.72)');
  g.addColorStop(0.6, 'rgba(116, 194, 255, 0.28)');
  g.addColorStop(1, 'rgba(116, 194, 255, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.5, 0, TAU);
  ctx.fill();

  // Deep glacier outline pass for meadow readability, then crisp white snowflake arms
  const passes = [
    { stroke: ICEFLOWER_COLS.deep, lw: Math.max(1.4, r * 0.28) },
    { stroke: ICEFLOWER_COLS.core, lw: Math.max(0.85, r * 0.14) },
  ];
  ctx.lineCap = 'round';
  for (let p = 0; p < passes.length; p++) {
    ctx.strokeStyle = passes[p].stroke;
    ctx.lineWidth = passes[p].lw;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      const ca = Math.cos(a), sa = Math.sin(a);
      ctx.moveTo(0, 0);
      ctx.lineTo(ca * r, sa * r);
      // V-barbs at 56% of each arm
      const bx = ca * r * 0.56;
      const by = sa * r * 0.56;
      const bl = r * 0.34;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a + 0.62) * bl, by + Math.sin(a + 0.62) * bl);
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a - 0.62) * bl, by + Math.sin(a - 0.62) * bl);
    }
    ctx.stroke();
  }
  ctx.restore();
}

// Luminous curved teardrop/heart Ice-Flower petal (maxres.jpg & sb_2!)
function drawIceFlowerPetal(ctx, x, y, rx, ry, rot, alpha, unit) {
  if (alpha <= 0.01 || rx < 0.8) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = clamp(alpha, 0, 1);

  // Soft outer petal bloom
  const glowR = Math.max(rx, ry) * 1.65;
  const gg = ctx.createRadialGradient(0, 0, 0.5, 0, 0, glowR);
  gg.addColorStop(0, 'rgba(180, 232, 255, 0.45)');
  gg.addColorStop(1, 'rgba(116, 178, 255, 0)');
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.arc(0, 0, glowR, 0, TAU);
  ctx.fill();

  // Curved teardrop/flower-petal bezier silhouette
  ctx.beginPath();
  ctx.moveTo(0, -ry);
  ctx.bezierCurveTo(rx * 1.12, -ry * 0.35, rx * 0.95, ry * 0.72, 0, ry);
  ctx.bezierCurveTo(-rx * 0.95, ry * 0.72, -rx * 1.12, -ry * 0.35, 0, -ry);
  ctx.closePath();

  const pg = ctx.createLinearGradient(-rx, -ry, rx, ry);
  pg.addColorStop(0, '#ffffff');
  pg.addColorStop(0.45, '#dbf4ff');
  pg.addColorStop(0.82, '#99ceff');
  pg.addColorStop(1, '#689df0');
  ctx.fillStyle = pg;
  ctx.fill();

  ctx.strokeStyle = 'rgba(25, 58, 120, 0.52)';
  ctx.lineWidth = Math.max(0.7, 0.95 * unit);
  ctx.stroke();

  // Crisp inner white specular highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = Math.max(0.6, 0.8 * unit);
  ctx.beginPath();
  ctx.moveTo(0, -ry * 0.82);
  ctx.quadraticCurveTo(rx * 0.48, -ry * 0.12, rx * 0.14, ry * 0.48);
  ctx.stroke();
  ctx.restore();
}

// Caster 4-point star halo arc (sb_0 frames 3-5!)
function drawCasterStarHalo(ctx, x, y, uCast, unit) {
  if (uCast <= 0 || uCast >= 1) return;
  const open = easeOutCubic(clamp(uCast / 0.25, 0, 1));
  const fade = uCast < 0.65 ? 1 : 1 - easeInOutQuad((uCast - 0.65) / 0.35);
  const a = open * fade;
  if (a <= 0.01) return;

  const r = lerp(16, 26, open) * unit;
  ctx.save();
  drawArcRibbon(
    ctx, x, y - 10 * unit, r, r * 0.9, -0.3 + uCast * 1.2,
    -PI * 0.92, PI * 1.52, 3.2 * unit,
    { deep: ICEFLOWER_COLS.deep, mid: ICEFLOWER_COLS.mid, core: ICEFLOWER_COLS.core },
    a * 0.88, 18
  );
  // 5 twinkling 4-point ice stars orbiting the caster halo
  for (let i = 0; i < 5; i++) {
    const ang = -PI * 0.85 + (i / 4) * PI * 1.45 + uCast * 0.8;
    const sx = x + Math.cos(ang) * r;
    const sy = y - 10 * unit + Math.sin(ang) * r * 0.9;
    const sz = (3.6 + (i % 2) * 1.6) * unit * open;
    drawDiamondStar(ctx, sx, sy, sz * 1.5, sz * 1.0, ang, ICEFLOWER_COLS, a * 0.95, 2);
  }
  ctx.restore();
}

// Unreal-Grade Sculpted Translucent Fresnel Glass-Ice Crystal Prism (maxres_zoom.png HERO!)
// ZERO cartoon dark outlines — true multi-facet refractive ice interior + incandescent Fresnel rim + glowing frost root!
function drawFacetedIceSpike(ctx, bx, by, tipX, tipY, baseW, alpha, unit, hasTooth, seedHash = 1.7) {
  if (alpha <= 0.01) return;
  const dx = tipX - bx;
  const dy = tipY - by;
  const len = Math.hypot(dx, dy);
  if (len < 4) return;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const hw = baseW * 0.5;

  // Authentic asymmetric quartz/ice prism silhouette (7 vertices — NEVER a flat 3-point triangle!)
  const asym = Math.sin(seedHash * 9.3) * 0.14;
  const lShDist = len * (0.26 + asym * 0.35);
  const rShDist = len * (0.32 - asym * 0.35);
  const lMidDist = len * 0.62;
  const rMidDist = len * 0.68;

  const lBaseX = bx + nx * hw * 0.92, lBaseY = by + ny * hw * 0.92;
  const rBaseX = bx - nx * hw * 0.92, rBaseY = by - ny * hw * 0.92;
  const lShX = bx + ux * lShDist + nx * hw * 1.02, lShY = by + uy * lShDist + ny * hw * 1.02;
  const rShX = bx + ux * rShDist - nx * hw * 0.96, rShY = by + uy * rShDist - ny * hw * 0.96;
  const lMidX = bx + ux * lMidDist + nx * hw * 0.44, lMidY = by + uy * lMidDist + ny * hw * 0.44;
  const rMidX = bx + ux * rMidDist - nx * hw * 0.38, rMidY = by + uy * rMidDist - ny * hw * 0.38;

  // Off-center sculpted prism ridge vertices (gives true 3D multi-plane crystal refraction!)
  const ridge1X = bx + ux * (len * 0.24) - nx * (hw * 0.16);
  const ridge1Y = by + uy * (len * 0.24) - ny * (hw * 0.16);
  const ridge2X = bx + ux * (len * 0.58) + nx * (hw * 0.08);
  const ridge2Y = by + uy * (len * 0.58) + ny * (hw * 0.08);

  function traceSilhouette() {
    ctx.beginPath();
    ctx.moveTo(lBaseX, lBaseY);
    ctx.lineTo(lShX, lShY);
    ctx.lineTo(lMidX, lMidY);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(rMidX, rMidY);
    ctx.lineTo(rShX, rShY);
    ctx.lineTo(rBaseX, rBaseY);
    ctx.closePath();
  }

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);

  // 1) Soft Subsurface Glacier Bloom Aura behind the crystal (periwinkle-aqua glow!)
  const midX = bx + dx * 0.44;
  const midY = by + dy * 0.44;
  const auraR = Math.max(baseW * 1.35, len * 0.62);
  const ag = ctx.createRadialGradient(midX, midY, 1, midX, midY, auraR);
  ag.addColorStop(0, 'rgba(186, 232, 255, 0.38)');
  ag.addColorStop(0.45, 'rgba(122, 178, 255, 0.20)');
  ag.addColorStop(1, 'rgba(92, 142, 255, 0)');
  ctx.fillStyle = ag;
  ctx.beginPath();
  ctx.arc(midX, midY, auraR, 0, TAU);
  ctx.fill();

  // Optional fused flanking mini crystal chip emerging cleanly from the lower shoulder
  if (hasTooth) {
    const side = seedHash % 2 > 1 ? 1 : -1;
    const tbx = bx + ux * (len * 0.08) + nx * (hw * 0.55 * side);
    const tby = by + uy * (len * 0.08) + ny * (hw * 0.55 * side);
    const ttx = tbx + (ux * 0.72 + nx * 0.68 * side) * (len * 0.40);
    const tty = tby + (uy * 0.72 + ny * 0.68 * side) * (len * 0.40);
    const tnx = -((tty - tby) / (Math.hypot(ttx - tbx, tty - tby) || 1));
    const tny = ((ttx - tbx) / (Math.hypot(ttx - tbx, tty - tby) || 1));
    const tw = hw * 0.48;
    const tg = ctx.createLinearGradient(tbx, tby, ttx, tty);
    tg.addColorStop(0, 'rgba(146, 206, 255, 0.85)');
    tg.addColorStop(0.55, 'rgba(218, 245, 255, 0.92)');
    tg.addColorStop(1, '#ffffff');
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(tbx + tnx * tw, tby + tny * tw);
    ctx.lineTo(ttx, tty);
    ctx.lineTo(tbx - tnx * tw, tby - tny * tw);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.lineWidth = Math.max(0.7, 0.95 * unit);
    ctx.stroke();
  }

  // 2) Translucent Glass-Ice Base Body (frosted luminous base -> cool refractive ice body -> snow-white tip)
  traceSilhouette();
  const bodyG = ctx.createLinearGradient(bx, by, tipX, tipY);
  bodyG.addColorStop(0, 'rgba(224, 246, 255, 0.94)');
  bodyG.addColorStop(0.24, 'rgba(156, 212, 255, 0.88)');
  bodyG.addColorStop(0.56, 'rgba(182, 226, 255, 0.84)');
  bodyG.addColorStop(0.84, 'rgba(232, 249, 255, 0.94)');
  bodyG.addColorStop(1, 'rgba(255, 255, 255, 0.99)');
  ctx.fillStyle = bodyG;
  ctx.fill();

  // 3) Clipped Multi-Facet Interior Refraction Planes & Internal Frost Veins (true crystalline depth!)
  ctx.save();
  traceSilhouette();
  ctx.clip();

  // 3A) Deep translucent sapphire-periwinkle inner refraction facet (gives crisp meadow contrast WITHOUT dark cartoon borders!)
  const shadeG = ctx.createLinearGradient(lShX, lShY, ridge2X, ridge2Y);
  shadeG.addColorStop(0, 'rgba(72, 124, 218, 0.72)');
  shadeG.addColorStop(0.55, 'rgba(112, 168, 244, 0.50)');
  shadeG.addColorStop(1, 'rgba(186, 230, 255, 0.14)');
  ctx.fillStyle = shadeG;
  ctx.beginPath();
  ctx.moveTo(lBaseX, lBaseY);
  ctx.lineTo(lShX, lShY);
  ctx.lineTo(lMidX, lMidY);
  ctx.lineTo(tipX, tipY);
  ctx.lineTo(ridge2X, ridge2Y);
  ctx.lineTo(ridge1X, ridge1Y);
  ctx.closePath();
  ctx.fill();

  // 3B) Secondary upper-left refractive diamond bevel (catches cool periwinkle sky bounce)
  ctx.fillStyle = 'rgba(130, 178, 255, 0.42)';
  ctx.beginPath();
  ctx.moveTo(lShX, lShY);
  ctx.lineTo(lMidX, lMidY);
  ctx.lineTo(ridge2X, ridge2Y);
  ctx.lineTo(ridge1X, ridge1Y);
  ctx.closePath();
  ctx.fill();

  // 3C) Bright specular front-right crystal plane (incandescent glacier-white bounce!)
  const litG = ctx.createLinearGradient(ridge1X, ridge1Y, rMidX, rMidY);
  litG.addColorStop(0, 'rgba(255, 255, 255, 0.86)');
  litG.addColorStop(0.55, 'rgba(222, 246, 255, 0.56)');
  litG.addColorStop(1, 'rgba(154, 210, 255, 0.25)');
  ctx.fillStyle = litG;
  ctx.beginPath();
  ctx.moveTo(ridge1X, ridge1Y);
  ctx.lineTo(ridge2X, ridge2Y);
  ctx.lineTo(tipX, tipY);
  ctx.lineTo(rMidX, rMidY);
  ctx.lineTo(rShX, rShY);
  ctx.closePath();
  ctx.fill();

  // 3D) Angled internal glass-cleavage light shard (makes crystal look genuinely carved & translucent!)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.beginPath();
  ctx.moveTo(bx + ux * (len * 0.18) + nx * (hw * 0.5), by + uy * (len * 0.18) + ny * (hw * 0.5));
  ctx.lineTo(bx + ux * (len * 0.46) - nx * (hw * 0.65), by + uy * (len * 0.46) - ny * (hw * 0.65));
  ctx.lineTo(bx + ux * (len * 0.60) - nx * (hw * 0.22), by + uy * (len * 0.60) - ny * (hw * 0.22));
  ctx.lineTo(bx + ux * (len * 0.30) + nx * (hw * 0.62), by + uy * (len * 0.30) + ny * (hw * 0.62));
  ctx.closePath();
  ctx.fill();

  // 3E) Ultra-fine internal crystalline hairline frost fractures
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.68)';
  ctx.lineWidth = Math.max(0.55, 0.72 * unit);
  ctx.beginPath();
  ctx.moveTo(lShX, lShY);
  ctx.lineTo(ridge1X, ridge1Y);
  ctx.lineTo(rShX, rShY);
  ctx.moveTo(lMidX, lMidY);
  ctx.lineTo(ridge2X, ridge2Y);
  ctx.lineTo(rMidX, rMidY);
  ctx.stroke();

  // 3F) Incandescent snowy root glow fusing crystal base into frozen ground (maxres_zoom.png!)
  const rootR = Math.max(baseW * 1.1, len * 0.34);
  const rootG = ctx.createRadialGradient(bx, by, 0.5, bx, by, rootR);
  rootG.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
  rootG.addColorStop(0.48, 'rgba(210, 242, 255, 0.58)');
  rootG.addColorStop(1, 'rgba(148, 206, 255, 0)');
  ctx.fillStyle = rootG;
  ctx.beginPath();
  ctx.arc(bx, by, rootR, 0, TAU);
  ctx.fill();

  ctx.restore(); // end interior clip

  // 4) Soft glass refractive contour (subtle sapphire-ice edge — NEVER a thick dark cartoon outline!)
  traceSilhouette();
  ctx.strokeStyle = 'rgba(58, 110, 204, 0.36)';
  ctx.lineWidth = Math.max(0.75, 1.0 * unit);
  ctx.lineJoin = 'round';
  ctx.stroke();

  // 5) TRUE FRESNEL INCANDESCENT RIM LIGHTING (Additive 'lighter' bloom — the Unreal secret sauce!)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  // Outer icy-cyan Fresnel bloom halo along the crystal edges
  traceSilhouette();
  ctx.globalAlpha = clamp(alpha * 0.42, 0, 1);
  ctx.strokeStyle = '#8ad4ff';
  ctx.lineWidth = Math.max(2.4, 3.2 * unit);
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Razor incandescent snow-white Fresnel outer edge & specular spine ridge!
  ctx.globalAlpha = clamp(alpha * 0.92, 0, 1);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(1.0, 1.35 * unit);
  ctx.beginPath();
  ctx.moveTo(lShX, lShY);
  ctx.lineTo(lMidX, lMidY);
  ctx.lineTo(tipX, tipY);
  ctx.lineTo(rMidX, rMidY);
  ctx.lineTo(rShX, rShY);
  ctx.stroke();

  // Inner luminous prism spine highlight
  ctx.globalAlpha = clamp(alpha * 0.82, 0, 1);
  ctx.lineWidth = Math.max(0.85, 1.1 * unit);
  ctx.beginPath();
  ctx.moveTo(bx + ux * (len * 0.12), by + uy * (len * 0.12));
  ctx.lineTo(ridge1X, ridge1Y);
  ctx.lineTo(ridge2X, ridge2Y);
  ctx.lineTo(tipX, tipY);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

// Ground Snow-Flower Lotus Mandala & Glacier Contrast Pool (maxres.jpg center floor!)
function drawIceFlowerFloorSeal(ctx, x, y, radius, squash, grade, open, fade, unit, rot) {
  if (fade <= 0.01 || open <= 0.01 || radius < 4) return;
  const rCur = radius * lerp(0.55, 1.0, easeOutCubic(open));

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, squash);
  ctx.globalAlpha = clamp(fade, 0, 1);

  // 1) Feathered deep glacier-indigo contrast bed (guarantees white crystals pop on sunny green meadow!)
  const poolR = rCur * 1.48;
  const bg = ctx.createRadialGradient(0, 0, 1, 0, 0, poolR);
  bg.addColorStop(0, ICEFLOWER_COLS.poolDark);
  bg.addColorStop(0.52, ICEFLOWER_COLS.poolMid);
  bg.addColorStop(0.82, 'rgba(130, 206, 255, 0.24)');
  bg.addColorStop(1, 'rgba(32, 68, 146, 0)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(0, 0, poolR, 0, TAU);
  ctx.fill();

  // 2) Luminous frost-white core mist sheen
  const mg = ctx.createRadialGradient(0, 0, 1, 0, 0, rCur * 1.12);
  mg.addColorStop(0, 'rgba(242, 252, 255, 0.62)');
  mg.addColorStop(0.48, 'rgba(156, 224, 255, 0.38)');
  mg.addColorStop(1, 'rgba(116, 186, 255, 0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(0, 0, rCur * 1.12, 0, TAU);
  ctx.fill();

  // 3) Etched Snow-Flower Lotus Mandala (matching maxres.jpg center floor!)
  const petals = grade >= 5 ? 8 : 6;
  ctx.save();
  ctx.rotate(rot);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.86)';
  ctx.fillStyle = 'rgba(198, 240, 255, 0.22)';
  ctx.lineWidth = Math.max(1.0, 1.4 * unit);

  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * TAU;
    ctx.save();
    ctx.rotate(a);
    // Pointed floral lotus petal outline
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(rCur * 0.28, -rCur * 0.34, rCur * 0.88, 0);
    ctx.quadraticCurveTo(rCur * 0.28, rCur * 0.34, 0, 0);
    ctx.fill();
    ctx.stroke();

    // Inner delicate snowflake vein
    ctx.beginPath();
    ctx.moveTo(rCur * 0.14, 0);
    ctx.lineTo(rCur * 0.72, 0);
    ctx.stroke();
    ctx.restore();
  }

  // Delicate outer frost ring + lacy snowflake dots
  ctx.strokeStyle = 'rgba(182, 234, 255, 0.72)';
  ctx.lineWidth = 1.6 * unit;
  ctx.beginPath();
  ctx.arc(0, 0, rCur * 0.96, 0, TAU);
  ctx.stroke();

  if (grade >= 2) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 1.0 * unit;
    ctx.setLineDash([4 * unit, 5 * unit]);
    ctx.beginPath();
    ctx.arc(0, 0, rCur * 1.15, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();
  ctx.restore();
}

// Aerial Floating Diamond Ice-Crystal Seed condensing overhead & plunging (sb_1 frames 1-3!)
function drawAerialCrystalSeed(ctx, x, groundY, hoverY, uCharge, uDrop, grade, unit) {
  if (uCharge <= 0 || uDrop >= 1) return;
  const pop = easeOutCubic(clamp(uCharge / 0.32, 0, 1));
  const curY = uDrop > 0 ? lerp(hoverY, groundY - 12 * unit, Math.pow(uDrop, 1.8)) : hoverY + Math.sin(uCharge * 10) * 3.5 * unit;
  const hHalf = (16 + (grade - 3) * 4.5) * unit * pop;
  const wHalf = hHalf * 0.48;
  const alpha = uDrop > 0.85 ? 1 - (uDrop - 0.85) / 0.15 : 1;

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);

  // Rising swirling luminous petals condensing into the crystal seed (sb_1 frame 1!)
  if (uDrop <= 0.15) {
    const swirlA = (1 - uDrop / 0.15) * clamp(1 - uCharge * 0.55, 0.25, 1);
    for (let i = 0; i < 6; i++) {
      const prog = clamp((uCharge * 1.4 + i * 0.14) % 1, 0, 1);
      const ang = prog * TAU * 1.3 + i * 1.1;
      const rad = lerp(42, 4, easeInOutQuad(prog)) * unit;
      const py = lerp(groundY - 6 * unit, curY, easeInOutQuad(prog));
      const px = x + Math.cos(ang) * rad;
      drawIceFlowerPetal(ctx, px, py, 3.8 * unit, 5.4 * unit, ang, swirlA * Math.sin(prog * PI), unit);
    }
  }

  // Soft celestial blue-white crystal halo
  const hg = ctx.createRadialGradient(x, curY, 1, x, curY, hHalf * 2.2);
  hg.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
  hg.addColorStop(0.38, 'rgba(134, 218, 255, 0.62)');
  hg.addColorStop(1, 'rgba(72, 136, 255, 0)');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(x, curY, hHalf * 2.2, 0, TAU);
  ctx.fill();

  // Plunge light streak when diving downward
  if (uDrop > 0.05) {
    const streakLen = lerp(10, 78, uDrop) * unit;
    const sg = ctx.createLinearGradient(x, curY - streakLen, x, curY);
    sg.addColorStop(0, 'rgba(164, 232, 255, 0)');
    sg.addColorStop(0.6, 'rgba(182, 238, 255, 0.72)');
    sg.addColorStop(1, 'rgba(255, 255, 255, 0.96)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(x - wHalf * 0.65, curY);
    ctx.lineTo(x, curY - streakLen);
    ctx.lineTo(x + wHalf * 0.65, curY);
    ctx.closePath();
    ctx.fill();
  }

  // Faceted vertical diamond crystal (4-quadrant prism shading!)
  // Top-left facet
  ctx.fillStyle = '#a8e0ff';
  ctx.beginPath(); ctx.moveTo(x, curY - hHalf); ctx.lineTo(x - wHalf, curY); ctx.lineTo(x, curY); ctx.closePath(); ctx.fill();
  // Top-right lit facet
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(x, curY - hHalf); ctx.lineTo(x + wHalf, curY); ctx.lineTo(x, curY); ctx.closePath(); ctx.fill();
  // Bottom-left shadow facet
  ctx.fillStyle = '#4c88e0';
  ctx.beginPath(); ctx.moveTo(x, curY + hHalf); ctx.lineTo(x - wHalf, curY); ctx.lineTo(x, curY); ctx.closePath(); ctx.fill();
  // Bottom-right mid facet
  ctx.fillStyle = '#ccf0ff';
  ctx.beginPath(); ctx.moveTo(x, curY + hHalf); ctx.lineTo(x + wHalf, curY); ctx.lineTo(x, curY); ctx.closePath(); ctx.fill();

  // Crisp deep rim + central specular star
  ctx.strokeStyle = 'rgba(24, 58, 124, 0.8)';
  ctx.lineWidth = 1.2 * unit;
  ctx.beginPath();
  ctx.moveTo(x, curY - hHalf); ctx.lineTo(x + wHalf, curY); ctx.lineTo(x, curY + hHalf); ctx.lineTo(x - wHalf, curY);
  ctx.closePath();
  ctx.stroke();

  drawDiamondStar(ctx, x, curY, hHalf * 1.45, hHalf * 0.85, uCharge * 1.8, ICEFLOWER_COLS, alpha * 0.95, 2);
  ctx.restore();
}

// Smooth Luminous Prismatic Frost Bloom & Shimmer Ring on Bloom Impact (NO spiky radial needle rays!)
function drawPrismaticImpactBurst(ctx, x, y, uImpact, scale, grade, unit) {
  if (uImpact <= 0 || uImpact >= 1) return;
  const expand = easeOutQuint(uImpact);
  const fade = 1 - Math.pow(uImpact, 1.25);
  const maxR = (50 + grade * 10) * scale * unit;

  ctx.save();
  ctx.translate(x, y);
  ctx.globalCompositeOperation = 'lighter';

  // 1) Central soft iridescent icy-white radial bloom
  const bloomR = Math.max(3, maxR * 0.84 * expand);
  const fg = ctx.createRadialGradient(0, 0, 1, 0, 0, bloomR);
  fg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  fg.addColorStop(0.32, 'rgba(176, 242, 255, 0.70)');
  fg.addColorStop(0.66, grade >= 3 ? 'rgba(202, 186, 255, 0.34)' : 'rgba(130, 184, 255, 0.30)');
  fg.addColorStop(1, 'rgba(92, 136, 240, 0)');
  ctx.globalAlpha = fade;
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.arc(0, 0, bloomR, 0, TAU);
  ctx.fill();

  // 2) Soft feathered radial frost-mist halo (NO crisp geometric vector stroke circles!)
  const mistR = lerp(16, maxR * 1.04, expand);
  const mg0 = ctx.createRadialGradient(0, 0, mistR * 0.45, 0, 0, mistR);
  mg0.addColorStop(0, 'rgba(190, 238, 255, 0)');
  mg0.addColorStop(0.65, grade >= 3 ? 'rgba(202, 196, 255, 0.28)' : 'rgba(164, 232, 255, 0.24)');
  mg0.addColorStop(0.86, 'rgba(255, 255, 255, 0.16)');
  mg0.addColorStop(1, 'rgba(140, 210, 255, 0)');
  ctx.globalAlpha = fade * 0.85;
  ctx.fillStyle = mg0;
  ctx.beginPath();
  ctx.arc(0, 0, mistR, 0, TAU);
  ctx.fill();

  // 3) Soft circular shimmering bokeh stardust droplets expanding outward (zero needles/thorns!)
  const moteCount = 8 + grade * 2;
  for (let i = 0; i < moteCount; i++) {
    const a = (i / moteCount) * TAU + uImpact * 0.45;
    const dist = maxR * (0.42 + (i % 3) * 0.20) * lerp(0.35, 1.05, expand);
    const mx = Math.cos(a) * dist;
    const my = Math.sin(a) * dist * 0.72;
    const mr = (2.6 + (i % 2) * 1.6) * unit * (1 - uImpact * 0.45);
    const col = (grade >= 3 && i % 3 === 0)
      ? (i % 6 === 0 ? ICEFLOWER_COLS.prismGold : ICEFLOWER_COLS.prismLavender)
      : ICEFLOWER_COLS.aqua;
    const mg = ctx.createRadialGradient(mx, my, 0.2, mx, my, mr * 2.4);
    mg.addColorStop(0, '#ffffff');
    mg.addColorStop(0.45, col);
    mg.addColorStop(1, 'rgba(140, 210, 255, 0)');
    ctx.globalAlpha = fade * 0.85;
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(mx, my, mr * 2.4, 0, TAU);
    ctx.fill();
  }

  ctx.restore();
}

// Signature Blooming 3D Ice-Flower Lotus Crown (maxres_zoom.png HERO!)
// Sculpted fused multi-crystal petal bouquets + incandescent glowing frost-mist root cradle!
function drawIceFlowerLotusLayer(ctx, cx, groundY, petals, bAge, holdDur, shatterDur, unit, layer, baseRx) {
  if (bAge < 0 || !petals || !petals.length) return;
  const isShatter = bAge >= holdDur;
  const shU = isShatter ? clamp((bAge - holdDur) / Math.max(0.14, shatterDur * 0.45), 0, 1) : 0;
  if (isShatter && shU >= 1) return;

  const overallPop = easeOutQuint(clamp(bAge / 0.18, 0, 1));
  const overallFade = isShatter ? (1 - shU) : 1;

  for (let i = 0; i < petals.length; i++) {
    const p = petals[i];
    if (p.layer !== layer) continue;
    const localT = bAge - p.delay;
    if (localT <= 0) continue;

    // Snappy crystal bloom pop-in with slight elastic unfurl
    const pop = easeOutQuint(clamp(localT / 0.16, 0, 1));
    const shrink = isShatter ? 1 - easeInOutQuad(shU) : 1;
    const scaleL = pop * shrink;
    if (scaleL <= 0.04) continue;

    const alpha = isShatter ? (1 - shU) * 0.96 : clamp(pop * 1.2, 0, 1);
    const bx = cx + Math.cos(p.ang) * p.rx;
    const by = groundY + Math.sin(p.ang) * p.ry;
    const curLen = p.len * scaleL;
    const splayDyn = p.splay * lerp(0.62, 1.05, pop);
    const dirAng = p.ang + (p.yawOff || 0);
    const tipX = bx + Math.cos(dirAng) * curLen * splayDyn;
    const tipY = by + Math.sin(dirAng) * curLen * splayDyn * 0.34 - curLen * p.upFactor;

    drawFacetedIceSpike(ctx, bx, by, tipX, tipY, p.w * scaleL, alpha, unit, p.tooth, p.seedHash || (i * 1.37));

    // Delicate incandescent star glint on tallest crystal tips (maxres_zoom.png!)
    if (!isShatter && pop > 0.85 && p.sparkTip) {
      const tw = 0.55 + 0.45 * Math.sin(bAge * 16 + p.ang * 5);
      drawDiamondStar(ctx, tipX, tipY, 5.5 * unit * tw, 3.0 * unit * tw, bAge * 1.2 + p.ang, ICEFLOWER_COLS, alpha * 0.92, 2);
    }
  }

  // Continuous 360-degree Incandescent Frost-Mist Base Collar (fuses ALL crystal roots seamlessly into one glowing lotus!)
  if (baseRx > 10 && overallFade > 0.02) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const rx = baseRx * lerp(0.72, 1.02, overallPop);
    const ry = rx * 0.42;
    const isFront = layer === 'front';
    const nPuffs = isFront ? 11 : 9;
    for (let k = 0; k < nPuffs; k++) {
      const a = isFront
        ? lerp(0.06, PI - 0.06, k / (nPuffs - 1))
        : lerp(-PI + 0.12, -0.12, k / (nPuffs - 1));
      const px = cx + Math.cos(a) * rx * 0.90;
      const py = groundY + Math.sin(a) * ry * 0.92 - 2 * unit;
      const centerBoost = isFront ? (1 - Math.abs(k / (nPuffs - 1) - 0.5) * 1.4) : 0.4;
      const mr = (baseRx * 0.22 + centerBoost * baseRx * 0.14) * overallPop;
      ctx.globalAlpha = clamp(overallFade * (isFront ? 0.15 + centerBoost * 0.13 : 0.11), 0, 1);
      const mg = ctx.createRadialGradient(px, py, 1, px, py, mr);
      mg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      mg.addColorStop(0.45, 'rgba(184, 232, 255, 0.58)');
      mg.addColorStop(1, 'rgba(116, 178, 255, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(px, py, mr, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
}

// Orbiting C/S-Curved Stardust Filigree Swirls (SIGNATURE detail from maxres.jpg!)
function drawFiligreeSparkleSwirls(ctx, cx, cy, swirls, bAge, totalBloomDur, unit) {
  if (bAge <= 0 || !swirls || !swirls.length) return;
  for (let i = 0; i < swirls.length; i++) {
    const sw = swirls[i];
    const t = bAge - sw.delay;
    if (t <= 0 || t >= sw.life) continue;
    const u = t / sw.life;
    const drawProg = easeOutCubic(clamp(u / 0.48, 0, 1));
    const fade = u < 0.58 ? clamp(u / 0.16, 0, 1) : 1 - easeInOutQuad((u - 0.58) / 0.42);
    if (fade <= 0.01) continue;

    const anchorX = cx + sw.ox + Math.cos(sw.driftAng) * u * 14 * unit;
    const anchorY = cy + sw.oy - u * 16 * unit;
    const dots = 16;
    const maxK = Math.max(2, Math.floor(dots * drawProg));

    // Whisper-thin curved frost-dust ribbon spine
    const ribPts = [];
    for (let k = 0; k <= maxK; k++) {
      const f = k / dots;
      const a = sw.startAng + sw.dir * f * sw.sweep;
      const rr = sw.rad * (0.42 + 0.66 * f);
      const px = anchorX + Math.cos(a) * rr;
      const py = anchorY + Math.sin(a) * rr * 0.88;
      ribPts.push({ x: px, y: py, w: Math.sin(f * PI) * 2.8 * unit });
    }
    fillTaperedRibbon(ctx, ribPts, ICEFLOWER_COLS.mid, fade * 0.42, 0);
    fillTaperedRibbon(ctx, ribPts.map((p) => ({ x: p.x, y: p.y, w: p.w * 0.55 })), ICEFLOWER_COLS.core, fade * 0.62, 0);

    // Delicate dotted stardust trail + crisp 4-point cross sparkles (exact maxres.jpg look!)
    ctx.save();
    for (let k = 0; k <= maxK; k++) {
      const p = ribPts[k];
      const f = k / dots;
      const tw = 0.55 + 0.45 * Math.sin(t * 22 + k * 1.7 + i * 3);
      const jitterX = Math.sin(k * 7.3 + i) * 3.0 * unit;
      const jitterY = Math.cos(k * 5.9 + i) * 3.0 * unit;
      const px = p.x + jitterX;
      const py = p.y + jitterY;
      const dotR = (1.15 + (k % 3 === 0 ? 1.25 : 0.55)) * unit * Math.sin(clamp(f, 0.08, 0.96) * PI);
      ctx.globalAlpha = clamp(fade * tw * 0.98, 0, 1);
      ctx.fillStyle = ICEFLOWER_COLS.deep;
      ctx.beginPath(); ctx.arc(px, py, dotR * 1.45, 0, TAU); ctx.fill();
      ctx.fillStyle = k % 2 === 0 ? ICEFLOWER_COLS.core : ICEFLOWER_COLS.aqua;
      ctx.beginPath(); ctx.arc(px, py, dotR, 0, TAU); ctx.fill();

      if (k === maxK || (k > 2 && k % 5 === 0)) {
        drawDiamondStar(ctx, px, py, (4.4 + (k === maxK ? 2.2 : 0)) * unit, 2.7 * unit, t * 2 + k, ICEFLOWER_COLS, fade * tw * 0.98, 2);
      }
    }
    ctx.restore();
  }
}

// ===========================================================================
// 2. LIGHTNING (연쇄번개) HIGH-DEFINITION RECURSIVE PLASMA + SKY ARCANE GATE ENGINE
//    - Overhead sky origin (y - 165 * u) framed cleanly over enemies:
//      * C/B: Crisp Sky-Crack Electric Star Flash + radial micro-fracture veins (ZERO UFO oval / cartoon cloud!)
//      * A~EX: Floating Luminous Sky Octagram Arcane Gate (drawArcaneMagicCircle noPool=true) + rim crackle arcs!
//    - High-Definition depth-5 recursive fractal lightning (32 organic micro-kinks — NEVER stiff cardboard zig-zags!)
//    - Ultra-fine 0.7~1.5px crackling micro-filaments + recursive branch-on-branch needle forks!
// ===========================================================================

const BOLT_COLS_BLUE = {
  core: '#ffffff',
  hi: '#ccf8ff',
  mid: '#3ab4ff',
  violet: '#5458ff',
  cobalt: 'rgba(20, 44, 168, 0.56)',
  deep: '#122278',
  glow0: 'rgba(255, 255, 255, 0.99)',
  glow1: 'rgba(116, 226, 255, 0.78)',
  glow2: 'rgba(64, 96, 255, 0.34)',
};

const BOLT_COLS_EX = {
  core: '#ffffff',
  hi: '#fff4a8',
  mid: '#48b8ff',
  violet: '#5c66ff',
  cobalt: 'rgba(22, 36, 142, 0.58)',
  deep: '#16246e',
  glow0: 'rgba(255, 255, 234, 0.99)',
  glow1: 'rgba(255, 224, 118, 0.80)',
  glow2: 'rgba(68, 128, 255, 0.36)',
};

// High-Definition Multi-Scale Recursive Fractal Lightning Path (organic sharp micro-kinks!)
function buildRecursiveBoltPoints(x0, y0, x1, y1, displace, depth, rand) {
  let pts = [{ x: x0, y: y0 }, { x: x1, y: y1 }];
  let disp = displace;
  for (let d = 0; d < depth; d++) {
    const next = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const raw = (rand() - 0.5) * 2;
      const sharp = Math.sign(raw) * Math.pow(Math.abs(raw), 0.76);
      next.push({ x: mx + nx * sharp * disp, y: my + ny * sharp * disp });
      next.push(b);
    }
    pts = next;
    disp *= 0.53;
  }
  return pts;
}

// High-Definition Plasma Ribbon Renderer (crisp ionized depth + intense additive glow + razor pure-white filament!)
function drawHighVoltageBoltRibbon(ctx, pts, peakW, cols, alpha, taperMode = 'column', seed = 1) {
  if (!pts || pts.length < 2 || alpha <= 0.01) return;
  const n = pts.length;
  const wPts = new Array(n);
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    let env = 1;
    if (taperMode === 'fork') {
      env = Math.pow(1 - u, 1.32);
    } else if (taperMode === 'root') {
      // Converging sky tributary: starts 0.05px razor-thin in transparent upper sky -> thickens into blazing nexus!
      env = Math.pow(u, 1.28);
    } else if (taperMode === 'arc') {
      env = Math.pow(Math.sin(clamp(u, 0.01, 0.99) * PI), 0.72);
    } else {
      // Crisp micro-fluctuations along high-voltage channel (no fat lumpy blobs!)
      const micro = 0.80 + 0.28 * Math.abs(Math.sin(i * 1.9 + seed));
      env = lerp(0.84, 1.12, Math.pow(u, 0.65)) * micro;
    }
    wPts[i] = { x: pts[i].x, y: pts[i].y, w: Math.max(0.08, peakW * env) };
  }

  // Pass 1: Soft deep electric-indigo atmospheric contrast shadow (crisp readability on bright meadow without cartoon borders!)
  fillTaperedRibbon(ctx, wPts.map((p) => ({ x: p.x, y: p.y, w: p.w * 2.5 })), cols.cobalt, alpha * 0.44, 0);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  // Pass 2: Wide electric-violet ionized atmospheric corona
  fillTaperedRibbon(ctx, wPts.map((p) => ({ x: p.x, y: p.y, w: p.w * 4.5 })), cols.violet, alpha * 0.24, 0);
  // Pass 3: Vivid electric-azure plasma sheath
  fillTaperedRibbon(ctx, wPts.map((p) => ({ x: p.x, y: p.y, w: p.w * 2.25 })), cols.mid, alpha * 0.78, 0);
  // Pass 4: Hot cyan/gold inner plasma edge
  fillTaperedRibbon(ctx, wPts.map((p) => ({ x: p.x, y: p.y, w: p.w * 1.38 })), cols.hi, alpha * 0.94, 0);
  ctx.restore();

  // Pass 5: Razor pure incandescent snow-white plasma spine
  fillTaperedRibbon(ctx, wPts.map((p) => ({ x: p.x, y: p.y, w: Math.max(0.65, p.w * 0.70) })), cols.core, alpha * 0.99, 0);
}

// High-Definition Multi-Scale Recursive Lightning with Sub-Forked Branches & Ultra-Thin Micro-Filaments!
function drawHighDefLightning(ctx, x0, y0, x1, y1, coreW, displace, seed, cols, alpha, microCount, forkCount, subForks = true) {
  if (alpha <= 0.01) return;
  const rand = mulberry32(seed);
  const dist = Math.hypot(x1 - x0, y1 - y0);
  // Depth 5 (32 micro-segments!) gives authentic real-lightning fractal sharpness!
  const depth = dist > 110 ? 5 : 4;
  const mainPts = buildRecursiveBoltPoints(x0, y0, x1, y1, displace, depth, rand);
  drawHighVoltageBoltRibbon(ctx, mainPts, coreW, cols, alpha, 'column', seed);

  // Ultra-fine razor micro-filaments (0.7~1.4px) snapping tightly around the primary plasma channel!
  for (let m = 0; m < microCount; m++) {
    const startIdx = clamp(Math.floor(lerp(0, mainPts.length * 0.28, rand())), 0, mainPts.length - 4);
    const endIdx = clamp(Math.floor(lerp(mainPts.length * 0.65, mainPts.length - 1, rand())), startIdx + 2, mainPts.length - 1);
    const pA = mainPts[startIdx];
    const pB = mainPts[endIdx];
    const mPts = buildRecursiveBoltPoints(pA.x, pA.y, pB.x, pB.y, displace * lerp(1.15, 1.65, rand()), 4, rand);
    drawHighVoltageBoltRibbon(ctx, mPts, Math.max(0.85, coreW * lerp(0.24, 0.38, rand())), cols, alpha * 0.84, 'arc', seed + m * 17);
  }

  // Recursive Fork-on-Fork Lightning Branches tapering cleanly to 0.05px needles!
  if (forkCount > 0 && mainPts.length > 6) {
    const baseAng = Math.atan2(y1 - y0, x1 - x0);
    for (let f = 0; f < forkCount; f++) {
      const idx = clamp(Math.floor(lerp(mainPts.length * 0.14, mainPts.length * 0.82, (f + 0.35) / forkCount)), 2, mainPts.length - 3);
      const p0 = mainPts[idx];
      const side = f % 2 === 0 ? 1 : -1;
      const fAng = baseAng + side * lerp(0.36, 0.92, rand());
      const fLen = dist * lerp(0.22, 0.44, rand());
      const fx = p0.x + Math.cos(fAng) * fLen;
      const fy = p0.y + Math.sin(fAng) * fLen;
      const fPts = buildRecursiveBoltPoints(p0.x, p0.y, fx, fy, displace * 0.56, 3, rand);
      const fw = Math.max(0.95, coreW * lerp(0.38, 0.56, rand()));
      drawHighVoltageBoltRibbon(ctx, fPts, fw, cols, alpha * 0.90, 'fork', seed + f * 31);

      // Secondary tiny hairline sub-twig branching off main fork (real fractal electricity!)
      if (subForks && fPts.length > 4 && rand() < 0.72) {
        const pSub = fPts[Math.floor(fPts.length * 0.48)];
        const sAng = fAng + (rand() > 0.5 ? 1 : -1) * lerp(0.35, 0.75, rand());
        const sLen = fLen * lerp(0.42, 0.65, rand());
        const sPts = buildRecursiveBoltPoints(pSub.x, pSub.y, pSub.x + Math.cos(sAng) * sLen, pSub.y + Math.sin(sAng) * sLen, displace * 0.28, 2, rand);
        drawHighVoltageBoltRibbon(ctx, sPts, Math.max(0.65, fw * 0.52), cols, alpha * 0.78, 'fork', seed + f * 73);
      }
    }
  }
}

// User Pick #5: Pure Crackling Ball-Lightning Plasma Orb (Ref: LoL Kennen / Xerath / MapleStory Lightning Orb)
// Compact, high-density glowing electric sphere with tight orbiting spherical plasma arcs — ZERO messy upper twigs/UFO caps!
function drawSkyThunderGate(ctx, x, skyY, radius, t, dur, grade, unit, cols, seed) {
  if (t < 0 || t > dur) return;
  const uLife = clamp(t / dur, 0, 1);
  const open = easeOutCubic(clamp(uLife / 0.11, 0, 1));
  const fade = uLife < 0.64 ? 1 : 1 - easeInOutQuad((uLife - 0.64) / 0.36);
  const a = open * fade;
  if (a <= 0.01) return;

  const flick = Math.floor(t * 18);
  const rand = mulberry32(seed + flick * 37);
  const r = (9.0 + grade * 2.1) * unit * open * (0.92 + 0.12 * Math.sin(t * 36));

  ctx.save();
  // 1) Subtle deep electric-cobalt depth halo (keeps white plasma orb razor crisp on sunny bright meadow!)
  const bg = ctx.createRadialGradient(x, skyY, r * 0.25, x, skyY, r * 2.7);
  bg.addColorStop(0, 'rgba(20, 46, 168, 0.62)');
  bg.addColorStop(0.58, 'rgba(34, 82, 215, 0.24)');
  bg.addColorStop(1, 'rgba(20, 46, 168, 0)');
  ctx.globalAlpha = a;
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(x, skyY, r * 2.7, 0, TAU); ctx.fill();

  // 2) Intense additive ('lighter') Ball-Lightning Plasma Corona
  ctx.globalCompositeOperation = 'lighter';
  const og = ctx.createRadialGradient(x, skyY, 0.8, x, skyY, r * 3.1);
  og.addColorStop(0, cols.glow0);
  og.addColorStop(0.32, cols.glow1);
  og.addColorStop(0.68, cols.glow2);
  og.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.globalAlpha = a * 0.98;
  ctx.fillStyle = og;
  ctx.beginPath(); ctx.arc(x, skyY, r * 3.1, 0, TAU); ctx.fill();

  // 3) Pure incandescent snow-white plasma sphere core + crisp glowing inner Fresnel rim
  ctx.fillStyle = cols.core;
  ctx.beginPath(); ctx.arc(x, skyY, r * 0.86, 0, TAU); ctx.fill();
  ctx.strokeStyle = cols.hi;
  ctx.lineWidth = Math.max(1.2, 1.8 * unit);
  ctx.beginPath(); ctx.arc(x, skyY, r * 0.98, 0, TAU); ctx.stroke();
  ctx.restore();

  // 4) Tight crackling spherical electric arcs hugging & orbiting the Ball-Lightning Orb (1 ~ 5 rings by grade!)
  const orbitN = [1, 2, 2, 3, 4, 5][grade] || 2;
  for (let i = 0; i < orbitN; i++) {
    const a0 = t * (10 + i * 2.8) * (i % 2 === 0 ? 1 : -1) + i * 1.85;
    const span = lerp(1.9, 2.8, (i % 2) * 0.5 + rand() * 0.35);
    const rr = r * (1.16 + i * 0.22);
    const tiltY = i % 2 === 0 ? 0.96 : 0.72;
    const segs = 8;
    const pts = [];
    for (let k = 0; k <= segs; k++) {
      const ang = a0 + (k / segs) * span;
      const jr = rr * (0.86 + 0.28 * rand());
      pts.push({ x: x + Math.cos(ang) * jr, y: skyY + Math.sin(ang) * jr * tiltY });
    }
    drawHighVoltageBoltRibbon(ctx, pts, (1.15 + grade * 0.16) * unit, cols, a * 0.95, 'arc', seed + i * 53);
  }
}

// Unified High-Definition Sky Strike + Crisp Plasma Ground Splash Crown!
function drawUnifiedThunderStrike(ctx, topX, topY, x, y, scale, uLife, seed, unit, cols, grand, grade) {
  if (uLife < 0 || uLife > 1) return;
  const fade = uLife < 0.22 ? 1 : 1 - Math.pow((uLife - 0.22) / 0.78, 1.32);
  if (fade <= 0.01) return;

  // 18fps crisp stepped electric crackle!
  const flick = Math.floor(uLife * 18);
  const rand = mulberry32(seed + flick * 43);
  const s = scale * unit;

  // 1) Commanding High-Definition Recursive Fractal Thunderbolt (depth 5, crisp micro-filaments + branch-on-branch forks!)
  const boltW = (grand ? 5.6 : 3.4 + grade * 0.24) * s * lerp(1.15, 0.30, Math.pow(uLife, 0.75));
  const disp = (grand ? 18 : 12) * s;
  const micros = grand ? 3 : grade >= 1 ? 2 : 1;
  const forks = grand ? (grade === 5 ? 6 : 5) : grade >= 1 ? 3 : 2;
  drawHighDefLightning(ctx, topX, topY, x, y, boltW, disp, seed + flick * 29, cols, fade, micros, forks, true);

  // Grand SS/EX: Smooth Tapered Thunder-God Plasma Column Core (ZERO flat rectangle seam!) + companion bolt from exact orb center!
  if (grand) {
    if (grade >= 4 && uLife < 0.58) {
      const colFade = 1 - uLife / 0.58;
      const cw = (grade === 5 ? 20 : 14) * s * lerp(1.12, 0.32, uLife / 0.58);
      const beamPts = [
        { x: topX, y: topY, w: cw * 0.15 },
        { x: lerp(topX, x, 0.18), y: lerp(topY, y, 0.18), w: cw * 0.95 },
        { x: lerp(topX, x, 0.65), y: lerp(topY, y, 0.65), w: cw * 1.12 },
        { x: x, y: y + 4 * unit, w: cw * 1.35 },
      ];
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      fillTaperedRibbon(ctx, beamPts.map((p) => ({ x: p.x, y: p.y, w: p.w * 2.1 })), cols.mid, colFade * 0.34, 0);
      fillTaperedRibbon(ctx, beamPts, cols.hi, colFade * 0.48, 0);
      fillTaperedRibbon(ctx, beamPts.map((p) => ({ x: p.x, y: p.y, w: p.w * 0.48 })), cols.core, colFade * 0.68, 0);
      ctx.restore();
    }
    // Companion bolt starts at EXACT orb center (topX, topY) — never disconnected beside the orb!
    drawHighDefLightning(ctx, topX, topY, x - 5 * s, y, boltW * 0.50, disp * 1.32, seed + flick * 59 + 11, cols, fade * 0.88, 1, 2, false);
  }

  // 2) Explosive Additive Ground Plasma Flash + Razor Jagged Upward Electric Splash Crown (sp22.png bottom!)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const flashR = (grand ? 64 : 40) * s * lerp(0.55, 1.16, easeOutQuint(clamp(uLife * 3.2, 0, 1)));
  const fg = ctx.createRadialGradient(x, y, 1, x, y, flashR);
  fg.addColorStop(0, cols.glow0);
  fg.addColorStop(0.28, cols.glow1);
  fg.addColorStop(0.66, cols.glow2);
  fg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = fade * 0.96;
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.ellipse(x, y, flashR * 1.28, flashR * 0.56, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  // Sharp fractal electric splash tongues leaping UP & OUT from impact!
  const tongues = grand ? 9 : 6;
  const spread = easeOutQuint(clamp(uLife / 0.36, 0, 1));
  for (let w = 0; w < tongues; w++) {
    const f = (w / Math.max(1, tongues - 1)) * 2 - 1;
    const reachX = (grand ? 58 : 38) * s * Math.abs(f) * (0.45 + 0.55 * spread);
    const reachY = (grand ? 46 : 30) * s * (1.16 - Math.abs(f) * 0.56) * (0.42 + 0.58 * spread);
    const ex = x + Math.sign(f || 1) * reachX;
    const ey = y - reachY;
    const tPts = buildRecursiveBoltPoints(x + f * 5 * s, y + 2 * unit, ex, ey, 6.2 * s, 3, rand);
    drawHighVoltageBoltRibbon(ctx, tPts, (grand ? 3.8 : 2.6) * s * (1 - uLife * 0.52), cols, fade * 0.96, 'fork', seed + w);
  }

  // Smooth optical plasma impact bloom on initial snap (NO pointy cross polygon!)
  if (uLife < 0.32) {
    const fU = uLife / 0.32;
    const rMain = lerp(22, (grand ? 72 : 44) * s, easeOutCubic(fU));
    drawSoftOpticalBloom(ctx, x, y - 4 * unit, rMain, cols, (1 - fU) * 0.96);
  }
}

// #21 Subtle Airy Ozone Puff Helper (soft ionized storm puffs, never muddy!)
function createLightPuffHelper(size = 240) {
  let cv = null;
  let octx = null;
  function ensure() {
    if (octx || typeof document === 'undefined') return octx;
    cv = document.createElement('canvas');
    cv.width = size; cv.height = size;
    octx = cv.getContext('2d');
    return octx;
  }
  return function drawPuffs(mainCtx, cx, cy, puffs, cols) {
    const c2 = ensure();
    if (!c2 || !puffs || !puffs.length) return;
    const half = size * 0.5;
    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      if (p.alpha <= 0.01 || p.r < 1.5) continue;
      c2.clearRect(0, 0, size, size);
      const r = Math.min(half * 0.68, p.r);
      const px = half, py = half;
      const perpX = -p.inY, perpY = p.inX;

      function cloudPath(ox, oy, rad) {
        c2.beginPath();
        c2.arc(ox, oy, rad * 0.88, 0, TAU);
        c2.arc(ox + perpX * rad * 0.40, oy + perpY * rad * 0.40, rad * 0.58, 0, TAU);
        c2.arc(ox - perpX * rad * 0.34, oy - perpY * rad * 0.34, rad * 0.52, 0, TAU);
        c2.fill();
      }

      c2.save();
      c2.globalCompositeOperation = 'source-over';
      c2.fillStyle = '#334672';
      cloudPath(px, py, r);
      c2.globalCompositeOperation = 'source-atop';
      c2.fillStyle = '#8cb4ea';
      cloudPath(px - p.inX * r * 0.20, py - p.inY * r * 0.20 - r * 0.18, r * 0.86);
      c2.fillStyle = cols.hi;
      cloudPath(px + p.inX * r * 0.48, py + p.inY * r * 0.48, r * 0.78);
      c2.fillStyle = '#e6f5ff';
      cloudPath(px - p.inX * r * 0.14, py - p.inY * r * 0.14 - r * 0.12, r * 0.68);

      if (p.erode > 0.02) {
        c2.globalCompositeOperation = 'destination-out';
        c2.fillStyle = '#000';
        c2.beginPath();
        c2.arc(px + p.inX * r * lerp(0.55, 0.2, p.erode), py + p.inY * r * lerp(0.55, 0.2, p.erode), r * lerp(0.18, 1.18, p.erode), 0, TAU);
        c2.fill();
      }
      c2.restore();

      mainCtx.save();
      mainCtx.globalAlpha = clamp(p.alpha * 0.78, 0, 1);
      mainCtx.drawImage(cv, cx + p.dx - half, cy + p.dy - half);
      mainCtx.restore();
    }
  };
}

const drawLightningPuffs = createLightPuffHelper(240);

// ===========================================================================
// 3. BLACKHOLE (블랙홀) BESPOKE RENDERERS
//    Ref: ParticleFX Studio — Black Hole Vortex (10-Layer Recipe:
//    Lensing Halo -> Lensing Ring -> Arm Dust -> Arm Ribbons -> Infalling Motes
//    -> Rock Debris -> Hot Inner Disc -> Collapsing Rings -> Rim Glow -> Event Horizon)
// ===========================================================================

const VOID_COLS = {
  core: '#ffffff',
  hotPink: '#ffb8ff',
  hi: '#f278ff',
  mid: '#9b34f5',
  indigo: '#5524cc',
  deep: '#24094d',
  rockLight: '#8a7ca8',
  rockMid: '#564774',
  rockDark: '#261a3d',
  glow0: 'rgba(255, 246, 255, 0.98)',
  glow1: 'rgba(246, 122, 255, 0.72)',
  glow2: 'rgba(138, 44, 240, 0.34)',
};

const VOID_COLS_EX = {
  core: '#ffffff',
  hotPink: '#ffd2ff',
  hi: '#ff82ff',
  mid: '#a83cf8',
  indigo: '#4a42ff',
  deep: '#1c0544',
  rockLight: '#9c8ac0',
  rockMid: '#624f88',
  rockDark: '#22143d',
  glow0: 'rgba(255, 250, 255, 0.99)',
  glow1: 'rgba(255, 134, 255, 0.78)',
  glow2: 'rgba(148, 52, 252, 0.38)',
};

// Faceted Tumbling Rock Boulder (ParticleFX Layer 6: Rock Debris)
function drawTumblingRock(ctx, x, y, r, rot, alpha, cols) {
  if (alpha <= 0.02 || r < 1.0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = clamp(alpha, 0, 1);

  // Irregular 6-sided asteroid chunk
  ctx.beginPath();
  ctx.moveTo(-r * 0.95, -r * 0.25);
  ctx.lineTo(-r * 0.35, -r * 0.92);
  ctx.lineTo(r * 0.65, -r * 0.72);
  ctx.lineTo(r * 1.0, r * 0.15);
  ctx.lineTo(r * 0.32, r * 0.88);
  ctx.lineTo(-r * 0.68, r * 0.68);
  ctx.closePath();
  ctx.fillStyle = cols.rockDark;
  ctx.fill();

  // Lit side facet facing the glowing magenta vortex
  ctx.beginPath();
  ctx.moveTo(-r * 0.72, -r * 0.18);
  ctx.lineTo(-r * 0.28, -r * 0.74);
  ctx.lineTo(r * 0.52, -r * 0.56);
  ctx.lineTo(r * 0.76, r * 0.12);
  ctx.lineTo(r * 0.1, r * 0.42);
  ctx.closePath();
  ctx.fillStyle = cols.rockMid;
  ctx.fill();

  // Highlight rim edge
  ctx.beginPath();
  ctx.moveTo(-r * 0.24, -r * 0.66);
  ctx.lineTo(r * 0.48, -r * 0.48);
  ctx.lineTo(r * 0.22, -r * 0.05);
  ctx.closePath();
  ctx.fillStyle = cols.rockLight;
  ctx.fill();

  ctx.strokeStyle = cols.rockDark;
  ctx.lineWidth = Math.max(0.8, r * 0.18);
  ctx.stroke();
  ctx.restore();
}

// Authentic 10-Layer ParticleFX Studio Circular Spiral Black Hole Vortex!
function drawParticleFxBlackHole(ctx, x, y, coreR, ev, pU, open, crunch, unit, cols) {
  if (coreR < 1.5) return;
  const g = ev.g;
  const t = ev.age;
  const arms = g === 0 ? 2 : g <= 3 ? 3 : g === 4 ? 4 : 5;
  const outerR = coreR * (3.15 + g * 0.22) * crunch;

  // LAYER 0: Feathered dark-violet contrast bed so luminous purple/magenta pops on sunny meadow!
  ctx.save();
  const darkG = ctx.createRadialGradient(x, y, coreR * 0.5, x, y, outerR * 1.18);
  darkG.addColorStop(0, 'rgba(12, 4, 28, 0.78)');
  darkG.addColorStop(0.58, 'rgba(20, 7, 46, 0.54)');
  darkG.addColorStop(1, 'rgba(20, 7, 46, 0)');
  ctx.globalAlpha = open;
  ctx.fillStyle = darkG;
  ctx.beginPath();
  ctx.arc(x, y, outerR * 1.18, 0, TAU);
  ctx.fill();
  ctx.restore();

  // LAYER 1: Lensing Halo (pulsing outer deep violet-magenta glow)
  const pulse = 0.92 + 0.1 * Math.sin(t * 11);
  ctx.save();
  const haloR = outerR * 1.12 * pulse;
  const hg = ctx.createRadialGradient(x, y, coreR * 0.85, x, y, haloR);
  hg.addColorStop(0, 'rgba(255, 165, 255, 0.72)');
  hg.addColorStop(0.32, 'rgba(176, 60, 252, 0.52)');
  hg.addColorStop(0.68, 'rgba(92, 32, 208, 0.28)');
  hg.addColorStop(1, 'rgba(42, 12, 110, 0)');
  ctx.globalAlpha = open;
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(x, y, haloR, 0, TAU);
  ctx.fill();
  ctx.restore();

  // LAYER 2: Lensing Ring (thin outer gravitational ring, chromatic split on EX!)
  if (g >= 2) {
    const lr = coreR * (1.92 + g * 0.08) * crunch;
    ctx.save();
    ctx.globalAlpha = open * 0.62;
    ctx.strokeStyle = cols.indigo;
    ctx.lineWidth = 3.2 * unit;
    ctx.beginPath(); ctx.arc(x, y, lr, 0, TAU); ctx.stroke();
    ctx.strokeStyle = cols.hi;
    ctx.lineWidth = 1.3 * unit;
    ctx.stroke();
    if (g === 5) {
      // Subtle chromatic aberration ring (#ParticleFX post-filter!)
      ctx.globalAlpha = open * 0.42;
      ctx.strokeStyle = '#60d4ff';
      ctx.lineWidth = 1.2 * unit;
      ctx.beginPath(); ctx.arc(x - 1.8 * unit, y, lr * 1.04, 0, TAU); ctx.stroke();
      ctx.strokeStyle = '#ff66d9';
      ctx.beginPath(); ctx.arc(x + 1.8 * unit, y, lr * 1.04, 0, TAU); ctx.stroke();
    }
    ctx.restore();
  }

  // LAYER 3: Arm Dust (soft glowing purple-to-light-magenta clouds swirling along N spiral arms!)
  const spin = t * (4.8 + g * 0.45);
  ctx.save();
  for (let aIdx = 0; aIdx < arms; aIdx++) {
    const baseA = (aIdx / arms) * TAU + spin;
    for (let s = 0; s < 5; s++) {
      const u = s / 4; // 0 = outer arm, 1 = near core
      const r = lerp(outerR * 0.88, coreR * 1.18, u);
      const ang = baseA + u * 2.05;
      const dx = x + Math.cos(ang) * r;
      const dy = y + Math.sin(ang) * r;
      const puffR = lerp(coreR * 0.82, coreR * 0.42, u) * (0.9 + 0.15 * Math.sin(t * 7 + s));
      const dg = ctx.createRadialGradient(dx, dy, 1, dx, dy, puffR);
      dg.addColorStop(0, u > 0.5 ? 'rgba(255, 160, 255, 0.48)' : 'rgba(162, 62, 248, 0.42)');
      dg.addColorStop(1, 'rgba(72, 20, 148, 0)');
      ctx.globalAlpha = open * (0.65 + 0.3 * u);
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.arc(dx, dy, puffR, 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();

  // LAYER 4: Arm Ribbons (signature ParticleFX sweeping curved luminous spiral ribbon trails!)
  for (let aIdx = 0; aIdx < arms; aIdx++) {
    const subStrands = g >= 3 ? 2 : 1;
    for (let sub = 0; sub < subStrands; sub++) {
      const baseA = (aIdx / arms) * TAU + spin + sub * 0.34;
      const segs = 20;
      const deepPts = [];
      const midPts = [];
      const hiPts = [];
      const corePts = [];
      const peakW = (7.2 + g * 0.7 - sub * 2.2) * unit * crunch;
      for (let i = 0; i <= segs; i++) {
        const u = i / segs; // 0 = outer feathered tip, 1 = sucked into rim
        const r = lerp(outerR * (1.02 - sub * 0.1), coreR * 1.04, Math.pow(u, 0.86));
        const ang = baseA + u * (2.65 + sub * 0.35);
        const px = x + Math.cos(ang) * r;
        const py = y + Math.sin(ang) * r;
        const env = Math.pow(Math.sin(u * PI), 0.65) * (0.45 + 0.55 * u);
        const w = peakW * env;
        deepPts.push({ x: px, y: py, w: w * 1.38 });
        midPts.push({ x: px, y: py, w });
        hiPts.push({ x: px, y: py, w: w * 0.56 });
        corePts.push({ x: px, y: py, w: w * 0.24 });
      }
      fillTaperedRibbon(ctx, deepPts, cols.deep, open * 0.62, 0);
      fillTaperedRibbon(ctx, midPts, sub === 0 ? cols.mid : cols.indigo, open * 0.92, 0);
      fillTaperedRibbon(ctx, hiPts, cols.hi, open * 0.95, 0);
      if (sub === 0) fillTaperedRibbon(ctx, corePts, cols.hotPink, open * 0.92, 0);
    }
  }

  // LAYER 5: Infalling Motes (velocity-stretched luminous streaks spiraling inward)
  for (let k = 0; k < ev.inflows.length; k++) {
    const inf = ev.inflows[k];
    const cyc = (pU * inf.speed + inf.phase) % 1;
    const aFade = Math.sin(cyc * PI) * open;
    if (aFade <= 0.02) continue;
    const pts = [];
    const segs = 6;
    for (let s = 0; s <= segs; s++) {
      const c = clamp(cyc - s * 0.045, 0, 1);
      const r = lerp(inf.r0, coreR * 0.98, Math.pow(c, 1.18)) * crunch;
      const ang = inf.ang0 + c * 3.6 + spin * 0.85;
      const px = x + Math.cos(ang) * r;
      const py = y + Math.sin(ang) * r;
      pts.push({ x: px, y: py, w: inf.width * (1 - s / segs) });
    }
    fillTaperedRibbon(ctx, pts, inf.hot ? cols.core : cols.hi, aFade * 0.92, 0);
  }

  // LAYER 6: Rock Debris (tumbling polygonal rock boulders orbiting & shrinking into center! B ~ EX)
  for (let k = 0; k < ev.rocks.length; k++) {
    const rk = ev.rocks[k];
    const cyc = (pU * rk.speed + rk.phase) % 1;
    const r = lerp(rk.r0, coreR * 0.96, Math.pow(cyc, 1.25)) * crunch;
    const ang = rk.ang0 + cyc * 3.2 + spin * 0.72;
    const rx = x + Math.cos(ang) * r;
    const ry = y + Math.sin(ang) * r;
    const size = rk.size * (1 - cyc * 0.65) * open;
    const a = Math.sin(cyc * PI) * open;
    drawTumblingRock(ctx, rx, ry, size, rk.rot0 + t * rk.vrot, a, cols);
  }

  // LAYER 7: Hot Inner Disc (blazing magenta-to-white tight spiral ribbon trails hugging rim!)
  const discCount = g >= 2 ? 3 : 2;
  for (let d = 0; d < discCount; d++) {
    const a0 = spin * 1.65 + (d * TAU) / discCount;
    drawArcRibbon(
      ctx, x, y, coreR * (1.28 + d * 0.08), coreR * (1.22 + d * 0.06), 0,
      a0, PI * 1.18, (4.8 + g * 0.4) * unit * crunch,
      { deep: cols.mid, mid: cols.hotPink, core: cols.core }, open * 0.96, 18
    );
  }

  // LAYER 8: Collapsing Rings (rhythmic pulsing rings shrinking inward from outer -> core!)
  const ringBeats = g === 0 ? 1 : g <= 2 ? 2 : 3;
  for (let b = 0; b < ringBeats; b++) {
    const cyc = (pU * (1.35 + g * 0.12) + b / ringBeats) % 1;
    const rr = lerp(outerR * 0.95, coreR * 1.02, easeInOutQuad(cyc));
    const a = Math.sin(cyc * PI) * 0.86 * open;
    if (a <= 0.02) continue;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.strokeStyle = cyc > 0.55 ? cols.hotPink : cols.mid;
    ctx.lineWidth = lerp(2.2, 4.4, cyc) * unit;
    ctx.beginPath();
    ctx.arc(x, y, rr, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = cols.core;
    ctx.lineWidth = lerp(0.8, 1.8, cyc) * unit;
    ctx.stroke();
    ctx.restore();
  }

  // LAYER 9: Rim Glow (intense white-hot + hot-magenta bloom hugging Event Horizon!)
  ctx.save();
  const rimOuter = Math.max(6, coreR * 1.68);
  const rg = ctx.createRadialGradient(x, y, coreR * 0.82, x, y, rimOuter);
  rg.addColorStop(0, 'rgba(255, 255, 255, 1)');
  rg.addColorStop(0.24, 'rgba(255, 194, 255, 0.94)');
  rg.addColorStop(0.54, 'rgba(218, 92, 255, 0.56)');
  rg.addColorStop(1, 'rgba(130, 36, 232, 0)');
  ctx.globalAlpha = open;
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(x, y, rimOuter, 0, TAU);
  ctx.fill();

  // Crisp glowing incandescent white ring right on the horizon rim (pfx_bh_0.png iconic look!)
  ctx.strokeStyle = cols.hotPink;
  ctx.lineWidth = Math.max(2.6, coreR * 0.24);
  ctx.beginPath(); ctx.arc(x, y, coreR * 1.05, 0, TAU); ctx.stroke();
  ctx.strokeStyle = cols.core;
  ctx.lineWidth = Math.max(1.4, coreR * 0.13);
  ctx.stroke();

  // LAYER 10: Event Horizon (pitch-black circular void center!)
  const ehg = ctx.createRadialGradient(x, y, 0, x, y, coreR);
  ehg.addColorStop(0, '#040109');
  ehg.addColorStop(0.82, '#070210');
  ehg.addColorStop(0.96, '#1c0638');
  ehg.addColorStop(1, '#3c1070');
  ctx.fillStyle = ehg;
  ctx.beginPath();
  ctx.arc(x, y, coreR * 0.98, 0, TAU);
  ctx.fill();
  ctx.restore();
}

// ===========================================================================
// Unified 3-Spell Engine Factory
// ===========================================================================

export function createSpiralSpellsEngine(baseUnit = 0.94) {
  const frostEvents = [];
  const lightningEvents = [];
  const blackholeEvents = [];

  function clear() {
    frostEvents.length = 0;
    lightningEvents.length = 0;
    blackholeEvents.length = 0;
  }

  // ---- 1) SPAWN FROST / ICEFLOWER MAGIC (마리모 [Unreal] IceFlower Magic VFX — Target-Centered Lotus Bloom!) ----
  function spawnFrost(gradeIndex, heroPt, targetPt, seed, onBeat) {
    const g = clamp(gradeIndex | 0, 0, 5);
    const rand = mulberry32(seed || (g + 1) * 4111);
    const u = baseUnit;
    const scale = 0.78 + g * 0.11;
    const hasSeed = g >= 3; // S / SS / EX: Aerial Diamond Ice-Crystal Seed + Prismatic Plunge!
    // Uniform damage & bloom timing across ALL grades C ~ EX (zero higher-grade delay!)
    const seedChargeStart = 0.0;
    const seedChargeDur = 0.08;
    const seedDropDur = 0.06;
    const bloomT = 0.14;
    const holdDur = 0.44;
    const shatterT = bloomT + holdDur;
    const shatterDur = 0.44;
    const dur = shatterT + shatterDur;

    const groundY = targetPt.y + 12 * u;

    // 1) Seamless 360-Degree Dense Sculpted Ice-Flower Lotus Ring (ZERO empty gaps between crystals — exact maxres_zoom.png!)
    const lotusPetals = [];
    // Tighter, cohesive radius so the blooming lotus hugs right around the monsters with continuous overlapping crystal walls
    const baseRx = (30 + g * 5.2) * u;
    const baseRy = baseRx * 0.43;

    // Helper: add a full continuous 360-degree overlapping crystal petal ring
    function addContinuousRing(count, radMul, lenMin, lenMax, wMin, wMax, splayBack, splaySide, splayFront, upBack, upSide, upFront, delayOff, angOffset, toothChance, sparkChance) {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * TAU + angOffset + (rand() - 0.5) * (TAU / count) * 0.18;
        const sinA = Math.sin(ang);
        const absCos = Math.abs(Math.cos(ang));
        // Natural lotus cup projection: back stands tall, sides flare wide, front cradles low & broad!
        const isFront = sinA >= 0.04;
        const frontW = clamp(sinA, 0, 1);
        const backW = clamp(-sinA, 0, 1);
        const splay = absCos * splaySide + backW * splayBack + frontW * splayFront;
        const upFactor = absCos * upSide + backW * upBack + frontW * upFront;
        // Front-center petals tilt slightly sideways (criss-crossing like maxres_zoom.png bottom rim!) instead of pointing straight down
        const yawOff = isFront && absCos < 0.45 ? (i % 2 === 0 ? -0.58 : 0.58) : (rand() - 0.5) * 0.16;
        const lenScale = isFront ? lerp(0.82, 0.96, absCos) : lerp(0.95, 1.12, backW);
        lotusPetals.push({
          ang,
          yawOff,
          rx: baseRx * radMul * lerp(0.92, 1.08, rand()),
          ry: baseRy * radMul * lerp(0.92, 1.08, rand()),
          len: lerp(lenMin, lenMax, rand()) * lenScale * u,
          w: lerp(wMin, wMax, rand()) * u,
          splay: splay * lerp(0.92, 1.10, rand()),
          upFactor: upFactor * lerp(0.90, 1.10, rand()),
          delay: delayOff + rand() * 0.035,
          layer: isFront ? 'front' : 'back',
          tooth: rand() < toothChance,
          sparkTip: rand() < sparkChance,
          seedHash: rand() * 60,
        });
      }
    }

    if (g === 0) {
      // C 초급: tight cohesive 8-petal starter frost blossom (zero awkward gaps!)
      addContinuousRing(8, 0.78, 22, 32, 12, 16, 0.36, 0.86, 0.78, 0.98, 0.62, 0.38, 0, -PI * 0.5, 0.25, 0.35);
    } else if (g === 1) {
      // B 중급: full 12-petal continuous outer blossom + 6 inner bridging buds (18 crystals!)
      addContinuousRing(12, 0.92, 30, 42, 15, 20, 0.44, 1.04, 0.94, 0.98, 0.52, 0.34, 0.015, -PI * 0.5, 0.30, 0.35);
      addContinuousRing(6, 0.68, 26, 36, 13, 17, 0.28, 0.64, 0.62, 1.06, 0.76, 0.46, 0, -PI * 0.5 + 0.26, 0.15, 0.20);
    } else if (g === 2) {
      // A 상급: lush 2-ring overlapping Ice-Flower Lotus (14 outer broad + 10 inner tall = 24 crystals!)
      addContinuousRing(14, 0.98, 36, 50, 17, 23, 0.48, 1.12, 1.02, 0.96, 0.48, 0.32, 0.02, -PI * 0.5, 0.38, 0.35);
      addContinuousRing(10, 0.72, 34, 46, 14, 19, 0.28, 0.66, 0.64, 1.12, 0.78, 0.44, 0, -PI * 0.5 + 0.18, 0.20, 0.25);
    } else if (g === 3) {
      // S 특급: dense 3-layer overlapping Ice-Flower Lotus (16 outer + 12 mid-tall + 8 base filler = 36 crystals!)
      addContinuousRing(16, 1.02, 40, 56, 18, 25, 0.50, 1.18, 1.06, 0.98, 0.46, 0.32, 0.02, -PI * 0.5, 0.42, 0.32);
      addContinuousRing(12, 0.76, 40, 54, 15, 21, 0.28, 0.68, 0.66, 1.16, 0.80, 0.46, 0, -PI * 0.5 + 0.16, 0.25, 0.28);
      addContinuousRing(8, 0.88, 24, 34, 14, 19, 0.62, 1.05, 0.95, 0.55, 0.32, 0.22, 0.03, -PI * 0.5 + 0.35, 0, 0.10);
    } else if (g === 4) {
      // SS 초월: grand seamless 42-crystal sculpted lotus crown!
      addContinuousRing(18, 1.05, 44, 62, 19, 27, 0.52, 1.24, 1.10, 0.98, 0.44, 0.30, 0.022, -PI * 0.5, 0.45, 0.30);
      addContinuousRing(14, 0.78, 44, 60, 16, 22, 0.28, 0.70, 0.68, 1.18, 0.82, 0.46, 0, -PI * 0.5 + 0.14, 0.28, 0.28);
      addContinuousRing(10, 0.90, 26, 38, 16, 22, 0.65, 1.12, 0.98, 0.52, 0.30, 0.20, 0.032, -PI * 0.5 + 0.28, 0, 0.12);
    } else {
      // EX 신화: Imperial 52-Crystal Zero-Gap Sculpted Ice-Flower Lotus Crown (exact maxres_zoom.png fullness!)
      // Outer wide-flared translucent blossom petals
      addContinuousRing(20, 1.08, 48, 66, 21, 29, 0.54, 1.28, 1.14, 0.98, 0.42, 0.28, 0.025, -PI * 0.5, 0.48, 0.32);
      // Inner towering cathedral crystal spires rising cleanly behind & around monsters
      addContinuousRing(16, 0.78, 48, 68, 17, 24, 0.26, 0.70, 0.68, 1.24, 0.84, 0.48, 0, -PI * 0.5 + 0.12, 0.30, 0.30);
      // Low broad overlapping crystal collar bridging EVERY seam around the base!
      addContinuousRing(16, 0.92, 28, 42, 18, 24, 0.68, 1.14, 1.02, 0.48, 0.28, 0.18, 0.035, -PI * 0.5 + 0.22, 0, 0.10);
    }
    // Sort petals back-to-front within each layer by ground Y so overlapping crystal blades stack naturally
    lotusPetals.sort((a, b) => Math.sin(a.ang) * a.ry - Math.sin(b.ang) * b.ry);

    // 3) Orbiting C/S-Curved Stardust Filigree Swirls (SIGNATURE detail from maxres.jpg — grand & airy!)
    const swirlCount = g === 0 ? 0 : g === 1 ? 2 : g === 2 ? 4 : g === 3 ? 5 : g === 4 ? 6 : 7;
    const swirls = [];
    for (let i = 0; i < swirlCount; i++) {
      const a = (i / Math.max(1, swirlCount)) * TAU + (rand() - 0.5) * 0.35 - PI * 0.65;
      const distR = (62 + g * 9.5) * lerp(0.84, 1.24, rand()) * u;
      swirls.push({
        ox: Math.cos(a) * distR,
        oy: Math.sin(a) * distR * 0.54 - lerp(18, 42, rand()) * u,
        rad: lerp(19, 31, rand()) * u,
        startAng: a + (i % 2 === 0 ? -1.4 : 0.8),
        sweep: lerp(PI * 1.2, PI * 1.72, rand()),
        dir: i % 2 === 0 ? 1 : -1,
        driftAng: a,
        delay: rand() * 0.12,
        life: holdDur + shatterDur * 0.55,
      });
    }

    // 3B) Floating luminous ice-flower petals drifting out DURING bloom (maxres.jpg!)
    const bloomPetalCount = g === 0 ? 2 : 4 + g * 2;
    const bloomPetals = [];
    for (let i = 0; i < bloomPetalCount; i++) {
      const a = (i / Math.max(1, bloomPetalCount)) * TAU + rand() * 0.4;
      const distR = (34 + g * 9) * lerp(0.65, 1.35, rand()) * u;
      bloomPetals.push({
        ox: Math.cos(a) * distR,
        oy: -lerp(12, 54 + g * 5, rand()) * u,
        vx: Math.cos(a) * lerp(14, 34, rand()) * u,
        vy: -lerp(14, 34, rand()) * u,
        rx: lerp(3.4, 5.8, rand()) * u,
        ry: lerp(4.6, 8.0, rand()) * u,
        rot: rand() * TAU,
        vrot: (rand() - 0.5) * 3.0,
        delay: rand() * 0.16,
        life: holdDur + shatterDur * 0.4,
      });
    }

    // 4) Crisp 6-Arm Geometric Snowflakes drifting around the blossom (maxres.jpg!)
    const flakeCount = g === 0 ? 2 : 3 + g * 1.5 | 0;
    const snowflakes = [];
    for (let i = 0; i < flakeCount; i++) {
      const a = (i / Math.max(1, flakeCount)) * TAU + rand() * 0.5;
      const distR = (28 + g * 8) * lerp(0.6, 1.35, rand()) * u;
      snowflakes.push({
        ox: Math.cos(a) * distR,
        oy: -lerp(14, 58 + g * 6, rand()) * u,
        vx: Math.cos(a) * lerp(8, 22, rand()) * u,
        vy: -lerp(12, 28, rand()) * u,
        r: lerp(4.2, 8.2, rand()) * u,
        rot: rand() * TAU,
        vrot: (rand() - 0.5) * 2.4,
        delay: rand() * 0.18,
        life: holdDur + shatterDur * 0.65,
      });
    }

    // 5) Final Shatter Luminous Ice-Flower Petals that scatter & settle softly on the ground (sb_1 f9 ~ sb_2!)
    const petalCount = g === 0 ? 4 : 6 + g * 3;
    const shatterPetals = [];
    for (let i = 0; i < petalCount; i++) {
      const a = (i / Math.max(1, petalCount)) * TAU + (rand() - 0.5) * 0.45;
      const distR = lerp(18, 64 + g * 9, rand()) * u;
      shatterPetals.push({
        sx: Math.cos(a) * lerp(6, 28, rand()) * u,
        sy: -lerp(8, 36, rand()) * u,
        ex: Math.cos(a) * distR,
        ey: Math.sin(a) * distR * 0.44 + 4 * u,
        arcH: lerp(18, 46, rand()) * u,
        rx: lerp(4.0, 7.6, rand()) * u,
        ry: lerp(5.4, 10.2, rand()) * u,
        rot0: rand() * TAU,
        rot1: rand() * TAU,
        delay: rand() * 0.08,
      });
    }

    // 6) Sparkling Diamond-Dust Shatter Sparks (sb_1 frame 9!)
    const sparkCount = 14 + g * 6;
    const shatterSparks = [];
    for (let i = 0; i < sparkCount; i++) {
      const a = rand() * TAU;
      const spd = lerp(32, 130 + g * 15, rand()) * u;
      shatterSparks.push({
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd * 0.6 - lerp(25, 75, rand()) * u,
        grav: 165 * u,
        sz: lerp(1.4, 3.2, rand()) * u,
        life: lerp(0.24, 0.48, rand()),
        star: i % 4 === 0,
      });
    }

    frostEvents.push({
      g,
      heroX: heroPt ? heroPt.x : targetPt.x - 160 * u,
      heroY: heroPt ? heroPt.y : targetPt.y,
      x: targetPt.x,
      y: targetPt.y - 6 * u,
      groundY,
      hoverY: targetPt.y - (88 + g * 7) * u,
      age: 0,
      hasSeed,
      seedChargeStart,
      seedChargeDur,
      seedDropDur,
      bloomT,
      holdDur,
      shatterT,
      shatterDur,
      dur,
      scale,
      unit: u,
      baseRx,
      lotusPetals,
      swirls,
      bloomPetals,
      snowflakes,
      shatterPetals,
      shatterSparks,
      sealHitDone: false,
      bloomHitDone: false,
      shatterHitDone: false,
      onBeat,
    });
    if (frostEvents.length > 8) frostEvents.shift();
  }

  // ---- 2) SPAWN LIGHTNING (Unified High-Voltage Plasma Strikes + Storm-Cloud Sky-Rift + Octagram Rune Circle!) ----
  function spawnLightning(gradeIndex, heroPt, targetPt, seed, onBeat) {
    const g = clamp(gradeIndex | 0, 0, 5);
    const rand = mulberry32(seed || (g + 1) * 5333);
    const u = baseUnit;
    const scale = 0.80 + g * 0.10;
    const cols = g === 5 ? BOLT_COLS_EX : BOLT_COLS_BLUE;
    // Overhead sky origin right above the target pack (framed compactly in viewport, with high-craft Sky Rune Gate!)
    const skyY = targetPt.y - 165 * u;
    const gateRadius = 26 + g * 8.5;

    // Build consistent staccato strike schedule — ALL grades C ~ EX hit first strike at EXACTLY 0.08s!
    const strikes = [];
    const telegraphDur = 0.08;
    if (g <= 1) {
      strikes.push({
        tx: targetPt.x, ty: targetPt.y,
        delay: telegraphDur, dur: 0.36,
        scale: g === 0 ? 0.90 : 1.08,
        grand: false, hitDone: false, seed: (seed || 29) + 101,
      });
    } else if (g === 2) {
      // A 상급: 3 rapid staccato strikes triangulating target!
      const offsets = [
        { x: -34, y: -12 },
        { x: 34, y: -6 },
        { x: 0, y: 8 },
      ];
      for (let i = 0; i < 3; i++) {
        strikes.push({
          tx: targetPt.x + offsets[i].x * u,
          ty: targetPt.y + offsets[i].y * u,
          delay: telegraphDur + i * 0.055,
          dur: 0.34,
          scale: i === 2 ? 1.06 : 0.88,
          grand: false,
          hitDone: false,
          seed: (seed || 29) + (i + 1) * 197,
        });
      }
    } else {
      // S / SS / EX: Overhead Storm-Cloud Vortex -> 3 rapid vanguard strikes -> Towering Central Grand Pillar!
      const vanCount = g === 3 ? 2 : 3;
      const vanOffs = [
        { x: -40, y: -10 },
        { x: 40, y: -6 },
        { x: -6, y: 18 },
      ];
      for (let i = 0; i < vanCount; i++) {
        strikes.push({
          tx: targetPt.x + vanOffs[i].x * u,
          ty: targetPt.y + vanOffs[i].y * u,
          delay: telegraphDur + i * 0.055,
          dur: 0.32,
          scale: 0.88,
          grand: false,
          hitDone: false,
          seed: (seed || 29) + (i + 1) * 197,
        });
      }
      strikes.push({
        tx: targetPt.x,
        ty: targetPt.y,
        delay: telegraphDur + vanCount * 0.055 + 0.015,
        dur: 0.44,
        scale: g === 5 ? 1.32 : g === 4 ? 1.22 : 1.12,
        grand: true,
        hitDone: false,
        seed: (seed || 29) + 999,
      });
    }

    const lastStrike = strikes[strikes.length - 1];
    const dur = lastStrike.delay + lastStrike.dur + 0.42;

    // #21 Stylized 2D cartoon puff clouds on B, S, SS, EX
    const puffCount = g === 0 ? 0 : g === 1 ? 5 : g === 2 ? 4 : g === 3 ? 7 : g === 4 ? 8 : 10;
    const puffs = [];
    for (let i = 0; i < puffCount; i++) {
      const a = (i / Math.max(1, puffCount)) * TAU + (rand() - 0.5) * 0.4 - PI * 0.5;
      puffs.push({
        ang: a,
        speed: lerp(24, 54, rand()) * scale * u,
        rise: lerp(10, 32, rand()) * scale * u,
        maxR: lerp(13, 21, rand()) * scale * u,
        delay: lastStrike.delay + rand() * 0.05,
        life: lerp(0.36, 0.56, rand()),
      });
    }

    // #14 Quick snapping 2D electric spark arcs around struck points
    const miniCount = 5 + g * 3;
    const miniArcs = [];
    for (let i = 0; i < miniCount; i++) {
      const st = strikes[i % strikes.length];
      const a = rand() * TAU;
      const rr = lerp(12, 54, rand()) * scale * u;
      miniArcs.push({
        x: st.tx + Math.cos(a) * rr,
        y: st.ty + Math.sin(a) * rr * 0.6 - lerp(4, 34, rand()) * u,
        len: lerp(14, 28, rand()) * u,
        ang: rand() * TAU,
        delay: st.delay + rand() * 0.22,
        life: lerp(0.12, 0.22, rand()),
        seed: (seed || 13) + i * 53,
      });
    }

    // Branching ground electric web (#24 bottom!)
    const veinCount = g === 0 ? 4 : 5 + g * 2;
    const veins = [];
    for (let i = 0; i < veinCount; i++) {
      const a = (i / veinCount) * TAU + (rand() - 0.5) * 0.35;
      const r = lerp(38, 76, rand()) * scale * u;
      veins.push({
        pts: buildRecursiveBoltPoints(0, 0, Math.cos(a) * r, Math.sin(a) * r, 9 * u, 3, rand),
      });
    }

    // #22 Flying debris specks on S ~ EX
    const debris = [];
    if (g >= 3) {
      for (let i = 0; i < 6 + g * 2; i++) {
        const a = lerp(-PI * 0.9, -PI * 0.1, rand());
        const spd = lerp(70, 175, rand()) * u;
        debris.push({
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 35 * u,
          grav: 360 * u,
          delay: lastStrike.delay,
          life: lerp(0.28, 0.48, rand()),
          sz: lerp(2.0, 3.8, rand()) * u,
        });
      }
    }

    lightningEvents.push({
      g,
      cols,
      x: targetPt.x,
      y: targetPt.y,
      skyY,
      gateRadius,
      groundY: targetPt.y + 10 * scale * u,
      telegraphDur,
      age: 0,
      dur,
      scale,
      unit: u,
      seed: seed || 41,
      strikes,
      puffs,
      miniArcs,
      veins,
      debris,
      onBeat,
    });
    if (lightningEvents.length > 8) lightningEvents.shift();
  }

  // ---- 3) SPAWN BLACKHOLE (ParticleFX Studio 10-Layer Circular Spiral Vortex + Tumbling Rock Debris!) ----
  function spawnBlackhole(gradeIndex, heroPt, targetPt, seed, onBeat) {
    const g = clamp(gradeIndex | 0, 0, 5);
    const rand = mulberry32(seed || (g + 1) * 6777);
    const u = baseUnit;
    const scale = 0.78 + g * 0.12;
    // Uniform gravity pull & implosion detonation timing across ALL grades C ~ EX (zero higher-grade delay!)
    const pullDur = 0.56;
    const boomDur = 0.52;
    const cols = g === 5 ? VOID_COLS_EX : VOID_COLS;

    // Layer 5: Infalling Motes spiraling inward
    const streakCount = 10 + g * 5;
    const inflows = [];
    for (let i = 0; i < streakCount; i++) {
      inflows.push({
        ang0: (i / streakCount) * TAU + rand() * 0.4,
        r0: lerp(46, 94, rand()) * scale * u,
        phase: rand(),
        speed: lerp(1.3, 2.2, rand()),
        width: lerp(1.5, 3.2, rand()) * u,
        hot: i % 3 === 0,
      });
    }

    // Layer 6: Tumbling Rock Debris chunks spiraling & shrinking into the vortex! (B ~ EX)
    const rockCount = [0, 6, 10, 14, 18, 24][g];
    const rocks = [];
    for (let i = 0; i < rockCount; i++) {
      rocks.push({
        ang0: (i / Math.max(1, rockCount)) * TAU + rand() * 0.5,
        r0: lerp(44, 96, rand()) * scale * u,
        phase: rand(),
        speed: lerp(0.95, 1.65, rand()),
        size: lerp(3.4, 7.2, rand()) * u,
        rot0: rand() * TAU,
        vrot: (rand() > 0.5 ? 1 : -1) * lerp(4.5, 10.5, rand()),
      });
    }

    // Outward star-dust & void shards on final collapse detonation
    const burstCount = 12 + g * 4;
    const burstShards = [];
    for (let i = 0; i < burstCount; i++) {
      const a = (i / burstCount) * TAU + (rand() - 0.5) * 0.25;
      const spd = lerp(85, 210, rand()) * scale * u;
      burstShards.push({
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd * 0.72,
        len: lerp(10, 22, rand()) * u,
        width: lerp(2.0, 4.0, rand()) * u,
        life: lerp(0.28, 0.5, rand()),
        hot: i % 2 === 0,
      });
    }

    // Razor-tapered ground void rift cracks
    const riftCount = 4 + g * 2;
    const rifts = [];
    for (let i = 0; i < riftCount; i++) {
      const a = (i / riftCount) * TAU + (rand() - 0.5) * 0.3;
      const r = lerp(38, 72, rand()) * scale * u;
      rifts.push(buildRecursiveBoltPoints(0, 0, Math.cos(a) * r, Math.sin(a) * r, 8 * u, 2, rand));
    }

    blackholeEvents.push({
      g,
      cols,
      x: targetPt.x,
      y: targetPt.y - 16 * u,
      groundY: targetPt.y + 14 * scale * u,
      age: 0,
      pullDur,
      boomDur,
      dur: pullDur + boomDur,
      scale,
      unit: u,
      inflows,
      rocks,
      burstShards,
      rifts,
      pullTickDone: false,
      boomHitDone: false,
      onBeat,
    });
    if (blackholeEvents.length > 6) blackholeEvents.shift();
  }

  // ---- UPDATE ----
  function update(dt) {
    for (let i = frostEvents.length - 1; i >= 0; i--) {
      const ev = frostEvents[i];
      ev.age += dt;
      // Beat 1 (Uniform 0.14s across ALL grades C ~ EX): Main Ice-Flower Lotus Bloom / Prismatic Plunge impact!
      if (!ev.bloomHitDone && ev.age >= ev.bloomT) {
        ev.bloomHitDone = true;
        if (ev.onBeat) {
          ev.onBeat({
            x: ev.x, y: ev.y,
            dmgMul: ev.g <= 1 ? 1.0 : ev.g >= 4 ? 0.85 : 0.94,
            shake: 2.8 + ev.g * 0.95,
            stop: 0.028 + ev.g * 0.005,
            chill: 1.8 + ev.g * 0.25,
            grand: ev.g >= 4,
          });
        }
      }
      // Beat 2 (Uniform 0.58s for A ~ EX): Final Crystalline Blossom Shatter
      if (ev.g >= 2 && !ev.shatterHitDone && ev.age >= ev.shatterT) {
        ev.shatterHitDone = true;
        if (ev.onBeat) {
          ev.onBeat({
            x: ev.x, y: ev.y,
            dmgMul: ev.g === 5 ? 0.68 : 0.42,
            shake: 2.6 + ev.g * 0.65,
            stop: ev.g >= 4 ? 0.035 : 0.018,
            chill: 1.6,
            grand: ev.g === 5,
          });
        }
      }
      if (ev.age >= ev.dur) frostEvents.splice(i, 1);
    }

    for (let i = lightningEvents.length - 1; i >= 0; i--) {
      const ev = lightningEvents[i];
      ev.age += dt;
      for (let k = 0; k < ev.strikes.length; k++) {
        const st = ev.strikes[k];
        if (!st.hitDone && ev.age >= st.delay) {
          st.hitDone = true;
          if (ev.onBeat) {
            const perHit = ev.strikes.length === 1 ? 1.0 : st.grand ? 0.85 : 0.45;
            ev.onBeat({
              x: st.tx, y: st.ty,
              dmgMul: perHit,
              shake: st.grand ? 6.2 + ev.g * 0.8 : 2.8 + ev.g * 0.55,
              stop: st.grand ? 0.045 : 0.024,
              shock: 1.2 + ev.g * 0.2,
              grand: st.grand,
            });
          }
        }
      }
      if (ev.age >= ev.dur) lightningEvents.splice(i, 1);
    }

    for (let i = blackholeEvents.length - 1; i >= 0; i--) {
      const ev = blackholeEvents[i];
      ev.age += dt;
      if (!ev.pullTickDone && ev.age >= 0.08) {
        ev.pullTickDone = true;
        if (ev.onBeat) {
          ev.onBeat({
            x: ev.x, y: ev.y,
            dmgMul: 0.35,
            shake: 2.0 + ev.g * 0.45,
            stop: 0,
            pull: 0.78 + ev.g * 0.16,
          });
        }
      }
      if (!ev.boomHitDone && ev.age >= ev.pullDur) {
        ev.boomHitDone = true;
        if (ev.onBeat) {
          ev.onBeat({
            x: ev.x, y: ev.y,
            dmgMul: 1.08,
            shake: 4.4 + ev.g * 1.1,
            stop: 0.042 + ev.g * 0.006,
            grand: ev.g >= 4,
          });
        }
      }
      if (ev.age >= ev.dur) blackholeEvents.splice(i, 1);
    }
  }

  // ---- DRAW BACK (Ground Layer UNDER Characters & Monsters) ----
  function drawBack(ctx) {
    // 1) Frost / IceFlower Magic ground layer: AAA Snow-Lace Arcane Magic Circle + BACK crystal petals!
    for (let i = 0; i < frostEvents.length; i++) {
      const ev = frostEvents[i];
      const u = ev.unit;
      const t = ev.age;

      // 1A) High-Craft Procedural Snow-Flower Arcane Magic Circle (counter-rotating runes & frost lace!)
      const sealOpen = clamp(t / 0.14, 0, 1);
      const sealFade = t < ev.shatterT + 0.12 ? 1 : 1 - easeInOutQuad(clamp((t - (ev.shatterT + 0.12)) / (ev.shatterDur * 0.85), 0, 1));
      const bloomPulse = t >= ev.bloomT && t < ev.bloomT + 0.18 ? 1 - (t - ev.bloomT) / 0.18 : 0;
      drawArcaneMagicCircle(ctx, {
        x: ev.x, y: ev.groundY,
        radius: ev.baseRx * 1.12,
        squash: 0.40,
        element: 'frost',
        grade: ev.g,
        open: sealOpen,
        fade: sealFade,
        time: t,
        unit: u,
        pulse: bloomPulse,
      });

      // 1B) BACK-HALF of the Blooming 3D Ice-Flower Lotus Crown (rises BEHIND the targets just like maxres_zoom.png!)
      const bAge = t - ev.bloomT;
      if (bAge >= 0) {
        drawIceFlowerLotusLayer(ctx, ev.x, ev.groundY, ev.lotusPetals, bAge, ev.holdDur, ev.shatterDur, u, 'back', ev.baseRx);
      }
    }

    // 2) Lightning ground layer: AAA Octagram Lightning Rune Magic Circle + scorch craters + crawling plasma veins!
    for (let i = 0; i < lightningEvents.length; i++) {
      const ev = lightningEvents[i];
      const u = ev.unit;
      const cols = ev.cols;
      const lastSt = ev.strikes[ev.strikes.length - 1];
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const circleOpen = clamp(ev.age / 0.10, 0, 1);
      const circleFade = uAll < 0.62 ? 1 : 1 - easeInOutQuad((uAll - 0.62) / 0.38);
      const strikePulse = ev.age >= lastSt.delay && ev.age < lastSt.delay + 0.18 ? 1 - (ev.age - lastSt.delay) / 0.18 : 0;

      // 2A) High-Craft Octagram Lightning Arcane Magic Circle beneath the strike zone!
      drawArcaneMagicCircle(ctx, {
        x: ev.x, y: ev.groundY,
        radius: (38 + ev.g * 8.5) * u,
        squash: 0.39,
        element: ev.g === 5 ? 'lightningEx' : 'lightning',
        grade: ev.g,
        open: circleOpen,
        fade: circleFade,
        time: ev.age,
        unit: u,
        pulse: strikePulse,
      });

      // 2B) Per-strike charred scorch crater + additive ground flash
      for (let k = 0; k < ev.strikes.length; k++) {
        const st = ev.strikes[k];
        const stAge = ev.age - st.delay;
        if (stAge < 0) continue;
        const sU = clamp(stAge / (st.dur + 0.36), 0, 1);
        const fade = sU < 0.45 ? 1 : 1 - (sU - 0.45) / 0.55;
        const rDisc = (st.grand ? 52 : 26) * st.scale * u;

        ctx.save();
        ctx.translate(st.tx, st.ty + 10 * u);
        ctx.scale(1, 0.39);
        const cg = ctx.createRadialGradient(0, 0, 1, 0, 0, rDisc);
        cg.addColorStop(0, sU < 0.35 ? cols.glow0 : 'rgba(14, 20, 42, 0.68)');
        cg.addColorStop(0.45, sU < 0.35 ? cols.glow1 : 'rgba(22, 32, 58, 0.38)');
        cg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = fade * 0.90;
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(0, 0, rDisc, 0, TAU);
        ctx.fill();
        ctx.restore();
      }

      // 2C) Razor-tapered branching ground plasma discharge veins (sp_24.jpg bottom!)
      const webAge = ev.age - lastSt.delay;
      if (webAge >= 0) {
        const wU = clamp(webAge / 0.48, 0, 1);
        const wFade = 1 - Math.pow(wU, 1.35);
        ctx.save();
        ctx.translate(lastSt.tx, lastSt.ty + 10 * u);
        ctx.scale(1, 0.39);
        for (let v = 0; v < ev.veins.length; v++) {
          drawHighVoltageBoltRibbon(ctx, ev.veins[v].pts, (2.4 + ev.g * 0.35) * u, cols, wFade * 0.94, 'fork');
        }
        ctx.restore();
      }
    }

    // 3) Blackhole ground layer: pure organic cosmic gravity shadow well + inward ripples + dimensional rift cracks (NO geometric polygon circle!)
    for (let i = 0; i < blackholeEvents.length; i++) {
      const ev = blackholeEvents[i];
      const u = ev.unit;
      const cols = ev.cols;
      const isPull = ev.age < ev.pullDur;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const open = easeOutCubic(clamp(ev.age / 0.16, 0, 1));
      const fadeAll = uAll < 0.66 ? 1 : 1 - easeInOutQuad((uAll - 0.66) / 0.34);
      const baseR = (44 + ev.g * 8.5) * u * open;

      ctx.save();
      ctx.translate(ev.x, ev.groundY);
      ctx.scale(1, 0.39);

      // 3A) Deep organic cosmic gravity shadow well on the meadow floor (no hard polygons/runes)
      const wellR = baseR * 1.18;
      if (wellR > 2 && fadeAll > 0.01) {
        const wg = ctx.createRadialGradient(0, 0, wellR * 0.08, 0, 0, wellR);
        wg.addColorStop(0, `rgba(6, 2, 16, ${0.78 * fadeAll})`);
        wg.addColorStop(0.46, `rgba(28, 10, 62, ${0.52 * fadeAll})`);
        wg.addColorStop(0.78, `rgba(92, 30, 168, ${0.20 * fadeAll})`);
        wg.addColorStop(1, 'rgba(30, 8, 66, 0)');
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.arc(0, 0, wellR, 0, TAU);
        ctx.fill();
      }

      if (isPull) {
        // Smooth circular inward-collapsing gravitational ripples (organic rings only)
        const pU = ev.age / ev.pullDur;
        const rippleCount = ev.g >= 3 ? 3 : 2;
        ctx.globalCompositeOperation = 'lighter';
        for (let r = 0; r < rippleCount; r++) {
          const ph = (pU * 2.2 + r / rippleCount) % 1;
          const rr = lerp(baseR * 1.05, baseR * 0.16, ph * ph);
          const ra = Math.sin(ph * PI) * 0.42 * open * (1 - pU * 0.25);
          if (ra > 0.01 && rr > 2) {
            ctx.strokeStyle = r % 2 === 0 ? cols.mid : cols.hi;
            ctx.globalAlpha = ra;
            ctx.lineWidth = Math.max(1.1, lerp(1.2, 2.8, ph) * u);
            ctx.beginPath();
            ctx.arc(0, 0, rr, 0, TAU);
            ctx.stroke();
          }
        }
      } else {
        const tB = ev.age - ev.pullDur;
        const bU = clamp(tB / ev.boomDur, 0, 1);
        const fade = bU < 0.55 ? 1 : 1 - (bU - 0.55) / 0.45;

        // Smooth layered circular gravitational aftershock rings + soft nebula haze (NO spiky jagged rift thorns!)
        if (bU < 0.78) {
          const swU = bU / 0.78;
          const swR = lerp(baseR * 0.24, baseR * 1.48, easeOutQuint(swU));
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = (1 - swU) * 0.66;
          ctx.strokeStyle = cols.hi;
          ctx.lineWidth = lerp(5.2, 0.9, swU) * u;
          ctx.beginPath();
          ctx.arc(0, 0, swR, 0, TAU);
          ctx.stroke();

          if (bU < 0.55) {
            const sw2 = bU / 0.55;
            const swR2 = lerp(baseR * 0.14, baseR * 1.06, easeOutCubic(sw2));
            ctx.globalAlpha = (1 - sw2) * 0.50;
            ctx.strokeStyle = cols.mid;
            ctx.lineWidth = lerp(7.5, 1.4, sw2) * u;
            ctx.beginPath();
            ctx.arc(0, 0, swR2, 0, TAU);
            ctx.stroke();
          }

          // Soft luminous magenta-violet core afterglow settling into the shadow well
          const ng = ctx.createRadialGradient(0, 0, 1, 0, 0, baseR * 0.86);
          ng.addColorStop(0, `rgba(255, 200, 255, ${0.44 * fade})`);
          ng.addColorStop(0.45, `rgba(168, 60, 248, ${0.28 * fade})`);
          ng.addColorStop(1, 'rgba(60, 16, 124, 0)');
          ctx.globalAlpha = 1;
          ctx.fillStyle = ng;
          ctx.beginPath();
          ctx.arc(0, 0, baseR * 0.86, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.restore();
    }
  }

  // ---- DRAW FRONT (Foreground Layer OVER Characters & Monsters) ----
  function drawFront(ctx) {
    // 1) FROST / ICEFLOWER MAGIC foreground (마리모 [Unreal] IceFlower Magic VFX!)
    for (let i = 0; i < frostEvents.length; i++) {
      const ev = frostEvents[i];
      const u = ev.unit;
      const t = ev.age;

      // 1A) Subtle caster 4-point star halo arc as wand casts
      if (t < 0.26) {
        drawCasterStarHalo(ctx, ev.heroX, ev.heroY, t / 0.26, u);
      }

      // 1B) Aerial Floating Diamond Ice-Crystal Seed condensing overhead & plunging (S / SS / EX, sb_1 f1-3!)
      if (ev.hasSeed && t >= ev.seedChargeStart && t <= ev.bloomT + 0.03) {
        const uCharge = clamp((t - ev.seedChargeStart) / ev.seedChargeDur, 0, 1);
        const dropStart = ev.seedChargeStart + ev.seedChargeDur;
        const uDrop = t > dropStart ? clamp((t - dropStart) / ev.seedDropDur, 0, 1) : 0;
        drawAerialCrystalSeed(ctx, ev.x, ev.groundY, ev.hoverY, uCharge, uDrop, ev.g, u);
      }

      // 1D) Blooming Ice-Flower Lotus FRONT Petals (splayed in front of targets just like maxres_zoom.png!)
      const bAge = t - ev.bloomT;
      if (bAge >= 0) {
        drawIceFlowerLotusLayer(ctx, ev.x, ev.groundY, ev.lotusPetals, bAge, ev.holdDur, ev.shatterDur, u, 'front', ev.baseRx);

        // 1E) Prismatic Diamond Chromatic Starburst on Plunge/Bloom impact (sb_1 frame 4!)
        const impDur = ev.g >= 3 ? 0.26 : 0.18;
        if (bAge < impDur) {
          drawPrismaticImpactBurst(ctx, ev.x, ev.y - 2 * u, bAge / impDur, ev.scale, ev.g, u);
        }

        // 1F) Orbiting C/S-Curved Stardust Filigree Swirls (SIGNATURE detail from maxres.jpg!)
        drawFiligreeSparkleSwirls(ctx, ev.x, ev.y - 6 * u, ev.swirls, bAge, ev.holdDur + ev.shatterDur, u);

        // 1G) Crisp 6-Arm Geometric Snowflakes & Floating Luminous Ice Petals around the blossom (maxres.jpg!)
        for (let k = 0; k < ev.bloomPetals.length; k++) {
          const bp = ev.bloomPetals[k];
          const pt = bAge - bp.delay;
          if (pt <= 0 || pt >= bp.life) continue;
          const pu = pt / bp.life;
          const pa = Math.sin(clamp(pu, 0, 1) * PI);
          drawIceFlowerPetal(
            ctx,
            ev.x + bp.ox + bp.vx * pu * 0.65,
            ev.groundY + bp.oy + bp.vy * pu * 0.65,
            bp.rx, bp.ry, bp.rot + pt * bp.vrot, pa * 0.94, u
          );
        }
        for (let k = 0; k < ev.snowflakes.length; k++) {
          const sf = ev.snowflakes[k];
          const ft = bAge - sf.delay;
          if (ft <= 0 || ft >= sf.life) continue;
          const fu = ft / sf.life;
          const fa = Math.sin(clamp(fu, 0, 1) * PI);
          const sx = ev.x + sf.ox + sf.vx * fu * 0.7;
          const sy = ev.groundY + sf.oy + sf.vy * fu * 0.7;
          drawCrispSnowflake(ctx, sx, sy, sf.r * lerp(0.65, 1.05, easeOutCubic(clamp(fu * 3, 0, 1))), sf.rot + ft * sf.vrot, fa * 0.96, u);
        }
      }

      // 1H) Final Crystalline Blossom Shatter: sparkling diamond dust + luminous curved flower petals settling on ground (sb_1 f9 ~ sb_2!)
      const shAge = t - ev.shatterT;
      if (shAge >= 0) {
        const shU = clamp(shAge / ev.shatterDur, 0, 1);

        // Subtle icy mist puff flash right as lotus shatters
        if (shU < 0.35) {
          const mf = 1 - shU / 0.35;
          const mr = lerp(ev.baseRx * 0.7, ev.baseRx * 1.45, easeOutCubic(shU / 0.35));
          ctx.save();
          ctx.globalAlpha = mf * 0.62;
          const mg = ctx.createRadialGradient(ev.x, ev.y, 2, ev.x, ev.y, mr);
          mg.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
          mg.addColorStop(0.5, 'rgba(176, 232, 255, 0.52)');
          mg.addColorStop(1, 'rgba(122, 186, 255, 0)');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(ev.x, ev.y, mr, 0, TAU);
          ctx.fill();
          ctx.restore();
        }

        // Sparkling ice dust burst (sb_1 frame 9!)
        ctx.save();
        for (let k = 0; k < ev.shatterSparks.length; k++) {
          const sp = ev.shatterSparks[k];
          if (shAge > sp.life) continue;
          const su = shAge / sp.life;
          const px = ev.x + sp.vx * shAge;
          const py = ev.y + sp.vy * shAge + 0.5 * sp.grav * shAge * shAge;
          const sa = 1 - Math.pow(su, 1.4);
          if (sp.star) {
            drawDiamondStar(ctx, px, py, sp.sz * 2.4, sp.sz * 1.4, su * 3, ICEFLOWER_COLS, sa, 2);
          } else {
            ctx.globalAlpha = clamp(sa, 0, 1);
            ctx.fillStyle = ICEFLOWER_COLS.deep;
            ctx.beginPath(); ctx.arc(px, py, sp.sz * 1.25, 0, TAU); ctx.fill();
            ctx.fillStyle = k % 2 === 0 ? ICEFLOWER_COLS.core : ICEFLOWER_COLS.aqua;
            ctx.beginPath(); ctx.arc(px, py, sp.sz * 0.85, 0, TAU); ctx.fill();
          }
        }
        ctx.restore();

        // Luminous curved ice-flower petals arcing outward & resting delicately on the floor (sb_2 frames 1-3!)
        for (let k = 0; k < ev.shatterPetals.length; k++) {
          const pt = ev.shatterPetals[k];
          const lt = shAge - pt.delay;
          if (lt <= 0) continue;
          const flyU = clamp(lt / (ev.shatterDur * 0.52), 0, 1);
          const easeFly = easeOutCubic(flyU);
          const px = ev.x + lerp(pt.sx, pt.ex, easeFly);
          const py = ev.groundY + lerp(pt.sy, pt.ey, easeFly) - Math.sin(flyU * PI) * pt.arcH;
          const rot = lerp(pt.rot0, pt.rot1, easeFly);
          const fade = shU < 0.65 ? clamp(lt / 0.06, 0, 1) : 1 - easeInOutQuad((shU - 0.65) / 0.35);
          drawIceFlowerPetal(ctx, px, py, pt.rx, pt.ry, rot, fade * 0.96, u);
        }
      }
    }

    // 2) LIGHTNING foreground (Overhead Sky Arcane Gate + High-Definition Depth-5 Recursive Fractal Lightning!)
    for (let i = 0; i < lightningEvents.length; i++) {
      const ev = lightningEvents[i];
      const cols = ev.cols;
      const u = ev.unit;
      const tImp = ev.age;

      // 2A) Airy ionized ozone puffs on B ~ EX
      if (ev.puffs.length) {
        const lastSt = ev.strikes[ev.strikes.length - 1];
        const renderPuffs = [];
        for (let k = 0; k < ev.puffs.length; k++) {
          const pf = ev.puffs[k];
          const pt = tImp - pf.delay;
          if (pt < 0 || pt > pf.life) continue;
          const pu = pt / pf.life;
          const dist = pf.speed * easeOutCubic(pu);
          const dx = Math.cos(pf.ang) * dist;
          const dy = Math.sin(pf.ang) * dist * 0.58 - pf.rise * easeOutCubic(pu) - 6 * u;
          const len = Math.hypot(dx, dy) || 1;
          const erode = clamp((pu - 0.32) / 0.66, 0, 1);
          renderPuffs.push({
            dx, dy,
            r: pf.maxR * (0.45 + 0.62 * easeOutQuint(clamp(pu / 0.25, 0, 1))) * lerp(1.0, 0.85, erode),
            inX: -dx / len, inY: -dy / len,
            erode,
            alpha: pu < 0.72 ? 0.66 : (1 - (pu - 0.72) / 0.28) * 0.66,
          });
        }
        drawLightningPuffs(ctx, lastSt.tx, lastSt.ty, renderPuffs, cols);
      }

      // 2B) High-Definition Depth-5 Fractal Sky Strikes erupting seamlessly from EXACT center of Ball-Lightning Orb!
      for (let k = 0; k < ev.strikes.length; k++) {
        const st = ev.strikes[k];
        const stAge = tImp - st.delay;
        if (stAge < 0 || stAge > st.dur) continue;
        const su = stAge / st.dur;
        // Anchor EVERY strike right inside the glowing center of the orb (zero offset cut seam!)
        const topX = ev.x + (st.tx - ev.x) * 0.06;
        const topY = ev.skyY;
        drawUnifiedThunderStrike(ctx, topX, topY, st.tx, st.ty, st.scale, su, st.seed, u, cols, st.grand, ev.g);

        // Razor high-voltage fractal chain arc snapping between sequential strikes (A ~ EX!)
        if (k > 0 && su < 0.62) {
          const prev = ev.strikes[k - 1];
          const cPts = buildRecursiveBoltPoints(prev.tx, prev.ty - 6 * u, st.tx, st.ty - 6 * u, 13 * u, 4, mulberry32(st.seed + 71 + Math.floor(stAge * 20) * 13));
          drawHighVoltageBoltRibbon(ctx, cPts, 2.0 * u, cols, (1 - su / 0.62) * 0.96, 'arc', st.seed);
        }
      }

      // 2C) Draw #5 Ball-Lightning Plasma Orb OVER the bolt roots so bolts fuse seamlessly inside the blazing sphere!
      drawSkyThunderGate(ctx, ev.x, ev.skyY, ev.gateRadius, tImp, ev.dur * 0.88, ev.g, u, cols, ev.seed);

      // 2D) Razor-sharp snapping 2D electric spark arcs around struck points
      for (let k = 0; k < ev.miniArcs.length; k++) {
        const ma = ev.miniArcs[k];
        const mt = tImp - ma.delay;
        if (mt < 0 || mt > ma.life) continue;
        const mu = mt / ma.life;
        const ex = ma.x + Math.cos(ma.ang) * ma.len;
        const ey = ma.y + Math.sin(ma.ang) * ma.len;
        const pts = buildRecursiveBoltPoints(ma.x, ma.y, ex, ey, 6.5 * u, 2, mulberry32(ma.seed + Math.floor(mt * 24) * 11));
        drawHighVoltageBoltRibbon(ctx, pts, 1.8 * u, cols, (1 - mu) * 0.96, 'arc');
      }

      // 2E) Flying luminous electric sparks & charred debris specks on S ~ EX
      if (ev.debris.length) {
        const lastSt = ev.strikes[ev.strikes.length - 1];
        ctx.save();
        for (let k = 0; k < ev.debris.length; k++) {
          const db = ev.debris[k];
          const dt2 = tImp - db.delay;
          if (dt2 < 0 || dt2 > db.life) continue;
          const du = dt2 / db.life;
          const dx = lastSt.tx + db.vx * dt2;
          const dy = lastSt.ty + db.vy * dt2 + 0.5 * db.grav * dt2 * dt2;
          ctx.globalAlpha = 1 - du;
          ctx.fillStyle = k % 2 === 0 ? cols.core : cols.hi;
          ctx.beginPath();
          ctx.arc(dx, dy, db.sz * (1 - du * 0.45), 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // 3) BLACKHOLE foreground: ParticleFX 10-Layer Circular Spiral Vortex -> Inward Swallow & Implosion!
    for (let i = 0; i < blackholeEvents.length; i++) {
      const ev = blackholeEvents[i];
      const cols = ev.cols;
      const u = ev.unit;

      if (ev.age < ev.pullDur) {
        const pU = ev.age / ev.pullDur;
        const open = easeOutCubic(clamp(pU / 0.16, 0, 1));
        const crunch = pU > 0.85 ? lerp(1.0, 0.22, (pU - 0.85) / 0.15) : 1.0;
        const coreR = (13.5 + ev.g * 2.1) * u * open * crunch;

        drawParticleFxBlackHole(ctx, ev.x, ev.y, coreR, ev, pU, open, crunch, u, cols);

        // Final smooth blinding white-magenta collapse bloom right before implosion (NO pointy cross!)
        if (pU > 0.85) {
          const cu = (pU - 0.85) / 0.15;
          drawSoftOpticalBloom(ctx, ev.x, ev.y, lerp(18, 62, cu) * u, cols, cu * 0.96);
        }
      } else {
        // IMPLOSION DETONATION -> DIMENSIONAL RIFT TEAR + COSMIC STAR-SHARD BURST!
        const tB = ev.age - ev.pullDur;
        const bU = clamp(tB / ev.boomDur, 0, 1);

        // Residual fading cosmic nebula bloom
        if (bU < 0.72) {
          const nU = bU / 0.72;
          const nr = lerp(24, 72 * ev.scale, easeOutCubic(nU)) * u;
          ctx.save();
          const ng = ctx.createRadialGradient(ev.x, ev.y, 2, ev.x, ev.y, nr);
          ng.addColorStop(0, 'rgba(255, 224, 255, 0.72)');
          ng.addColorStop(0.4, 'rgba(168, 60, 248, 0.42)');
          ng.addColorStop(1, 'rgba(42, 12, 92, 0)');
          ctx.globalAlpha = 1 - nU;
          ctx.fillStyle = ng;
          ctx.beginPath();
          ctx.ellipse(ev.x, ev.y, nr, nr * 0.65, -0.24, 0, TAU);
          ctx.fill();
          ctx.restore();
        }

        // Sweeping dimensional crescent slashes tearing open space (#35 signature!)
        if (tB < 0.28) {
          const fU = tB / 0.28;
          const fA = 1 - easeInOutQuad(fU);
          const ringR = lerp(16, 66 * ev.scale, easeOutQuint(fU)) * u;
          drawArcRibbon(ctx, ev.x, ev.y, ringR, ringR * 0.72, -0.35 + fU * 1.1, 0, PI * 1.75, lerp(9.5, 1.2, fU) * ev.scale * u, { deep: cols.deep, mid: cols.mid, core: cols.core }, fA * 0.95, 20);
          if (ev.g >= 3) {
            drawArcRibbon(ctx, ev.x, ev.y, ringR * 1.24, ringR * 0.48, 0.62 - fU * 1.0, PI * 0.15, PI * 1.15, lerp(8.0, 1.2, fU) * u, { deep: cols.deep, mid: cols.indigo, core: cols.hi }, fA * 0.92, 18);
          }
          if (tB < 0.14) {
            const pU = tB / 0.14;
            drawSoftOpticalBloom(ctx, ev.x, ev.y, lerp(24, 78 * ev.scale, easeOutCubic(pU)) * u, cols, (1 - pU) * 0.96);
          }
        }

        // Soft swirling cosmic stardust orbs & glowing nebula droplets drifting outward (NO spiky urchin needles!)
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let k = 0; k < ev.burstShards.length; k++) {
          const bs = ev.burstShards[k];
          if (tB > bs.life) continue;
          const su = tB / bs.life;
          const ease = easeOutCubic(su);
          // Gentle orbital swirl deflection as cosmic dust dissipates
          const swirl = su * 0.55;
          const cs = Math.cos(swirl), sn = Math.sin(swirl);
          const ox = bs.vx * ease * bs.life;
          const oy = bs.vy * ease * bs.life;
          const px = ev.x + ox * cs - oy * sn;
          const py = ev.y + ox * sn + oy * cs;
          const a = (1 - Math.pow(su, 1.35)) * 0.92;
          const orbR = Math.max(1.4, bs.width * (1.15 - su * 0.55));
          const og = ctx.createRadialGradient(px, py, 0.2, px, py, orbR * 2.5);
          og.addColorStop(0, bs.hot ? cols.core : cols.hotPink);
          og.addColorStop(0.42, bs.hot ? cols.hi : cols.mid);
          og.addColorStop(1, 'rgba(138, 44, 240, 0)');
          ctx.globalAlpha = a;
          ctx.fillStyle = og;
          ctx.beginPath();
          ctx.arc(px, py, orbR * 2.5, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  return {
    clear,
    update,
    spawnFrost,
    spawnLightning,
    spawnBlackhole,
    drawBack,
    drawFront,
    activeCount() {
      return frostEvents.length + lightningEvents.length + blackholeEvents.length;
    },
  };
}
