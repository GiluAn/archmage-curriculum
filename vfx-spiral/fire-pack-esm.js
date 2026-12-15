/**
 * Next-Gen AAA Fire Element 6-Spell VFX Engine (Texture-Particle + WebGL Fluid Shaders)
 * ZERO Canvas 2D vector polygons, ZERO fillTaperedRibbon stripes, ZERO 3-circle cartoon puffs!
 *
 * Covers all 6 Fire spells in archmage-codex.html v2.0.0:
 *   fireball (일반), firebolt (고급), stone_drop (레어),
 *   comet_rain (에픽), dragon_br (전설), apoc_inferno (신화)
 */

import { drawArcaneMagicCircle } from './arcane-circle-esm.js';
import {
  PI, TAU, clamp, lerp, easeOutCubic, easeOutQuint, easeInOutQuad, aoeMul, mulberry32,
  getVfxTextures, getWebGLFluid,
  drawShadowBed, drawOpticalBloom, drawBokehOrb, drawSoftRipple, drawSprite, createParticlePool,
} from './vfx-nextgen-core-esm.js';

export function createFirePackEngine(unitInit = 1.0) {
  let baseUnit = unitInit || 1.0;
  const pool = createParticlePool(340);

  const fireballEvents = [];
  const fireboltEvents = [];
  const meteorEvents = [];   // stone_drop & comet_rain
  const dragonEvents = [];
  const apocEvents = [];

  function setUnit(u) { baseUnit = Math.max(0.5, u || 1); }

  function clear() {
    pool.clear();
    fireballEvents.length = 0;
    fireboltEvents.length = 0;
    meteorEvents.length = 0;
    dragonEvents.length = 0;
    apocEvents.length = 0;
  }

  // -------------------------------------------------------------------------
  // 1) FIREBALL (화염구 - 일반): Painted Flame-Wisp Barrage + Lv.8/15 Tornado
  // -------------------------------------------------------------------------
  function spawnFireball(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 1101);
    const u = baseUnit;
    const scale = aoeMul(tier);
    const count = tier === 0 ? 1 : tier <= 2 ? 2 : 3;
    const projs = [];
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
      projs.push({
        sx: heroPt.x + 14 * u,
        sy: heroPt.y - 6 * u + f * 6 * u,
        tx: targetPt.x + f * 20 * scale * u,
        ty: targetPt.y + f * 10 * scale * u,
        delay: i * 0.11,
        flyDur: 0.30,
        emitAcc: 0,
        hitDone: false,
        rot0: rand() * TAU,
        isFinal: i === count - 1,
      });
    }
    const tornadoWisps = [];
    if (tier >= 2) {
      const cnt = tier >= 3 ? 34 : 20;
      for (let i = 0; i < cnt; i++) {
        tornadoWisps.push({
          ang0: (i / cnt) * TAU + rand() * 0.4,
          hFrac: rand(),
          spd: lerp(4.8, 8.2, rand()),
          rMul: lerp(0.76, 1.24, rand()),
          sz: lerp(40, 74, rand()) * scale * u,
          isSmoke: i % 5 === 0,
          additive: i % 3 === 0,
        });
      }
    }
    fireballEvents.push({
      tier, scale, unit: u, age: 0, dur: tier >= 2 ? 1.48 : 0.98,
      heroX: heroPt.x + 14 * u, heroY: heroPt.y - 6 * u,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 12 * u,
      projs, impacts: [], tornadoAt: -1, tornadoWisps, rand, onBeat,
    });
    if (fireballEvents.length > 5) fireballEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 2) FIREBOLT (화염 연발 - 고급): Rapid Golden-Crimson Flame Darts
  // -------------------------------------------------------------------------
  function spawnFirebolt(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 1201);
    const u = baseUnit;
    const scale = aoeMul(tier);
    const count = tier === 0 ? 1 : tier <= 2 ? 2 : 3;
    const bolts = [];
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
      const sx = heroPt.x + 14 * u, sy = heroPt.y - 6 * u;
      const tx = targetPt.x + f * 22 * scale * u + (rand() - 0.5) * 10 * u;
      const ty = targetPt.y + f * 14 * scale * u + (rand() - 0.5) * 8 * u;
      bolts.push({
        sx, sy, tx, ty,
        mx: lerp(sx, tx, 0.5),
        my: lerp(sy, ty, 0.5) + (i % 2 === 0 ? -1 : 1) * (tier >= 3 ? 28 : 16) * u,
        delay: i * 0.075,
        flyDur: 0.19,
        emitAcc: 0,
        hitDone: false,
        rot0: rand() * TAU,
      });
    }
    fireboltEvents.push({
      tier, scale, unit: u, age: 0, dur: 0.88,
      heroX: heroPt.x + 14 * u, heroY: heroPt.y - 6 * u,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 12 * u,
      bolts, impacts: [], rand, onBeat,
    });
    if (fireboltEvents.length > 6) fireboltEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 3) STONE DROP (운석 낙하 - 레어) & 4) COMET RAIN (혜성 폭우 - 에픽)
  // -------------------------------------------------------------------------
  function spawnMeteorFamily(kind, tier, heroPt, targetPt, seed, onBeat) {
    const isComet = kind === 'comet_rain';
    const rand = mulberry32(seed || (isComet ? 1401 : 1301));
    const u = baseUnit;
    const scale = aoeMul(tier);
    const count = isComet
      ? (tier === 0 ? 2 : tier <= 2 ? 3 : 4)
      : (tier === 0 ? 1 : tier <= 2 ? 2 : 3);
    const rocks = [];
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
      const tx = targetPt.x + f * (isComet ? 42 : 30) * scale * u + (rand() - 0.5) * 14 * u;
      const ty = targetPt.y + (i % 2 === 0 ? -1 : 1) * (isComet ? 15 : 10) * scale * u + (rand() - 0.5) * 8 * u;
      rocks.push({
        sx: tx - (isComet ? 150 : 108) * u,
        sy: ty - (isComet ? 210 : 196) * u,
        tx, ty, groundY: ty + 10 * u,
        delay: i * (isComet ? 0.095 : 0.14),
        fallDur: isComet ? 0.23 : 0.28,
        size: (isComet ? 38 : 54) * (0.9 + tier * 0.07) * u,
        rot0: rand() * TAU,
        vrot: (rand() > 0.5 ? 1 : -1) * 4.5,
        emitAcc: 0,
        hitDone: false,
      });
    }
    meteorEvents.push({
      isComet, tier, scale, unit: u, age: 0,
      dur: 0.30 + count * 0.14 + 0.78,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 12 * u,
      rocks, impacts: [], rand, onBeat,
    });
    if (meteorEvents.length > 5) meteorEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 5) DRAGON BREATH (화룡의 숨결 - 전설): WebGL Dragon Flame Torrent + Dragon Meteors
  // -------------------------------------------------------------------------
  function spawnDragonBreath(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 1501);
    const u = baseUnit;
    const scale = aoeMul(tier);
    const mCount = tier === 0 ? 2 : 3;
    const meteors = [];
    for (let i = 0; i < mCount; i++) {
      const f = (i / Math.max(1, mCount - 1)) * 2 - 1;
      const tx = targetPt.x + f * 38 * scale * u;
      const ty = targetPt.y + (i % 2 === 0 ? -8 : 10) * scale * u;
      meteors.push({
        sx: heroPt.x + 16 * u, sy: heroPt.y - 24 * u - i * 8 * u,
        cx: lerp(heroPt.x, tx, 0.46), cy: Math.min(heroPt.y, ty) - (58 + i * 16) * u,
        tx, ty,
        delay: 0.08 + i * 0.11,
        flyDur: 0.26,
        emitAcc: 0,
        hitDone: false,
        rot0: rand() * TAU,
      });
    }
    dragonEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.18,
      x0: heroPt.x + 14 * u, y0: heroPt.y - 6 * u,
      tx: targetPt.x, ty: targetPt.y - 2 * u, groundY: targetPt.y + 14 * u,
      beamDur: 0.74,
      emitAcc: 0,
      breathHit: false,
      meteors, impacts: [], rand, onBeat,
    });
    if (dragonEvents.length > 4) dragonEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 6) APOCALYPSE INFERNO (종말의 홍염성 - 신화): Sky Rift + Painted Planetoids + WebGL Inferno Pillar
  // -------------------------------------------------------------------------
  function spawnApocInferno(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 1601);
    const u = baseUnit;
    const scale = aoeMul(tier);
    const count = tier === 0 ? 3 : 4;
    const skyX = targetPt.x - 10 * u;
    const skyY = targetPt.y - 146 * u;
    const rocks = [];
    for (let i = 0; i < count; i++) {
      const f = (i / Math.max(1, count - 1)) * 2 - 1;
      const tx = targetPt.x + f * 48 * scale * u + (rand() - 0.5) * 14 * u;
      const ty = targetPt.y + (i % 2 === 0 ? -1 : 1) * 14 * scale * u;
      const isBoss = i === count - 1;
      rocks.push({
        sx: skyX + f * 24 * u, sy: skyY + 4 * u,
        tx, ty,
        delay: 0.10 + i * 0.11,
        fallDur: isBoss ? 0.28 : 0.23,
        size: (isBoss ? 72 : 48) * (0.9 + tier * 0.06) * u,
        isBoss,
        rot0: rand() * TAU,
        emitAcc: 0,
        hitDone: false,
      });
    }
    const pillarWisps = [];
    for (let i = 0; i < 28; i++) {
      pillarWisps.push({
        ang0: (i / 28) * TAU + rand() * 0.4,
        hFrac: rand(),
        spd: lerp(5.2, 8.6, rand()),
        rMul: lerp(0.75, 1.25, rand()),
        sz: lerp(46, 82, rand()) * scale * u,
        additive: i % 3 === 0,
      });
    }
    apocEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.54,
      skyX, skyY,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 14 * u,
      rocks, impacts: [], pillarAt: -1, pillarWisps, rand, onBeat,
    });
    if (apocEvents.length > 3) apocEvents.shift();
  }

  function spawn(spellId, tier, heroPt, targetPt, seed, onBeat) {
    switch (spellId) {
      case 'fireball': return spawnFireball(tier, heroPt, targetPt, seed, onBeat);
      case 'firebolt': return spawnFirebolt(tier, heroPt, targetPt, seed, onBeat);
      case 'stone_drop': return spawnMeteorFamily('stone_drop', tier, heroPt, targetPt, seed, onBeat);
      case 'comet_rain': return spawnMeteorFamily('comet_rain', tier, heroPt, targetPt, seed, onBeat);
      case 'dragon_br': return spawnDragonBreath(tier, heroPt, targetPt, seed, onBeat);
      case 'apoc_inferno': return spawnApocInferno(tier, heroPt, targetPt, seed, onBeat);
      default: return spawnFireball(tier, heroPt, targetPt, seed, onBeat);
    }
  }

  function burstFireParticles(x, y, scale, u, rand, big, aurora = false) {
    const sCnt = big ? 11 : 6;
    for (let s = 0; s < sCnt; s++) {
      const a = (s / sCnt) * TAU + rand() * 0.4;
      const spd = lerp(34, (big ? 130 : 88) * scale, rand()) * u;
      pool.emit({
        tex: aurora && s % 2 === 0 ? 'smokeArcane' : 'smokeFire',
        layer: 'back',
        x: x + Math.cos(a) * 10 * u, y: y + Math.sin(a) * 6 * u,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.54 - lerp(20, 60, rand()) * u,
        drag: 0.91, life: lerp(0.42, 0.70, rand()),
        size0: lerp(38, 62, rand()) * scale * u, size1: lerp(92, 134, rand()) * scale * u,
        rot: rand() * TAU, vrot: (rand() - 0.5) * 1.8, alpha: 0.66,
      });
    }
    const wCnt = big ? 14 : 8;
    for (let w = 0; w < wCnt; w++) {
      const a = (w / wCnt) * TAU + rand() * 0.35;
      const spd = lerp(52, (big ? 158 : 112) * scale, rand()) * u;
      pool.emit({
        tex: aurora && w % 2 === 0 ? 'arcaneWisp' : 'flameWisp',
        layer: 'front',
        x, y,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.58 - lerp(24, 78, rand()) * u,
        drag: 0.92, curl: 30 * u, curlPhase: rand() * TAU,
        life: lerp(0.26, 0.48, rand()),
        w0: 36 * scale * u, h0: 54 * scale * u,
        w1: 68 * scale * u, h1: 96 * scale * u,
        rot: a + PI * 0.5, vrot: (rand() - 0.5) * 2.4,
        alpha: 0.92, additive: w % 2 === 0,
      });
    }
    for (let e = 0; e < (big ? 20 : 11); e++) {
      const a = rand() * TAU;
      const spd = lerp(60, 185 * scale, rand()) * u;
      pool.emit({
        tex: 'bokeh', layer: 'front', x, y,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.60 - lerp(32, 98, rand()) * u,
        grav: 140 * u, drag: 0.96, life: lerp(0.32, 0.64, rand()),
        size0: lerp(2.0, 4.2, rand()) * u, size1: 0.5 * u,
        col: aurora ? (e % 2 === 0 ? '#78ecff' : '#ff9a3c') : (e % 2 === 0 ? '#ffe066' : '#ff581e'),
        alpha: 0.96,
      });
    }
  }

  // =========================================================================
  // UPDATE
  // =========================================================================
  function update(dt) {
    pool.update(dt);

    // 1) Fireball
    for (let i = fireballEvents.length - 1; i >= 0; i--) {
      const ev = fireballEvents[i];
      const u = ev.unit, rand = ev.rand;
      ev.age += dt;
      for (let k = 0; k < ev.projs.length; k++) {
        const pr = ev.projs[k];
        const t = ev.age - pr.delay;
        if (t < 0) continue;
        if (t < pr.flyDur) {
          const fu = t / pr.flyDur;
          const x = lerp(pr.sx, pr.tx, fu);
          const y = lerp(pr.sy, pr.ty, fu) - Math.sin(fu * PI) * 10 * u;
          const ang = Math.atan2(pr.ty - pr.sy, pr.tx - pr.sx);
          pr.emitAcc += dt * 76;
          while (pr.emitAcc >= 1) {
            pr.emitAcc -= 1;
            pool.emit({
              tex: 'smokeFire', layer: 'back',
              x: x - Math.cos(ang) * 14 * u + (rand() - 0.5) * 10 * u,
              y: y - Math.sin(ang) * 14 * u + (rand() - 0.5) * 10 * u,
              vx: -Math.cos(ang) * lerp(18, 46, rand()) * u, vy: -lerp(14, 36, rand()) * u,
              life: lerp(0.28, 0.44, rand()), size0: 26 * u, size1: 64 * u,
              rot: rand() * TAU, vrot: (rand() - 0.5) * 2.2, alpha: 0.52,
            });
            pool.emit({
              tex: 'flameWisp', layer: 'front',
              x: x - Math.cos(ang) * 8 * u, y: y - Math.sin(ang) * 8 * u,
              vx: -Math.cos(ang) * lerp(36, 90, rand()) * u, vy: (rand() - 0.5) * 32 * u - 12 * u,
              curl: 26 * u, curlPhase: rand() * TAU, life: lerp(0.18, 0.28, rand()),
              w0: 32 * u, h0: 46 * u, w1: 48 * u, h1: 68 * u,
              rot: ang - PI * 0.5 + (rand() - 0.5) * 0.4, vrot: (rand() - 0.5) * 2.8,
              alpha: 0.90, additive: rand() > 0.55,
            });
            if (rand() > 0.4) {
              pool.emit({
                tex: 'bokeh', layer: 'front', x, y,
                vx: -Math.cos(ang) * lerp(36, 92, rand()) * u, vy: (rand() - 0.5) * 42 * u - 18 * u,
                life: lerp(0.20, 0.38, rand()), size0: lerp(2.0, 3.8, rand()) * u, size1: 0.4 * u,
                col: rand() > 0.45 ? '#ffd452' : '#ff6824', alpha: 0.94,
              });
            }
          }
        } else if (!pr.hitDone) {
          pr.hitDone = true;
          ev.impacts.push({ x: pr.tx, y: pr.ty, age: 0, dur: 0.62, rot0: rand() * TAU, big: pr.isFinal && ev.tier >= 2 });
          if (pr.isFinal && ev.tier >= 2) ev.tornadoAt = ev.age;
          ev.onBeat?.({ x: pr.tx, y: pr.ty, dmgMul: 1 / ev.projs.length, shake: 2.8 + ev.tier * 0.9, stop: pr.isFinal ? 0.026 : 0.016, grand: pr.isFinal && ev.tier >= 3 });
          burstFireParticles(pr.tx, pr.ty, ev.scale, u, rand, pr.isFinal && ev.tier >= 2, false);
        }
      }
      for (let m = ev.impacts.length - 1; m >= 0; m--) {
        ev.impacts[m].age += dt;
        if (ev.impacts[m].age >= ev.impacts[m].dur) ev.impacts.splice(m, 1);
      }
      if (ev.age >= ev.dur) fireballEvents.splice(i, 1);
    }

    // 2) Firebolt
    for (let i = fireboltEvents.length - 1; i >= 0; i--) {
      const ev = fireboltEvents[i];
      const u = ev.unit, rand = ev.rand;
      ev.age += dt;
      for (let k = 0; k < ev.bolts.length; k++) {
        const b = ev.bolts[k];
        const t = ev.age - b.delay;
        if (t < 0) continue;
        if (t < b.flyDur) {
          const fu = t / b.flyDur, inv = 1 - fu;
          const x = inv * inv * b.sx + 2 * inv * fu * b.mx + fu * fu * b.tx;
          const y = inv * inv * b.sy + 2 * inv * fu * b.my + fu * fu * b.ty;
          const dx = 2 * inv * (b.mx - b.sx) + 2 * fu * (b.tx - b.mx);
          const dy = 2 * inv * (b.my - b.sy) + 2 * fu * (b.ty - b.my);
          const ang = Math.atan2(dy, dx);
          b.emitAcc += dt * 88;
          while (b.emitAcc >= 1) {
            b.emitAcc -= 1;
            pool.emit({
              tex: 'flameWisp', layer: 'front', x, y,
              vx: -Math.cos(ang) * lerp(45, 110, rand()) * u, vy: -Math.sin(ang) * lerp(45, 110, rand()) * u,
              life: lerp(0.12, 0.22, rand()), w0: 22 * u, h0: 38 * u, w1: 32 * u, h1: 54 * u,
              rot: ang - PI * 0.5, alpha: 0.90, additive: true,
            });
            pool.emit({
              tex: 'bokeh', layer: 'front', x, y,
              vx: -Math.cos(ang) * lerp(40, 100, rand()) * u + (rand() - 0.5) * 28 * u,
              vy: (rand() - 0.5) * 36 * u - 10 * u,
              life: lerp(0.16, 0.30, rand()), size0: lerp(1.8, 3.6, rand()) * u, size1: 0.4 * u,
              col: '#ffe066', alpha: 0.95,
            });
          }
        } else if (!b.hitDone) {
          b.hitDone = true;
          ev.impacts.push({ x: b.tx, y: b.ty, age: 0, dur: 0.48, rot0: rand() * TAU });
          ev.onBeat?.({ x: b.tx, y: b.ty, dmgMul: 1 / ev.bolts.length, shake: 2.4 + ev.tier * 0.6, stop: 0.016, grand: ev.tier >= 3 && k === ev.bolts.length - 1 });
          burstFireParticles(b.tx, b.ty, ev.scale * 0.78, u, rand, false, false);
        }
      }
      for (let m = ev.impacts.length - 1; m >= 0; m--) {
        ev.impacts[m].age += dt;
        if (ev.impacts[m].age >= ev.impacts[m].dur) ev.impacts.splice(m, 1);
      }
      if (ev.age >= ev.dur) fireboltEvents.splice(i, 1);
    }

    // 3) Stone Drop & 4) Comet Rain
    for (let i = meteorEvents.length - 1; i >= 0; i--) {
      const ev = meteorEvents[i];
      const u = ev.unit, rand = ev.rand;
      ev.age += dt;
      for (let k = 0; k < ev.rocks.length; k++) {
        const rk = ev.rocks[k];
        const t = ev.age - rk.delay;
        if (t < 0) continue;
        if (t < rk.fallDur) {
          const fu = t / rk.fallDur;
          const x = lerp(rk.sx, rk.tx, fu);
          const y = lerp(rk.sy, rk.ty, fu);
          const ang = Math.atan2(rk.ty - rk.sy, rk.tx - rk.sx);
          rk.emitAcc += dt * 86;
          while (rk.emitAcc >= 1) {
            rk.emitAcc -= 1;
            pool.emit({
              tex: ev.isComet ? 'smokeArcane' : 'smokeFire', layer: 'back',
              x: x - Math.cos(ang) * 18 * u, y: y - Math.sin(ang) * 18 * u,
              vx: -Math.cos(ang) * lerp(24, 58, rand()) * u, vy: -Math.sin(ang) * lerp(24, 58, rand()) * u,
              life: lerp(0.26, 0.46, rand()), size0: rk.size * 0.75, size1: rk.size * 1.55,
              rot: rand() * TAU, vrot: (rand() - 0.5) * 2.4, alpha: 0.58,
            });
            pool.emit({
              tex: ev.isComet && rand() > 0.45 ? 'arcaneWisp' : 'flameWisp', layer: 'front',
              x: x - Math.cos(ang) * 10 * u, y: y - Math.sin(ang) * 10 * u,
              vx: -Math.cos(ang) * lerp(36, 92, rand()) * u, vy: -Math.sin(ang) * lerp(36, 92, rand()) * u,
              life: lerp(0.16, 0.28, rand()), w0: rk.size * 0.72, h0: rk.size * 1.15, w1: rk.size * 1.05, h1: rk.size * 1.55,
              rot: ang - PI * 0.5, alpha: 0.92, additive: rand() > 0.45,
            });
          }
        } else if (!rk.hitDone) {
          rk.hitDone = true;
          ev.impacts.push({ x: rk.tx, y: rk.ty, age: 0, dur: 0.68, rot0: rand() * TAU, size: rk.size });
          ev.onBeat?.({ x: rk.tx, y: rk.ty, dmgMul: 1 / ev.rocks.length, shake: (ev.isComet ? 3.6 : 4.8) + ev.tier * 0.8, stop: 0.026, grand: k === ev.rocks.length - 1 });
          burstFireParticles(rk.tx, rk.ty, ev.scale * (ev.isComet ? 0.92 : 1.08), u, rand, !ev.isComet || k === ev.rocks.length - 1, ev.isComet);
        }
      }
      for (let m = ev.impacts.length - 1; m >= 0; m--) {
        ev.impacts[m].age += dt;
        if (ev.impacts[m].age >= ev.impacts[m].dur) ev.impacts.splice(m, 1);
      }
      if (ev.age >= ev.dur) meteorEvents.splice(i, 1);
    }

    // 5) Dragon Breath
    for (let i = dragonEvents.length - 1; i >= 0; i--) {
      const ev = dragonEvents[i];
      const u = ev.unit, rand = ev.rand;
      ev.age += dt;
      if (!ev.breathHit && ev.age >= 0.14) {
        ev.breathHit = true;
        ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.45, shake: 4.2 + ev.tier * 0.8, stop: 0.026, grand: true });
      }
      if (ev.age < ev.beamDur) {
        ev.emitAcc += dt * 72;
        while (ev.emitAcc >= 1) {
          ev.emitAcc -= 1;
          const f = rand();
          const px = lerp(ev.x0, ev.tx, f);
          const py = lerp(ev.y0, ev.ty, f) + (rand() - 0.5) * lerp(14, 58 * ev.scale, f) * u;
          if (rand() > 0.45) {
            pool.emit({
              tex: 'smokeFire', layer: 'back', x: px, y: py,
              vx: lerp(40, 110, rand()) * u, vy: -lerp(18, 48, rand()) * u,
              life: lerp(0.32, 0.54, rand()), size0: 36 * u, size1: 92 * ev.scale * u,
              rot: rand() * TAU, vrot: (rand() - 0.5) * 2.2, alpha: 0.52,
            });
          }
          pool.emit({
            tex: 'flameWisp', layer: 'front', x: px, y: py,
            vx: lerp(65, 165, rand()) * u, vy: (rand() - 0.5) * 44 * u - 16 * u,
            life: lerp(0.20, 0.36, rand()), w0: 32 * u, h0: 52 * u, w1: 58 * u, h1: 86 * u,
            rot: -PI * 0.5 + (rand() - 0.5) * 0.5, alpha: 0.86, additive: rand() > 0.45,
          });
        }
      }
      for (let k = 0; k < ev.meteors.length; k++) {
        const m = ev.meteors[k];
        const t = ev.age - m.delay;
        if (t >= m.flyDur && !m.hitDone) {
          m.hitDone = true;
          ev.impacts.push({ x: m.tx, y: m.ty, age: 0, dur: 0.62, rot0: rand() * TAU });
          ev.onBeat?.({ x: m.tx, y: m.ty, dmgMul: 0.6 / ev.meteors.length, shake: 4.8 + ev.tier * 0.8, stop: 0.028, grand: true });
          burstFireParticles(m.tx, m.ty, ev.scale, u, rand, true, false);
        }
      }
      for (let m = ev.impacts.length - 1; m >= 0; m--) {
        ev.impacts[m].age += dt;
        if (ev.impacts[m].age >= ev.impacts[m].dur) ev.impacts.splice(m, 1);
      }
      if (ev.age >= ev.dur) dragonEvents.splice(i, 1);
    }

    // 6) Apocalypse Inferno
    for (let i = apocEvents.length - 1; i >= 0; i--) {
      const ev = apocEvents[i];
      const u = ev.unit, rand = ev.rand;
      ev.age += dt;
      for (let k = 0; k < ev.rocks.length; k++) {
        const rk = ev.rocks[k];
        const t = ev.age - rk.delay;
        if (t < 0) continue;
        if (t < rk.fallDur) {
          const fu = t / rk.fallDur;
          const x = lerp(rk.sx, rk.tx, fu);
          const y = lerp(rk.sy, rk.ty, fu);
          const ang = Math.atan2(rk.ty - rk.sy, rk.tx - rk.sx);
          rk.emitAcc += dt * 78;
          while (rk.emitAcc >= 1) {
            rk.emitAcc -= 1;
            // Keep trail strictly below sky portal
            const tyPos = Math.max(ev.skyY + 6 * u, y - Math.sin(ang) * 14 * u);
            pool.emit({
              tex: 'flameWisp', layer: 'front', x: x - Math.cos(ang) * 10 * u, y: tyPos,
              vx: (rand() - 0.5) * 26 * u, vy: -lerp(18, 45, rand()) * u,
              life: lerp(0.18, 0.30, rand()), w0: rk.size * 0.62, h0: rk.size * 0.95, w1: rk.size * 0.95, h1: rk.size * 1.4,
              rot: ang - PI * 0.5, alpha: 0.90, additive: rand() > 0.5,
            });
          }
        } else if (!rk.hitDone) {
          rk.hitDone = true;
          ev.impacts.push({ x: rk.tx, y: rk.ty, age: 0, dur: 0.72, rot0: rand() * TAU, big: rk.isBoss });
          if (rk.isBoss) ev.pillarAt = ev.age;
          ev.onBeat?.({ x: rk.tx, y: rk.ty, dmgMul: rk.isBoss ? 0.52 : 0.24, shake: rk.isBoss ? 7.2 : 4.2, stop: rk.isBoss ? 0.044 : 0.022, grand: true });
          burstFireParticles(rk.tx, rk.ty, ev.scale * (rk.isBoss ? 1.24 : 0.90), u, rand, rk.isBoss, false);
        }
      }
      for (let m = ev.impacts.length - 1; m >= 0; m--) {
        ev.impacts[m].age += dt;
        if (ev.impacts[m].age >= ev.impacts[m].dur) ev.impacts.splice(m, 1);
      }
      if (ev.age >= ev.dur) apocEvents.splice(i, 1);
    }
  }

  // =========================================================================
  // DRAW BACK (Approved Ground Primitives: P01, P02, P03)
  // =========================================================================
  function drawBack(ctx) {
    for (let i = 0; i < fireballEvents.length; i++) {
      const ev = fireballEvents[i], u = ev.unit;
      if (ev.tornadoAt >= 0) {
        const tu = clamp((ev.age - ev.tornadoAt) / 0.95, 0, 1);
        const fade = tu < 0.68 ? easeOutCubic(clamp(tu / 0.14, 0, 1)) : 1 - easeInOutQuad((tu - 0.68) / 0.32);
        drawShadowBed(ctx, ev.x, ev.groundY, 96 * ev.scale * u, 44 * ev.scale * u, 'rgba(32,12,10,0.72)', 'rgba(84,26,12,0.30)', fade);
        drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 66 * ev.scale * u, squash: 0.46, element: 'fire', grade: Math.min(5, ev.tier + 2), open: 1, fade: fade * 0.90, time: ev.age, unit: u });
      }
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur;
        drawShadowBed(ctx, im.x, im.y + 10 * u, 56 * ev.scale * u, 26 * ev.scale * u, 'rgba(32,10,8,0.62)', 'rgba(80,22,10,0.24)', 1 - bu);
        drawSoftRipple(ctx, im.x, im.y + 10 * u, lerp(16, (im.big ? 94 : 62) * ev.scale * u, easeOutQuint(bu)), 0.48, '#ff7824', '#fff2b0', 2.8 * u, (1 - bu) * 0.90);
      }
    }

    for (let i = 0; i < fireboltEvents.length; i++) {
      const ev = fireboltEvents[i], u = ev.unit;
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur;
        drawShadowBed(ctx, im.x, im.y + 10 * u, 44 * ev.scale * u, 20 * ev.scale * u, 'rgba(34,12,8,0.55)', 'rgba(84,28,10,0.20)', 1 - bu);
        drawArcaneMagicCircle(ctx, { x: im.x, y: im.y + 10 * u, radius: 38 * ev.scale * u, squash: 0.46, element: 'fire', grade: ev.tier + 1, open: 1, fade: (1 - bu) * 0.78, time: ev.age, unit: u });
        drawSoftRipple(ctx, im.x, im.y + 10 * u, lerp(14, 58 * ev.scale * u, easeOutQuint(bu)), 0.48, '#ffb830', '#fff8c8', 2.4 * u, (1 - bu) * 0.92);
      }
    }

    for (let i = 0; i < meteorEvents.length; i++) {
      const ev = meteorEvents[i], u = ev.unit;
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur;
        const fade = 1 - Math.pow(bu, 1.3);
        drawShadowBed(ctx, im.x, im.y + 10 * u, 74 * ev.scale * u, 34 * ev.scale * u, 'rgba(26,10,12,0.74)', 'rgba(86,26,14,0.32)', fade);
        drawArcaneMagicCircle(ctx, { x: im.x, y: im.y + 10 * u, radius: 56 * ev.scale * u, squash: 0.46, element: ev.isComet ? 'blackhole' : 'fire', grade: Math.min(5, ev.tier + 2), open: 1, fade: fade * 0.88, time: ev.age, unit: u });
        drawSoftRipple(ctx, im.x, im.y + 10 * u, lerp(16, 86 * ev.scale * u, easeOutQuint(bu)), 0.48, ev.isComet ? '#66dcff' : '#ff6a18', '#fff4c4', 2.8 * u, fade * 0.92);
      }
    }

    for (let i = 0; i < dragonEvents.length; i++) {
      const ev = dragonEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.72 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.72) / 0.28);
      drawShadowBed(ctx, ev.tx, ev.groundY, 108 * ev.scale * u, 48 * ev.scale * u, 'rgba(34,8,8,0.74)', 'rgba(98,20,10,0.34)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.tx, y: ev.groundY, radius: 78 * ev.scale * u, squash: 0.46, element: 'fire', grade: 5, open: 1, fade: fade * 0.92, time: ev.age, unit: u });
      drawSoftRipple(ctx, ev.tx, ev.groundY, lerp(22, 102 * ev.scale * u, easeOutCubic(uAll)), 0.48, '#ff4c18', '#fff0a8', 3.0 * u, fade * 0.88);
    }

    for (let i = 0; i < apocEvents.length; i++) {
      const ev = apocEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.74 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.74) / 0.26);
      drawShadowBed(ctx, ev.x, ev.groundY, 126 * ev.scale * u, 58 * ev.scale * u, 'rgba(28,6,8,0.80)', 'rgba(104,22,10,0.38)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 96 * ev.scale * u, squash: 0.46, element: 'fire', grade: 5, open: 1, fade: fade * 0.96, time: ev.age, unit: u });
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur;
        drawSoftRipple(ctx, im.x, im.y + 10 * u, lerp(18, (im.big ? 118 : 74) * ev.scale * u, easeOutQuint(bu)), 0.48, '#ff4818', '#fff4be', 3.2 * u, (1 - bu) * 0.94);
      }
    }
  }

  // =========================================================================
  // DRAW FRONT (Painted Textures + Living Particle Pool + WebGL Shaders)
  // =========================================================================
  function drawFront(ctx) {
    const tex = getVfxTextures();
    const glFluid = getWebGLFluid();

    // Pass 1: Billowing painted smoke bed
    pool.drawLayer(ctx, 'back');

    // 1) Fireball
    for (let i = 0; i < fireballEvents.length; i++) {
      const ev = fireballEvents[i], u = ev.unit;
      if (ev.age < 0.22) {
        drawOpticalBloom(ctx, ev.heroX, ev.heroY, 26 * u, 'rgba(255,250,220,0.95)', 'rgba(255,148,40,0.72)', 'rgba(220,38,16,0.22)', 1 - ev.age / 0.22);
      }
      for (let k = 0; k < ev.projs.length; k++) {
        const pr = ev.projs[k], t = ev.age - pr.delay;
        if (t < 0 || t >= pr.flyDur) continue;
        const fu = t / pr.flyDur;
        const x = lerp(pr.sx, pr.tx, fu), y = lerp(pr.sy, pr.ty, fu) - Math.sin(fu * PI) * 10 * u;
        const ang = Math.atan2(pr.ty - pr.sy, pr.tx - pr.sx);
        drawSprite(ctx, tex.flameWisp, x - Math.cos(ang) * 24 * u, y - Math.sin(ang) * 24 * u, 50 * u, 70 * u, ang - PI * 0.5, 0.90, false);
        drawSprite(ctx, tex.fireBurst, x, y, 58 * u, 58 * u, pr.rot0 + ev.age * 9, 0.96, false);
        drawSprite(ctx, tex.fireBurst, x, y, 46 * u, 46 * u, -pr.rot0 - ev.age * 12, 0.78, true);
        drawOpticalBloom(ctx, x, y, 34 * u, 'rgba(255,255,235,0.96)', 'rgba(255,168,46,0.74)', 'rgba(220,40,14,0.24)', 0.92);
      }
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur;
        const sz = lerp(38 * u, (im.big ? 168 : 112) * ev.scale * u, easeOutQuint(clamp(bu / 0.35, 0, 1)));
        const fade = 1 - Math.pow(bu, 1.45);
        drawSprite(ctx, tex.fireBurst, im.x, im.y - 6 * u, sz, sz, im.rot0 + im.age * 2.8, fade * 0.96, false);
        drawSprite(ctx, tex.fireBurst, im.x, im.y - 6 * u, sz * 0.82, sz * 0.82, -im.rot0 - im.age * 3.6, fade * 0.76, true);
        drawOpticalBloom(ctx, im.x, im.y - 6 * u, sz * 0.55, 'rgba(255,255,236,0.96)', 'rgba(255,156,42,0.72)', 'rgba(210,32,12,0.24)', fade * 0.90);
      }
      if (ev.tornadoAt >= 0 && ev.tornadoWisps.length > 0) {
        const ta = ev.age - ev.tornadoAt, tu = clamp(ta / 0.95, 0, 1);
        const rise = easeOutQuint(clamp(tu / 0.22, 0, 1));
        const fade = tu < 0.66 ? 1 : 1 - easeInOutQuad((tu - 0.66) / 0.34);
        const maxH = 112 * ev.scale * u * rise;
        const sorted = ev.tornadoWisps.map((tw) => {
          const hf = (tw.hFrac + ta * 0.92) % 1;
          const ang = tw.ang0 + ta * tw.spd;
          const z = Math.sin(ang);
          const rr = lerp(22, 54, Math.pow(hf, 0.85)) * ev.scale * tw.rMul * u;
          return { tw, hf, z, x: ev.x + Math.cos(ang) * rr, y: ev.groundY - hf * maxH + z * rr * 0.34, rot: Math.cos(ang) * 0.45 };
        }).sort((a, b) => a.z - b.z);
        for (let s = 0; s < sorted.length; s++) {
          const it = sorted[s], env = Math.sin(it.hf * PI), sz = it.tw.sz * (0.68 + 0.42 * it.hf);
          if (it.tw.isSmoke) drawSprite(ctx, tex.smokeFire, it.x, it.y, sz, sz, it.rot, fade * env * 0.56, false);
          else drawSprite(ctx, tex.flameWisp, it.x, it.y, sz * 0.76, sz * 1.12, it.rot, fade * env * (it.z > 0 ? 0.88 : 0.60), it.tw.additive);
        }
      }
    }

    // 2) Firebolt (Sleek High-Velocity Golden-Crimson Darts)
    for (let i = 0; i < fireboltEvents.length; i++) {
      const ev = fireboltEvents[i], u = ev.unit;
      for (let k = 0; k < ev.bolts.length; k++) {
        const b = ev.bolts[k], t = ev.age - b.delay;
        if (t < 0 || t >= b.flyDur) continue;
        const fu = t / b.flyDur, inv = 1 - fu;
        const x = inv * inv * b.sx + 2 * inv * fu * b.mx + fu * fu * b.tx;
        const y = inv * inv * b.sy + 2 * inv * fu * b.my + fu * fu * b.ty;
        const dx = 2 * inv * (b.mx - b.sx) + 2 * fu * (b.tx - b.mx);
        const dy = 2 * inv * (b.my - b.sy) + 2 * fu * (b.ty - b.my);
        const ang = Math.atan2(dy, dx);
        drawSprite(ctx, tex.flameWisp, x - Math.cos(ang) * 20 * u, y - Math.sin(ang) * 20 * u, 34 * u, 62 * u, ang - PI * 0.5, 0.94, false);
        drawSprite(ctx, tex.solarBurst, x, y, 42 * u, 42 * u, b.rot0 + ev.age * 14, 0.94, true);
        drawOpticalBloom(ctx, x, y, 26 * u, 'rgba(255,255,240,0.98)', 'rgba(255,204,64,0.80)', 'rgba(255,86,18,0.28)', 0.95);
      }
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, fade = 1 - Math.pow(bu, 1.35);
        const sz = lerp(34 * u, 98 * ev.scale * u, easeOutQuint(bu));
        drawSprite(ctx, tex.solarBurst, im.x, im.y - 4 * u, sz, sz, im.rot0 + im.age * 4, fade * 0.92, false);
        drawSprite(ctx, tex.fireBurst, im.x, im.y - 4 * u, sz * 0.8, sz * 0.8, -im.rot0 - im.age * 5, fade * 0.78, true);
      }
    }

    // 3) Stone Drop & 4) Comet Rain (Sculpted Painted Volcanic Meteor Boulders!)
    for (let i = 0; i < meteorEvents.length; i++) {
      const ev = meteorEvents[i], u = ev.unit;
      for (let k = 0; k < ev.rocks.length; k++) {
        const rk = ev.rocks[k], t = ev.age - rk.delay;
        if (t < 0 || t >= rk.fallDur) continue;
        const fu = t / rk.fallDur;
        const x = lerp(rk.sx, rk.tx, fu), y = lerp(rk.sy, rk.ty, fu);
        const ang = Math.atan2(rk.ty - rk.sy, rk.tx - rk.sx);
        // Atmospheric re-entry fire/aurora wake behind boulder
        drawSprite(ctx, ev.isComet ? tex.arcaneWisp : tex.flameWisp, x - Math.cos(ang) * rk.size * 0.65, y - Math.sin(ang) * rk.size * 0.65, rk.size * 1.15, rk.size * 1.75, ang - PI * 0.5, 0.92, false);
        drawSprite(ctx, tex.flameWisp, x - Math.cos(ang) * rk.size * 0.42, y - Math.sin(ang) * rk.size * 0.42, rk.size * 0.85, rk.size * 1.3, ang - PI * 0.5, 0.76, true);
        // Sculpted hand-painted volcanic magma boulder!
        drawSprite(ctx, tex.meteorRock, x, y, rk.size * 1.25, rk.size * 1.25, rk.rot0 + t * rk.vrot, 0.98, false);
        if (ev.isComet) {
          drawSprite(ctx, tex.plasmaOrb, x, y, rk.size * 1.35, rk.size * 1.35, -t * 6, 0.58, true);
        } else {
          drawOpticalBloom(ctx, x, y, rk.size * 0.9, 'rgba(255,248,220,0.88)', 'rgba(255,126,32,0.68)', 'rgba(210,30,12,0.24)', 0.88);
        }
      }
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, fade = 1 - Math.pow(bu, 1.4);
        const sz = lerp(48 * u, (ev.isComet ? 128 : 162) * ev.scale * u, easeOutQuint(clamp(bu / 0.35, 0, 1)));
        drawSprite(ctx, tex.fireBurst, im.x, im.y - 8 * u, sz, sz, im.rot0 + im.age * 2.4, fade * 0.96, false);
        if (ev.isComet) drawSprite(ctx, tex.frostBurst, im.x, im.y - 8 * u, sz * 0.88, sz * 0.88, -im.rot0 - im.age * 3.2, fade * 0.68, true);
        drawOpticalBloom(ctx, im.x, im.y - 8 * u, sz * 0.56, 'rgba(255,255,235,0.96)', 'rgba(255,148,38,0.72)', 'rgba(210,32,12,0.22)', fade * 0.92);
      }
    }

    // 5) Dragon Breath (Real-Time WebGL Crimson-Gold Flame Torrent + Arcing Dragon Meteors!)
    for (let i = 0; i < dragonEvents.length; i++) {
      const ev = dragonEvents[i], u = ev.unit;
      if (ev.age < ev.beamDur + 0.16) {
        const bu = clamp(ev.age / ev.beamDur, 0, 1);
        const extend = easeOutQuint(clamp(ev.age / 0.12, 0, 1));
        const fade = ev.age <= ev.beamDur ? (bu < 0.72 ? 1 : 1 - easeInOutQuad((bu - 0.72) / 0.28)) : Math.max(0, 1 - (ev.age - ev.beamDur) / 0.16);
        if (glFluid && fade > 0.01) {
          const beamCv = glFluid.renderFluidBeam({ x: ev.x0, y: ev.y0 }, { x: ev.tx, y: ev.ty }, ev.age, (22 + ev.tier * 3) * ev.scale * u, fade, extend, 1);
          ctx.drawImage(beamCv, 0, 0, glFluid.width, glFluid.height);
        }
        drawSprite(ctx, tex.fireBurst, ev.x0, ev.y0, 48 * u, 48 * u, ev.age * 8, fade * 0.88, true);
      }
      for (let k = 0; k < ev.meteors.length; k++) {
        const m = ev.meteors[k], t = ev.age - m.delay;
        if (t < 0 || t >= m.flyDur) continue;
        const fu = t / m.flyDur, inv = 1 - fu;
        const x = inv * inv * m.sx + 2 * inv * fu * m.cx + fu * fu * m.tx;
        const y = inv * inv * m.sy + 2 * inv * fu * m.cy + fu * fu * m.ty;
        const dx = 2 * inv * (m.cx - m.sx) + 2 * fu * (m.tx - m.cx);
        const dy = 2 * inv * (m.cy - m.sy) + 2 * fu * (m.ty - m.cy);
        const ang = Math.atan2(dy, dx);
        drawSprite(ctx, tex.flameWisp, x - Math.cos(ang) * 24 * u, y - Math.sin(ang) * 24 * u, 44 * u, 68 * u, ang - PI * 0.5, 0.92, false);
        drawSprite(ctx, tex.fireBurst, x, y, 54 * u, 54 * u, m.rot0 + ev.age * 10, 0.96, false);
      }
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, fade = 1 - Math.pow(bu, 1.4);
        const sz = lerp(42 * u, 148 * ev.scale * u, easeOutQuint(clamp(bu / 0.35, 0, 1)));
        drawSprite(ctx, tex.fireBurst, im.x, im.y - 6 * u, sz, sz, im.rot0 + im.age * 3, fade * 0.94, false);
        drawSprite(ctx, tex.solarBurst, im.x, im.y - 6 * u, sz * 0.82, sz * 0.82, -im.rot0 - im.age * 4, fade * 0.74, true);
      }
    }

    // 6) Apocalypse Inferno (WebGL Inferno Pillar + Painted Planetoids + Sky Eclipse Rift ON TOP)
    for (let i = 0; i < apocEvents.length; i++) {
      const ev = apocEvents[i], u = ev.unit;
      const uAll = clamp(ev.age / ev.dur, 0, 1);
      const fadeAll = uAll < 0.74 ? 1 : 1 - easeInOutQuad((uAll - 0.74) / 0.26);

      // WebGL Molten Crimson-Gold Inferno Pillar erupting after boss planetoid hits!
      if (ev.pillarAt >= 0 && glFluid) {
        const pu = clamp((ev.age - ev.pillarAt) / 0.90, 0, 1);
        const pf = pu < 0.62 ? easeOutQuint(clamp(pu / 0.16, 0, 1)) : 1 - easeInOutQuad((pu - 0.62) / 0.38);
        if (pf > 0.01) {
          const shaftCv = glFluid.renderVolumetricShafts([
            { x0: ev.skyX, y0: ev.skyY + 6 * u, x1: ev.x, y1: ev.groundY - 4 * u, w: 34 * ev.scale * u, alt: false },
            { x0: ev.skyX - 18 * u, y0: ev.skyY + 8 * u, x1: ev.x - 24 * ev.scale * u, y1: ev.groundY - 2 * u, w: 18 * ev.scale * u, alt: true },
            { x0: ev.skyX + 18 * u, y0: ev.skyY + 8 * u, x1: ev.x + 24 * ev.scale * u, y1: ev.groundY - 2 * u, w: 18 * ev.scale * u, alt: true },
          ], ev.age, pf, 2);
          ctx.drawImage(shaftCv, 0, 0, glFluid.width, glFluid.height);

          // Swirling painted flame wisps coiling up the inferno pillar
          const ta = ev.age - ev.pillarAt;
          for (let s = 0; s < ev.pillarWisps.length; s++) {
            const tw = ev.pillarWisps[s];
            const hf = (tw.hFrac + ta * 0.95) % 1;
            const ang = tw.ang0 + ta * tw.spd;
            const rr = lerp(24, 58, hf) * ev.scale * tw.rMul * u;
            const wx = ev.x + Math.cos(ang) * rr;
            const wy = ev.groundY - hf * 136 * u + Math.sin(ang) * rr * 0.3;
            drawSprite(ctx, tex.flameWisp, wx, wy, tw.sz * 0.72, tw.sz * 1.12, Math.cos(ang) * 0.4, pf * Math.sin(hf * PI) * 0.84, tw.additive);
          }
        }
      }

      // Descending Painted Magma Planetoids (drawn BEFORE sky portal so tops emerge seamlessly!)
      for (let k = 0; k < ev.rocks.length; k++) {
        const rk = ev.rocks[k], t = ev.age - rk.delay;
        if (t < 0 || t >= rk.fallDur) continue;
        const fu = t / rk.fallDur;
        const x = lerp(rk.sx, rk.tx, fu), y = lerp(rk.sy, rk.ty, fu);
        drawSprite(ctx, tex.fireBurst, x, y, rk.size * 1.55, rk.size * 1.55, rk.rot0 + t * 8, 0.88, true);
        drawSprite(ctx, tex.meteorRock, x, y, rk.size * 1.25, rk.size * 1.25, rk.rot0 + t * 5, 0.98, false);
      }

      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, fade = 1 - Math.pow(bu, 1.45);
        const sz = lerp(48 * u, (im.big ? 210 : 128) * ev.scale * u, easeOutQuint(clamp(bu / 0.34, 0, 1)));
        drawSprite(ctx, tex.fireBurst, im.x, im.y - 8 * u, sz, sz, im.rot0 + im.age * 2.5, fade * 0.96, false);
        drawSprite(ctx, tex.solarBurst, im.x, im.y - 8 * u, sz * 0.84, sz * 0.84, -im.rot0 - im.age * 3.4, fade * 0.78, true);
      }

      // Overhead Painted Eclipse Sky Rift drawn ON TOP of descending roots!
      const open = easeOutQuint(clamp(uAll / 0.14, 0, 1));
      const riftA = open * fadeAll;
      if (riftA > 0.01) {
        const rw = 246 * ev.scale * open * u;
        drawShadowBed(ctx, ev.skyX, ev.skyY, rw * 0.46, rw * 0.20, 'rgba(26,4,6,0.88)', 'rgba(84,16,10,0.44)', riftA * 0.94);
        ctx.save();
        ctx.translate(ev.skyX, ev.skyY);
        ctx.scale(1, 0.44);
        ctx.rotate(ev.age * 1.3);
        ctx.globalAlpha = clamp(riftA * 0.96, 0, 1);
        if (tex.fireBurst) ctx.drawImage(tex.fireBurst, -rw * 0.5, -rw * 0.5, rw, rw);
        ctx.rotate(-ev.age * 2.2);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = clamp(riftA * 0.72, 0, 1);
        if (tex.solarBurst) ctx.drawImage(tex.solarBurst, -rw * 0.46, -rw * 0.46, rw * 0.92, rw * 0.92);
        ctx.restore();
      }
    }

    // Pass 2: Foreground flame wisps & glowing ember bokeh
    pool.drawLayer(ctx, 'front');
  }

  return {
    setUnit, clear, spawn, update, drawBack, drawFront,
    activeCount() {
      return fireballEvents.length + fireboltEvents.length + meteorEvents.length + dragonEvents.length + apocEvents.length + pool.count;
    },
  };
}
