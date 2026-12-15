/**
 * Commercial Hybrid V2 — 5-Spell VFX Engine (Clean Bright Cohesive Version)
 */

import { getHybridV2GL } from './hybrid-gl-esm.js';

const TAU = Math.PI * 2;
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeOutQuint = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 5);
const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const HYBRID_V2_SPEC = {
  method: 'hybrid',
  renderMode: 2,
  fps: 8,
  noiseScale: 2.4,
  warp: 2.2,
  flow: 2.4,
  erosion: 0.96,
  rim: 1.0,
  glow: 1.0,
  scale: 1.55,
  buoyancy: 64,
  trailLife: 0.64,
  arcHeight: 36,
  layerCore: true,
  layerCharge: true,
  chargeCount: 22,
  layerRibbons: true,
  ribbonCount: 3,
  ribbonWidth: 6,
  layerBillows: true,
  billowCount: 8,
  layerSparks: true,
  sparkCount: 44,
  sparkWander: 28,
  layerArcs: true,
  layerGround: true,
  groundStrength: 0.72,
  chargeDur: 0.16,
  flightDur: 0.36,
  impactDur: 1.04,
  shakeMul: 1.0,
  hitFlash: true,
};

export const MULTI_HUE_PALETTES = {
  fireball: {
    label: '태양-홍염 화염 (따뜻한 금-주홍-루비 톤)',
    cCore: '#fffdf2', cMid1: '#ffd24a', cMid2: '#ff5216', cRim: '#9c1422', cAccent: '#ff8a24',
    sparks: ['#fffdf2', '#ffe074', '#ff8c28', '#ff4818'],
  },
  frost_ring: {
    label: '빙청-민트 서리 (청량한 설백-하늘-사파이어 톤)',
    cCore: '#f6ffff', cMid1: '#8ef5ff', cMid2: '#1f98e8', cRim: '#12409a', cAccent: '#52e8d8',
    sparks: ['#f6ffff', '#a8f8ff', '#58e8dc', '#2a9eff'],
  },
  chain_bolt: {
    label: '고압 백청-코발트 뇌전 (선명한 전격 블루-백금 톤)',
    cCore: '#ffffff', cMid1: '#b8f0ff', cMid2: '#2c8cff', cRim: '#1c3898', cAccent: '#ffe89a',
    sparks: ['#ffffff', '#c4f4ff', '#ffe89a', '#3ea4ff'],
  },
  arcane_ray: {
    label: '로열 골드-로즈 성광 (우아한 금-로즈-플럼 톤)',
    cCore: '#fffef5', cMid1: '#ffe082', cMid2: '#e85ca8', cRim: '#5c1e86', cAccent: '#ff9cc8',
    sparks: ['#fffef5', '#ffe48c', '#ff9cc8', '#d954a6'],
  },
  star_judge: {
    label: '유저 시그니처 골드-아메시스트 성운 (#fff8e6 -> #3a1ea0)',
    cCore: '#fff8e6', cMid1: '#ffe284', cMid2: '#b078ff', cRim: '#3a1ea0', cAccent: '#8672ff',
    sparks: ['#fff8e6', '#ffe284', '#c99eff', '#8c6eff'],
  },
};

export const SIGNATURE_PALETTE = {
  label: '유저 시그니처 통일 (#fff8e6 -> #ffe284 -> #b078ff -> #3a1ea0)',
  cCore: '#fff8e6', cMid1: '#ffe284', cMid2: '#b078ff', cRim: '#3a1ea0', cAccent: '#8672ff',
  sparks: ['#fff8e6', '#ffe284', '#c99eff', '#8c6eff'],
};

export const SPELL_META = [
  { id: 'fireball', name: '1. 화염구', sub: '월드 포물선 연소 + 홍염 폭발' },
  { id: 'frost_ring', name: '2. 서리 폭풍', sub: '빙청 회전 기류 + 소용돌이 마스크' },
  { id: 'chain_bolt', name: '3. 연쇄 번개', sub: '고압 코발트 뇌전 + 곡선 아크' },
  { id: 'arcane_ray', name: '4. 아케인 빔', sub: '예고 파동선 + 로열 성광 빔' },
  { id: 'star_judge', name: '5. 은하 대심판', sub: '상공 성운 균열 + 천체 강림 노바' },
];

const MASK_URLS = {
  mFire: './cc0-vfx/fire_01.webp',
  mFlame: './cc0-vfx/flame_01.webp',
  mFlameSoft: './cc0-vfx/flame_04.webp',
  mSmoke: './cc0-vfx/smoke_04.webp',
  mSmokeCloud: './cc0-vfx/smoke_07.webp',
  mTwirl: './cc0-vfx/twirl_02.webp',
  mRing: './cc0-vfx/circle_03.webp',
};

let _masks = null;
let _masksPromise = null;
export function loadHybridV2Assets() {
  if (_masksPromise) return _masksPromise;
  _masks = {};
  _masksPromise = Promise.all(
    Object.entries(MASK_URLS).map(([k, src]) => new Promise((res) => {
      const im = new Image();
      im.onload = () => { _masks[k] = im; res(im); };
      im.onerror = () => { _masks[k] = null; res(null); };
      im.src = src;
    })),
  ).then(() => _masks);
  return _masksPromise;
}

const _tintCv = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const _tintCtx = _tintCv ? _tintCv.getContext('2d') : null;
if (_tintCv) { _tintCv.width = 128; _tintCv.height = 128; }

function drawTintedMask(ctx, img, x, y, size, rot, colorHex, alpha, blend = 'lighter', squashY = 1) {
  if (!img || !_tintCtx || alpha <= 0.01 || size <= 2) return;
  _tintCtx.globalCompositeOperation = 'source-over';
  _tintCtx.clearRect(0, 0, 128, 128);
  _tintCtx.drawImage(img, 0, 0, 128, 128);
  _tintCtx.globalCompositeOperation = 'source-in';
  _tintCtx.fillStyle = colorHex;
  _tintCtx.fillRect(0, 0, 128, 128);
  ctx.save();
  ctx.translate(x, y);
  if (squashY !== 1) ctx.scale(1, squashY);
  if (rot) ctx.rotate(rot);
  ctx.globalCompositeOperation = blend;
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.drawImage(_tintCv, -size * 0.5, -size * 0.5, size, size);
  ctx.restore();
}

export function createHybridV2Engine() {
  const events = [], chargeOrbs = [], ribbons = [], maskPuffs = [], sparks = [], arcs = [], groundSwirls = [];
  let seedCounter = 2026;

  function spawnRibbon(opts) {
    ribbons.push({ age: 0, life: opts.life, width: opts.width, colOuter: opts.colOuter, colMid: opts.colMid, colCore: opts.colCore, posFn: opts.posFn, pts: [], maxPts: opts.maxPts || 16 });
  }
  function spawnMaskPuff(opts) {
    if (maskPuffs.length > 110) maskPuffs.shift();
    maskPuffs.push({
      imgKey: opts.imgKey || 'mFire', x: opts.x, y: opts.y, vx: opts.vx || 0, vy: opts.vy || 0,
      drag: opts.drag ?? 2.3, rise: opts.rise ?? -HYBRID_V2_SPEC.buoyancy, age: 0, life: opts.life || 0.52,
      s0: opts.s0 || 32, s1: opts.s1 || 96, rot: opts.rot ?? Math.random() * TAU, vrot: opts.vrot ?? (Math.random() - 0.5) * 4.8,
      col1: opts.col1, col2: opts.col2, alpha: opts.alpha ?? 0.62, blend: opts.blend || 'lighter', squashY: opts.squashY ?? 1,
    });
  }
  function spawnSpark(opts) {
    if (sparks.length > 260) sparks.shift();
    sparks.push({ x: opts.x, y: opts.y, px: opts.x, py: opts.y, vx: opts.vx, vy: opts.vy, grav: opts.grav ?? 180, drag: opts.drag ?? 1.8, wander: opts.wander ?? 28, phase: Math.random() * TAU, age: 0, life: opts.life || 0.65, size: opts.size || 3.4, col: opts.col, core: opts.core });
  }
  function spawnArc(opts) {
    arcs.push({ x0: opts.x0, y0: opts.y0, x1: opts.x1, y1: opts.y1, age: 0, life: opts.life || 0.24, width: opts.width || 3.0, jagged: opts.jagged || 14, colOuter: opts.colOuter, colMid: opts.colMid, colCore: opts.colCore, seed: Math.random() * 100 });
  }
  function spawnGroundSwirl(x, y, rad0, rad1, life, pal, strength) {
    groundSwirls.push({ x, y, rad0, rad1, age: 0, life, pal, strength, rot: Math.random() * TAU });
  }

  function cast(spellId, heroPt, targetPt, rawMonsters = [], opts = {}, onBeat = null) {
    const spec = { ...HYBRID_V2_SPEC, ...(opts.spec || {}) };
    const pal = opts.useSignaturePalette ? SIGNATURE_PALETTE : (MULTI_HUE_PALETTES[spellId] || SIGNATURE_PALETTE);
    const rand = mulberry32((seedCounter += 7919));
    const sVis = 0.72 * spec.scale;
    const staffX = heroPt.x + 26, staffY = heroPt.y - 16;
    const totalDur = spec.chargeDur + (spellId === 'fireball' || spellId === 'star_judge' ? spec.flightDur : 0) + spec.impactDur;
    const ev = {
      id: spellId, spec, pal, sVis, age: 0, dur: totalDur,
      hx: staffX, hy: staffY, tx: targetPt.x, ty: targetPt.y, groundY: targetPt.y + 18,
      rand, onBeat, fb: null, frostHitDone: false, frostAcc: 0,
      chainNodes: [], chainHops: [], restrikeDone: false,
      beamHitDone: false, beamEndX: Math.max(724, targetPt.x + 155), beamEndY: targetPt.y - 10, beamAcc: 0,
      cosmicImpactDone: false, cosmicAcc: 0,
    };

    for (let i = 0; i < spec.chargeCount; i++) {
      const ang = (i / spec.chargeCount) * TAU + rand() * 0.45;
      chargeOrbs.push({ cx: staffX, cy: staffY, ang, r0: 62 * sVis * (0.65 + 0.55 * rand()), spin: (rand() < 0.5 ? 1 : -1) * lerp(4.5, 8.2, rand()), age: 0, life: (spec.chargeDur + 0.05) * (0.75 + 0.35 * rand()), size: lerp(2.8, 5.8, rand()), col: pal.sparks[i % pal.sparks.length], core: pal.cCore });
    }

    const ribCols = [pal.cMid1, pal.cMid2, pal.cAccent];
    if (spellId === 'fireball') {
      ev.fb = { sx: staffX, sy: staffY, tx: targetPt.x, ty: targetPt.y - 8, chargeDur: spec.chargeDur, flyDur: spec.flightDur, boomDur: spec.impactDur, hitDone: false, boomAge: 0, parcelAcc: 0, maskAcc: 0, sparkAcc: 0, parcels: [] };
      for (let k = 0; k < spec.ribbonCount; k++) {
        const ph = (k / spec.ribbonCount) * TAU;
        spawnRibbon({
          life: spec.chargeDur + spec.flightDur + 0.06, width: spec.ribbonWidth * (0.85 + 0.15 * sVis),
          colOuter: pal.cRim, colMid: ribCols[k % ribCols.length], colCore: pal.cCore,
          posFn: (age) => {
            if (age < spec.chargeDur) { const cf = age / Math.max(0.01, spec.chargeDur), r = lerp(38, 6, cf) * sVis, a = ph + age * 21; return { x: staffX + Math.cos(a) * r, y: staffY + Math.sin(a) * r * 0.72 }; }
            const fu = clamp((age - spec.chargeDur) / spec.flightDur, 0, 1);
            const bx = lerp(ev.fb.sx, ev.fb.tx, fu), by = lerp(ev.fb.sy, ev.fb.ty, fu) - Math.sin(fu * Math.PI) * spec.arcHeight;
            const a = ph + age * 22, rad = 22 * sVis * Math.sin(fu * Math.PI);
            return { x: bx + Math.cos(a) * rad * 0.48, y: by + Math.sin(a) * rad };
          },
        });
      }
    } else if (spellId === 'frost_ring') {
      spawnGroundSwirl(ev.tx, ev.groundY, 85 * sVis, 235 * sVis, ev.dur * 0.92, pal, spec.groundStrength);
      for (let k = 0; k < spec.ribbonCount; k++) {
        const ph = (k / spec.ribbonCount) * TAU;
        spawnRibbon({
          life: ev.dur * 0.86, width: spec.ribbonWidth * (0.85 + 0.15 * sVis),
          colOuter: pal.cRim, colMid: ribCols[k % ribCols.length], colCore: pal.cCore,
          posFn: (age, tn) => { const a = ph + age * (6.4 + k * 0.75), r = (56 + k * 20) * sVis * (0.88 + 0.18 * Math.sin(age * 5 + k)); return { x: ev.tx + Math.cos(a) * r, y: ev.groundY - (18 + k * 22 + tn * 115) * sVis + Math.sin(a) * r * 0.40 }; },
        });
      }
    } else if (spellId === 'chain_bolt') {
      const sorted = [...rawMonsters].sort((a, b) => (a.x - b.x) * 1.1 + (b.y - a.y) * 0.25);
      ev.chainNodes = [{ x: staffX, y: staffY, isHero: true, hitDone: true, hitAge: 0, seed: rand() * 10 }, ...sorted.map((m) => ({ x: m.x, y: m.y - 14, isHero: false, hitDone: false, hitAge: 0, seed: rand() * 10 }))];
      for (let k = 0; k < ev.chainNodes.length - 1; k++) ev.chainHops.push({ from: k, to: k + 1, delay: spec.chargeDur * 0.4 + k * 0.045, dur: spec.impactDur * 0.72, w: 4.0 * sVis, seed: 1.7 + k * 3.1 });
      if (ev.chainNodes.length >= 6) { ev.chainHops.push({ from: 1, to: 3, delay: spec.chargeDur * 0.4 + 0.18, dur: 0.48, w: 3.0 * sVis, seed: 18.2 }); ev.chainHops.push({ from: 2, to: 5, delay: spec.chargeDur * 0.4 + 0.24, dur: 0.44, w: 2.8 * sVis, seed: 25.4 }); }
    } else if (spellId === 'arcane_ray') {
      for (let k = 0; k < spec.ribbonCount; k++) {
        const ph = (k / spec.ribbonCount) * TAU;
        spawnRibbon({
          life: spec.chargeDur + spec.impactDur * 0.92, width: spec.ribbonWidth * 0.85, maxPts: 24,
          colOuter: pal.cRim, colMid: ribCols[k % ribCols.length], colCore: pal.cCore,
          posFn: (age) => { if (age < spec.chargeDur) return null; const bAge = age - spec.chargeDur, p = clamp(bAge * 1.65 - k * 0.14, 0, 1.05); if (p <= 0 || p > 1.0) return null; return { x: lerp(staffX, ev.beamEndX, p), y: lerp(staffY, ev.beamEndY, p) + Math.sin(ph + p * Math.PI * 5.0 - bAge * 10) * 24 * sVis * Math.sin(p * Math.PI) }; },
        });
      }
    } else if (spellId === 'star_judge') {
      spawnGroundSwirl(ev.tx, ev.groundY, 55 * sVis, 210 * sVis, ev.dur * 0.94, pal, spec.groundStrength);
      for (let k = 0; k < spec.ribbonCount; k++) {
        const ph = (k / spec.ribbonCount) * TAU;
        spawnRibbon({
          life: spec.chargeDur + spec.flightDur + 0.14, width: spec.ribbonWidth * (0.85 + 0.15 * sVis),
          colOuter: pal.cRim, colMid: ribCols[k % ribCols.length], colCore: pal.cCore,
          posFn: (age) => { if (age < spec.chargeDur) return null; const st = clamp((age - spec.chargeDur) / spec.flightDur, 0, 1), cy = lerp(50, ev.groundY - 12, Math.pow(st, 1.48)), a = ph + age * 23, rad = (34 + 14 * (1 - st)) * sVis; return { x: ev.tx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad * 0.42 }; },
        });
      }
    }
    events.push(ev);
    return ev;
  }

  function clear() { events.length = 0; chargeOrbs.length = 0; ribbons.length = 0; maskPuffs.length = 0; sparks.length = 0; arcs.length = 0; groundSwirls.length = 0; }

  function emitImpactBurst(x, y, groundY, ev, burstScale = 1.0) {
    const { spec, pal, sVis, rand } = ev;
    const maskKeys = ['mSmokeCloud', 'mFlameSoft', 'mFire'];
    for (let k = 0; k < spec.billowCount; k++) {
      const a = (k / spec.billowCount) * TAU + (rand() - 0.5) * 0.35, spd = lerp(75, 195, rand()) * sVis * burstScale;
      spawnMaskPuff({ imgKey: maskKeys[k % maskKeys.length], x: x + Math.cos(a) * 14 * sVis, y: y + Math.sin(a) * 8 * sVis, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.46 - lerp(28, 76, rand()) * sVis, drag: 2.6, rise: -spec.buoyancy, life: lerp(0.45, 0.85, rand()), s0: 36 * sVis * burstScale, s1: 126 * sVis * burstScale, col1: k % 3 === 0 ? pal.cMid1 : k % 3 === 1 ? pal.cMid2 : pal.cAccent, col2: k % 2 === 0 ? pal.cRim : pal.cMid2, alpha: 0.62 });
    }
    for (let k = 0; k < spec.sparkCount; k++) {
      const a = rand() * TAU, buoyant = k > spec.sparkCount * 0.62, spd = lerp(85, 295, Math.pow(rand(), 1.15)) * sVis * burstScale;
      spawnSpark({ x: x + (buoyant ? (rand() - 0.5) * 95 * sVis : 0), y: buoyant ? groundY - 4 : y, vx: buoyant ? (rand() - 0.5) * 44 : Math.cos(a) * spd, vy: buoyant ? -lerp(36, 98, rand()) : Math.sin(a) * spd * 0.48 - lerp(40, 175, rand()), grav: buoyant ? -spec.buoyancy : 210, drag: buoyant ? 0.9 : 1.7, wander: spec.sparkWander, life: buoyant ? lerp(0.68, 1.15, rand()) : lerp(0.40, 0.86, rand()), size: lerp(2.2, 4.6, rand()) * (0.8 + 0.2 * sVis), col: pal.sparks[k % pal.sparks.length], core: pal.cCore });
    }
    if (ev.id === 'chain_bolt' || ev.id === 'star_judge' || ev.id === 'arcane_ray') {
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * TAU + rand() * 0.8, dist = lerp(46, 86, rand()) * sVis * burstScale;
        spawnArc({ x0: x + Math.cos(a) * 12, y0: y + Math.sin(a) * 6, x1: x + Math.cos(a + 0.45) * dist, y1: y + Math.sin(a + 0.45) * dist * 0.50 - 16, life: 0.24, width: 2.3 * sVis, jagged: 14, colOuter: pal.cRim, colMid: k % 2 === 0 ? pal.cAccent : pal.cMid1, colCore: pal.cCore });
      }
    }
    spawnGroundSwirl(x, groundY, 54 * sVis * burstScale, 225 * sVis * burstScale, spec.impactDur * 0.86, pal, spec.groundStrength);
  }

  function update(dt) {
    for (let i = chargeOrbs.length - 1; i >= 0; i--) { chargeOrbs[i].age += dt; if (chargeOrbs[i].age >= chargeOrbs[i].life) chargeOrbs.splice(i, 1); }
    for (let i = ribbons.length - 1; i >= 0; i--) { const r = ribbons[i]; r.age += dt; const tn = clamp(r.age / r.life, 0, 1); if (r.age < r.life) { const pt = r.posFn(r.age, tn); if (pt) { r.pts.unshift(pt); if (r.pts.length > r.maxPts) r.pts.pop(); } } else { r.pts.pop(); if (r.pts.length === 0) ribbons.splice(i, 1); } }
    for (let i = maskPuffs.length - 1; i >= 0; i--) { const m = maskPuffs[i]; m.age += dt; if (m.age >= m.life) { maskPuffs.splice(i, 1); continue; } const d = Math.exp(-m.drag * dt); m.vx *= d; m.vy = m.vy * d + m.rise * dt; m.x += m.vx * dt; m.y += m.vy * dt; m.rot += m.vrot * dt; }
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.age += dt; if (s.age >= s.life) { sparks.splice(i, 1); continue; } s.px = s.x; s.py = s.y; const d = Math.exp(-s.drag * dt); s.vx = s.vx * d + Math.cos(s.age * 13 + s.phase) * s.wander * dt * 4.2; s.vy = s.vy * d + s.grav * dt + Math.sin(s.age * 11 + s.phase) * s.wander * dt * 3.0; s.x += s.vx * dt; s.y += s.vy * dt; }
    for (let i = arcs.length - 1; i >= 0; i--) { arcs[i].age += dt; if (arcs[i].age >= arcs[i].life) arcs.splice(i, 1); }
    for (let i = groundSwirls.length - 1; i >= 0; i--) { groundSwirls[i].age += dt; groundSwirls[i].rot += dt * 3.2; if (groundSwirls[i].age >= groundSwirls[i].life) groundSwirls.splice(i, 1); }

    for (let i = events.length - 1; i >= 0; i--) {
      const ev = events[i], { spec, pal, sVis, rand } = ev;
      ev.age += dt;
      if (ev.id === 'fireball' && ev.fb) {
        const fb = ev.fb, flyAge = ev.age - fb.chargeDur;
        for (let k = fb.parcels.length - 1; k >= 0; k--) { const pc = fb.parcels[k]; pc.age += dt; if (pc.age >= pc.life) { fb.parcels.splice(k, 1); continue; } pc.vx *= Math.exp(-3.2 * dt); pc.vy = pc.vy * Math.exp(-2.0 * dt) - spec.buoyancy * dt; pc.x += pc.vx * dt; pc.y += pc.vy * dt; }
        if (flyAge >= 0 && !fb.hitDone) {
          const fu = clamp(flyAge / fb.flyDur, 0, 1);
          const x = lerp(fb.sx, fb.tx, fu), y = lerp(fb.sy, fb.ty, fu) - Math.sin(fu * Math.PI) * spec.arcHeight;
          fb.coreX = x; fb.coreY = y;
          fb.parcelAcc += dt * 44;
          while (fb.parcelAcc >= 1) { fb.parcelAcc -= 1; fb.parcels.unshift({ x: x + (rand() - 0.5) * 6, y: y + (rand() - 0.5) * 6, vx: -lerp(18, 48, rand()), vy: (rand() - 0.65) * 28, age: 0, life: spec.trailLife, rad: 19 * (0.85 + 0.30 * rand()) }); if (fb.parcels.length > 15) fb.parcels.pop(); }
          fb.maskAcc += dt * 26;
          while (fb.maskAcc >= 1) { fb.maskAcc -= 1; spawnMaskPuff({ imgKey: rand() < 0.5 ? 'mFire' : 'mFlame', x: x - 6, y: y + (rand() - 0.5) * 10, vx: -lerp(28, 72, rand()), vy: (rand() - 0.65) * 32, drag: 2.8, rise: -spec.buoyancy, life: spec.trailLife * 0.72, s0: 26 * sVis, s1: 76 * sVis, col1: rand() < 0.25 ? pal.cAccent : pal.cMid1, col2: pal.cMid2, alpha: 0.54 }); }
          fb.sparkAcc += dt * 38;
          while (fb.sparkAcc >= 1) { fb.sparkAcc -= 1; spawnSpark({ x, y: y + (rand() - 0.5) * 12, vx: -lerp(35, 95, rand()), vy: (rand() - 0.6) * 55, grav: -spec.buoyancy * 0.7, drag: 1.4, wander: spec.sparkWander, life: lerp(0.28, 0.55, rand()), size: lerp(2.0, 3.6, rand()), col: pal.sparks[Math.floor(rand() * pal.sparks.length)], core: pal.cCore }); }
          if (fu >= 1) { fb.hitDone = true; fb.boomAge = 0; if (ev.onBeat) ev.onBeat({ shake: 12 * spec.shakeMul, flash: spec.hitFlash }); emitImpactBurst(fb.tx, fb.ty, ev.groundY, ev, 1.0); }
        } else if (fb.hitDone) fb.boomAge += dt;
      } else if (ev.id === 'frost_ring') {
        if (!ev.frostHitDone && ev.age >= spec.chargeDur) { ev.frostHitDone = true; if (ev.onBeat) ev.onBeat({ shake: 9 * spec.shakeMul, flash: spec.hitFlash }); emitImpactBurst(ev.tx, ev.ty, ev.groundY, ev, 0.92); }
        ev.frostAcc += dt * 22;
        while (ev.frostAcc >= 1 && ev.age < ev.dur * 0.82) { ev.frostAcc -= 1; const a = rand() * TAU, rad = lerp(24, 96, rand()) * sVis; spawnMaskPuff({ imgKey: rand() < 0.55 ? 'mSmokeCloud' : 'mTwirl', x: ev.tx + Math.cos(a) * rad, y: ev.groundY - rand() * 32 * sVis + Math.sin(a) * rad * 0.38, vx: -Math.sin(a) * 70, vy: -lerp(32, 85, rand()), drag: 1.9, rise: -spec.buoyancy * 0.85, life: lerp(0.38, 0.68, rand()), s0: 30 * sVis, s1: 86 * sVis, col1: rand() < 0.3 ? pal.cAccent : pal.cMid1, col2: pal.cMid2, alpha: 0.48 }); }
      } else if (ev.id === 'chain_bolt') {
        for (let k = 0; k < ev.chainHops.length; k++) { const hop = ev.chainHops[k]; if (ev.age - hop.delay >= 0.03) { const node = ev.chainNodes[hop.to]; if (node && !node.hitDone) { node.hitDone = true; node.hitAge = 0; if (ev.onBeat) ev.onBeat({ shake: 7 * spec.shakeMul, flash: spec.hitFlash }); for (let s = 0; s < 11; s++) { const a = rand() * TAU, spd = lerp(65, 220, rand()) * sVis; spawnSpark({ x: node.x, y: node.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 45, grav: 190, drag: 1.9, wander: spec.sparkWander, life: lerp(0.3, 0.65, rand()), size: lerp(2.0, 3.8, rand()), col: pal.sparks[s % pal.sparks.length], core: pal.cCore }); } spawnMaskPuff({ imgKey: 'mRing', x: node.x, y: node.y, vx: 0, vy: 0, drag: 4, rise: 0, life: 0.34, s0: 24 * sVis, s1: 92 * sVis, col1: pal.cMid1, col2: pal.cAccent, alpha: 0.65 }); } } }
        for (let k = 1; k < ev.chainNodes.length; k++) if (ev.chainNodes[k].hitDone) ev.chainNodes[k].hitAge += dt;
        if (!ev.restrikeDone && ev.age >= spec.chargeDur + 0.32) { ev.restrikeDone = true; if (ev.onBeat) ev.onBeat({ shake: 10 * spec.shakeMul, flash: spec.hitFlash }); emitImpactBurst(ev.tx, ev.ty, ev.groundY, ev, 0.78); }
      } else if (ev.id === 'arcane_ray') {
        if (!ev.beamHitDone && ev.age >= spec.chargeDur) { ev.beamHitDone = true; if (ev.onBeat) ev.onBeat({ shake: 11 * spec.shakeMul, flash: spec.hitFlash }); emitImpactBurst(ev.tx, ev.ty, ev.groundY, ev, 0.88); }
        if (ev.age >= spec.chargeDur && ev.age < ev.dur * 0.86) { ev.beamAcc += dt * 28; while (ev.beamAcc >= 1) { ev.beamAcc -= 1; const p = rand(), bx = lerp(ev.hx + 16, ev.beamEndX - 10, p), by = lerp(ev.hy, ev.beamEndY, p) + (rand() - 0.5) * 28 * sVis; spawnMaskPuff({ imgKey: rand() < 0.5 ? 'mFlameSoft' : 'mTwirl', x: bx, y: by, vx: lerp(40, 120, rand()), vy: (rand() - 0.5) * 35, drag: 2.2, rise: -spec.buoyancy * 0.5, life: 0.34, s0: 24 * sVis, s1: 70 * sVis, col1: pal.sparks[Math.floor(rand() * pal.sparks.length)], col2: pal.cRim, alpha: 0.48 }); spawnSpark({ x: bx, y: by, vx: lerp(80, 190, rand()), vy: (rand() - 0.5) * 85, grav: 0, drag: 1.5, wander: spec.sparkWander, life: 0.38, size: lerp(2.0, 3.6, rand()), col: pal.sparks[Math.floor(rand() * pal.sparks.length)], core: pal.cCore }); } }
      } else if (ev.id === 'star_judge') {
        const impactAt = spec.chargeDur + spec.flightDur;
        if (ev.age >= spec.chargeDur && ev.age < impactAt) { const st = clamp((ev.age - spec.chargeDur) / spec.flightDur, 0, 1), cy = lerp(50, ev.groundY - 12, Math.pow(st, 1.48)); ev.cosmicAcc += dt * 28; while (ev.cosmicAcc >= 1) { ev.cosmicAcc -= 1; spawnMaskPuff({ imgKey: rand() < 0.5 ? 'mFlameSoft' : 'mSmokeCloud', x: ev.tx + (rand() - 0.5) * 24 * sVis, y: cy - 10, vx: (rand() - 0.5) * 44, vy: -lerp(36, 95, rand()), drag: 2.1, rise: -spec.buoyancy, life: 0.46, s0: 28 * sVis, s1: 82 * sVis, col1: rand() < 0.35 ? pal.cAccent : pal.cMid1, col2: pal.cMid2, alpha: 0.52 }); } }
        if (!ev.cosmicImpactDone && ev.age >= impactAt) { ev.cosmicImpactDone = true; if (ev.onBeat) ev.onBeat({ shake: 14 * spec.shakeMul, flash: spec.hitFlash }); emitImpactBurst(ev.tx, ev.groundY - 16, ev.groundY, ev, 1.12); const ribCols = [pal.cMid1, pal.cMid2, pal.cAccent]; for (let k = 0; k < spec.ribbonCount; k++) { const ph = (k / spec.ribbonCount) * TAU; spawnRibbon({ life: spec.impactDur * 0.85, width: spec.ribbonWidth * (0.9 + 0.15 * sVis), colOuter: pal.cRim, colMid: ribCols[k % ribCols.length], colCore: pal.cCore, posFn: (age, tn) => { const a = ph + age * 8.2, rad = lerp(24, 128, easeOutCubic(tn)) * sVis; return { x: ev.tx + Math.cos(a) * rad, y: ev.groundY - tn * 155 * sVis + Math.sin(a) * rad * 0.38 }; } }); } }
      }
      if (ev.age >= ev.dur) events.splice(i, 1);
    }
  }

  function drawBack(ctx) {
    const masks = _masks || {};
    for (let i = 0; i < groundSwirls.length; i++) {
      const g = groundSwirls[i], u = clamp(g.age / g.life, 0, 1);
      const fade = u < 0.12 ? u / 0.12 : 1 - Math.pow((u - 0.12) / 0.88, 1.45);
      const sz = lerp(g.rad0, g.rad1, easeOutCubic(u)), a = fade * g.strength;
      ctx.save(); ctx.translate(g.x, g.y); ctx.scale(1, 0.42); ctx.globalCompositeOperation = 'lighter';
      const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, sz * 0.56);
      gr.addColorStop(0, g.pal.cMid1); gr.addColorStop(0.45, g.pal.cMid2); gr.addColorStop(0.80, g.pal.cAccent); gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = a * 0.42; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, sz * 0.56, 0, TAU); ctx.fill(); ctx.restore();
      drawTintedMask(ctx, masks.mTwirl, g.x, g.y, sz, g.rot, g.pal.cMid2, a * 0.65, 'lighter', 0.42);
      drawTintedMask(ctx, masks.mTwirl, g.x, g.y, sz * 0.78, -g.rot * 1.35, g.pal.cAccent, a * 0.52, 'lighter', 0.42);
      drawTintedMask(ctx, masks.mRing, g.x, g.y, sz * 1.04, g.rot * 0.5, g.pal.cMid1, a * 0.48, 'lighter', 0.42);
    }
  }

  function drawFront(ctx) {
    const gl = getHybridV2GL(ctx.canvas.width, ctx.canvas.height);
    const masks = _masks || {};
    if (gl) {
      for (let i = 0; i < events.length; i++) {
        const ev = events[i], { spec, pal } = ev, glSpec = { ...spec, scale: spec.scale * 0.78 };
        const uAll = clamp(ev.age / ev.dur, 0, 1);
        const fadeAll = uAll < 0.08 ? easeOutCubic(uAll / 0.08) : uAll < 0.78 ? 1 : 1 - easeInOutQuad((uAll - 0.78) / 0.22);
        if (ev.id === 'fireball' && ev.fb) {
          const fb = ev.fb, flyAge = ev.age - fb.chargeDur;
          if (flyAge >= 0 && (fb.parcels.length > 0 || !fb.hitDone)) {
            const trail = [];
            if (!fb.hitDone && fb.coreX !== undefined) trail.push({ x: fb.coreX, y: fb.coreY, ageNorm: 0, rad: 22 });
            for (let k = 0; k < fb.parcels.length && trail.length < 16; k++) trail.push({ x: fb.parcels[k].x, y: fb.parcels[k].y, ageNorm: clamp(fb.parcels[k].age / fb.parcels[k].life, 0.04, 1), rad: fb.parcels[k].rad });
            if (trail.length > 0) ctx.drawImage(gl.renderFireProj(trail, ev.age, 1.0, glSpec, pal), 0, 0, gl.width, gl.height);
          }
          if (fb.hitDone && fb.boomAge < fb.boomDur) ctx.drawImage(gl.renderFireImpact(fb.tx, ev.groundY, ev.age, clamp(fb.boomAge / fb.boomDur, 0, 1), 1.0, glSpec, pal), 0, 0, gl.width, gl.height);
        } else if (ev.id === 'frost_ring') ctx.drawImage(gl.renderFrost(ev.tx, ev.groundY, 114, ev.age, uAll, 1.0, glSpec, pal), 0, 0, gl.width, gl.height);
        else if (ev.id === 'chain_bolt') {
          const segs = [], hits = [];
          for (let k = 0; k < ev.chainHops.length; k++) { const hop = ev.chainHops[k], ht = ev.age - hop.delay; if (ht < 0 || ht > hop.dur) continue; const a = ev.chainNodes[hop.from], b = ev.chainNodes[hop.to], ext = easeOutQuint(clamp(ht / 0.036, 0, 1)); segs.push({ x0: a.x, y0: a.y, x1: lerp(a.x, b.x, ext), y1: lerp(a.y, b.y, ext), w: hop.w, seed: hop.seed }); }
          for (let k = 0; k < ev.chainNodes.length; k++) { const n = ev.chainNodes[k]; if (!n.hitDone) continue; const life = k === 0 ? ((ev.age * 2.2) % 1) : (n.hitAge / 0.48); if (life > 0 && life < 1) hits.push({ x: n.x, y: n.y, life, seed: n.seed }); }
          if (segs.length > 0 || hits.length > 0) ctx.drawImage(gl.renderLightning(segs, hits, ev.age, fadeAll, glSpec, pal), 0, 0, gl.width, gl.height);
        } else if (ev.id === 'arcane_ray') {
          const fireAt = spec.chargeDur;
          if (ev.age < fireAt) ctx.drawImage(gl.renderBeam({ x: ev.hx, y: ev.hy }, { x: ev.beamEndX, y: ev.beamEndY }, ev.age, 28, 0.94, clamp(ev.age / Math.max(0.01, fireAt), 0, 1), 0.0, glSpec, pal), 0, 0, gl.width, gl.height);
          else { const bAge = ev.age - fireAt, bu = clamp(bAge / spec.impactDur, 0, 1), ext = easeOutQuint(clamp(bAge / 0.068, 0, 1)), bf = bu < 0.08 ? easeOutCubic(bu / 0.08) : bu < 0.65 ? 1 : 1 - easeInOutQuad((bu - 0.65) / 0.35); ctx.drawImage(gl.renderBeam({ x: ev.hx, y: ev.hy }, { x: ev.beamEndX, y: ev.beamEndY }, ev.age, 36 * (0.9 + 0.16 * Math.sin(bu * Math.PI)), bf, ext, 1.0, glSpec, pal), 0, 0, gl.width, gl.height); }
        } else if (ev.id === 'star_judge') {
          const dropStart = spec.chargeDur, dropDur = spec.flightDur, impactAt = dropStart + dropDur;
          ctx.drawImage(gl.renderCosmic({ x: ev.tx, y: ev.groundY }, { x: ev.tx, y: 46 }, ev.age, uAll, ev.age < impactAt ? 0 : clamp((ev.age - impactAt) / spec.impactDur, 0, 1), ev.age < dropStart ? 0 : ev.age < impactAt ? clamp((ev.age - dropStart) / dropDur, 0, 1) : 1, 1.0, glSpec, pal), 0, 0, gl.width, gl.height);
        }
      }
    }
    for (let i = 0; i < maskPuffs.length; i++) { const m = maskPuffs[i], t = clamp(m.age / m.life, 0, 1), sz = lerp(m.s0, m.s1, 1 - Math.pow(1 - t, 2)), fade = t < 0.14 ? t / 0.14 : 1 - Math.pow((t - 0.14) / 0.86, 1.35); drawTintedMask(ctx, masks[m.imgKey], m.x, m.y, sz, m.rot, t < 0.45 ? m.col1 : m.col2, fade * m.alpha, m.blend, m.squashY); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 0; i < ribbons.length; i++) { const r = ribbons[i], pts = r.pts; if (pts.length < 2) continue; for (let k = 0; k < pts.length - 1; k++) { const p0 = pts[k], p1 = pts[k + 1]; if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 72) continue; const f = 1 - k / (pts.length - 1), taper = Math.sin(f * Math.PI * 0.92), w = Math.max(1, r.width * taper); ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.strokeStyle = r.colOuter; ctx.globalAlpha = 0.34 * taper; ctx.lineWidth = w * 2.1; ctx.stroke(); ctx.strokeStyle = r.colMid; ctx.globalAlpha = 0.76 * taper; ctx.lineWidth = w * 1.05; ctx.stroke(); ctx.strokeStyle = r.colCore; ctx.globalAlpha = 0.84 * taper; ctx.lineWidth = Math.max(0.9, w * 0.38); ctx.stroke(); } }
    for (let i = 0; i < chargeOrbs.length; i++) { const o = chargeOrbs[i], u = clamp(o.age / o.life, 0, 1), r = lerp(o.r0, 3, easeInOutQuad(u)), a = o.ang + o.spin * u, x = o.cx + Math.cos(a) * r, y = o.cy + Math.sin(a) * r * 0.78, sz = o.size * (0.65 + 0.55 * (1 - u)), g = ctx.createRadialGradient(x, y, 0, x, y, sz * 2.6); g.addColorStop(0, o.core); g.addColorStop(0.42, o.col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.92; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, sz * 2.6, 0, TAU); ctx.fill(); }
    for (let i = 0; i < sparks.length; i++) { const s = sparks[i], u = clamp(s.age / s.life, 0, 1), fade = (1 - u) * (0.72 + 0.28 * Math.sin(s.age * 28 + s.phase)), sz = s.size * (1 - u * 0.45); ctx.strokeStyle = s.col; ctx.globalAlpha = fade * 0.72; ctx.lineWidth = sz * 1.1; ctx.beginPath(); ctx.moveTo(s.px, s.py); ctx.lineTo(s.x, s.y); ctx.stroke(); const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, sz * 2.3); g.addColorStop(0, s.core); g.addColorStop(0.45, s.col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = fade * 0.94; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, sz * 2.3, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  return { cast, update, drawBack, drawFront, clear };
}
