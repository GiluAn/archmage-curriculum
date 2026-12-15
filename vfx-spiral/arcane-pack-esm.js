/**
 * Next-Gen AAA Arcane Element 6-Spell VFX Engine (Texture-Particle + WebGL Fluid Shaders)
 * ZERO Canvas 2D vector ribbons, ZERO vector ellipse hoops, ZERO flat circle familiars, ZERO pinwheel spirals!
 *
 * Covers all 6 Arcane spells in archmage-codex.html v2.0.0:
 *   arcane_orb (일반), wind_arc (고급), mana_shield (레어),
 *   arcane_ray (에픽), familiar_sw (전설), star_judge (신화)
 */

import { drawArcaneMagicCircle } from './arcane-circle-esm.js';
import {
  PI, TAU, clamp, lerp, easeOutCubic, easeOutQuint, easeInOutQuad, aoeMul, mulberry32,
  getVfxTextures, getWebGLFluid,
  drawShadowBed, drawOpticalBloom, drawBokehOrb, drawSoftRipple, drawSprite, createParticlePool,
} from './vfx-nextgen-core-esm.js';

export function createArcanePackEngine(unitInit = 1.0) {
  let baseUnit = unitInit || 1.0;
  const pool = createParticlePool(340);

  const orbEvents = [];
  const windEvents = [];
  const shieldEvents = [];
  const rayEvents = [];
  const familiarEvents = [];
  const judgeEvents = [];

  function setUnit(u) { baseUnit = Math.max(0.5, u || 1); }

  function clear() {
    pool.clear();
    orbEvents.length = 0;
    windEvents.length = 0;
    shieldEvents.length = 0;
    rayEvents.length = 0;
    familiarEvents.length = 0;
    judgeEvents.length = 0;
  }

  function burstArcaneNebula(x, y, scale, u, rand, emerald = false, big = false) {
    const sCnt = big ? 9 : 5;
    for (let s = 0; s < sCnt; s++) {
      const a = (s / sCnt) * TAU + rand() * 0.4;
      const spd = lerp(26, (big ? 104 : 68) * scale, rand()) * u;
      pool.emit({
        tex: emerald && s % 2 === 0 ? 'smokeEmerald' : 'smokeArcane', layer: 'back',
        x: x + Math.cos(a) * 10 * u, y: y + Math.sin(a) * 6 * u,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.52 - lerp(12, 38, rand()) * u,
        drag: 0.92, life: lerp(0.38, 0.66, rand()),
        size0: lerp(34, 56, rand()) * scale * u, size1: lerp(86, 126, rand()) * scale * u,
        rot: rand() * TAU, vrot: (rand() - 0.5) * 2.0, alpha: 0.58,
      });
    }
    const wCnt = big ? 10 : 5;
    for (let w = 0; w < wCnt; w++) {
      const a = (w / wCnt) * TAU + rand() * 0.4;
      const spd = lerp(42, (big ? 132 : 88) * scale, rand()) * u;
      pool.emit({
        tex: 'arcaneWisp', layer: 'front', x, y,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.58 - lerp(14, 48, rand()) * u,
        drag: 0.92, curl: 26 * u, curlPhase: rand() * TAU,
        life: lerp(0.26, 0.46, rand()),
        size0: lerp(32, 48, rand()) * scale * u, size1: lerp(64, 96, rand()) * scale * u,
        rot: rand() * TAU, vrot: (rand() - 0.5) * 3.5, alpha: 0.88, additive: w % 2 === 0,
      });
    }
    for (let k = 0; k < (big ? 20 : 10); k++) {
      const a = rand() * TAU;
      const spd = lerp(48, 152 * scale, rand()) * u;
      pool.emit({
        tex: 'bokeh', layer: 'front', x, y,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.58 - lerp(14, 52, rand()) * u,
        drag: 0.95, life: lerp(0.28, 0.58, rand()),
        size0: lerp(1.8, 3.8, rand()) * u, size1: 0.4 * u,
        col: emerald ? (k % 2 === 0 ? '#66ffd2' : '#c486ff') : (k % 2 === 0 ? '#78ecff' : '#cc86ff'),
        alpha: 0.95,
      });
    }
  }

  // -------------------------------------------------------------------------
  // 1) ARCANE ORB (비전 구체 - 일반): Painted Cosmic Singularity Orbs + Living Stardust Wake
  // -------------------------------------------------------------------------
  function spawnArcaneOrb(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 4101);
    const u = baseUnit, scale = aoeMul(tier);
    const count = tier === 0 ? 1 : tier <= 2 ? 2 : 3;
    const orbs = [];
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
      const sx = heroPt.x + 14 * u, sy = heroPt.y - 6 * u + f * 8 * u;
      const tx = targetPt.x + f * 18 * scale * u, ty = targetPt.y - 2 * u + f * 14 * scale * u;
      orbs.push({
        sx, sy, mx: lerp(sx, tx, 0.48), my: lerp(sy, ty, 0.48) + f * 30 * u - 8 * u, tx, ty,
        delay: i * 0.085, flyDur: 0.32, size: (46 + tier * 6) * u,
        rot0: rand() * TAU, emitAcc: 0, hitDone: false,
      });
    }
    orbEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.02,
      heroX: heroPt.x + 14 * u, heroY: heroPt.y - 6 * u,
      x: targetPt.x, y: targetPt.y, orbs, impacts: [], rand, onBeat,
    });
    if (orbEvents.length > 6) orbEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 2) WIND ARC (마력 회오리 - 고급): Living 3D Swirling Painted Emerald-Amethyst Cyclone
  // -------------------------------------------------------------------------
  function spawnWindArc(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 4201);
    const u = baseUnit, scale = aoeMul(tier);
    const wisps = [];
    const cnt = 26 + tier * 6;
    for (let i = 0; i < cnt; i++) {
      wisps.push({
        ang0: (i / cnt) * TAU + rand() * 0.4,
        hFrac: rand(),
        spd: lerp(4.6, 8.2, rand()),
        rMul: lerp(0.76, 1.24, rand()),
        sz: lerp(42, 78, rand()) * scale * u,
        isSmoke: i % 4 === 0,
        emerald: i % 2 === 0,
        additive: i % 3 === 0,
      });
    }
    windEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.12,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 12 * u,
      height: (92 + tier * 14) * scale * u,
      baseR: (22 + tier * 4) * scale * u,
      topR: (50 + tier * 8) * scale * u,
      bursts: tier >= 1 ? 2 : 1, hit1: false, hit2: false,
      wisps, rand, onBeat,
    });
    if (windEvents.length > 5) windEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 3) MANA SHIELD (마력 방벽 - 레어): WebGL Iridescent Barrier Dome + Painted Kinetic Waves
  // -------------------------------------------------------------------------
  function spawnManaShield(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 4301);
    const u = baseUnit, scale = aoeMul(tier);
    const waveCount = tier >= 1 ? 2 : 1;
    const waves = [];
    for (let w = 0; w < waveCount; w++) {
      waves.push({ delay: 0.08 + w * 0.17, travelDur: 0.25, emitAcc: 0, hitDone: false, rot0: rand() * TAU });
    }
    shieldEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.08,
      heroX: heroPt.x, heroY: heroPt.y - 6 * u, heroGroundY: heroPt.y + 14 * u,
      tx: targetPt.x, ty: targetPt.y, groundY: targetPt.y + 12 * u,
      domeR: (38 + tier * 4) * u,
      waves, impacts: [], emitAcc: 0, rand, onBeat,
    });
    if (shieldEvents.length > 5) shieldEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 4) ARCANE RAY (아케인 빔 - 에픽): Painted Nebula Charge + WebGL Fluid Cosmic Plasma Beam
  // -------------------------------------------------------------------------
  function spawnArcaneRay(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 4401);
    const u = baseUnit, scale = aoeMul(tier);
    rayEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.02,
      x0: heroPt.x + 16 * u, y0: heroPt.y - 6 * u,
      tx: targetPt.x, ty: targetPt.y - 4 * u, groundY: targetPt.y + 12 * u,
      chargeDur: 0.14, beamDur: 0.62,
      hit1: false, hit2: false, emitAcc: 0, rand, onBeat,
    });
    if (rayEvents.length > 4) rayEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 5) FAMILIAR SWARM (사역마 군단 - 전설): Hand-Painted Cute Fairy Spirits + Homing Star-Comets
  // -------------------------------------------------------------------------
  function spawnFamiliarSwarm(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 4501);
    const u = baseUnit, scale = aoeMul(tier);
    const count = tier === 0 ? 3 : tier === 1 ? 4 : tier === 2 ? 5 : 6;
    const volleys = tier >= 3 ? 2 : 1;
    const spirits = [];
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
      const arcAng = -0.35 + f * 1.18;
      const rad = (48 + (i % 2) * 10) * u;
      const fx = heroPt.x + Math.cos(arcAng) * rad + 6 * u;
      const fy = heroPt.y - 20 * u + Math.sin(arcAng) * rad * 1.02;
      const shots = [];
      for (let v = 0; v < volleys; v++) {
        const tx = targetPt.x + (rand() - 0.5) * 56 * scale * u;
        const ty = targetPt.y + (rand() - 0.5) * 32 * scale * u;
        const bow = (i + v) % 2 === 0 ? -1 : 1;
        shots.push({
          tx, ty,
          cx: lerp(fx, tx, 0.46) + (rand() - 0.5) * 18 * u,
          cy: lerp(fy, ty, 0.46) + bow * lerp(32, 58, rand()) * u,
          fireAt: 0.14 + v * 0.24 + i * 0.036,
          flyDur: 0.26, emitAcc: 0, hitDone: false, rot0: rand() * TAU,
        });
      }
      spirits.push({ fx, fy, phase: i * 1.3 + rand(), sz: lerp(38, 44, rand()) * u, shots });
    }
    familiarEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.20,
      heroX: heroPt.x, heroY: heroPt.y,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 12 * u,
      spirits, impacts: [], rand, onBeat,
    });
    if (familiarEvents.length > 4) familiarEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 6) STAR JUDGE (은하 대심판 - 신화): Painted Cosmic Spiral Galaxy + WebGL Volumetric Light Shafts
  // -------------------------------------------------------------------------
  function spawnStarJudge(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 4601);
    const u = baseUnit, scale = aoeMul(tier);
    const pCount = tier === 0 ? 5 : tier <= 2 ? 6 : 8;
    const skyX = targetPt.x, skyY = targetPt.y - 146 * u;
    const pillars = [];
    for (let i = 0; i < pCount; i++) {
      const f = (i / Math.max(1, pCount - 1)) * 2 - 1;
      pillars.push({
        tx: targetPt.x + f * 76 * scale * u + (rand() - 0.5) * 14 * u,
        ty: targetPt.y + ((i % 3) - 1) * 18 * scale * u + (rand() - 0.5) * 10 * u,
        delay: 0.12 + i * 0.048, dur: 0.66,
        w: lerp(13, 19, rand()) * (0.9 + tier * 0.06) * u,
        gold: i % 3 === 0, hitDone: false,
      });
    }
    const stars = [];
    for (let k = 0; k < 34 + tier * 6; k++) {
      const a = rand() * TAU, d = lerp(16, 126 * scale, rand()) * u;
      stars.push({
        ox: Math.cos(a) * d, oy: Math.sin(a) * d * 0.46 - lerp(0, 96, rand()) * u,
        vy: -lerp(18, 48, rand()) * u, r: lerp(1.6, 3.6, rand()) * u,
        phase: rand() * TAU, col: k % 3 === 0 ? '#ffe588' : k % 3 === 1 ? '#82ecff' : '#d69cff',
      });
    }
    judgeEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.44,
      skyX, skyY, x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 14 * u,
      pillars, stars, finalDone: false, rand, onBeat,
    });
    if (judgeEvents.length > 3) judgeEvents.shift();
  }

  function spawn(spellId, tier, heroPt, targetPt, seed, onBeat) {
    switch (spellId) {
      case 'arcane_orb': return spawnArcaneOrb(tier, heroPt, targetPt, seed, onBeat);
      case 'wind_arc': return spawnWindArc(tier, heroPt, targetPt, seed, onBeat);
      case 'mana_shield': return spawnManaShield(tier, heroPt, targetPt, seed, onBeat);
      case 'arcane_ray': return spawnArcaneRay(tier, heroPt, targetPt, seed, onBeat);
      case 'familiar_sw': return spawnFamiliarSwarm(tier, heroPt, targetPt, seed, onBeat);
      case 'star_judge': return spawnStarJudge(tier, heroPt, targetPt, seed, onBeat);
      default: return spawnArcaneOrb(tier, heroPt, targetPt, seed, onBeat);
    }
  }

  // =========================================================================
  // UPDATE
  // =========================================================================
  function update(dt) {
    pool.update(dt);

    // 1) Arcane Orb
    for (let i = orbEvents.length - 1; i >= 0; i--) {
      const ev = orbEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      for (let k = 0; k < ev.orbs.length; k++) {
        const o = ev.orbs[k], t = ev.age - o.delay;
        if (t < 0) continue;
        if (t < o.flyDur) {
          const fu = t / o.flyDur, inv = 1 - fu;
          const x = inv * inv * o.sx + 2 * inv * fu * o.mx + fu * fu * o.tx;
          const y = inv * inv * o.sy + 2 * inv * fu * o.my + fu * fu * o.ty;
          o.emitAcc += dt * 64;
          while (o.emitAcc >= 1) {
            o.emitAcc -= 1;
            pool.emit({
              tex: 'smokeArcane', layer: 'back', x, y,
              vx: -lerp(14, 42, rand()) * u, vy: (rand() - 0.5) * 20 * u,
              life: lerp(0.24, 0.40, rand()), size0: 24 * u, size1: 56 * u,
              rot: rand() * TAU, alpha: 0.48,
            });
            pool.emit({
              tex: 'arcaneWisp', layer: 'front', x, y,
              vx: -lerp(24, 64, rand()) * u, vy: (rand() - 0.5) * 26 * u,
              life: lerp(0.18, 0.30, rand()), size0: 28 * u, size1: 48 * u,
              rot: rand() * TAU, vrot: (rand() - 0.5) * 4, alpha: 0.86, additive: rand() > 0.45,
            });
            if (rand() > 0.4) {
              pool.emit({
                tex: 'bokeh', layer: 'front', x, y,
                vx: -lerp(20, 60, rand()) * u, vy: (rand() - 0.5) * 32 * u,
                life: lerp(0.20, 0.36, rand()), size0: lerp(1.6, 3.4, rand()) * u, size1: 0.4 * u,
                col: rand() > 0.5 ? '#7ceeff' : '#cc86ff', alpha: 0.94,
              });
            }
          }
        } else if (!o.hitDone) {
          o.hitDone = true;
          ev.impacts.push({ x: o.tx, y: o.ty, age: 0, dur: 0.52, rot0: rand() * TAU });
          ev.onBeat?.({ x: o.tx, y: o.ty, dmgMul: 1 / ev.orbs.length, shake: 2.5 + ev.tier * 0.65, stop: 0.018, grand: ev.tier >= 3 && k === ev.orbs.length - 1 });
          burstArcaneNebula(o.tx, o.ty, ev.scale * 0.85, u, rand, false, ev.tier >= 2);
        }
      }
      for (let m = ev.impacts.length - 1; m >= 0; m--) {
        ev.impacts[m].age += dt;
        if (ev.impacts[m].age >= ev.impacts[m].dur) ev.impacts.splice(m, 1);
      }
      if (ev.age >= ev.dur) orbEvents.splice(i, 1);
    }

    // 2) Wind Arc
    for (let i = windEvents.length - 1; i >= 0; i--) {
      const ev = windEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      if (!ev.hit1 && ev.age >= 0.14) {
        ev.hit1 = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: ev.bursts > 1 ? 0.56 : 1.0, shake: 3.2 + ev.tier * 0.7, stop: 0.022, grand: ev.tier >= 2 });
        burstArcaneNebula(ev.x, ev.y, ev.scale, u, rand, true, true);
      }
      if (ev.bursts > 1 && !ev.hit2 && ev.age >= 0.46) {
        ev.hit2 = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: 0.62, shake: 3.8 + ev.tier * 0.8, stop: 0.026, grand: ev.tier >= 3 });
        burstArcaneNebula(ev.x, ev.y, ev.scale * 1.1, u, rand, true, true);
      }
      if (ev.age >= ev.dur) windEvents.splice(i, 1);
    }

    // 3) Mana Shield
    for (let i = shieldEvents.length - 1; i >= 0; i--) {
      const ev = shieldEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      if (ev.age < 0.82) {
        ev.emitAcc += dt * 16;
        while (ev.emitAcc >= 1) {
          ev.emitAcc -= 1;
          const side = rand() > 0.5 ? 1 : -1;
          pool.emit({
            tex: 'bokeh', layer: 'front',
            x: ev.heroX + side * lerp(20, 36, rand()) * u,
            y: ev.heroY + lerp(12, -4, rand()) * u,
            vx: side * 6 * u, vy: -lerp(22, 46, rand()) * u,
            life: lerp(0.34, 0.54, rand()), size0: lerp(1.6, 3.0, rand()) * u, size1: 0.4 * u,
            col: rand() > 0.45 ? '#66ffd2' : '#c486ff', alpha: 0.76,
          });
        }
      }
      for (let k = 0; k < ev.waves.length; k++) {
        const w = ev.waves[k], t = ev.age - w.delay;
        if (t < 0) continue;
        if (t < w.travelDur) {
          const fu = easeOutCubic(t / w.travelDur);
          const wx = lerp(ev.heroX + ev.domeR * 0.6, ev.tx, fu), wy = lerp(ev.heroY, ev.ty - 4 * u, fu);
          w.emitAcc += dt * 52;
          while (w.emitAcc >= 1) {
            w.emitAcc -= 1;
            pool.emit({
              tex: 'arcaneWisp', layer: 'front', x: wx, y: wy + (rand() - 0.5) * 38 * u,
              vx: -lerp(20, 56, rand()) * u, vy: (rand() - 0.5) * 28 * u,
              life: lerp(0.16, 0.28, rand()), size0: 34 * u, size1: 58 * u,
              rot: rand() * TAU, alpha: 0.84, additive: true,
            });
          }
        } else if (!w.hitDone) {
          w.hitDone = true;
          ev.impacts.push({ x: ev.tx, y: ev.ty, age: 0, dur: 0.52, rot0: rand() * TAU });
          ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 1 / ev.waves.length, shake: 3.4 + ev.tier * 0.7, stop: 0.022, grand: k === ev.waves.length - 1 });
          burstArcaneNebula(ev.tx, ev.ty, ev.scale, u, rand, true, true);
        }
      }
      for (let m = ev.impacts.length - 1; m >= 0; m--) {
        ev.impacts[m].age += dt;
        if (ev.impacts[m].age >= ev.impacts[m].dur) ev.impacts.splice(m, 1);
      }
      if (ev.age >= ev.dur) shieldEvents.splice(i, 1);
    }

    // 4) Arcane Ray
    for (let i = rayEvents.length - 1; i >= 0; i--) {
      const ev = rayEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      if (!ev.hit1 && ev.age >= ev.chargeDur + 0.04) {
        ev.hit1 = true;
        ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.55, shake: 4.0 + ev.tier * 0.8, stop: 0.028, grand: ev.tier >= 2 });
      }
      if (!ev.hit2 && ev.age >= ev.chargeDur + 0.28) {
        ev.hit2 = true;
        ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.58, shake: 4.8 + ev.tier * 0.9, stop: 0.032, grand: ev.tier >= 3 });
      }
      const bAge = ev.age - ev.chargeDur;
      if (bAge >= 0 && bAge < ev.beamDur) {
        ev.emitAcc += dt * 60;
        while (ev.emitAcc >= 1) {
          ev.emitAcc -= 1;
          if (rand() > 0.42) {
            const a = rand() * TAU, spd = lerp(30, 102 * ev.scale, rand()) * u;
            pool.emit({
              tex: 'smokeArcane', layer: 'back', x: ev.tx, y: ev.ty,
              vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.54 - lerp(12, 36, rand()) * u,
              drag: 0.92, life: lerp(0.32, 0.52, rand()), size0: 36 * u, size1: 94 * ev.scale * u,
              rot: rand() * TAU, vrot: (rand() - 0.5) * 2.2, alpha: 0.56,
            });
          }
          const f = rand();
          pool.emit({
            tex: 'bokeh', layer: 'front',
            x: lerp(ev.x0, ev.tx, f), y: lerp(ev.y0, ev.ty, f) + (rand() - 0.5) * 34 * u,
            vx: (ev.tx - ev.x0) * lerp(0.6, 1.3, rand()), vy: (rand() - 0.5) * 40 * u,
            drag: 0.97, life: lerp(0.18, 0.34, rand()), size0: lerp(1.8, 4.0, rand()) * u, size1: 0.4 * u,
            col: rand() > 0.45 ? '#72ecff' : '#cc84ff', alpha: 0.94,
          });
        }
      }
      if (ev.age >= ev.dur) rayEvents.splice(i, 1);
    }

    // 5) Familiar Swarm
    for (let i = familiarEvents.length - 1; i >= 0; i--) {
      const ev = familiarEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      let totalShots = 0;
      for (let s = 0; s < ev.spirits.length; s++) totalShots += ev.spirits[s].shots.length;
      for (let s = 0; s < ev.spirits.length; s++) {
        const sp = ev.spirits[s];
        for (let k = 0; k < sp.shots.length; k++) {
          const sh = sp.shots[k], t = ev.age - sh.fireAt;
          if (t < 0) continue;
          if (t < sh.flyDur) {
            const fu = t / sh.flyDur, inv = 1 - fu;
            const x = inv * inv * sp.fx + 2 * inv * fu * sh.cx + fu * fu * sh.tx;
            const y = inv * inv * sp.fy + 2 * inv * fu * sh.cy + fu * fu * sh.ty;
            sh.emitAcc += dt * 44;
            while (sh.emitAcc >= 1) {
              sh.emitAcc -= 1;
              pool.emit({
                tex: 'arcaneWisp', layer: 'front', x, y,
                vx: (rand() - 0.5) * 20 * u, vy: (rand() - 0.5) * 20 * u,
                life: lerp(0.14, 0.24, rand()), size0: 22 * u, size1: 36 * u,
                rot: rand() * TAU, alpha: 0.80, additive: true,
              });
              pool.emit({
                tex: 'bokeh', layer: 'front', x, y,
                vx: (rand() - 0.5) * 24 * u, vy: (rand() - 0.5) * 24 * u,
                life: lerp(0.16, 0.28, rand()), size0: lerp(1.5, 3.0, rand()) * u, size1: 0.4 * u,
                col: (s + k) % 2 === 0 ? '#78ecff' : '#d08eff', alpha: 0.94,
              });
            }
          } else if (!sh.hitDone) {
            sh.hitDone = true;
            ev.impacts.push({ x: sh.tx, y: sh.ty, age: 0, dur: 0.40, rot0: rand() * TAU });
            ev.onBeat?.({ x: sh.tx, y: sh.ty, dmgMul: 1 / Math.max(1, totalShots), shake: 1.8 + ev.tier * 0.45, stop: s === 0 && k === 0 ? 0.016 : 0, grand: ev.tier >= 3 && s === ev.spirits.length - 1 });
            burstArcaneNebula(sh.tx, sh.ty, ev.scale * 0.62, u, rand, false, false);
          }
        }
      }
      for (let m = ev.impacts.length - 1; m >= 0; m--) {
        ev.impacts[m].age += dt;
        if (ev.impacts[m].age >= ev.impacts[m].dur) ev.impacts.splice(m, 1);
      }
      if (ev.age >= ev.dur) familiarEvents.splice(i, 1);
    }

    // 6) Star Judge
    for (let i = judgeEvents.length - 1; i >= 0; i--) {
      const ev = judgeEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      for (let k = 0; k < ev.pillars.length; k++) {
        const pl = ev.pillars[k];
        if (!pl.hitDone && ev.age >= pl.delay + 0.06) {
          pl.hitDone = true;
          ev.onBeat?.({ x: pl.tx, y: pl.ty, dmgMul: 0.85 / ev.pillars.length, shake: 3.4 + ev.tier * 0.65, stop: k === 0 ? 0.024 : 0, grand: k === ev.pillars.length - 1 });
          for (let s = 0; s < 2; s++) {
            const a = rand() * TAU;
            pool.emit({
              tex: 'smokeArcane', layer: 'back', x: pl.tx, y: pl.ty,
              vx: Math.cos(a) * lerp(24, 68, rand()) * u, vy: Math.sin(a) * lerp(12, 32, rand()) * u - lerp(10, 26, rand()) * u,
              drag: 0.92, life: lerp(0.40, 0.62, rand()), size0: 38 * u, size1: 92 * ev.scale * u,
              rot: rand() * TAU, vrot: (rand() - 0.5) * 2.0, alpha: 0.54,
            });
          }
        }
      }
      if (ev.tier >= 3 && !ev.finalDone && ev.age >= 0.72) {
        ev.finalDone = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: 0.58, shake: 7.4, stop: 0.048, grand: true });
      }
      if (ev.age >= ev.dur) judgeEvents.splice(i, 1);
    }
  }

  // =========================================================================
  // DRAW BACK (Approved Ground Primitives: P01, P02, P03)
  // =========================================================================
  function drawBack(ctx) {
    for (let i = 0; i < orbEvents.length; i++) {
      const ev = orbEvents[i], u = ev.unit;
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, fade = 1 - Math.pow(bu, 1.3);
        drawShadowBed(ctx, im.x, im.y + 10 * u, 44 * ev.scale * u, 20 * ev.scale * u, 'rgba(20,10,56,0.58)', 'rgba(66,30,148,0.22)', fade);
        drawArcaneMagicCircle(ctx, { x: im.x, y: im.y + 10 * u, radius: 36 * ev.scale * u, squash: 0.46, element: 'blackhole', grade: ev.tier, open: 1, fade: fade * 0.80, time: ev.age, unit: u });
        drawSoftRipple(ctx, im.x, im.y + 10 * u, lerp(14, 54 * ev.scale * u, easeOutQuint(bu)), 0.48, '#9e58ff', '#ffffff', 2.2 * u, fade * 0.88);
      }
    }

    for (let i = 0; i < windEvents.length; i++) {
      const ev = windEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.72 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.72) / 0.28);
      drawShadowBed(ctx, ev.x, ev.groundY, 82 * ev.scale * u, 38 * ev.scale * u, 'rgba(12,38,44,0.70)', 'rgba(38,20,92,0.32)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 60 * ev.scale * u, squash: 0.46, element: 'blackhole', grade: Math.min(5, ev.tier + 1), open: 1, fade: fade * 0.90, time: ev.age * 1.4, unit: u });
      drawSoftRipple(ctx, ev.x, ev.groundY, lerp(18, 88 * ev.scale * u, easeOutQuint(clamp(uAll * 1.5, 0, 1))), 0.48, '#36e8b4', '#ffffff', 2.6 * u, fade * 0.88);
    }

    for (let i = 0; i < shieldEvents.length; i++) {
      const ev = shieldEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.72 ? easeOutCubic(clamp(uAll / 0.12, 0, 1)) : 1 - easeInOutQuad((uAll - 0.72) / 0.28);
      drawArcaneMagicCircle(ctx, { x: ev.heroX, y: ev.heroGroundY, radius: 44 * u, squash: 0.46, element: 'frost', grade: Math.min(5, ev.tier + 1), open: 1, fade: fade * 0.90, time: ev.age, unit: u });
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, bf = 1 - Math.pow(bu, 1.3);
        drawShadowBed(ctx, im.x, ev.groundY, 68 * ev.scale * u, 32 * ev.scale * u, 'rgba(18,22,64,0.64)', 'rgba(54,32,126,0.26)', bf);
        drawArcaneMagicCircle(ctx, { x: im.x, y: ev.groundY, radius: 54 * ev.scale * u, squash: 0.46, element: 'blackhole', grade: ev.tier + 1, open: 1, fade: bf * 0.84, time: ev.age, unit: u });
        drawSoftRipple(ctx, im.x, ev.groundY, lerp(18, 82 * ev.scale * u, easeOutQuint(bu)), 0.48, '#38e8b8', '#ffffff', 2.6 * u, bf * 0.90);
      }
    }

    for (let i = 0; i < rayEvents.length; i++) {
      const ev = rayEvents[i], u = ev.unit, bAge = ev.age - ev.chargeDur;
      if (bAge < 0 || bAge > ev.beamDur + 0.22) continue;
      const bu = clamp(bAge / (ev.beamDur + 0.22), 0, 1);
      const fade = bu < 0.68 ? easeOutCubic(clamp(bu / 0.14, 0, 1)) : 1 - easeInOutQuad((bu - 0.68) / 0.32);
      drawShadowBed(ctx, ev.tx, ev.groundY, 84 * ev.scale * u, 40 * ev.scale * u, 'rgba(18,8,54,0.72)', 'rgba(72,26,162,0.30)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.tx, y: ev.groundY, radius: 66 * ev.scale * u, squash: 0.46, element: 'blackhole', grade: 5, open: 1, fade: fade * 0.92, time: ev.age, unit: u });
      drawSoftRipple(ctx, ev.tx, ev.groundY, lerp(18, 86 * ev.scale * u, easeOutCubic(bu)), 0.48, '#4ad8ff', '#ffffff', 2.6 * u, fade * 0.84);
    }

    for (let i = 0; i < familiarEvents.length; i++) {
      const ev = familiarEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.74 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.74) / 0.26);
      drawArcaneMagicCircle(ctx, { x: ev.heroX, y: ev.heroY + 14 * u, radius: 42 * u, squash: 0.46, element: 'blackhole', grade: Math.min(4, ev.tier + 1), open: 1, fade: fade * 0.78, time: ev.age, unit: u });
      if (ev.age > 0.36) {
        const tf = clamp((ev.age - 0.36) / 0.14, 0, 1) * fade;
        drawShadowBed(ctx, ev.x, ev.groundY, 76 * ev.scale * u, 36 * ev.scale * u, 'rgba(20,12,56,0.60)', 'rgba(72,32,160,0.24)', tf);
        drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 60 * ev.scale * u, squash: 0.46, element: 'blackhole', grade: 5, open: 1, fade: tf * 0.86, time: ev.age, unit: u });
      }
    }

    for (let i = 0; i < judgeEvents.length; i++) {
      const ev = judgeEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.74 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.74) / 0.26);
      drawShadowBed(ctx, ev.x, ev.groundY, 130 * ev.scale * u, 60 * ev.scale * u, 'rgba(12,6,42,0.78)', 'rgba(54,22,130,0.34)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 98 * ev.scale * u, squash: 0.46, element: 'blackhole', grade: 5, open: 1, fade: fade * 0.96, time: ev.age, unit: u });
      for (let k = 0; k < ev.pillars.length; k++) {
        const pl = ev.pillars[k], pa = ev.age - pl.delay;
        if (pa < 0.04 || pa > pl.dur) continue;
        const pu = (pa - 0.04) / (pl.dur - 0.04);
        drawSoftRipple(ctx, pl.tx, pl.ty + 10 * u, lerp(10, 48 * ev.scale * u, easeOutQuint(pu)), 0.48, pl.gold ? '#ffca44' : '#58dcff', '#ffffff', 2.2 * u, (1 - pu) * 0.88);
      }
    }
  }

  // =========================================================================
  // DRAW FRONT
  // =========================================================================
  function drawFront(ctx) {
    const tex = getVfxTextures();
    const glFluid = getWebGLFluid();

    pool.drawLayer(ctx, 'back');

    // 1) Arcane Orb (Painted Cosmic Singularity Spheres!)
    for (let i = 0; i < orbEvents.length; i++) {
      const ev = orbEvents[i], u = ev.unit;
      for (let k = 0; k < ev.orbs.length; k++) {
        const o = ev.orbs[k], t = ev.age - o.delay;
        if (t < 0 || t >= o.flyDur) continue;
        const fu = t / o.flyDur, inv = 1 - fu;
        const x = inv * inv * o.sx + 2 * inv * fu * o.mx + fu * fu * o.tx;
        const y = inv * inv * o.sy + 2 * inv * fu * o.my + fu * fu * o.ty;
        drawSprite(ctx, tex.galaxy, x, y, o.size * 1.15, o.size * 1.15, o.rot0 + ev.age * 5.2, 0.98, false);
        drawSprite(ctx, tex.plasmaOrb, x, y, o.size * 0.85, o.size * 0.85, -o.rot0 - ev.age * 7.5, 0.72, true);
        drawOpticalBloom(ctx, x, y, o.size * 0.55, 'rgba(255,252,255,0.92)', 'rgba(156,104,255,0.68)', 'rgba(72,216,255,0.24)', 0.86);
      }
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, fade = 1 - Math.pow(bu, 1.35);
        const sz = lerp(42, 128 * ev.scale, easeOutQuint(bu)) * u;
        drawSprite(ctx, tex.galaxy, im.x, im.y - 4 * u, sz, sz, im.rot0 + im.age * 3.2, fade * 0.94, false);
        drawSprite(ctx, tex.arcaneWisp, im.x, im.y - 4 * u, sz * 0.88, sz * 0.88, -im.rot0 - im.age * 4.5, fade * 0.78, true);
      }
    }

    // 2) Wind Arc (3D Depth-Sorted Living Painted Emerald-Amethyst Cyclone!)
    for (let i = 0; i < windEvents.length; i++) {
      const ev = windEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const rise = easeOutQuint(clamp(uAll / 0.18, 0, 1));
      const fade = uAll < 0.70 ? 1 : 1 - easeInOutQuad((uAll - 0.70) / 0.30);
      const curH = ev.height * rise;
      const sorted = ev.wisps.map((tw) => {
        const hf = (tw.hFrac + ev.age * 0.95) % 1;
        const ang = tw.ang0 + ev.age * tw.spd;
        const z = Math.sin(ang);
        const rr = lerp(ev.baseR, ev.topR, Math.pow(hf, 0.85)) * tw.rMul;
        return {
          tw, hf, z,
          x: ev.x + Math.cos(ang) * rr,
          y: ev.groundY - hf * curH + z * rr * 0.34,
          rot: Math.cos(ang) * 0.55 + ev.age * (tw.isSmoke ? 1.8 : 3.2),
        };
      }).sort((a, b) => a.z - b.z);
      for (let s = 0; s < sorted.length; s++) {
        const it = sorted[s], env = Math.sin(it.hf * PI), sz = it.tw.sz * (0.68 + 0.42 * it.hf);
        if (it.tw.isSmoke) {
          drawSprite(ctx, it.tw.emerald ? tex.smokeEmerald : tex.smokeArcane, it.x, it.y, sz, sz, it.rot, fade * env * 0.58, false);
        } else {
          drawSprite(ctx, tex.arcaneWisp, it.x, it.y, sz * 0.85, sz * 1.05, it.rot, fade * env * (it.z > 0 ? 0.90 : 0.62), it.tw.additive);
        }
      }
      drawOpticalBloom(ctx, ev.x, ev.groundY - 14 * u, 58 * ev.scale * u, 'rgba(244,255,252,0.88)', 'rgba(66,236,188,0.62)', 'rgba(138,76,255,0.24)', fade * 0.80);
    }

    // 3) Mana Shield (WebGL Iridescent Barrier Dome + Painted Kinetic Barrier Wave!)
    for (let i = 0; i < shieldEvents.length; i++) {
      const ev = shieldEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const open = easeOutQuint(clamp(uAll / 0.14, 0, 1));
      const fade = uAll < 0.72 ? 1 : 1 - easeInOutQuad((uAll - 0.72) / 0.28);
      if (glFluid && open * fade > 0.01) {
        const domeCv = glFluid.renderFluidShieldDome(ev.heroX, ev.heroY, ev.domeR * open, ev.age, open * fade * 0.96, 0);
        ctx.drawImage(domeCv, 0, 0, glFluid.width, glFluid.height);
      }
      for (let k = 0; k < ev.waves.length; k++) {
        const w = ev.waves[k], t = ev.age - w.delay;
        if (t < 0 || t >= w.travelDur) continue;
        const fu = easeOutCubic(t / w.travelDur);
        const wx = lerp(ev.heroX + ev.domeR * 0.6, ev.tx, fu), wy = lerp(ev.heroY, ev.ty - 4 * u, fu);
        const sz = lerp(48, 108 * ev.scale, fu) * u;
        drawSprite(ctx, tex.arcaneWisp, wx, wy, sz * 0.85, sz * 1.15, w.rot0 + t * 5, 0.94, false);
        drawSprite(ctx, tex.frostBurst, wx, wy, sz * 0.75, sz, -t * 6, 0.68, true);
      }
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, bf = 1 - Math.pow(bu, 1.35);
        const sz = lerp(48, 152 * ev.scale, easeOutQuint(bu)) * u;
        drawSprite(ctx, tex.arcaneWisp, im.x, im.y - 4 * u, sz, sz, im.rot0 + im.age * 3.2, bf * 0.94, false);
        drawSprite(ctx, tex.frostBurst, im.x, im.y - 4 * u, sz * 0.85, sz * 0.85, -im.rot0 - im.age * 4, bf * 0.72, true);
      }
    }

    // 4) Arcane Ray (Painted Nebula Charge + Real-Time WebGL Fluid Cosmic Plasma Beam!)
    for (let i = 0; i < rayEvents.length; i++) {
      const ev = rayEvents[i], u = ev.unit;
      if (ev.age < ev.chargeDur) {
        const cu = ev.age / ev.chargeDur, sz = lerp(24, 70 * ev.scale, easeOutCubic(cu)) * u;
        drawSprite(ctx, tex.galaxy, ev.x0, ev.y0, sz, sz, ev.age * 7, 0.96, false);
        drawOpticalBloom(ctx, ev.x0, ev.y0, sz * 0.58, 'rgba(255,255,255,0.95)', 'rgba(130,232,255,0.75)', 'rgba(138,72,255,0.28)', 0.92);
      } else {
        const bAge = ev.age - ev.chargeDur;
        if (bAge <= ev.beamDur + 0.16) {
          const bu = clamp(bAge / ev.beamDur, 0, 1);
          const extend = easeOutQuint(clamp(bAge / 0.08, 0, 1));
          const fade = bAge <= ev.beamDur ? (bu < 0.72 ? 1 : 1 - easeInOutQuad((bu - 0.72) / 0.28)) : Math.max(0, 1 - (bAge - ev.beamDur) / 0.16);
          if (glFluid && fade > 0.01) {
            ctx.drawImage(glFluid.renderFluidBeam({ x: ev.x0, y: ev.y0 }, { x: ev.tx, y: ev.ty }, ev.age, (18 + ev.tier * 2.5) * ev.scale * u, fade, extend, 0), 0, 0, glFluid.width, glFluid.height);
          }
          drawSprite(ctx, tex.galaxy, ev.x0, ev.y0, 44 * u, 44 * u, ev.age * 8, fade * 0.88, false);
          drawSprite(ctx, tex.galaxy, ev.tx, ev.ty, 94 * ev.scale * u, 94 * ev.scale * u, -ev.age * 5.2, fade * 0.64, true);
        }
      }
    }

    // 5) Familiar Swarm (Hand-Painted Cute Glowing Fairy Spirits + Homing Star-Comets!)
    for (let i = 0; i < familiarEvents.length; i++) {
      const ev = familiarEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const summon = easeOutQuint(clamp(uAll / 0.14, 0, 1));
      const dismiss = uAll < 0.78 ? 1 : 1 - easeInOutQuad((uAll - 0.78) / 0.22);
      const spiritA = summon * dismiss;

      for (let s = 0; s < ev.spirits.length; s++) {
        const sp = ev.spirits[s];
        const bob = Math.sin(ev.age * 9 + sp.phase) * 3.0 * u;
        const sz = sp.sz * (0.68 + 0.32 * summon);
        // Cute hand-painted lavender-cyan spirit familiar!
        drawOpticalBloom(ctx, sp.fx, sp.fy + bob, sz * 0.62, 'rgba(240,248,255,0.72)', 'rgba(156,112,255,0.48)', 'rgba(84,218,255,0.18)', spiritA * 0.8);
        drawSprite(ctx, tex.familiar, sp.fx, sp.fy + bob, sz, sz, Math.sin(ev.age * 6 + sp.phase) * 0.08, spiritA, false);

        for (let k = 0; k < sp.shots.length; k++) {
          const sh = sp.shots[k], t = ev.age - sh.fireAt;
          if (t < 0 || t >= sh.flyDur) continue;
          const fu = t / sh.flyDur, inv = 1 - fu;
          const x = inv * inv * sp.fx + 2 * inv * fu * sh.cx + fu * fu * sh.tx;
          const y = inv * inv * sp.fy + 2 * inv * fu * sh.cy + fu * fu * sh.ty;
          drawSprite(ctx, tex.arcaneWisp, x, y, 32 * u, 32 * u, sh.rot0 + ev.age * 10, 0.94, true);
          drawSprite(ctx, tex.plasmaOrb, x, y, 26 * u, 26 * u, -ev.age * 11, 0.90, true);
        }
      }
      for (let m = 0; m < ev.impacts.length; m++) {
        const im = ev.impacts[m], bu = im.age / im.dur, bf = 1 - Math.pow(bu, 1.35);
        const sz = lerp(26, 74 * ev.scale, easeOutQuint(bu)) * u;
        drawSprite(ctx, tex.arcaneWisp, im.x, im.y, sz, sz, im.rot0 + im.age * 5, bf * 0.92, true);
      }
    }

    // 6) Star Judge (WebGL Volumetric Celestial Shafts + Overhead 2-Layer Painted Spiral Galaxy Nebula!)
    for (let i = 0; i < judgeEvents.length; i++) {
      const ev = judgeEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fadeAll = uAll < 0.74 ? 1 : 1 - easeInOutQuad((uAll - 0.74) / 0.26);

      if (glFluid) {
        const activeShafts = [];
        for (let k = 0; k < ev.pillars.length; k++) {
          const pl = ev.pillars[k], pa = ev.age - pl.delay;
          if (pa < 0 || pa > pl.dur) continue;
          const pu = pa / pl.dur;
          const drop = easeOutQuint(clamp(pu / 0.18, 0, 1));
          const pf = pu < 0.56 ? 1 : 1 - easeInOutQuad((pu - 0.56) / 0.44);
          const x0 = lerp(ev.skyX, pl.tx, 0.22), y0 = ev.skyY + 4 * u;
          activeShafts.push({ x0, y0, x1: lerp(x0, pl.tx, drop), y1: lerp(y0, pl.ty, drop), w: pl.w * (0.55 + 0.55 * pf), gold: pl.gold });
        }
        if (activeShafts.length > 0) {
          ctx.drawImage(glFluid.renderVolumetricShafts(activeShafts, ev.age, fadeAll, 0), 0, 0, glFluid.width, glFluid.height);
        }
      }

      const open = easeOutQuint(clamp(uAll / 0.16, 0, 1));
      const galA = open * fadeAll;
      if (galA > 0.01) {
        const galW = (242 + ev.tier * 16 + Math.sin(ev.age * 4) * 8) * open * u;
        drawShadowBed(ctx, ev.skyX, ev.skyY, galW * 0.48, galW * 0.22, 'rgba(6,4,24,0.86)', 'rgba(26,12,72,0.42)', galA * 0.94);
        ctx.save();
        ctx.translate(ev.skyX, ev.skyY);
        ctx.scale(1, 0.46);
        ctx.rotate(ev.age * 0.95);
        ctx.globalAlpha = clamp(galA * 0.98, 0, 1);
        if (tex.galaxy) ctx.drawImage(tex.galaxy, -galW * 0.5, -galW * 0.5, galW, galW);
        ctx.rotate(-ev.age * 1.55);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = clamp(galA * 0.72, 0, 1);
        if (tex.galaxy) ctx.drawImage(tex.galaxy, -galW * 0.54, -galW * 0.54, galW * 1.08, galW * 1.08);
        ctx.restore();
      }

      for (let k = 0; k < ev.stars.length; k++) {
        const st = ev.stars[k];
        const tw = 0.55 + 0.45 * Math.sin(ev.age * 9 + st.phase);
        drawBokehOrb(ctx, ev.x + st.ox, ev.y + st.oy + st.vy * ev.age, st.r * tw, '#ffffff', st.col, fadeAll * 0.88);
      }
    }

    pool.drawLayer(ctx, 'front');
  }

  return {
    setUnit, clear, spawn, update, drawBack, drawFront,
    activeCount() {
      return orbEvents.length + windEvents.length + shieldEvents.length + rayEvents.length + familiarEvents.length + judgeEvents.length + pool.count;
    },
  };
}
