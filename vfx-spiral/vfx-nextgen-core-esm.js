/**
 * Shared Next-Gen VFX Core (Texture Atlas + Singleton WebGL Fluid Renderer + Optical Primitives)
 * Used by all 4 AAA Element Packs (Fire, Ice, Lightning, Arcane - 24 Spells total).
 *
 * Strictly uses ONLY:
 *   - Approved optical/ground primitives (P01 Magic Circle, P02 Soft Ripple, P03 Shadow Bed, P12 Soft Bokeh)
 *   - 14 Hand-Painted True-Alpha VFX Textures (Flame, Smoke, Burst, Meteor, Ice Crystal, Frost Burst,
 *     Plasma Orb, Solar Burst, Galaxy Nebula, Arcane Wisp, Cute Arcane Familiar)
 *   - 5 Real-Time WebGL GLSL Fluid Shaders (Fluid Beam, Volumetric Shafts, Aurora, Shield Dome, Plasma Lightning)
 * ZERO Canvas 2D vector polygons, ZERO fillTaperedRibbon stripes, ZERO 3-circle cartoon blobs!
 */

import { createWebGLFluidVfx } from '../vfx-pilot/webgl-fluid-vfx-esm.js';

export const PI = Math.PI;
export const TAU = Math.PI * 2;

export function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function easeOutCubic(t) { const u = 1 - clamp(t, 0, 1); return 1 - u * u * u; }
export function easeOutQuint(t) { const u = 1 - clamp(t, 0, 1); return 1 - u * u * u * u * u; }
export function easeInOutQuad(t) { const x = clamp(t, 0, 1); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
export function aoeMul(tier) { return tier >= 3 ? 1.38 : tier >= 2 ? 1.30 : tier >= 1 ? 1.12 : 1.0; }

export function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Singleton lazy-loaded painted VFX texture atlas (resolves cleanly relative to module URL!)
const TEX_MANIFEST = {
  flameWisp: 'tex-flame-wisp.png',
  fireBurst: 'tex-fire-burst.png',
  meteorRock: 'tex-meteor-rock.png',
  smokeFire: 'tex-smoke-fire.png',
  smokeArcane: 'tex-smoke-arcane.png',
  smokeFrost: 'tex-smoke-frost.png',
  smokeGold: 'tex-smoke-gold.png',
  smokeEmerald: 'tex-smoke-emerald.png',
  iceCrystal: 'tex-ice-crystal.png',
  frostBurst: 'tex-frost-burst.png',
  plasmaOrb: 'tex-plasma-orb.png',
  solarBurst: 'tex-solar-burst.png',
  galaxy: 'tex-galaxy-nebula.png',
  arcaneWisp: 'tex-arcane-wisp.png',
  familiar: 'tex-arcane-familiar.png',
};

let sharedTex = null;
let sharedTexReadyPromise = null;

export function getVfxTextures() {
  if (!sharedTex) {
    sharedTex = {};
    if (typeof Image !== 'undefined') {
      const base = new URL('../vfx-pilot/', import.meta.url).href;
      const loaders = Object.entries(TEX_MANIFEST).map(([key, file]) => new Promise((res) => {
        const im = new Image();
        im.onload = () => { sharedTex[key] = im; res(im); };
        im.onerror = () => { sharedTex[key] = null; res(null); };
        im.src = base + file;
      }));
      sharedTexReadyPromise = Promise.all(loaders).then(() => sharedTex);
    } else {
      sharedTexReadyPromise = Promise.resolve(sharedTex);
    }
  }
  return sharedTex;
}

export function waitForVfxTextures() {
  getVfxTextures();
  return sharedTexReadyPromise;
}

// Singleton offscreen WebGL Fluid Shader renderer (shared across all 4 packs)
let sharedFluid = null;
export function getWebGLFluid() {
  if (!sharedFluid && typeof document !== 'undefined') {
    sharedFluid = createWebGLFluidVfx(720, 405);
  }
  return sharedFluid;
}

// Approved Optical & Ground Primitives (P02, P03, P12)
export function drawShadowBed(ctx, x, y, rx, ry, innerRgba, midRgba, alpha) {
  if (alpha <= 0.01 || rx < 4) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / Math.max(1, rx));
  ctx.globalAlpha = clamp(alpha, 0, 1);
  const g = ctx.createRadialGradient(0, 0, rx * 0.06, 0, 0, rx);
  g.addColorStop(0, innerRgba);
  g.addColorStop(0.55, midRgba);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill();
  ctx.restore();
}

export function drawOpticalBloom(ctx, x, y, r, c0, c1, c2, alpha) {
  if (alpha <= 0.01 || r < 2) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 0.4, x, y, r);
  g.addColorStop(0, c0);
  g.addColorStop(0.32, c1);
  g.addColorStop(0.70, c2);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.restore();
}

export function drawBokehOrb(ctx, x, y, r, coreCol, midCol, alpha) {
  if (alpha <= 0.01 || r < 0.6) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.globalCompositeOperation = 'lighter';
  const hr = r * 2.4;
  const g = ctx.createRadialGradient(x, y, 0.2, x, y, hr);
  g.addColorStop(0, coreCol);
  g.addColorStop(0.42, midCol);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, hr, 0, TAU); ctx.fill();
  ctx.restore();
}

export function drawSoftRipple(ctx, x, y, r, squash, midCol, coreCol, lw, alpha) {
  if (alpha <= 0.01 || r < 4) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, squash);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(alpha * 0.56, 0, 1);
  ctx.strokeStyle = midCol;
  ctx.lineWidth = lw * 2.3;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  ctx.globalAlpha = clamp(alpha * 0.90, 0, 1);
  ctx.strokeStyle = coreCol;
  ctx.lineWidth = Math.max(0.9, lw * 0.72);
  ctx.stroke();
  ctx.restore();
}

export function drawSprite(ctx, img, x, y, w, h, rot = 0, alpha = 1, additive = false, flipX = false) {
  if (!img || !img.complete || img.naturalWidth <= 0 || alpha <= 0.008 || w < 1 || h < 1) return;
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  if (flipX) ctx.scale(-1, 1);
  ctx.globalAlpha = clamp(alpha, 0, 1);
  if (additive) ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(img, -w * 0.5, -h * 0.5, w, h);
  ctx.restore();
}

// Reusable Living Textured Particle Pool
export function createParticlePool(maxCount = 320) {
  const list = [];

  function emit(p) {
    list.push({
      age: 0,
      life: p.life || 0.45,
      tex: p.tex || null,      // texture key in sharedTex, or 'bokeh'
      layer: p.layer || 'mid', // 'back' (smoke), 'mid' (wisps/crystals), 'front' (bokeh/additive)
      x: p.x, y: p.y,
      vx: p.vx || 0, vy: p.vy || 0,
      drag: p.drag ?? 0.94,
      grav: p.grav || 0,
      curl: p.curl || 0,
      curlPhase: p.curlPhase || 0,
      w0: p.w0 ?? p.size0 ?? 24,
      w1: p.w1 ?? p.size1 ?? 54,
      h0: p.h0 ?? p.size0 ?? 24,
      h1: p.h1 ?? p.size1 ?? 54,
      rot: p.rot || 0,
      vrot: p.vrot || 0,
      alpha: p.alpha ?? 0.9,
      additive: Boolean(p.additive),
      col: p.col || '#ffffff',
    });
    if (list.length > maxCount) list.shift();
  }

  function update(dt) {
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.age += dt;
      if (p.age >= p.life) { list.splice(i, 1); continue; }
      const d = Math.pow(p.drag, dt * 60);
      p.vx *= d;
      p.vy = p.vy * d + p.grav * dt;
      if (p.curl) {
        p.x += Math.sin(p.age * 11 + p.curlPhase) * p.curl * dt;
        p.y += Math.cos(p.age * 9 + p.curlPhase) * p.curl * 0.6 * dt;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;
    }
  }

  function drawLayer(ctx, layer) {
    const texMap = getVfxTextures();
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (p.layer !== layer) continue;
      const f = p.age / p.life;
      const e = easeOutCubic(f);
      const w = lerp(p.w0, p.w1, e);
      const h = lerp(p.h0, p.h1, e);
      const env = Math.sin(clamp(f, 0, 1) * PI);
      if (p.tex === 'bokeh') {
        drawBokehOrb(ctx, p.x, p.y, w, '#ffffff', p.col, p.alpha * (1 - f));
      } else {
        drawSprite(ctx, texMap[p.tex], p.x, p.y, w, h, p.rot, p.alpha * env * (1 - f * 0.25), p.additive);
      }
    }
  }

  function clear() { list.length = 0; }

  return { emit, update, drawLayer, clear, get count() { return list.length; } };
}
