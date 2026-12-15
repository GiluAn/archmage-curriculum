/**
 * Next-Gen AAA Ice Element 6-Spell VFX Engine (Texture-Particle + WebGL Fluid Shaders)
 * ZERO Canvas 2D vector triangles, ZERO flat ice polygons, ZERO soap-bubble circles!
 *
 * Covers all 6 Ice spells in archmage-codex.html v2.0.0:
 *   ice_shard (일반), frost_thorn (고급), frost_ring (레어),
 *   frost_sanct (에픽), glacial_age (전설), eternal_zero (신화)
 */

import { drawArcaneMagicCircle } from './arcane-circle-esm.js';
import {
  PI, TAU, clamp, lerp, easeOutCubic, easeOutQuint, easeInOutQuad, aoeMul, mulberry32,
  getVfxTextures, getWebGLFluid,
  drawShadowBed, drawOpticalBloom, drawBokehOrb, drawSoftRipple, drawSprite, createParticlePool,
} from './vfx-nextgen-core-esm.js';

export function createIcePackEngine(unitInit = 1.0) {
  let baseUnit = unitInit || 1.0;
  const pool = createParticlePool(340);

  const shardEvents = [];
  const thornEvents = [];
  const ringEvents = [];
  const sanctEvents = [];
  const glacialEvents = [];
  const zeroEvents = [];

  function setUnit(u) { baseUnit = Math.max(0.5, u || 1); }

  function clear() {
    pool.clear();
    shardEvents.length = 0;
    thornEvents.length = 0;
    ringEvents.length = 0;
    sanctEvents.length = 0;
    glacialEvents.length = 0;
    zeroEvents.length = 0;
  }

  function burstFrostMist(x, y, scale, u, rand, big) {
    const mCnt = big ? 10 : 5;
    for (let i = 0; i < mCnt; i++) {
      const a = (i / mCnt) * TAU + rand() * 0.4;
      const spd = lerp(26, (big ? 102 : 68) * scale, rand()) * u;
      pool.emit({
        tex: 'smokeFrost', layer: 'back',
        x: x + Math.cos(a) * 10 * u, y: y + Math.sin(a) * 6 * u,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.52 - lerp(12, 36, rand()) * u,
        drag: 0.92, life: lerp(0.42, 0.72, rand()),
        size0: lerp(38, 62, rand()) * scale * u, size1: lerp(88, 128, rand()) * scale * u,
        rot: rand() * TAU, vrot: (rand() - 0.5) * 1.4, alpha: 0.62,
      });
    }
    for (let k = 0; k < (big ? 22 : 10); k++) {
      const a = rand() * TAU;
      const spd = lerp(38, 140 * scale, rand()) * u;
      pool.emit({
        tex: 'bokeh', layer: 'front', x, y,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.58 - lerp(18, 68, rand()) * u,
        grav: 28 * u, drag: 0.95, life: lerp(0.36, 0.74, rand()),
        size0: lerp(1.8, 4.0, rand()) * u, size1: 0.5 * u,
        col: k % 2 === 0 ? '#9ef4ff' : '#58b4ff', alpha: 0.95,
      });
    }
  }

  // -------------------------------------------------------------------------
  // 1) ICE SHARD (빙결 파편 - 일반): Fan Volley of Painted Translucent Ice Crystals
  // -------------------------------------------------------------------------
  function spawnIceShard(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 2101);
    const u = baseUnit, scale = aoeMul(tier);
    const count = tier === 0 ? 3 : tier <= 2 ? 5 : 7;
    const baseAng = Math.atan2(targetPt.y - heroPt.y, targetPt.x - heroPt.x);
    const shards = [];
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
      const sx = heroPt.x + 12 * u, sy = heroPt.y - 6 * u + f * 6 * u;
      const tx = targetPt.x + f * 24 * scale * u + (rand() - 0.5) * 14 * u;
      const ty = targetPt.y + f * 26 * scale * u + (rand() - 0.5) * 12 * u;
      shards.push({
        sx, sy,
        mx: lerp(sx, tx, 0.5) + Math.cos(baseAng + PI * 0.5) * f * 26 * u,
        my: lerp(sy, ty, 0.5) + Math.sin(baseAng + PI * 0.5) * f * 18 * u - 8 * u,
        tx, ty,
        delay: Math.abs(f) * 0.055 + (i % 2) * 0.015,
        flyDur: 0.24,
        size: lerp(38, 48, rand()) * (0.9 + tier * 0.07) * u,
        emitAcc: 0, hitDone: false,
      });
    }
    shardEvents.push({
      tier, scale, unit: u, age: 0, dur: 0.96,
      x: targetPt.x, y: targetPt.y, shards, impacts: [], rand, onBeat,
    });
    if (shardEvents.length > 6) shardEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 2) FROST THORN (서리 가시 - 고급): Erupting Painted Glacier Crystal Spires (ZERO forward beam!)
  // -------------------------------------------------------------------------
  function spawnFrostThorn(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 2201);
    const u = baseUnit, scale = aoeMul(tier);
    const count = tier === 0 ? 3 : tier <= 2 ? 5 : 7;
    const spires = [];
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
      spires.push({
        x: targetPt.x + f * 52 * scale * u + (rand() - 0.5) * 16 * u,
        y: targetPt.y + ((i % 3) - 1) * 16 * scale * u + (rand() - 0.5) * 8 * u,
        h: lerp(68, 108, 1 - Math.abs(f) * 0.45) * (0.88 + tier * 0.08) * scale * u,
        tilt: f * 0.34 + (rand() - 0.5) * 0.14,
        delay: Math.abs(f) * 0.08 + i * 0.018,
        flip: i % 2 === 0,
        hitDone: false,
      });
    }
    thornEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.06,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 12 * u,
      spires, rand, onBeat,
    });
    if (thornEvents.length > 5) thornEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 3) FROST RING (서리 폭풍 - 레어): Blooming Painted Ice-Flower Lotus Bouquet
  // -------------------------------------------------------------------------
  function spawnFrostRing(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 2301);
    const u = baseUnit, scale = aoeMul(tier);
    const petalCount = tier === 0 ? 5 : tier === 1 ? 7 : tier === 2 ? 9 : 11;
    const petals = [];
    for (let i = 0; i < petalCount; i++) {
      const a = (i / petalCount) * TAU + rand() * 0.25;
      petals.push({
        ang: a,
        dist: lerp(26, 56, rand()) * scale * u,
        h: lerp(66, 102, rand()) * (0.9 + tier * 0.07) * scale * u,
        tilt: Math.cos(a) * 0.48,
        delay: 0.04 + (i % 3) * 0.03,
        flip: i % 2 === 0,
      });
    }
    ringEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.18,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 12 * u,
      petals, pulses: tier >= 1 ? 2 : 1, hit1: false, hit2: false, rand, onBeat,
    });
    if (ringEvents.length > 5) ringEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 4) FROST SANCTUARY (빙결 성역진 - 에픽): WebGL Glacial Sanctuary Dome + Frost Waves
  // -------------------------------------------------------------------------
  function spawnFrostSanct(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 2401);
    const u = baseUnit, scale = aoeMul(tier);
    const crystals = [];
    const cnt = 4 + tier * 2;
    for (let i = 0; i < cnt; i++) {
      const a = (i / cnt) * TAU;
      crystals.push({
        ang: a,
        dist: (44 + tier * 6) * scale * u,
        h: lerp(56, 82, rand()) * scale * u,
        tilt: Math.cos(a) * 0.36,
      });
    }
    sanctEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.24,
      heroX: heroPt.x, heroY: heroPt.y - 6 * u, heroGroundY: heroPt.y + 14 * u,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 12 * u,
      crystals, pulses: tier >= 1 ? 2 : 1, hit1: false, hit2: false, emitAcc: 0, rand, onBeat,
    });
    if (sanctEvents.length > 5) sanctEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 5) GLACIAL AGE (절대영도 빙하 - 전설): WebGL Blizzard Beam + Asymmetric Glacier Mountain
  // -------------------------------------------------------------------------
  function spawnGlacialAge(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 2501);
    const u = baseUnit, scale = aoeMul(tier);
    // Asymmetric 3-tier majestic glacier mountain (tall central peak + terraced shoulders!)
    const peaks = [
      { ox: 0, oy: -4, h: 132, tilt: 0.03, delay: 0.14 },
      { ox: -28, oy: 4, h: 102, tilt: -0.22, delay: 0.17 },
      { ox: 30, oy: 6, h: 98, tilt: 0.24, delay: 0.18 },
      { ox: -52, oy: 12, h: 72, tilt: -0.40, delay: 0.22 },
      { ox: 54, oy: 12, h: 74, tilt: 0.38, delay: 0.23 },
      { ox: -14, oy: 14, h: 86, tilt: -0.10, delay: 0.20 },
      { ox: 18, oy: 16, h: 82, tilt: 0.14, delay: 0.21 },
    ].slice(0, 4 + tier).map((pk, idx) => ({
      x: targetPt.x + pk.ox * scale * u,
      y: targetPt.y + pk.oy * scale * u,
      h: pk.h * (0.88 + tier * 0.07) * scale * u,
      tilt: pk.tilt,
      delay: pk.delay,
      flip: idx % 2 === 1,
    }));
    glacialEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.24,
      x0: heroPt.x + 14 * u, y0: heroPt.y - 6 * u,
      tx: targetPt.x, ty: targetPt.y - 4 * u, groundY: targetPt.y + 14 * u,
      beamDur: 0.68,
      peaks, hit1: false, hit2: false, emitAcc: 0, rand, onBeat,
    });
    if (glacialEvents.length > 4) glacialEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 6) ETERNAL ZERO (영원한 동토 - 신화): WebGL Northern Lights Aurora + Permafrost Pillars + Frozen Tundra
  // -------------------------------------------------------------------------
  function spawnEternalZero(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 2601);
    const u = baseUnit, scale = aoeMul(tier);
    const pCount = tier === 0 ? 5 : tier <= 2 ? 6 : 8;
    const skyX = targetPt.x, skyY = targetPt.y - 144 * u;
    const pillars = [];
    for (let i = 0; i < pCount; i++) {
      const f = (i / Math.max(1, pCount - 1)) * 2 - 1;
      const tx = targetPt.x + f * 78 * scale * u + (rand() - 0.5) * 14 * u;
      const ty = targetPt.y + ((i % 3) - 1) * 18 * scale * u + (rand() - 0.5) * 8 * u;
      pillars.push({
        tx, ty, delay: 0.10 + i * 0.045, dur: 0.66,
        w: lerp(13, 19, rand()) * (0.9 + tier * 0.06) * u,
        alt: i % 2 === 0,
        spireH: lerp(64, 96, rand()) * scale * u,
        tilt: f * 0.28,
        hitDone: false,
      });
    }
    zeroEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.44,
      skyX, skyY,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 14 * u,
      pillars, finalDone: false, rand, onBeat,
    });
    if (zeroEvents.length > 3) zeroEvents.shift();
  }

  function spawn(spellId, tier, heroPt, targetPt, seed, onBeat) {
    switch (spellId) {
      case 'ice_shard': return spawnIceShard(tier, heroPt, targetPt, seed, onBeat);
      case 'frost_thorn': return spawnFrostThorn(tier, heroPt, targetPt, seed, onBeat);
      case 'frost_ring': return spawnFrostRing(tier, heroPt, targetPt, seed, onBeat);
      case 'frost_sanct': return spawnFrostSanct(tier, heroPt, targetPt, seed, onBeat);
      case 'glacial_age': return spawnGlacialAge(tier, heroPt, targetPt, seed, onBeat);
      case 'eternal_zero': return spawnEternalZero(tier, heroPt, targetPt, seed, onBeat);
      default: return spawnIceShard(tier, heroPt, targetPt, seed, onBeat);
    }
  }

  // =========================================================================
  // UPDATE
  // =========================================================================
  function update(dt) {
    pool.update(dt);

    for (let i = shardEvents.length - 1; i >= 0; i--) {
      const ev = shardEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      for (let k = 0; k < ev.shards.length; k++) {
        const sh = ev.shards[k], t = ev.age - sh.delay;
        if (t < 0) continue;
        if (t < sh.flyDur) {
          const fu = t / sh.flyDur, inv = 1 - fu;
          const x = inv * inv * sh.sx + 2 * inv * fu * sh.mx + fu * fu * sh.tx;
          const y = inv * inv * sh.sy + 2 * inv * fu * sh.my + fu * fu * sh.ty;
          sh.emitAcc += dt * 42;
          while (sh.emitAcc >= 1) {
            sh.emitAcc -= 1;
            pool.emit({
              tex: 'smokeFrost', layer: 'back', x, y,
              vx: (rand() - 0.5) * 20 * u, vy: -lerp(8, 22, rand()) * u,
              life: lerp(0.22, 0.36, rand()), size0: 20 * u, size1: 48 * u,
              rot: rand() * TAU, alpha: 0.44,
            });
            pool.emit({
              tex: 'bokeh', layer: 'front', x, y,
              vx: (rand() - 0.5) * 28 * u, vy: (rand() - 0.5) * 28 * u,
              life: lerp(0.18, 0.32, rand()), size0: lerp(1.6, 3.2, rand()) * u, size1: 0.4 * u,
              col: '#a4f4ff', alpha: 0.92,
            });
          }
        } else if (!sh.hitDone) {
          sh.hitDone = true;
          ev.impacts.push({ x: sh.tx, y: sh.ty, age: 0, dur: 0.46, rot0: rand() * TAU });
          ev.onBeat?.({ x: sh.tx, y: sh.ty, dmgMul: 1 / ev.shards.length, shake: 1.8 + ev.tier * 0.45, stop: k === 0 ? 0.018 : 0, grand: ev.tier >= 3 && k === 0 });
          burstFrostMist(sh.tx, sh.ty, ev.scale * 0.72, u, rand, false);
        }
      }
      for (let m = ev.impacts.length - 1; m >= 0; m--) {
        ev.impacts[m].age += dt;
        if (ev.impacts[m].age >= ev.impacts[m].dur) ev.impacts.splice(m, 1);
      }
      if (ev.age >= ev.dur) shardEvents.splice(i, 1);
    }

    for (let i = thornEvents.length - 1; i >= 0; i--) {
      const ev = thornEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      for (let k = 0; k < ev.spires.length; k++) {
        const sp = ev.spires[k];
        if (!sp.hitDone && ev.age >= sp.delay + 0.08) {
          sp.hitDone = true;
          ev.onBeat?.({ x: sp.x, y: sp.y, dmgMul: 1 / ev.spires.length, shake: 2.2 + ev.tier * 0.5, stop: k === 0 ? 0.02 : 0, grand: ev.tier >= 3 && k === ev.spires.length - 1 });
          burstFrostMist(sp.x, sp.y, ev.scale * 0.65, u, rand, false);
        }
      }
      if (ev.age >= ev.dur) thornEvents.splice(i, 1);
    }

    for (let i = ringEvents.length - 1; i >= 0; i--) {
      const ev = ringEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      if (!ev.hit1 && ev.age >= 0.10) {
        ev.hit1 = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: ev.pulses > 1 ? 0.56 : 1.0, shake: 3.4 + ev.tier * 0.7, stop: 0.024, grand: ev.tier >= 2 });
        burstFrostMist(ev.x, ev.y, ev.scale * 1.05, u, rand, true);
      }
      if (ev.pulses > 1 && !ev.hit2 && ev.age >= 0.42) {
        ev.hit2 = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: 0.62, shake: 4.0 + ev.tier * 0.8, stop: 0.028, grand: ev.tier >= 3 });
        burstFrostMist(ev.x, ev.y, ev.scale * 1.15, u, rand, true);
      }
      if (ev.age >= ev.dur) ringEvents.splice(i, 1);
    }

    for (let i = sanctEvents.length - 1; i >= 0; i--) {
      const ev = sanctEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      if (!ev.hit1 && ev.age >= 0.14) {
        ev.hit1 = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: ev.pulses > 1 ? 0.55 : 1.0, shake: 3.2 + ev.tier * 0.7, stop: 0.024, grand: true });
        burstFrostMist(ev.x, ev.y, ev.scale, u, rand, true);
      }
      if (ev.pulses > 1 && !ev.hit2 && ev.age >= 0.48) {
        ev.hit2 = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: 0.60, shake: 3.8 + ev.tier * 0.8, stop: 0.026, grand: true });
        burstFrostMist(ev.x, ev.y, ev.scale * 1.12, u, rand, true);
      }
      if (ev.age < 0.85) {
        ev.emitAcc += dt * 18;
        while (ev.emitAcc >= 1) {
          ev.emitAcc -= 1;
          const side = rand() > 0.5 ? 1 : -1;
          pool.emit({
            tex: 'bokeh', layer: 'front',
            x: ev.heroX + side * lerp(18, 36, rand()) * u,
            y: ev.heroY + lerp(12, -4, rand()) * u,
            vx: side * 8 * u, vy: -lerp(24, 52, rand()) * u,
            life: lerp(0.36, 0.58, rand()), size0: lerp(1.8, 3.2, rand()) * u, size1: 0.4 * u,
            col: rand() > 0.45 ? '#66ffd2' : '#8cecff', alpha: 0.78,
          });
        }
      }
      if (ev.age >= ev.dur) sanctEvents.splice(i, 1);
    }

    for (let i = glacialEvents.length - 1; i >= 0; i--) {
      const ev = glacialEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      if (!ev.hit1 && ev.age >= 0.12) {
        ev.hit1 = true;
        ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.54, shake: 4.4 + ev.tier * 0.8, stop: 0.028, grand: true });
        burstFrostMist(ev.tx, ev.ty, ev.scale * 1.15, u, rand, true);
      }
      if (!ev.hit2 && ev.age >= 0.36) {
        ev.hit2 = true;
        ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.60, shake: 5.2 + ev.tier * 0.9, stop: 0.032, grand: true });
      }
      if (ev.age < ev.beamDur) {
        ev.emitAcc += dt * 52;
        while (ev.emitAcc >= 1) {
          ev.emitAcc -= 1;
          const f = rand();
          pool.emit({
            tex: 'bokeh', layer: 'front',
            x: lerp(ev.x0, ev.tx, f), y: lerp(ev.y0, ev.ty, f) + (rand() - 0.5) * 32 * u,
            vx: lerp(80, 180, rand()) * u, vy: (rand() - 0.5) * 34 * u,
            life: lerp(0.18, 0.34, rand()), size0: lerp(1.8, 3.8, rand()) * u, size1: 0.4 * u,
            col: rand() > 0.4 ? '#a6f8ff' : '#58c4ff', alpha: 0.94,
          });
        }
      }
      if (ev.age >= ev.dur) glacialEvents.splice(i, 1);
    }

    for (let i = zeroEvents.length - 1; i >= 0; i--) {
      const ev = zeroEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      for (let k = 0; k < ev.pillars.length; k++) {
        const pl = ev.pillars[k];
        if (!pl.hitDone && ev.age >= pl.delay + 0.06) {
          pl.hitDone = true;
          ev.onBeat?.({ x: pl.tx, y: pl.ty, dmgMul: 0.85 / ev.pillars.length, shake: 3.6 + ev.tier * 0.6, stop: k === 0 ? 0.024 : 0, grand: k === ev.pillars.length - 1 });
          burstFrostMist(pl.tx, pl.ty, ev.scale * 0.72, u, rand, false);
        }
      }
      if (ev.tier >= 3 && !ev.finalDone && ev.age >= 0.72) {
        ev.finalDone = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: 0.56, shake: 7.0, stop: 0.045, grand: true });
        burstFrostMist(ev.x, ev.y, ev.scale * 1.30, u, rand, true);
      }
      if (ev.age >= ev.dur) zeroEvents.splice(i, 1);
    }
  }

  // =========================================================================
  // DRAW BACK (Approved Ground Primitives: P01, P02, P03)
  // =========================================================================
  function drawBack(ctx) {
    for (let i = 0; i < shardEvents.length; i++) {
      const ev = shardEvents[i], u = ev.unit;
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur;
        drawShadowBed(ctx, im.x, im.y + 10 * u, 36 * ev.scale * u, 18 * ev.scale * u, 'rgba(10,30,68,0.52)', 'rgba(30,90,160,0.20)', 1 - bu);
        drawSoftRipple(ctx, im.x, im.y + 10 * u, lerp(12, 46 * ev.scale * u, easeOutQuint(bu)), 0.48, '#5ad6ff', '#eefcff', 2.2 * u, (1 - bu) * 0.88);
      }
    }

    for (let i = 0; i < thornEvents.length; i++) {
      const ev = thornEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.70 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.70) / 0.30);
      drawShadowBed(ctx, ev.x, ev.groundY, 82 * ev.scale * u, 38 * ev.scale * u, 'rgba(10,34,74,0.68)', 'rgba(34,114,196,0.28)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 60 * ev.scale * u, squash: 0.46, element: 'frost', grade: Math.min(5, ev.tier + 1), open: 1, fade: fade * 0.88, time: ev.age, unit: u });
    }

    for (let i = 0; i < ringEvents.length; i++) {
      const ev = ringEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.70 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.70) / 0.30);
      drawShadowBed(ctx, ev.x, ev.groundY, 96 * ev.scale * u, 44 * ev.scale * u, 'rgba(10,34,78,0.72)', 'rgba(36,120,210,0.30)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 72 * ev.scale * u, squash: 0.46, element: 'frost', grade: Math.min(5, ev.tier + 2), open: 1, fade: fade * 0.92, time: ev.age, unit: u });
      drawSoftRipple(ctx, ev.x, ev.groundY, lerp(18, 98 * ev.scale * u, easeOutQuint(clamp(uAll * 1.5, 0, 1))), 0.48, '#58dcff', '#ffffff', 2.8 * u, fade * 0.90);
    }

    for (let i = 0; i < sanctEvents.length; i++) {
      const ev = sanctEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.72 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.72) / 0.28);
      drawArcaneMagicCircle(ctx, { x: ev.heroX, y: ev.heroGroundY, radius: 44 * u, squash: 0.46, element: 'frost', grade: 4, open: 1, fade: fade * 0.88, time: ev.age, unit: u });
      drawShadowBed(ctx, ev.x, ev.groundY, 96 * ev.scale * u, 44 * ev.scale * u, 'rgba(10,38,68,0.70)', 'rgba(34,132,188,0.30)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 74 * ev.scale * u, squash: 0.46, element: 'frost', grade: 5, open: 1, fade: fade * 0.92, time: ev.age, unit: u });
      drawSoftRipple(ctx, ev.x, ev.groundY, lerp(20, 96 * ev.scale * u, easeOutQuint(clamp(uAll * 1.4, 0, 1))), 0.48, '#54f0d0', '#ffffff', 2.6 * u, fade * 0.88);
    }

    for (let i = 0; i < glacialEvents.length; i++) {
      const ev = glacialEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.72 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.72) / 0.28);
      drawShadowBed(ctx, ev.tx, ev.groundY, 108 * ev.scale * u, 50 * ev.scale * u, 'rgba(8,28,72,0.76)', 'rgba(30,114,204,0.34)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.tx, y: ev.groundY, radius: 82 * ev.scale * u, squash: 0.46, element: 'frost', grade: 5, open: 1, fade: fade * 0.94, time: ev.age, unit: u });
    }

    for (let i = 0; i < zeroEvents.length; i++) {
      const ev = zeroEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.74 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.74) / 0.26);
      drawShadowBed(ctx, ev.x, ev.groundY, 128 * ev.scale * u, 58 * ev.scale * u, 'rgba(8,32,68,0.78)', 'rgba(28,128,186,0.34)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 102 * ev.scale * u, squash: 0.46, element: 'frost', grade: 5, open: 1, fade: fade * 0.96, time: ev.age, unit: u });
      for (let k = 0; k < ev.pillars.length; k++) {
        const pl = ev.pillars[k], pa = ev.age - pl.delay;
        if (pa < 0.04 || pa > pl.dur) continue;
        const pu = (pa - 0.04) / (pl.dur - 0.04);
        drawSoftRipple(ctx, pl.tx, pl.ty + 10 * u, lerp(10, 48 * ev.scale * u, easeOutQuint(pu)), 0.48, pl.alt ? '#48f2c8' : '#58d4ff', '#ffffff', 2.2 * u, (1 - pu) * 0.88);
      }
    }
  }

  // Helper: Draw a painted glacier ice crystal rising smoothly from ground base `(x, y)`
  function drawPaintedCrystalSpire(ctx, tex, x, y, h, tilt, grow, alpha, flip) {
    if (!tex.iceCrystal || grow <= 0.01 || alpha <= 0.01) return;
    const curH = h * grow;
    const curW = curH * 0.68;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    if (flip) ctx.scale(-1, 1);
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.drawImage(tex.iceCrystal, -curW * 0.5, -curH * 0.90, curW, curH);
    ctx.restore();
  }

  // =========================================================================
  // DRAW FRONT
  // =========================================================================
  function drawFront(ctx) {
    const tex = getVfxTextures();
    const glFluid = getWebGLFluid();

    pool.drawLayer(ctx, 'back');

    // 1) Ice Shard
    for (let i = 0; i < shardEvents.length; i++) {
      const ev = shardEvents[i], u = ev.unit;
      for (let k = 0; k < ev.shards.length; k++) {
        const sh = ev.shards[k], t = ev.age - sh.delay;
        if (t < 0 || t >= sh.flyDur) continue;
        const fu = t / sh.flyDur, inv = 1 - fu;
        const x = inv * inv * sh.sx + 2 * inv * fu * sh.mx + fu * fu * sh.tx;
        const y = inv * inv * sh.sy + 2 * inv * fu * sh.my + fu * fu * sh.ty;
        const dx = 2 * inv * (sh.mx - sh.sx) + 2 * fu * (sh.tx - sh.mx);
        const dy = 2 * inv * (sh.my - sh.sy) + 2 * fu * (sh.ty - sh.my);
        const ang = Math.atan2(dy, dx) + PI * 0.5;
        drawSprite(ctx, tex.iceCrystal, x, y, sh.size * 0.72, sh.size, ang, 0.96, false);
        drawOpticalBloom(ctx, x, y, sh.size * 0.45, 'rgba(240,255,255,0.90)', 'rgba(104,228,255,0.62)', 'rgba(32,126,230,0.20)', 0.85);
      }
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, fade = 1 - Math.pow(bu, 1.35);
        const sz = lerp(30 * u, 92 * ev.scale * u, easeOutQuint(bu));
        drawSprite(ctx, tex.frostBurst, im.x, im.y - 4 * u, sz, sz, im.rot0 + im.age * 2.5, fade * 0.94, false);
        drawSprite(ctx, tex.frostBurst, im.x, im.y - 4 * u, sz * 0.78, sz * 0.78, -im.rot0 - im.age * 3.2, fade * 0.70, true);
      }
    }

    // 2) Frost Thorn (Painted Glacier Spires surging up from ground!)
    for (let i = 0; i < thornEvents.length; i++) {
      const ev = thornEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.68 ? 1 : 1 - easeInOutQuad((uAll - 0.68) / 0.32);
      const sorted = [...ev.spires].sort((a, b) => a.y - b.y);
      for (let k = 0; k < sorted.length; k++) {
        const sp = sorted[k], t = ev.age - sp.delay;
        if (t < 0) continue;
        const grow = easeOutQuint(clamp(t / 0.16, 0, 1));
        drawPaintedCrystalSpire(ctx, tex, sp.x, sp.y + 8 * u, sp.h, sp.tilt, grow, fade * 0.96, sp.flip);
        if (t < 0.42) {
          drawSprite(ctx, tex.frostBurst, sp.x, sp.y, lerp(28, 72, t / 0.42) * u, lerp(18, 44, t / 0.42) * u, k, (1 - t / 0.42) * 0.86, true);
        }
      }
    }

    // 3) Frost Ring (Blooming Painted Ice-Flower Lotus Bouquet!)
    for (let i = 0; i < ringEvents.length; i++) {
      const ev = ringEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.68 ? 1 : 1 - easeInOutQuad((uAll - 0.68) / 0.32);
      const bloom = easeOutQuint(clamp(uAll / 0.20, 0, 1));

      // Central Painted Ice-Flower Frost Blossom
      const fSz = lerp(52, 186 * ev.scale, bloom) * u;
      drawSprite(ctx, tex.frostBurst, ev.x, ev.y - 4 * u, fSz, fSz * 0.64, ev.age * 1.1, fade * 0.94, false);
      drawSprite(ctx, tex.frostBurst, ev.x, ev.y - 4 * u, fSz * 0.82, fSz * 0.52, -ev.age * 1.6, fade * 0.72, true);

      // Depth-sorted Blooming Painted Crystal Petals
      const sorted = ev.petals.map((pt) => {
        const r = pt.dist * (0.45 + 0.55 * bloom);
        return { pt, px: ev.x + Math.cos(pt.ang) * r, py: ev.y + Math.sin(pt.ang) * r * 0.48 };
      }).sort((a, b) => a.py - b.py);
      for (let k = 0; k < sorted.length; k++) {
        const it = sorted[k], t = ev.age - it.pt.delay;
        if (t < 0) continue;
        const grow = easeOutQuint(clamp(t / 0.18, 0, 1));
        drawPaintedCrystalSpire(ctx, tex, it.px, it.py + 8 * u, it.pt.h, it.pt.tilt, grow, fade * 0.94, it.pt.flip);
      }
      drawOpticalBloom(ctx, ev.x, ev.y - 8 * u, 68 * ev.scale * u, 'rgba(240,255,255,0.92)', 'rgba(104,228,255,0.68)', 'rgba(32,126,230,0.22)', fade * 0.86);
    }

    // 4) Frost Sanctuary (WebGL Shimmering Glacial Dome + Painted Ice Sanctuary!)
    for (let i = 0; i < sanctEvents.length; i++) {
      const ev = sanctEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const open = easeOutQuint(clamp(uAll / 0.16, 0, 1));
      const fade = uAll < 0.72 ? 1 : 1 - easeInOutQuad((uAll - 0.72) / 0.28);

      // Hero WebGL Glacial Healing Dome (NO hard circle outline!)
      if (glFluid && open * fade > 0.01) {
        const domeCv = glFluid.renderFluidShieldDome(ev.heroX, ev.heroY, 44 * open * u, ev.age, open * fade * 0.94, 1);
        ctx.drawImage(domeCv, 0, 0, glFluid.width, glFluid.height);
      }
      // Enemy Sanctuary Painted Frost Blossom + Perimeter Crystals
      const fSz = lerp(60, 198 * ev.scale, open) * u;
      drawSprite(ctx, tex.frostBurst, ev.x, ev.y - 4 * u, fSz, fSz * 0.62, ev.age * 0.9, fade * 0.92, false);
      drawSprite(ctx, tex.frostBurst, ev.x, ev.y - 4 * u, fSz * 0.78, fSz * 0.50, -ev.age * 1.4, fade * 0.68, true);
      for (let k = 0; k < ev.crystals.length; k++) {
        const c = ev.crystals[k];
        const px = ev.x + Math.cos(c.ang) * c.dist;
        const py = ev.y + Math.sin(c.ang) * c.dist * 0.46;
        drawPaintedCrystalSpire(ctx, tex, px, py + 6 * u, c.h, c.tilt, open, fade * 0.90, k % 2 === 0);
      }
    }

    // 5) Glacial Age (WebGL Blizzard Beam + Asymmetric Painted Glacier Mountain!)
    for (let i = 0; i < glacialEvents.length; i++) {
      const ev = glacialEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fadeAll = uAll < 0.72 ? 1 : 1 - easeInOutQuad((uAll - 0.72) / 0.28);

      // WebGL Sub-Zero Blizzard Beam
      if (ev.age < ev.beamDur + 0.16 && glFluid) {
        const bu = clamp(ev.age / ev.beamDur, 0, 1);
        const extend = easeOutQuint(clamp(ev.age / 0.10, 0, 1));
        const bf = ev.age <= ev.beamDur ? (bu < 0.72 ? 1 : 1 - easeInOutQuad((bu - 0.72) / 0.28)) : Math.max(0, 1 - (ev.age - ev.beamDur) / 0.16);
        if (bf > 0.01) {
          const beamCv = glFluid.renderFluidBeam({ x: ev.x0, y: ev.y0 }, { x: ev.tx, y: ev.ty }, ev.age, (22 + ev.tier * 3) * ev.scale * u, bf, extend, 2);
          ctx.drawImage(beamCv, 0, 0, glFluid.width, glFluid.height);
        }
      }

      // Asymmetric Painted Glacier Mountain surging out of impact
      const sorted = [...ev.peaks].sort((a, b) => a.y - b.y);
      for (let k = 0; k < sorted.length; k++) {
        const pk = sorted[k], t = ev.age - pk.delay;
        if (t < 0) continue;
        const grow = easeOutQuint(clamp(t / 0.18, 0, 1));
        drawPaintedCrystalSpire(ctx, tex, pk.x, pk.y + 10 * u, pk.h, pk.tilt, grow, fadeAll * 0.96, pk.flip);
      }
      drawSprite(ctx, tex.frostBurst, ev.tx, ev.ty, 152 * ev.scale * u, 108 * ev.scale * u, ev.age * 1.6, fadeAll * 0.76, true);
    }

    // 6) Eternal Zero (WebGL Permafrost Pillars + Painted Tundra Crystals + Silky WebGL Aurora Curtain ON TOP!)
    for (let i = 0; i < zeroEvents.length; i++) {
      const ev = zeroEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fadeAll = uAll < 0.74 ? 1 : 1 - easeInOutQuad((uAll - 0.74) / 0.26);

      // WebGL Permafrost Pillars
      if (glFluid) {
        const activeShafts = [];
        for (let k = 0; k < ev.pillars.length; k++) {
          const pl = ev.pillars[k], pa = ev.age - pl.delay;
          if (pa < 0 || pa > pl.dur) continue;
          const pu = pa / pl.dur;
          const drop = easeOutQuint(clamp(pu / 0.18, 0, 1));
          const pf = pu < 0.56 ? 1 : 1 - easeInOutQuad((pu - 0.56) / 0.44);
          const x0 = lerp(ev.skyX, pl.tx, 0.35), y0 = ev.skyY + 6 * u;
          activeShafts.push({ x0, y0, x1: lerp(x0, pl.tx, drop), y1: lerp(y0, pl.ty, drop), w: pl.w * (0.55 + 0.55 * pf), alt: pl.alt });
        }
        if (activeShafts.length > 0) {
          const shaftCv = glFluid.renderVolumetricShafts(activeShafts, ev.age, fadeAll, 1);
          ctx.drawImage(shaftCv, 0, 0, glFluid.width, glFluid.height);
        }
      }

      // Painted Ice-Flower Frost Burst & Frozen Tundra Crystals on battlefield
      drawSprite(ctx, tex.frostBurst, ev.x, ev.y, 194 * ev.scale * u, 118 * ev.scale * u, ev.age * 0.85, fadeAll * 0.82, false);
      for (let k = 0; k < ev.pillars.length; k++) {
        const pl = ev.pillars[k], pa = ev.age - pl.delay;
        if (pa < 0.08) continue;
        const grow = easeOutQuint(clamp((pa - 0.08) / 0.18, 0, 1));
        drawPaintedCrystalSpire(ctx, tex, pl.tx, pl.ty + 10 * u, pl.spireH, pl.tilt, grow, fadeAll * 0.92, k % 2 === 0);
      }

      // Silky Real-Time GPU Northern Lights Aurora Curtain overhead (ZERO vertical clip, ZERO white blowout!)
      const open = easeOutQuint(clamp(uAll / 0.16, 0, 1));
      if (glFluid && open * fadeAll > 0.01) {
        const auroraCv = glFluid.renderFluidAurora(ev.skyX, ev.skyY, 320 * ev.scale * u, 112 * u, ev.age, open * fadeAll);
        ctx.drawImage(auroraCv, 0, 0, glFluid.width, glFluid.height);
      }
    }

    pool.drawLayer(ctx, 'front');
  }

  return {
    setUnit, clear, spawn, update, drawBack, drawFront,
    activeCount() {
      return shardEvents.length + thornEvents.length + ringEvents.length + sanctEvents.length + glacialEvents.length + zeroEvents.length + pool.count;
    },
  };
}
