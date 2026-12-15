/**
 * Additional Live VFX Production Method Renderers (Methods 5 - 10)
 *
 * 5) metaball     - 2D Liquid / Plasma Metaball Iso-Surface (Cel-Lab / Slime / Fluid Shader)
 * 6) uv_ribbon    - UV-Scrolling Energy Ribbons & Spline Trails (LoL / Arcane / Wind-Wave)
 * 7) spine_mesh   - 2D Skeletal Mesh Free-Form Deformation (Spine 2D / DragonBones FFD)
 * 8) pixel_dither - Crisp Low-Res Pixel Art + Bayer 4x4 Ordered Dithering (Aseprite / JuiceFX)
 * 9) sdf_neon     - Analytical SDF Concentric Energy Waves & Smooth Bloom (SF / Arcane Ring)
 * 10) effekseer_3d- 3D Perspective-Projected Vortex Rings & Helical Ribbons (Effekseer WebGL)
 *
 * Strictly adheres to AGENTS.md: NO pointy stars/crosses, NO radial sea-urchin needle spikes,
 * NO angular triangular/square/diamond spike geometry. All visuals are organic curves,
 * soft additive blooms, smooth waves, and fluid/pixel blobs.
 */

import { TAU, clamp, lerp, easeOutCubic, easeOutQuint, easeInOutQuad } from '../vfx-spiral/vfx-nextgen-core-esm.js';

function hexToRgb(hex) {
  const h = (hex || '#ffffff').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// Offscreen buffers for Metaball & Pixel-Dither pipelines
const MB_W = 180, MB_H = 101;
const _mbCv = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const _mbCtx = _mbCv ? _mbCv.getContext('2d', { willReadFrequently: true }) : null;
if (_mbCv) { _mbCv.width = MB_W; _mbCv.height = MB_H; }

const PX_W = 180, PX_H = 101;
const _pxCv = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const _pxCtx = _pxCv ? _pxCv.getContext('2d', { willReadFrequently: true }) : null;
if (_pxCv) { _pxCv.width = PX_W; _pxCv.height = PX_H; }

const _tintCv2 = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const _tintCtx2 = _tintCv2 ? _tintCv2.getContext('2d') : null;
if (_tintCv2) { _tintCv2.width = 128; _tintCv2.height = 128; }

// 4x4 Bayer matrix for authentic pixel-art ordered dithering
const BAYER4 = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
];

function getSpellFocalPoints(ev, cfg, t) {
  const pts = [];
  const sc = cfg.scale;
  if (ev.id === 'fireball' && ev.fb) {
    const fb = ev.fb;
    const flyAge = ev.age - fb.chargeDur;
    if (flyAge < 0) {
      const cf = clamp(ev.age / Math.max(0.01, fb.chargeDur), 0, 1);
      pts.push({ x: ev.hx, y: ev.hy, r: lerp(14, 28, cf) * sc, w: 1.0 });
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * TAU + t * 8;
        const dist = lerp(38, 10, cf) * sc;
        pts.push({ x: ev.hx + Math.cos(a) * dist, y: ev.hy + Math.sin(a) * dist * 0.75, r: 12 * sc, w: 0.75 });
      }
    } else if (!fb.hitDone && fb.coreX !== undefined) {
      pts.push({ x: fb.coreX, y: fb.coreY, r: 30 * sc, w: 1.0 });
      if (cfg.ruleWorldFluid) {
        for (let k = 0; k < fb.parcels.length; k++) {
          const pc = fb.parcels[k];
          const an = clamp(pc.age / pc.life, 0, 1);
          pts.push({ x: pc.x, y: pc.y, r: pc.rad * (1.28 - an * 0.55) * sc, w: 1 - an * 0.78 });
        }
      }
    } else if (fb.hitDone && fb.boomAge < fb.boomDur) {
      const bu = clamp(fb.boomAge / fb.boomDur, 0, 1);
      const fade = 1 - Math.pow(bu, 1.5);
      pts.push({ x: fb.tx, y: ev.groundY - 14 * sc, r: lerp(38, 72, easeOutCubic(bu)) * sc * (0.4 + 0.6 * fade), w: fade });
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * TAU + bu * 2.2;
        const rad = lerp(18, 92, easeOutCubic(bu)) * sc;
        const rise = bu * (48 + (k % 3) * 26) * sc;
        pts.push({
          x: fb.tx + Math.cos(a) * rad,
          y: ev.groundY - 10 - rise + Math.sin(a) * rad * 0.36,
          r: lerp(26, 12, bu) * sc,
          w: fade * 0.9,
        });
      }
    }
  } else if (ev.id === 'frost_ring') {
    const u = clamp(ev.age / ev.dur, 0, 1);
    const fade = u < 0.12 ? u / 0.12 : u < 0.76 ? 1 : 1 - (u - 0.76) / 0.24;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU + t * (4.6 * cfg.flow) + (k % 2) * 0.3;
      const rad = (54 + (k % 3) * 28) * sc * (0.85 + 0.18 * Math.sin(t * 5 + k));
      const h = ((k * 17 + t * 55) % 96) * sc;
      pts.push({ x: ev.tx + Math.cos(a) * rad, y: ev.groundY - h + Math.sin(a) * rad * 0.42, r: 22 * sc, w: fade * 0.85 });
    }
    pts.push({ x: ev.tx, y: ev.ty, r: 34 * sc, w: fade * 0.95 });
  } else if (ev.id === 'chain_bolt') {
    for (let k = 0; k < ev.chainHops.length; k++) {
      const hop = ev.chainHops[k];
      const ht = ev.age - hop.delay;
      if (ht < 0 || ht > hop.dur) continue;
      const a = ev.chainNodes[hop.from], b = ev.chainNodes[hop.to];
      const fade = 1 - clamp(ht / hop.dur, 0, 1);
      for (let s = 0; s <= 5; s++) {
        const f = s / 5;
        const jx = Math.sin(t * 32 + s * 2.1 + hop.seed) * 9 * cfg.warp;
        const jy = Math.cos(t * 28 + s * 1.9 + hop.seed) * 9 * cfg.warp;
        pts.push({ x: lerp(a.x, b.x, f) + jx, y: lerp(a.y, b.y, f) + jy, r: (14 + (s === 0 || s === 5 ? 8 : 0)) * sc, w: fade });
      }
    }
  } else if (ev.id === 'arcane_ray') {
    const bAge = ev.age - cfg.chargeDur;
    if (bAge < 0) {
      const cf = clamp(ev.age / Math.max(0.01, cfg.chargeDur), 0, 1);
      pts.push({ x: ev.hx, y: ev.hy, r: lerp(14, 34, cf) * sc, w: 1.0 });
    } else {
      const bu = clamp(bAge / Math.max(0.2, cfg.impactDur), 0, 1);
      const fade = bu < 0.08 ? bu / 0.08 : bu < 0.68 ? 1 : 1 - (bu - 0.68) / 0.32;
      const ext = easeOutQuint(clamp(bAge / 0.08, 0, 1));
      const steps = 16;
      for (let s = 0; s <= steps; s++) {
        const f = (s / steps) * ext;
        const wave = Math.sin(f * 14 - t * 24 * cfg.flow) * 11 * cfg.warp * sc;
        pts.push({
          x: lerp(ev.hx, ev.beamEndX, f),
          y: lerp(ev.hy, ev.beamEndY, f) + wave,
          r: (22 + 7 * Math.sin(f * 10 - t * 18)) * sc,
          w: fade,
        });
      }
    }
  } else if (ev.id === 'star_judge') {
    const dropStart = cfg.chargeDur, dropDur = Math.max(0.18, cfg.flightDur), impactAt = dropStart + dropDur;
    if (ev.age < impactAt) {
      const st = ev.age < dropStart ? 0 : clamp((ev.age - dropStart) / dropDur, 0, 1);
      const cy = lerp(52, ev.groundY - 12, Math.pow(st, 1.45));
      pts.push({ x: ev.tx, y: cy, r: lerp(24, 40, st) * sc, w: 1.0 });
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * TAU + t * 5;
        pts.push({ x: ev.tx + Math.cos(a) * 68 * sc, y: 46 + Math.sin(a) * 18 * sc, r: 18 * sc, w: 0.78 });
      }
    } else {
      const iu = clamp((ev.age - impactAt) / Math.max(0.25, cfg.impactDur), 0, 1);
      const fade = 1 - Math.pow(iu, 1.4);
      pts.push({ x: ev.tx, y: ev.groundY - 16, r: lerp(42, 86, easeOutCubic(iu)) * sc * fade, w: fade });
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * TAU + iu * 2.4;
        const rad = lerp(22, 118, easeOutCubic(iu)) * sc;
        pts.push({ x: ev.tx + Math.cos(a) * rad, y: ev.groundY - 8 + Math.sin(a) * rad * 0.42 - iu * 34, r: lerp(26, 10, iu) * sc, w: fade });
      }
    }
  }
  return pts;
}

/**
 * METHOD 5: 2D Liquid / Plasma Metaball Iso-Surface
 */
export function drawMetaballVFX(ctx, ev, cfg) {
  if (!_mbCtx) return;
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const t = cfg.fps > 0 ? Math.floor(ev.age * cfg.fps) / cfg.fps : ev.age;
  const pts = getSpellFocalPoints(ev, cfg, t);
  if (pts.length === 0) return;

  const sx = MB_W / W, sy = MB_H / H;
  _mbCtx.globalCompositeOperation = 'source-over';
  _mbCtx.clearRect(0, 0, MB_W, MB_H);
  _mbCtx.globalCompositeOperation = 'lighter';

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const r = Math.max(3, p.r * sx * 1.42);
    const px = p.x * sx, py = p.y * sy;
    const g = _mbCtx.createRadialGradient(px, py, 0, px, py, r);
    const a = clamp(p.w * 0.92, 0, 1);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.48, `rgba(255,255,255,${a * 0.55})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    _mbCtx.fillStyle = g;
    _mbCtx.beginPath();
    _mbCtx.arc(px, py, r, 0, TAU);
    _mbCtx.fill();
  }

  const img = _mbCtx.getImageData(0, 0, MB_W, MB_H);
  const d = img.data;
  const cCore = hexToRgb(cfg.cCore);
  const cMid1 = hexToRgb(cfg.cMid1);
  const cMid2 = hexToRgb(cfg.cMid2);
  const cRim = hexToRgb(cfg.cRim);
  const thLow = Math.round(lerp(52, 108, cfg.erosion));

  for (let i = 0; i < d.length; i += 4) {
    const v = d[i + 3];
    if (v < thLow) {
      // Subtle soft outer glow halo below threshold
      if (v > thLow * 0.42) {
        const ga = ((v - thLow * 0.42) / (thLow * 0.58)) * 95 * cfg.glow;
        d[i] = cRim[0]; d[i + 1] = cRim[1]; d[i + 2] = cRim[2]; d[i + 3] = Math.min(255, ga);
      } else {
        d[i + 3] = 0;
      }
      continue;
    }
    const f = (v - thLow) / Math.max(1, 255 - thLow);
    let col;
    if (f < 0.20) col = cRim;
    else if (f < 0.48) col = cMid2;
    else if (f < 0.78) col = cMid1;
    else col = cCore;
    d[i] = col[0];
    d[i + 1] = col[1];
    d[i + 2] = col[2];
    d[i + 3] = Math.min(255, Math.round((f < 0.12 ? 215 : 245) * clamp(cfg.glow, 0.5, 1.2)));
  }
  _mbCtx.putImageData(img, 0, 0);

  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(_mbCv, 0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = 0.28 * cfg.glow;
  ctx.drawImage(_mbCv, 0, 0, W, H);
  ctx.restore();
}

/**
 * METHOD 6: UV-Scrolling Spline Ribbons & Flowing Energy Bands
 */
export function drawUVRibbonVFX(ctx, ev, cfg) {
  const t = cfg.fps > 0 ? Math.floor(ev.age * cfg.fps) / cfg.fps : ev.age;
  const sc = cfg.scale;
  const uAll = clamp(ev.age / ev.dur, 0, 1);
  const fadeAll = uAll < 0.08 ? uAll / 0.08 : uAll < 0.76 ? 1 : 1 - (uAll - 0.76) / 0.24;

  const strokeFlowRibbon = (pts, baseW, phaseOffset, alpha = 1) => {
    if (pts.length < 2 || alpha <= 0.02) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Outer soft rim sheath
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < pts.length - 1; i++) {
      const f = i / (pts.length - 1);
      const taper = Math.sin(f * Math.PI);
      const uvPulse = 0.55 + 0.45 * Math.sin(f * 16 - t * 18 * cfg.flow + phaseOffset);
      const w = Math.max(1.2, baseW * (0.35 + 0.85 * taper) * (0.75 + 0.35 * uvPulse));
      ctx.strokeStyle = cfg.cRim;
      ctx.globalAlpha = alpha * 0.42 * taper * cfg.glow;
      ctx.lineWidth = w * 2.1;
      ctx.beginPath();
      ctx.moveTo(pts[i].x, pts[i].y);
      ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
      ctx.stroke();

      ctx.strokeStyle = uvPulse > 0.72 ? cfg.cMid1 : cfg.cMid2;
      ctx.globalAlpha = alpha * 0.78 * taper;
      ctx.lineWidth = w * 1.15;
      ctx.stroke();

      if (uvPulse > 0.58) {
        ctx.strokeStyle = cfg.cCore;
        ctx.globalAlpha = alpha * 0.86 * taper * uvPulse;
        ctx.lineWidth = w * 0.48;
        ctx.stroke();
      }
    }
    ctx.restore();
  };

  if (ev.id === 'fireball' && ev.fb) {
    const fb = ev.fb, flyAge = ev.age - fb.chargeDur;
    if (flyAge >= 0 && !fb.hitDone && fb.coreX !== undefined) {
      const fu = clamp(flyAge / fb.flyDur, 0, 1);
      const bands = Math.max(3, cfg.ribbonCount + 1);
      for (let b = 0; b < bands; b++) {
        const pts = [];
        const ph = (b / bands) * TAU;
        for (let s = 0; s <= 18; s++) {
          const back = s / 18;
          const u = clamp(fu - back * (cfg.ruleWorldFluid ? 0.55 : 0.14), 0, 1);
          const bx = lerp(fb.sx, fb.tx, u);
          const by = lerp(fb.sy, fb.ty, u) + Math.sin(u * Math.PI) * -cfg.arcHeight;
          const swirl = ph + back * 7.5 - t * 14 * cfg.flow;
          const amp = (8 + back * 26) * cfg.warp * sc;
          const rise = cfg.ruleWorldFluid ? back * cfg.buoyancy * 0.35 : 0;
          pts.push({ x: bx + Math.cos(swirl) * amp * 0.45, y: by + Math.sin(swirl) * amp - rise });
        }
        strokeFlowRibbon(pts, (8.5 + b) * sc, ph, 0.96);
      }
    } else if (fb.hitDone && fb.boomAge < fb.boomDur) {
      const bu = clamp(fb.boomAge / fb.boomDur, 0, 1);
      const fade = 1 - Math.pow(bu, 1.35);
      for (let b = 0; b < 6; b++) {
        const pts = [];
        const baseA = (b / 6) * TAU + bu * 3.8;
        for (let s = 0; s <= 18; s++) {
          const f = s / 18;
          const a = baseA + f * 3.4 * cfg.flow;
          const rad = lerp(14, 108, easeOutCubic(bu)) * (0.4 + 0.65 * f) * sc;
          pts.push({ x: fb.tx + Math.cos(a) * rad, y: ev.groundY - f * 96 * sc * bu + Math.sin(a) * rad * 0.42 });
        }
        strokeFlowRibbon(pts, 10 * sc, b * 1.4, fade);
      }
    }
  } else if (ev.id === 'frost_ring') {
    for (let b = 0; b < 5; b++) {
      const pts = [];
      const h = (b * 22) * sc;
      const rad = (56 + b * 16) * sc;
      const startA = t * (4.5 + b * 0.6) * cfg.flow + b * 1.3;
      for (let s = 0; s <= 24; s++) {
        const a = startA + (s / 24) * Math.PI * 1.55;
        const wob = 1 + 0.14 * Math.sin(a * 3 + t * 8);
        pts.push({ x: ev.tx + Math.cos(a) * rad * wob, y: ev.groundY - h - (s / 24) * 34 * sc + Math.sin(a) * rad * 0.40 });
      }
      strokeFlowRibbon(pts, 9.5 * sc, b * 1.1, fadeAll);
    }
  } else if (ev.id === 'chain_bolt') {
    for (let k = 0; k < ev.chainHops.length; k++) {
      const hop = ev.chainHops[k], ht = ev.age - hop.delay;
      if (ht < 0 || ht > hop.dur) continue;
      const a = ev.chainNodes[hop.from], b = ev.chainNodes[hop.to];
      const fade = 1 - clamp(ht / hop.dur, 0, 1);
      for (let strand = 0; strand < 2; strand++) {
        const pts = [];
        for (let s = 0; s <= 14; s++) {
          const f = s / 14;
          const off = Math.sin(f * Math.PI) * Math.sin(f * 16 - t * 28 + strand * 2.5 + hop.seed) * 16 * cfg.warp * sc;
          pts.push({ x: lerp(a.x, b.x, f) + off * 0.4, y: lerp(a.y, b.y, f) + off });
        }
        strokeFlowRibbon(pts, (strand === 0 ? 7.5 : 4.5) * sc, hop.seed + strand, fade);
      }
    }
  } else if (ev.id === 'arcane_ray') {
    const bAge = ev.age - cfg.chargeDur;
    if (bAge >= 0) {
      const bu = clamp(bAge / Math.max(0.2, cfg.impactDur), 0, 1);
      const fade = bu < 0.08 ? bu / 0.08 : bu < 0.68 ? 1 : 1 - (bu - 0.68) / 0.32;
      const ext = easeOutQuint(clamp(bAge / 0.08, 0, 1));
      for (let b = 0; b < 4; b++) {
        const pts = [];
        for (let s = 0; s <= 24; s++) {
          const f = (s / 24) * ext;
          const amp = (b === 0 ? 4 : 18 + b * 6) * cfg.warp * sc * Math.sin(f * Math.PI);
          const wave = Math.sin(f * (12 + b * 4) - t * 24 * cfg.flow + b * 1.6) * amp;
          pts.push({ x: lerp(ev.hx, ev.beamEndX, f), y: lerp(ev.hy, ev.beamEndY, f) + wave });
        }
        strokeFlowRibbon(pts, (b === 0 ? 14 : 7.5) * sc, b * 1.7, fade);
      }
    }
  } else if (ev.id === 'star_judge') {
    const dropStart = cfg.chargeDur, dropDur = Math.max(0.18, cfg.flightDur), impactAt = dropStart + dropDur;
    // Sky vortex ribbons
    for (let b = 0; b < 3; b++) {
      const pts = [];
      const sa = t * 5 * cfg.flow + b * 2.1;
      for (let s = 0; s <= 20; s++) {
        const a = sa + (s / 20) * Math.PI * 1.4;
        const r = (56 + b * 24) * sc;
        pts.push({ x: ev.tx + Math.cos(a) * r, y: 46 + Math.sin(a) * r * 0.30 });
      }
      strokeFlowRibbon(pts, 7 * sc, b, fadeAll * 0.85);
    }
    if (ev.age >= impactAt) {
      const iu = clamp((ev.age - impactAt) / Math.max(0.25, cfg.impactDur), 0, 1);
      const fade = 1 - Math.pow(iu, 1.3);
      for (let b = 0; b < 4; b++) {
        const pts = [];
        const sa = iu * 4 + b * 1.57;
        for (let s = 0; s <= 22; s++) {
          const a = sa + (s / 22) * Math.PI * 1.5;
          const r = lerp(24, 134, easeOutCubic(iu)) * sc;
          pts.push({ x: ev.tx + Math.cos(a) * r, y: ev.groundY - b * 26 * iu * sc + Math.sin(a) * r * 0.42 });
        }
        strokeFlowRibbon(pts, 11 * sc, b * 2, fade);
      }
    }
  }
}

/**
 * METHOD 7: 2D Skeletal Mesh Deformation (Spine / DragonBones FFD Simulation)
 * Slices & deforms lightweight soft-alpha textures across elastic bone chains (squash/stretch/sine-bend).
 */
export function drawSpineMeshVFX(ctx, ev, cfg, assets) {
  const mask = assets.mFlame || assets.mFire || assets.mTwirl;
  const t = cfg.fps > 0 ? Math.floor(ev.age * cfg.fps) / cfg.fps : ev.age;
  const sc = cfg.scale;
  if (!mask || !_tintCtx2) return;

  const paintDeformedMesh = (cx, cy, w, h, rot, bendAmp, bendFreq, colHex, alpha, squashX = 1, squashY = 1) => {
    if (alpha <= 0.02) return;
    _tintCtx2.globalCompositeOperation = 'source-over';
    _tintCtx2.clearRect(0, 0, 128, 128);
    _tintCtx2.drawImage(mask, 0, 0, 128, 128);
    _tintCtx2.globalCompositeOperation = 'source-in';
    _tintCtx2.fillStyle = colHex;
    _tintCtx2.fillRect(0, 0, 128, 128);

    const slices = 12;
    const sw = 128 / slices;
    const dw = (w * squashX) / slices;
    const dh = h * squashY;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = clamp(alpha, 0, 1);
    for (let s = 0; s < slices; s++) {
      const u = s / (slices - 1);
      const yOff = Math.sin(u * bendFreq - t * 14 * cfg.flow) * bendAmp * u;
      const scaleSlice = 1 + 0.16 * Math.sin(u * Math.PI - t * 10);
      const dx = -w * squashX * 0.5 + s * dw;
      ctx.drawImage(_tintCv2, s * sw, 0, sw + 0.5, 128, dx, -dh * 0.5 * scaleSlice + yOff, dw + 1.2, dh * scaleSlice);
    }
    ctx.restore();
  };

  const uAll = clamp(ev.age / ev.dur, 0, 1);
  const fadeAll = uAll < 0.08 ? uAll / 0.08 : uAll < 0.76 ? 1 : 1 - (uAll - 0.76) / 0.24;

  if (ev.id === 'fireball' && ev.fb) {
    const fb = ev.fb, flyAge = ev.age - fb.chargeDur;
    if (flyAge >= 0 && !fb.hitDone && fb.coreX !== undefined) {
      const stretch = 1.45 + 0.28 * Math.sin(t * 22);
      const squash = 0.72 - 0.10 * Math.sin(t * 22);
      paintDeformedMesh(fb.coreX - 24 * sc, fb.coreY, 136 * sc, 74 * sc, 0, 16 * cfg.warp * sc, 5.5, cfg.cRim, 0.72, stretch, squash);
      paintDeformedMesh(fb.coreX - 10 * sc, fb.coreY, 108 * sc, 58 * sc, 0, 12 * cfg.warp * sc, 6.2, cfg.cMid2, 0.85, stretch * 0.92, squash * 1.04);
      paintDeformedMesh(fb.coreX + 4 * sc, fb.coreY, 64 * sc, 42 * sc, 0, 6 * cfg.warp * sc, 4.0, cfg.cCore, 0.92, 1.15, 0.95);
    } else if (fb.hitDone && fb.boomAge < fb.boomDur) {
      const bu = clamp(fb.boomAge / fb.boomDur, 0, 1);
      const bounce = 1 + 0.35 * Math.sin(bu * Math.PI * 2.2) * (1 - bu);
      const fade = 1 - Math.pow(bu, 1.4);
      paintDeformedMesh(fb.tx, ev.groundY - 46 * sc, 180 * sc, 150 * sc, -Math.PI * 0.5, 22 * cfg.warp * sc, 6.0, cfg.cRim, fade * 0.80, bounce, 2 - bounce * 0.75);
      paintDeformedMesh(fb.tx, ev.groundY - 38 * sc, 140 * sc, 118 * sc, -Math.PI * 0.5, 16 * cfg.warp * sc, 7.0, cfg.cMid1, fade * 0.90, bounce * 0.95, 1.1);
      paintDeformedMesh(fb.tx, ev.groundY - 26 * sc, 90 * sc, 76 * sc, -Math.PI * 0.5, 8 * cfg.warp * sc, 5.0, cfg.cCore, fade * 0.92, 1.0, 1.0);
    }
  } else if (ev.id === 'frost_ring') {
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * TAU + t * 3.8 * cfg.flow;
      paintDeformedMesh(ev.tx + Math.cos(a) * 44 * sc, ev.groundY - 24 - k * 14, 150 * sc, 64 * sc, a * 0.25, 18 * cfg.warp * sc, 6.0, k % 2 === 0 ? cfg.cMid1 : cfg.cMid2, fadeAll * 0.72, 1.25, 0.85);
    }
  } else if (ev.id === 'chain_bolt') {
    for (let k = 0; k < ev.chainHops.length; k++) {
      const hop = ev.chainHops[k], ht = ev.age - hop.delay;
      if (ht < 0 || ht > hop.dur) continue;
      const a = ev.chainNodes[hop.from], b = ev.chainNodes[hop.to];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const fade = 1 - clamp(ht / hop.dur, 0, 1);
      paintDeformedMesh((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, dist * 1.15, 36 * sc, ang, 16 * cfg.warp * sc, 9.0, cfg.cMid1, fade * 0.85, 1.0, 0.9);
      paintDeformedMesh((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, dist * 1.05, 18 * sc, ang, 12 * cfg.warp * sc, 9.0, cfg.cCore, fade * 0.95, 1.0, 0.8);
    }
  } else if (ev.id === 'arcane_ray') {
    const bAge = ev.age - cfg.chargeDur;
    if (bAge >= 0) {
      const bu = clamp(bAge / Math.max(0.2, cfg.impactDur), 0, 1);
      const fade = bu < 0.08 ? bu / 0.08 : bu < 0.68 ? 1 : 1 - (bu - 0.68) / 0.32;
      const ext = easeOutQuint(clamp(bAge / 0.08, 0, 1));
      const len = (ev.beamEndX - ev.hx) * ext;
      paintDeformedMesh(ev.hx + len * 0.5, ev.hy, len * 1.04, 88 * sc, 0, 16 * cfg.warp * sc, 8.0, cfg.cRim, fade * 0.78, 1.0, 1 + 0.14 * Math.sin(t * 24));
      paintDeformedMesh(ev.hx + len * 0.5, ev.hy, len * 1.02, 54 * sc, 0, 10 * cfg.warp * sc, 9.5, cfg.cMid1, fade * 0.90, 1.0, 1.0);
      paintDeformedMesh(ev.hx + len * 0.5, ev.hy, len, 26 * sc, 0, 5 * cfg.warp * sc, 10.0, cfg.cCore, fade * 0.95, 1.0, 0.95);
    }
  } else if (ev.id === 'star_judge') {
    const dropStart = cfg.chargeDur, dropDur = Math.max(0.18, cfg.flightDur), impactAt = dropStart + dropDur;
    if (ev.age < impactAt) {
      const st = ev.age < dropStart ? 0 : clamp((ev.age - dropStart) / dropDur, 0, 1);
      const cy = lerp(52, ev.groundY - 12, Math.pow(st, 1.45));
      paintDeformedMesh(ev.tx, cy, 86 * sc, 128 * sc, Math.PI * 0.5, 12 * cfg.warp * sc, 5.0, cfg.cMid1, 0.90, 1.35, 0.78);
    } else {
      const iu = clamp((ev.age - impactAt) / Math.max(0.25, cfg.impactDur), 0, 1);
      const fade = 1 - Math.pow(iu, 1.35);
      paintDeformedMesh(ev.tx, ev.groundY - 40 * sc, 240 * sc, 180 * sc, -Math.PI * 0.5, 22 * cfg.warp * sc, 6.5, cfg.cMid2, fade * 0.85, 1.15, 0.92);
      paintDeformedMesh(ev.tx, ev.groundY - 30 * sc, 160 * sc, 120 * sc, -Math.PI * 0.5, 14 * cfg.warp * sc, 7.5, cfg.cCore, fade * 0.92, 1.0, 1.0);
    }
  }
}

/**
 * METHOD 8: Crisp Pixel Art / Low-Res + 4x4 Bayer Ordered Dithering (Aseprite / JuiceFX style)
 */
export function drawPixelDitherVFX(ctx, ev, cfg) {
  if (!_pxCtx) return;
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const fps = cfg.fps > 0 ? cfg.fps : 12;
  const t = Math.floor(ev.age * fps) / fps;
  const pts = getSpellFocalPoints(ev, cfg, t);
  if (pts.length === 0) return;

  const sx = PX_W / W, sy = PX_H / H;
  _pxCtx.globalCompositeOperation = 'source-over';
  _pxCtx.clearRect(0, 0, PX_W, PX_H);
  _pxCtx.globalCompositeOperation = 'lighter';

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const r = Math.max(3, p.r * sx * 1.45);
    const px = Math.round(p.x * sx), py = Math.round(p.y * sy);
    const g = _pxCtx.createRadialGradient(px, py, 0, px, py, r);
    const a = clamp(p.w * 0.95, 0, 1);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.55, `rgba(255,255,255,${a * 0.45})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    _pxCtx.fillStyle = g;
    _pxCtx.beginPath();
    _pxCtx.arc(px, py, r, 0, TAU);
    _pxCtx.fill();
  }

  const img = _pxCtx.getImageData(0, 0, PX_W, PX_H);
  const d = img.data;
  const pal = [
    hexToRgb(cfg.cRim),
    hexToRgb(cfg.cMid2),
    hexToRgb(cfg.cMid1),
    hexToRgb(cfg.cCore),
  ];

  for (let y = 0; y < PX_H; y++) {
    for (let x = 0; x < PX_W; x++) {
      const idx = (y * PX_W + x) * 4;
      const v = d[idx + 3] / 255;
      const bayer = (BAYER4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
      const level = v * 4.2 + (bayer - 0.5) * 0.65 - cfg.erosion * 0.45;
      if (level < 0.45) {
        d[idx + 3] = 0;
        continue;
      }
      const pIdx = clamp(Math.floor(level - 0.45), 0, 3);
      const col = pal[pIdx];
      d[idx] = col[0];
      d[idx + 1] = col[1];
      d[idx + 2] = col[2];
      d[idx + 3] = 255;
    }
  }
  _pxCtx.putImageData(img, 0, 0);

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.globalCompositeOperation = 'source-over';
  ctx.drawImage(_pxCv, 0, 0, W, H);
  ctx.restore();
}

/**
 * METHOD 9: Analytical SDF Concentric Energy Rings & Smooth Wave Bloom (zero sharp spikes)
 */
export function drawSdfNeonVFX(ctx, ev, cfg) {
  const t = cfg.fps > 0 ? Math.floor(ev.age * cfg.fps) / cfg.fps : ev.age;
  const sc = cfg.scale;
  const uAll = clamp(ev.age / ev.dur, 0, 1);
  const fadeAll = uAll < 0.08 ? uAll / 0.08 : uAll < 0.76 ? 1 : 1 - (uAll - 0.76) / 0.24;

  const drawSmoothRing = (cx, cy, rx, ry, thick, colOuter, colInner, alpha) => {
    if (alpha <= 0.01 || rx <= 2) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalCompositeOperation = 'lighter';
    // Soft bloom halo
    ctx.strokeStyle = colOuter;
    ctx.globalAlpha = alpha * 0.42 * cfg.glow;
    ctx.lineWidth = thick * 3.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.stroke();
    // Sharp SDF smooth boundary
    ctx.strokeStyle = colInner;
    ctx.globalAlpha = alpha * 0.88;
    ctx.lineWidth = thick * 1.1;
    ctx.stroke();
    // Inner core hairline
    ctx.strokeStyle = cfg.cCore;
    ctx.globalAlpha = alpha * 0.92;
    ctx.lineWidth = Math.max(1.2, thick * 0.42);
    ctx.stroke();
    ctx.restore();
  };

  const drawSoftOrb = (cx, cy, rad, alpha) => {
    if (alpha <= 0.01 || rad <= 1) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    g.addColorStop(0, cfg.cCore);
    g.addColorStop(0.32, cfg.cMid1);
    g.addColorStop(0.68, cfg.cMid2);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha * 0.88;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, TAU);
    ctx.fill();
    ctx.restore();
  };

  if (ev.id === 'fireball' && ev.fb) {
    const fb = ev.fb, flyAge = ev.age - fb.chargeDur;
    if (flyAge >= 0 && !fb.hitDone && fb.coreX !== undefined) {
      drawSoftOrb(fb.coreX, fb.coreY, 36 * sc, 0.95);
      for (let r = 0; r < 3; r++) {
        const p = (t * 3.4 * cfg.flow + r / 3) % 1;
        drawSmoothRing(fb.coreX - p * 44 * sc, fb.coreY - (cfg.ruleWorldFluid ? p * 18 : 0), lerp(14, 34, p) * sc, lerp(22, 42, p) * sc, 3.2 * sc, cfg.cRim, cfg.cMid1, (1 - p) * 0.88);
      }
    } else if (fb.hitDone && fb.boomAge < fb.boomDur) {
      const bu = clamp(fb.boomAge / fb.boomDur, 0, 1);
      const fade = 1 - Math.pow(bu, 1.4);
      drawSoftOrb(fb.tx, ev.groundY - 12, lerp(64, 18, bu) * sc, fade);
      for (let r = 0; r < 4; r++) {
        const ru = clamp(bu * 1.4 - r * 0.16, 0, 1);
        if (ru <= 0 || ru >= 1) continue;
        const rad = lerp(18, 132, easeOutCubic(ru)) * sc;
        drawSmoothRing(fb.tx, ev.groundY - r * 8 * ru, rad, rad * 0.44, lerp(7, 2, ru) * sc, cfg.cRim, r % 2 === 0 ? cfg.cMid1 : cfg.cMid2, (1 - ru) * 0.92);
      }
    }
  } else if (ev.id === 'frost_ring') {
    for (let r = 0; r < 5; r++) {
      const p = (t * 1.25 * cfg.flow + r / 5) % 1;
      const rad = lerp(28, 134, p) * sc;
      drawSmoothRing(ev.tx, ev.groundY - p * 74 * sc, rad, rad * 0.40, lerp(5.5, 2, p) * sc, cfg.cRim, cfg.cMid1, Math.sin(p * Math.PI) * fadeAll * 0.92);
    }
  } else if (ev.id === 'chain_bolt') {
    for (let k = 1; k < ev.chainNodes.length; k++) {
      const n = ev.chainNodes[k];
      if (!n.hitDone || n.hitAge > 0.55) continue;
      const nu = n.hitAge / 0.55;
      drawSoftOrb(n.x, n.y, lerp(28, 8, nu) * sc, 1 - nu);
      drawSmoothRing(n.x, n.y, lerp(12, 54, easeOutCubic(nu)) * sc, lerp(10, 44, easeOutCubic(nu)) * sc, 3.2 * sc, cfg.cRim, cfg.cMid1, 1 - nu);
    }
  } else if (ev.id === 'arcane_ray') {
    const bAge = ev.age - cfg.chargeDur;
    if (bAge >= 0) {
      const bu = clamp(bAge / Math.max(0.2, cfg.impactDur), 0, 1);
      const fade = bu < 0.08 ? bu / 0.08 : bu < 0.68 ? 1 : 1 - (bu - 0.68) / 0.32;
      const ext = easeOutQuint(clamp(bAge / 0.08, 0, 1));
      const ex = lerp(ev.hx, ev.beamEndX, ext);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.strokeStyle = cfg.cRim; ctx.globalAlpha = fade * 0.45 * cfg.glow; ctx.lineWidth = 44 * sc;
      ctx.beginPath(); ctx.moveTo(ev.hx, ev.hy); ctx.lineTo(ex, ev.beamEndY); ctx.stroke();
      ctx.strokeStyle = cfg.cMid1; ctx.globalAlpha = fade * 0.85; ctx.lineWidth = 18 * sc; ctx.stroke();
      ctx.strokeStyle = cfg.cCore; ctx.globalAlpha = fade * 0.96; ctx.lineWidth = 7 * sc; ctx.stroke();
      ctx.restore();
      for (let r = 0; r < 5; r++) {
        const p = (t * 2.4 * cfg.flow + r / 5) % 1;
        const rx = lerp(ev.hx, ex, p);
        drawSmoothRing(rx, ev.hy, 12 * sc, (28 + 10 * Math.sin(p * Math.PI)) * sc, 3.4 * sc, cfg.cRim, cfg.cMid1, fade * Math.sin(p * Math.PI));
      }
    }
  } else if (ev.id === 'star_judge') {
    const dropStart = cfg.chargeDur, dropDur = Math.max(0.18, cfg.flightDur), impactAt = dropStart + dropDur;
    drawSmoothRing(ev.tx, 46, 94 * sc, 26 * sc, 4 * sc, cfg.cRim, cfg.cMid1, fadeAll * 0.88);
    if (ev.age < impactAt) {
      const st = ev.age < dropStart ? 0 : clamp((ev.age - dropStart) / dropDur, 0, 1);
      const cy = lerp(52, ev.groundY - 12, Math.pow(st, 1.45));
      drawSoftOrb(ev.tx, cy, 38 * sc, 0.96);
      drawSmoothRing(ev.tx, cy, 46 * sc, 16 * sc, 3.6 * sc, cfg.cRim, cfg.cMid2, 0.86);
    } else {
      const iu = clamp((ev.age - impactAt) / Math.max(0.25, cfg.impactDur), 0, 1);
      const fade = 1 - Math.pow(iu, 1.35);
      drawSoftOrb(ev.tx, ev.groundY - 16, lerp(78, 18, iu) * sc, fade);
      for (let r = 0; r < 5; r++) {
        const ru = clamp(iu * 1.35 - r * 0.14, 0, 1);
        if (ru <= 0 || ru >= 1) continue;
        const rad = lerp(24, 152, easeOutCubic(ru)) * sc;
        drawSmoothRing(ev.tx, ev.groundY - r * 14 * ru, rad, rad * 0.42, lerp(7.5, 2, ru) * sc, cfg.cRim, cfg.cMid1, (1 - ru) * 0.92);
      }
    }
  }
}

/**
 * METHOD 10: 3D Perspective-Projected Vortex & Helical Ribbons (Effekseer WebGL style)
 */
export function drawEffekseer3DVFX(ctx, ev, cfg) {
  const t = cfg.fps > 0 ? Math.floor(ev.age * cfg.fps) / cfg.fps : ev.age;
  const sc = cfg.scale;
  const uAll = clamp(ev.age / ev.dur, 0, 1);
  const fadeAll = uAll < 0.08 ? uAll / 0.08 : uAll < 0.76 ? 1 : 1 - (uAll - 0.76) / 0.24;

  // True 3D camera projection helper (camPitch = ~32 deg, focal = 340)
  const FOCAL = 340;
  const pitch = 0.56;
  const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
  const project = (ox, oy, x, y, z) => {
    const ry = y * cosP - z * sinP;
    const rz = y * sinP + z * cosP;
    const persp = FOCAL / Math.max(80, FOCAL + rz);
    return { sx: ox + x * persp, sy: oy + ry * persp, s: persp, z: rz };
  };

  const draw3DHelix = (ox, oy, r0, r1, h0, h1, turns, spin, width, col, alpha) => {
    if (alpha <= 0.02) return;
    const segs = 72;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const f = i / segs;
      const a = spin + f * turns * TAU;
      const r = lerp(r0, r1, f) * sc;
      const y = lerp(h0, h1, f) * sc;
      pts.push(project(ox, oy, Math.cos(a) * r, y, Math.sin(a) * r));
    }
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (let i = 0; i < segs; i++) {
      const p0 = pts[i], p1 = pts[i + 1];
      const f = i / segs;
      const depthAlpha = clamp((p0.s - 0.65) * 1.8, 0.22, 1.0);
      const taper = Math.sin(f * Math.PI);
      ctx.strokeStyle = col;
      ctx.globalAlpha = alpha * taper * depthAlpha * 0.72 * cfg.glow;
      ctx.lineWidth = Math.max(1.2, width * p0.s * taper * 1.8);
      ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();

      ctx.strokeStyle = cfg.cCore;
      ctx.globalAlpha = alpha * taper * depthAlpha * 0.85;
      ctx.lineWidth = Math.max(0.8, width * p0.s * taper * 0.55);
      ctx.stroke();
    }
    ctx.restore();
  };

  const draw3DOrbCloud = (ox, oy, count, radMax, hMax, spin, alpha) => {
    const orbs = [];
    for (let k = 0; k < count; k++) {
      const f = (k + 0.5) / count;
      const a = spin * (1 + (k % 3) * 0.25) + k * 2.39996;
      const r = radMax * (0.28 + 0.72 * Math.sqrt(f)) * sc;
      const y = -((f * hMax + t * 55 * cfg.flow) % Math.max(16, hMax)) * sc;
      const p = project(ox, oy, Math.cos(a) * r, y, Math.sin(a) * r);
      orbs.push({ ...p, sz: (4.5 + (k % 4) * 2.2) * sc * p.s, col: k % 3 === 0 ? cfg.cCore : k % 3 === 1 ? cfg.cMid1 : cfg.cMid2 });
    }
    orbs.sort((a, b) => b.z - a.z);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < orbs.length; i++) {
      const o = orbs[i];
      const g = ctx.createRadialGradient(o.sx, o.sy, 0, o.sx, o.sy, o.sz * 2.2);
      g.addColorStop(0, cfg.cCore);
      g.addColorStop(0.45, o.col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = alpha * clamp(o.s, 0.35, 1.0);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(o.sx, o.sy, o.sz * 2.2, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  };

  if (ev.id === 'fireball' && ev.fb) {
    const fb = ev.fb, flyAge = ev.age - fb.chargeDur;
    if (flyAge >= 0 && !fb.hitDone && fb.coreX !== undefined) {
      draw3DHelix(fb.coreX - 18 * sc, fb.coreY, 26, 8, 0, 0, 2.2, -t * 14 * cfg.flow, 6.5 * sc, cfg.cMid1, 0.92);
      draw3DOrbCloud(fb.coreX - 24 * sc, fb.coreY + 8, 18, 36, 26, t * 9, 0.88);
    } else if (fb.hitDone && fb.boomAge < fb.boomDur) {
      const bu = clamp(fb.boomAge / fb.boomDur, 0, 1);
      const fade = 1 - Math.pow(bu, 1.35);
      const rNow = lerp(24, 118, easeOutCubic(bu));
      draw3DHelix(fb.tx, ev.groundY, rNow * 0.4, rNow, 0, -135 * bu, 2.5, t * 8 * cfg.flow, 8.5 * sc, cfg.cMid2, fade);
      draw3DHelix(fb.tx, ev.groundY, rNow * 0.7, rNow * 0.3, -10, -110 * bu, 2.0, -t * 10 * cfg.flow + 2.0, 6.5 * sc, cfg.cMid1, fade);
      draw3DOrbCloud(fb.tx, ev.groundY, 26, rNow, 130, t * 6, fade * 0.92);
    }
  } else if (ev.id === 'frost_ring') {
    draw3DHelix(ev.tx, ev.groundY, 44, 118, 0, -135, 3.0, t * 7 * cfg.flow, 8.0 * sc, cfg.cMid1, fadeAll);
    draw3DHelix(ev.tx, ev.groundY, 108, 52, -10, -115, 2.4, t * 9 * cfg.flow + Math.PI, 6.0 * sc, cfg.cMid2, fadeAll * 0.9);
    draw3DOrbCloud(ev.tx, ev.groundY, 32, 118, 130, t * 5.5, fadeAll * 0.88);
  } else if (ev.id === 'chain_bolt') {
    for (let k = 1; k < ev.chainNodes.length; k++) {
      const n = ev.chainNodes[k];
      if (!n.hitDone || n.hitAge > 0.55) continue;
      const nu = n.hitAge / 0.55;
      draw3DHelix(n.x, n.y + 12, 18, 52 * nu + 16, 0, -56, 2.0, t * 14 + n.seed, 5.2 * sc, cfg.cMid1, 1 - nu);
      draw3DOrbCloud(n.x, n.y + 10, 12, 46, 52, t * 11, 1 - nu);
    }
  } else if (ev.id === 'arcane_ray') {
    const bAge = ev.age - cfg.chargeDur;
    if (bAge >= 0) {
      const bu = clamp(bAge / Math.max(0.2, cfg.impactDur), 0, 1);
      const fade = bu < 0.08 ? bu / 0.08 : bu < 0.68 ? 1 : 1 - (bu - 0.68) / 0.32;
      const ext = easeOutQuint(clamp(bAge / 0.08, 0, 1));
      const len = (ev.beamEndX - ev.hx) * ext;
      for (let h = 0; h < 2; h++) {
        const segs = 32;
        const pts = [];
        for (let i = 0; i <= segs; i++) {
          const f = i / segs;
          const a = f * 4.5 * TAU - t * 18 * cfg.flow + h * Math.PI;
          const rad = (24 + 10 * Math.sin(f * Math.PI)) * sc;
          pts.push(project(ev.hx + f * len, ev.hy, 0, Math.sin(a) * rad, Math.cos(a) * rad));
        }
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        for (let i = 0; i < segs; i++) {
          const p0 = pts[i], p1 = pts[i + 1];
          ctx.strokeStyle = h === 0 ? cfg.cMid1 : cfg.cMid2;
          ctx.globalAlpha = fade * clamp(p0.s, 0.35, 1.0) * 0.85;
          ctx.lineWidth = Math.max(1.5, 7.5 * p0.s * sc);
          ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();
        }
        ctx.restore();
      }
      draw3DOrbCloud(ev.tx, ev.groundY, 18, 66, 60, t * 8, fade * 0.85);
    }
  } else if (ev.id === 'star_judge') {
    const dropStart = cfg.chargeDur, dropDur = Math.max(0.18, cfg.flightDur), impactAt = dropStart + dropDur;
    draw3DHelix(ev.tx, 52, 108, 22, 0, 12, 2.5, t * 6 * cfg.flow, 6.5 * sc, cfg.cMid1, fadeAll * 0.88);
    if (ev.age >= impactAt) {
      const iu = clamp((ev.age - impactAt) / Math.max(0.25, cfg.impactDur), 0, 1);
      const fade = 1 - Math.pow(iu, 1.35);
      const rNow = lerp(28, 146, easeOutCubic(iu));
      draw3DHelix(ev.tx, ev.groundY, rNow * 0.35, rNow, 0, -165 * iu, 3.0, t * 9 * cfg.flow, 9.0 * sc, cfg.cMid1, fade);
      draw3DHelix(ev.tx, ev.groundY, rNow, rNow * 0.25, 0, -140 * iu, 2.5, -t * 7 * cfg.flow + 1.5, 7.0 * sc, cfg.cMid2, fade);
      draw3DOrbCloud(ev.tx, ev.groundY, 34, rNow, 155, t * 6, fade * 0.92);
    }
  }
}
