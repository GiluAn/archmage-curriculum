/**
 * Next-Gen AAA Lightning Element 6-Spell VFX Engine (Texture-Particle + WebGL Fluid Plasma Shaders)
 * ZERO rigid zigzag vector sticks, ZERO flat ellipse hoops, ZERO 3-circle blobs!
 *
 * Covers all 6 Lightning spells in archmage-codex.html v2.0.0:
 *   spark_jolt (일반), mana_mine (고급), arcane_haste (레어),
 *   chain_bolt (에픽), solar_nova (전설), zeus_wrath (신화)
 */

import { drawArcaneMagicCircle } from './arcane-circle-esm.js';
import {
  PI, TAU, clamp, lerp, easeOutCubic, easeOutQuint, easeInOutQuad, aoeMul, mulberry32,
  getVfxTextures, getWebGLFluid,
  drawShadowBed, drawOpticalBloom, drawBokehOrb, drawSoftRipple, drawSprite, createParticlePool,
} from './vfx-nextgen-core-esm.js';

export function createLightningPackEngine(unitInit = 1.0) {
  let baseUnit = unitInit || 1.0;
  const pool = createParticlePool(320);

  const sparkEvents = [];
  const mineEvents = [];
  const hasteEvents = [];
  const chainEvents = [];
  const solarEvents = [];
  const zeusEvents = [];

  function setUnit(u) { baseUnit = Math.max(0.5, u || 1); }

  function clear() {
    pool.clear();
    sparkEvents.length = 0;
    mineEvents.length = 0;
    hasteEvents.length = 0;
    chainEvents.length = 0;
    solarEvents.length = 0;
    zeusEvents.length = 0;
  }

  function burstElectricSparks(x, y, scale, u, rand, gold = false, big = false) {
    const sCnt = big ? 8 : 4;
    for (let s = 0; s < sCnt; s++) {
      const a = (s / sCnt) * TAU + rand() * 0.4;
      const spd = lerp(24, (big ? 96 : 62) * scale, rand()) * u;
      pool.emit({
        tex: gold ? 'smokeGold' : 'smokeFrost', layer: 'back',
        x: x + Math.cos(a) * 8 * u, y: y + Math.sin(a) * 6 * u,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.52 - lerp(12, 34, rand()) * u,
        drag: 0.92, life: lerp(0.36, 0.62, rand()),
        size0: lerp(34, 54, rand()) * scale * u, size1: lerp(82, 118, rand()) * scale * u,
        rot: rand() * TAU, vrot: (rand() - 0.5) * 1.8, alpha: 0.54,
      });
    }
    for (let k = 0; k < (big ? 22 : 10); k++) {
      const a = rand() * TAU;
      const spd = lerp(52, 170 * scale, rand()) * u;
      pool.emit({
        tex: 'bokeh', layer: 'front', x, y,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.60 - lerp(18, 62, rand()) * u,
        drag: 0.94, life: lerp(0.24, 0.52, rand()),
        size0: lerp(1.8, 3.8, rand()) * u, size1: 0.4 * u,
        col: gold ? (k % 2 === 0 ? '#ffe066' : '#74ecff') : (k % 2 === 0 ? '#74ecff' : '#4a98ff'),
        alpha: 0.96,
      });
    }
  }

  // -------------------------------------------------------------------------
  // 1) SPARK JOLT (정전기 스파크 - 일반): WebGL Rapid Plasma Chain Lightning
  // -------------------------------------------------------------------------
  function spawnSparkJolt(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 3101);
    const u = baseUnit, scale = aoeMul(tier);
    const hops = tier === 0 ? 3 : tier <= 2 ? 5 : 7;
    const nodes = [{ x: heroPt.x + 14 * u, y: heroPt.y - 6 * u }];
    for (let i = 0; i < hops; i++) {
      const a = (i / hops) * TAU + rand() * 0.5;
      const d = (i === 0 ? 10 : lerp(22, 52 * scale, rand())) * u;
      nodes.push({ x: targetPt.x + Math.cos(a) * d, y: targetPt.y + Math.sin(a) * d * 0.58 });
    }
    sparkEvents.push({
      tier, scale, unit: u, age: 0, dur: 0.62,
      x: targetPt.x, y: targetPt.y, nodes, hitDone: false, rand, onBeat,
    });
    if (sparkEvents.length > 6) sparkEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 2) MANA MINE (마력 지뢰 - 고급): Armed Plasma Mines -> WebGL Vertical Plasma Eruption
  // -------------------------------------------------------------------------
  function spawnManaMine(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 3201);
    const u = baseUnit, scale = aoeMul(tier);
    const count = tier === 0 ? 1 : tier <= 2 ? 2 : 3;
    const mines = [];
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
      mines.push({
        x: targetPt.x + f * 38 * scale * u + (rand() - 0.5) * 12 * u,
        y: targetPt.y + (i % 2 === 0 ? -8 : 10) * scale * u,
        armDur: 0.16 + i * 0.10,
        boomDur: 0.54,
        rot0: rand() * TAU,
        hitDone: false,
      });
    }
    mineEvents.push({
      tier, scale, unit: u, age: 0, dur: 0.96,
      x: targetPt.x, y: targetPt.y, mines, rand, onBeat,
    });
    if (mineEvents.length > 5) mineEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 3) ARCANE HASTE (마력 가속 - 레어): Golden Speed Aura + WebGL Hyper-Speed Electric Stream
  // -------------------------------------------------------------------------
  function spawnArcaneHaste(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 3301);
    const u = baseUnit, scale = aoeMul(tier);
    const hops = tier === 0 ? 4 : tier <= 2 ? 6 : 8;
    const nodes = [];
    for (let i = 0; i < hops; i++) {
      const a = (i / hops) * TAU + rand() * 0.4;
      const d = lerp(14, 52 * scale, rand()) * u;
      nodes.push({ x: targetPt.x + Math.cos(a) * d, y: targetPt.y + Math.sin(a) * d * 0.56 });
    }
    hasteEvents.push({
      tier, scale, unit: u, age: 0, dur: 0.94,
      hx: heroPt.x, hy: heroPt.y - 6 * u,
      tx: targetPt.x, ty: targetPt.y - 2 * u,
      nodes, hit1: false, hit2: false, emitAcc: 0, rand, onBeat,
    });
    if (hasteEvents.length > 5) hasteEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 4) CHAIN BOLT (연쇄 번개 - 에픽): Overhead Painted #5 Plasma Orb + WebGL Sky Thunderbolts
  // -------------------------------------------------------------------------
  function spawnChainBolt(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 3401);
    const u = baseUnit, scale = aoeMul(tier);
    const skyX = targetPt.x, skyY = targetPt.y - 138 * u;
    const strikes = tier === 0 ? 2 : tier <= 2 ? 4 : 6;
    const bolts = [];
    for (let i = 0; i < strikes; i++) {
      const f = strikes === 1 ? 0 : (i / (strikes - 1)) * 2 - 1;
      bolts.push({
        tx: targetPt.x + f * 48 * scale * u + (rand() - 0.5) * 14 * u,
        ty: targetPt.y + ((i % 3) - 1) * 14 * scale * u,
        delay: 0.08 + i * 0.055,
        dur: 0.36,
        seed: 1.5 + i * 2.7,
        hitDone: false,
      });
    }
    chainEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.06,
      skyX, skyY, x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 12 * u,
      bolts, rand, onBeat,
    });
    if (chainEvents.length > 5) chainEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 5) SOLAR NOVA (태양 폭발 - 전설): Painted Supernova Sun Core + WebGL Golden-Blue Crossover Arcs
  // -------------------------------------------------------------------------
  function spawnSolarNova(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 3501);
    const u = baseUnit, scale = aoeMul(tier);
    const arcCount = 5 + tier;
    const arcs = [];
    for (let i = 0; i < arcCount; i++) {
      const a = (i / arcCount) * TAU + rand() * 0.35;
      arcs.push({ ang: a, len: lerp(54, 108 * scale, rand()) * u, seed: 2.1 + i * 3.3 });
    }
    solarEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.18,
      x: targetPt.x, y: targetPt.y - 16 * u, groundY: targetPt.y + 12 * u,
      chargeDur: 0.18, pulses: tier >= 1 ? 2 : 1,
      hit1: false, hit2: false, arcs, rot0: rand() * TAU, rand, onBeat,
    });
    if (solarEvents.length > 4) solarEvents.shift();
  }

  // -------------------------------------------------------------------------
  // 6) ZEUS WRATH (뇌신 천벌강림 - 신화): Triple Bridged Sky Plasma Orbs + Divine Thunder Pillar
  // -------------------------------------------------------------------------
  function spawnZeusWrath(tier, heroPt, targetPt, seed, onBeat) {
    const rand = mulberry32(seed || 3601);
    const u = baseUnit, scale = aoeMul(tier);
    const skyY = targetPt.y - 142 * u;
    const orbs = [
      { x: targetPt.x - 66 * scale * u, y: skyY + 12 * u, gold: false },
      { x: targetPt.x, y: skyY - 6 * u, gold: true },
      { x: targetPt.x + 66 * scale * u, y: skyY + 12 * u, gold: false },
    ];
    const strikes = [];
    for (let i = 0; i < 6; i++) {
      const orb = orbs[i % 3];
      strikes.push({
        ox: orb.x, oy: orb.y,
        tx: targetPt.x + ((i % 3) - 1) * 38 * scale * u + (rand() - 0.5) * 16 * u,
        ty: targetPt.y + (i >= 3 ? 10 : -8) * scale * u,
        delay: 0.10 + i * 0.055,
        dur: 0.52,
        gold: orb.gold,
        seed: 3.1 + i * 2.9,
        hitDone: false,
      });
    }
    zeusEvents.push({
      tier, scale, unit: u, age: 0, dur: 1.38,
      x: targetPt.x, y: targetPt.y, groundY: targetPt.y + 14 * u,
      orbs, strikes, finalHit: false, rand, onBeat,
    });
    if (zeusEvents.length > 3) zeusEvents.shift();
  }

  function spawn(spellId, tier, heroPt, targetPt, seed, onBeat) {
    switch (spellId) {
      case 'spark_jolt': return spawnSparkJolt(tier, heroPt, targetPt, seed, onBeat);
      case 'mana_mine': return spawnManaMine(tier, heroPt, targetPt, seed, onBeat);
      case 'arcane_haste': return spawnArcaneHaste(tier, heroPt, targetPt, seed, onBeat);
      case 'chain_bolt': return spawnChainBolt(tier, heroPt, targetPt, seed, onBeat);
      case 'solar_nova': return spawnSolarNova(tier, heroPt, targetPt, seed, onBeat);
      case 'zeus_wrath': return spawnZeusWrath(tier, heroPt, targetPt, seed, onBeat);
      default: return spawnSparkJolt(tier, heroPt, targetPt, seed, onBeat);
    }
  }

  // =========================================================================
  // UPDATE
  // =========================================================================
  function update(dt) {
    pool.update(dt);

    for (let i = sparkEvents.length - 1; i >= 0; i--) {
      const ev = sparkEvents[i];
      ev.age += dt;
      if (!ev.hitDone && ev.age >= 0.05) {
        ev.hitDone = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: 1.0, shake: 2.2 + ev.tier * 0.55, stop: 0.018, grand: ev.tier >= 3 });
        burstElectricSparks(ev.x, ev.y, ev.scale * 0.85, ev.unit, ev.rand, false, ev.tier >= 2);
      }
      if (ev.age >= ev.dur) sparkEvents.splice(i, 1);
    }

    for (let i = mineEvents.length - 1; i >= 0; i--) {
      const ev = mineEvents[i];
      ev.age += dt;
      for (let k = 0; k < ev.mines.length; k++) {
        const m = ev.mines[k];
        if (!m.hitDone && ev.age >= m.armDur) {
          m.hitDone = true;
          ev.onBeat?.({ x: m.x, y: m.y, dmgMul: 1 / ev.mines.length, shake: 3.4 + ev.tier * 0.7, stop: 0.022, grand: k === ev.mines.length - 1 });
          burstElectricSparks(m.x, m.y, ev.scale, ev.unit, ev.rand, k % 2 === 1, true);
        }
      }
      if (ev.age >= ev.dur) mineEvents.splice(i, 1);
    }

    for (let i = hasteEvents.length - 1; i >= 0; i--) {
      const ev = hasteEvents[i], u = ev.unit, rand = ev.rand;
      ev.age += dt;
      if (!ev.hit1 && ev.age >= 0.12) {
        ev.hit1 = true;
        ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.55, shake: 3.0 + ev.tier * 0.6, stop: 0.02, grand: ev.tier >= 2 });
        burstElectricSparks(ev.tx, ev.ty, ev.scale * 0.9, u, rand, true, false);
      }
      if (!ev.hit2 && ev.age >= 0.42) {
        ev.hit2 = true;
        ev.onBeat?.({ x: ev.tx, y: ev.ty, dmgMul: 0.55, shake: 3.6 + ev.tier * 0.7, stop: 0.022, grand: ev.tier >= 3 });
        burstElectricSparks(ev.tx, ev.ty, ev.scale, u, rand, true, true);
      }
      if (ev.age < 0.72) {
        ev.emitAcc += dt * 24;
        while (ev.emitAcc >= 1) {
          ev.emitAcc -= 1;
          pool.emit({
            tex: 'bokeh', layer: 'front',
            x: ev.hx + (rand() - 0.5) * 44 * u, y: ev.hy + lerp(16, -10, rand()) * u,
            vx: lerp(40, 120, rand()) * u, vy: -lerp(14, 42, rand()) * u,
            life: lerp(0.24, 0.44, rand()), size0: lerp(1.8, 3.4, rand()) * u, size1: 0.4 * u,
            col: rand() > 0.45 ? '#ffe066' : '#74ecff', alpha: 0.90,
          });
        }
      }
      if (ev.age >= ev.dur) hasteEvents.splice(i, 1);
    }

    for (let i = chainEvents.length - 1; i >= 0; i--) {
      const ev = chainEvents[i];
      ev.age += dt;
      for (let k = 0; k < ev.bolts.length; k++) {
        const b = ev.bolts[k];
        if (!b.hitDone && ev.age >= b.delay + 0.04) {
          b.hitDone = true;
          ev.onBeat?.({ x: b.tx, y: b.ty, dmgMul: 1 / ev.bolts.length, shake: 3.2 + ev.tier * 0.7, stop: k === 0 ? 0.024 : 0, grand: k === ev.bolts.length - 1 });
          burstElectricSparks(b.tx, b.ty, ev.scale * 0.85, ev.unit, ev.rand, ev.tier >= 3 && k === ev.bolts.length - 1, k === ev.bolts.length - 1);
        }
      }
      if (ev.age >= ev.dur) chainEvents.splice(i, 1);
    }

    for (let i = solarEvents.length - 1; i >= 0; i--) {
      const ev = solarEvents[i];
      ev.age += dt;
      if (!ev.hit1 && ev.age >= ev.chargeDur) {
        ev.hit1 = true;
        ev.onBeat?.({ x: ev.x, y: ev.groundY - 10 * ev.unit, dmgMul: ev.pulses > 1 ? 0.58 : 1.0, shake: 5.4 + ev.tier * 0.8, stop: 0.034, grand: true });
        burstElectricSparks(ev.x, ev.y, ev.scale * 1.15, ev.unit, ev.rand, true, true);
      }
      if (ev.pulses > 1 && !ev.hit2 && ev.age >= ev.chargeDur + 0.28) {
        ev.hit2 = true;
        ev.onBeat?.({ x: ev.x, y: ev.groundY - 10 * ev.unit, dmgMul: 0.68, shake: 6.2 + ev.tier * 0.9, stop: 0.04, grand: true });
        burstElectricSparks(ev.x, ev.y, ev.scale * 1.25, ev.unit, ev.rand, true, true);
      }
      if (ev.age >= ev.dur) solarEvents.splice(i, 1);
    }

    for (let i = zeusEvents.length - 1; i >= 0; i--) {
      const ev = zeusEvents[i];
      ev.age += dt;
      for (let k = 0; k < ev.strikes.length; k++) {
        const st = ev.strikes[k];
        if (!st.hitDone && ev.age >= st.delay + 0.04) {
          st.hitDone = true;
          ev.onBeat?.({ x: st.tx, y: st.ty, dmgMul: 0.8 / ev.strikes.length, shake: 3.8 + ev.tier * 0.7, stop: k === 0 ? 0.025 : 0, grand: st.gold });
          burstElectricSparks(st.tx, st.ty, ev.scale * 0.9, ev.unit, ev.rand, st.gold, st.gold);
        }
      }
      if (!ev.finalHit && ev.age >= 0.56) {
        ev.finalHit = true;
        ev.onBeat?.({ x: ev.x, y: ev.y, dmgMul: 0.62, shake: 7.4, stop: 0.048, grand: true });
        burstElectricSparks(ev.x, ev.y, ev.scale * 1.30, ev.unit, ev.rand, true, true);
      }
      if (ev.age >= ev.dur) zeusEvents.splice(i, 1);
    }
  }

  // =========================================================================
  // DRAW BACK (Approved Ground Primitives: P01, P02, P03)
  // =========================================================================
  function drawBack(ctx) {
    for (let i = 0; i < sparkEvents.length; i++) {
      const ev = sparkEvents[i], u = ev.unit, uAll = ev.age / ev.dur, fade = 1 - Math.pow(uAll, 1.3);
      drawShadowBed(ctx, ev.x, ev.y + 10 * u, 56 * ev.scale * u, 26 * ev.scale * u, 'rgba(12,24,72,0.58)', 'rgba(34,94,188,0.22)', fade);
      drawSoftRipple(ctx, ev.x, ev.y + 10 * u, lerp(14, 62 * ev.scale * u, easeOutQuint(uAll)), 0.48, '#4cc4ff', '#ffffff', 2.4 * u, fade * 0.90);
    }

    for (let i = 0; i < mineEvents.length; i++) {
      const ev = mineEvents[i], u = ev.unit;
      for (let k = 0; k < ev.mines.length; k++) {
        const m = ev.mines[k];
        if (ev.age < m.armDur) {
          const au = ev.age / m.armDur;
          drawArcaneMagicCircle(ctx, { x: m.x, y: m.y + 10 * u, radius: 34 * ev.scale * u, squash: 0.46, element: 'lightning', grade: 2, open: clamp(au * 2, 0, 1), fade: 0.90, time: ev.age * 3, unit: u });
        } else {
          const bt = ev.age - m.armDur;
          if (bt > m.boomDur) continue;
          const bu = bt / m.boomDur, fade = 1 - Math.pow(bu, 1.3);
          drawShadowBed(ctx, m.x, m.y + 10 * u, 62 * ev.scale * u, 28 * ev.scale * u, 'rgba(12,22,68,0.68)', 'rgba(42,108,210,0.28)', fade);
          drawArcaneMagicCircle(ctx, { x: m.x, y: m.y + 10 * u, radius: 48 * ev.scale * u, squash: 0.46, element: 'lightningEx', grade: 4, open: 1, fade: fade * 0.90, time: ev.age * 2, unit: u });
          drawSoftRipple(ctx, m.x, m.y + 10 * u, lerp(16, 76 * ev.scale * u, easeOutQuint(bu)), 0.48, k % 2 === 0 ? '#50ccff' : '#ffd24c', '#ffffff', 2.6 * u, fade * 0.92);
        }
      }
    }

    for (let i = 0; i < hasteEvents.length; i++) {
      const ev = hasteEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.70 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.70) / 0.30);
      drawArcaneMagicCircle(ctx, { x: ev.hx, y: ev.hy + 20 * u, radius: 42 * u, squash: 0.46, element: 'lightningEx', grade: 4, open: 1, fade: fade * 0.90, time: ev.age * 2.8, unit: u });
      drawShadowBed(ctx, ev.tx, ev.ty + 12 * u, 74 * ev.scale * u, 34 * ev.scale * u, 'rgba(16,24,64,0.64)', 'rgba(72,94,180,0.26)', fade);
    }

    for (let i = 0; i < chainEvents.length; i++) {
      const ev = chainEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.72 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.72) / 0.28);
      drawShadowBed(ctx, ev.x, ev.groundY, 84 * ev.scale * u, 38 * ev.scale * u, 'rgba(10,20,68,0.72)', 'rgba(34,94,200,0.30)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 66 * ev.scale * u, squash: 0.46, element: ev.tier >= 3 ? 'lightningEx' : 'lightning', grade: Math.min(5, ev.tier + 2), open: 1, fade: fade * 0.92, time: ev.age * 2, unit: u });
    }

    for (let i = 0; i < solarEvents.length; i++) {
      const ev = solarEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.72 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.72) / 0.28);
      drawShadowBed(ctx, ev.x, ev.groundY, 108 * ev.scale * u, 50 * ev.scale * u, 'rgba(28,16,8,0.76)', 'rgba(98,54,14,0.34)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 82 * ev.scale * u, squash: 0.46, element: 'lightningEx', grade: 5, open: 1, fade: fade * 0.94, time: ev.age * 1.8, unit: u });
      if (ev.age >= ev.chargeDur) {
        const bu = clamp((ev.age - ev.chargeDur) / (ev.dur - ev.chargeDur), 0, 1);
        drawSoftRipple(ctx, ev.x, ev.groundY, lerp(20, 114 * ev.scale * u, easeOutQuint(bu)), 0.48, '#ffbe34', '#fff8d4', 3.0 * u, (1 - bu) * 0.92);
      }
    }

    for (let i = 0; i < zeusEvents.length; i++) {
      const ev = zeusEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.74 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.74) / 0.26);
      drawShadowBed(ctx, ev.x, ev.groundY, 126 * ev.scale * u, 58 * ev.scale * u, 'rgba(14,18,62,0.80)', 'rgba(72,72,172,0.34)', fade);
      drawArcaneMagicCircle(ctx, { x: ev.x, y: ev.groundY, radius: 98 * ev.scale * u, squash: 0.46, element: 'lightningEx', grade: 5, open: 1, fade: fade * 0.96, time: ev.age * 2.0, unit: u });
      if (ev.age >= 0.56) {
        const bu = clamp((ev.age - 0.56) / 0.65, 0, 1);
        drawSoftRipple(ctx, ev.x, ev.groundY, lerp(22, 128 * ev.scale * u, easeOutQuint(bu)), 0.48, '#ffd048', '#ffffff', 3.2 * u, (1 - bu) * 0.94);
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

    // 1) Spark Jolt (WebGL Turbulent Fluid Plasma Chain Lightning!)
    for (let i = 0; i < sparkEvents.length; i++) {
      const ev = sparkEvents[i], u = ev.unit, uAll = ev.age / ev.dur;
      const fade = 1 - Math.pow(uAll, 1.45);
      if (glFluid && fade > 0.01) {
        const segs = [];
        for (let k = 0; k < ev.nodes.length - 1; k++) {
          segs.push({ x0: ev.nodes[k].x, y0: ev.nodes[k].y, x1: ev.nodes[k + 1].x, y1: ev.nodes[k + 1].y, w: (k === 0 ? 4.4 : 3.2) * u, seed: 1.2 + k * 2.3 });
        }
        const lCv = glFluid.renderFluidLightning(segs, ev.age, fade, 0.0);
        ctx.drawImage(lCv, 0, 0, glFluid.width, glFluid.height);
      }
      drawSprite(ctx, tex.plasmaOrb, ev.nodes[0].x, ev.nodes[0].y, 34 * u, 34 * u, ev.age * 10, fade * 0.88, true);
      for (let k = 1; k < ev.nodes.length; k++) {
        drawSprite(ctx, tex.plasmaOrb, ev.nodes[k].x, ev.nodes[k].y, 38 * u, 38 * u, -ev.age * 9 + k, fade * 0.84, true);
      }
    }

    // 2) Mana Mine (Armed Plasma Orbs -> WebGL Vertical Plasma Eruption Columns!)
    for (let i = 0; i < mineEvents.length; i++) {
      const ev = mineEvents[i], u = ev.unit;
      const activeShafts = [];
      const activeArcs = [];
      for (let k = 0; k < ev.mines.length; k++) {
        const m = ev.mines[k];
        if (ev.age < m.armDur) {
          const au = ev.age / m.armDur;
          const sz = lerp(22, 46, au) * u;
          drawSprite(ctx, tex.plasmaOrb, m.x, m.y, sz, sz, ev.age * 10 + k, 0.94, false);
          drawOpticalBloom(ctx, m.x, m.y, sz * 0.7, 'rgba(255,255,255,0.92)', 'rgba(84,218,255,0.72)', 'rgba(32,102,230,0.24)', 0.9);
        } else {
          const bt = ev.age - m.armDur;
          if (bt > m.boomDur) continue;
          const bu = bt / m.boomDur, fade = 1 - Math.pow(bu, 1.35);
          const colH = lerp(28, 128 * ev.scale, easeOutQuint(clamp(bu / 0.28, 0, 1))) * u;
          activeShafts.push({ x0: m.x, y0: m.y - colH, x1: m.x, y1: m.y + 8 * u, w: lerp(22, 12, bu) * ev.scale * u, alt: k % 2 === 1 });
          activeArcs.push({ x0: m.x, y0: m.y + 4 * u, x1: m.x + Math.cos(k * 2.1) * 32 * u, y1: m.y - colH * 0.85, w: 3.6 * u, seed: 4.1 + k * 2.7 });
          const sz = lerp(42, 122 * ev.scale, easeOutQuint(bu)) * u;
          drawSprite(ctx, k % 2 === 1 ? tex.solarBurst : tex.plasmaOrb, m.x, m.y - 4 * u, sz, sz, m.rot0 + bt * 5, fade * 0.94, false);
          drawSprite(ctx, tex.plasmaOrb, m.x, m.y - 4 * u, sz * 0.82, sz * 0.82, -m.rot0 - bt * 7, fade * 0.76, true);
        }
      }
      if (glFluid && activeShafts.length > 0) {
        ctx.drawImage(glFluid.renderVolumetricShafts(activeShafts, ev.age, 0.96, 3), 0, 0, glFluid.width, glFluid.height);
        ctx.drawImage(glFluid.renderFluidLightning(activeArcs, ev.age, 0.92, 0.3), 0, 0, glFluid.width, glFluid.height);
      }
    }

    // 3) Arcane Haste (Hero Golden Speed Halo + WebGL Hyper-Speed Golden-Blue Stream!)
    for (let i = 0; i < hasteEvents.length; i++) {
      const ev = hasteEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const fade = uAll < 0.70 ? easeOutCubic(clamp(uAll / 0.14, 0, 1)) : 1 - easeInOutQuad((uAll - 0.70) / 0.30);
      // Hero golden-cyan speed aura (painted solarBurst + plasmaOrb halo)
      drawSprite(ctx, tex.solarBurst, ev.hx, ev.hy, 84 * u, 84 * u, ev.age * 5.2, fade * 0.72, true);
      drawSprite(ctx, tex.plasmaOrb, ev.hx, ev.hy, 68 * u, 68 * u, -ev.age * 7.5, fade * 0.54, true);

      if (glFluid && fade > 0.01) {
        const extend = easeOutQuint(clamp(ev.age / 0.10, 0, 1));
        ctx.drawImage(glFluid.renderFluidBeam({ x: ev.hx + 16 * u, y: ev.hy }, { x: ev.tx, y: ev.ty }, ev.age, 12.5 * ev.scale * u, fade * 0.86, extend, 3), 0, 0, glFluid.width, glFluid.height);
        const segs = [];
        for (let k = 0; k < ev.nodes.length - 1; k++) {
          segs.push({ x0: ev.nodes[k].x, y0: ev.nodes[k].y, x1: ev.nodes[k + 1].x, y1: ev.nodes[k + 1].y, w: 3.2 * u, seed: 3.5 + k * 2.1 });
        }
        if (segs.length > 0) ctx.drawImage(glFluid.renderFluidLightning(segs, ev.age, fade * 0.90, 0.78), 0, 0, glFluid.width, glFluid.height);
      }
      drawSprite(ctx, tex.solarBurst, ev.tx, ev.ty, 96 * ev.scale * u, 96 * ev.scale * u, -ev.age * 6, fade * 0.82, true);
    }

    // 4) Chain Bolt (Overhead Painted #5 Ball-Lightning Orb + WebGL Sky Thunderbolts!)
    for (let i = 0; i < chainEvents.length; i++) {
      const ev = chainEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const open = easeOutQuint(clamp(uAll / 0.14, 0, 1));
      const fade = uAll < 0.72 ? 1 : 1 - easeInOutQuad((uAll - 0.72) / 0.28);

      // WebGL Sky Bolts drawn BEFORE overhead plasma orb so roots fuse seamlessly inside!
      if (glFluid) {
        const segs = [];
        for (let k = 0; k < ev.bolts.length; k++) {
          const b = ev.bolts[k], bt = ev.age - b.delay;
          if (bt < 0 || bt > b.dur) continue;
          segs.push({ x0: ev.skyX, y0: ev.skyY + 6 * u, x1: b.tx, y1: b.ty, w: (4.4 + ev.tier * 0.6) * u, seed: b.seed });
          if (k > 0) segs.push({ x0: ev.bolts[k - 1].tx, y0: ev.bolts[k - 1].ty, x1: b.tx, y1: b.ty, w: 2.8 * u, seed: b.seed + 5 });
        }
        if (segs.length > 0) {
          ctx.drawImage(glFluid.renderFluidLightning(segs, ev.age, fade, ev.tier >= 3 ? 0.28 : 0.0), 0, 0, glFluid.width, glFluid.height);
        }
      }

      // Impact flashes
      for (let k = 0; k < ev.bolts.length; k++) {
        const b = ev.bolts[k], bt = ev.age - b.delay;
        if (bt < 0 || bt > b.dur) continue;
        const bf = 1 - bt / b.dur;
        drawSprite(ctx, tex.plasmaOrb, b.tx, b.ty, lerp(34, 78, bt / b.dur) * u, lerp(34, 78, bt / b.dur) * u, bt * 8 + k, bf * 0.90, true);
      }

      // Overhead Hand-Painted #5 Pure Ball-Lightning Plasma Orb drawn ON TOP!
      const orbSz = (86 + ev.tier * 12) * open * u;
      drawSprite(ctx, tex.plasmaOrb, ev.skyX, ev.skyY, orbSz, orbSz, ev.age * 4.5, fade * 0.98, false);
      drawSprite(ctx, tex.plasmaOrb, ev.skyX, ev.skyY, orbSz * 0.86, orbSz * 0.86, -ev.age * 6.8, fade * 0.78, true);
      if (ev.tier >= 3) {
        drawSprite(ctx, tex.solarBurst, ev.skyX, ev.skyY, orbSz * 0.74, orbSz * 0.74, ev.age * 5.2, fade * 0.56, true);
      }
    }

    // 5) Solar Nova (Painted Supernova Sun Core + WebGL Golden-Blue Crossover Arcs!)
    for (let i = 0; i < solarEvents.length; i++) {
      const ev = solarEvents[i], u = ev.unit;
      if (ev.age < ev.chargeDur) {
        const cu = ev.age / ev.chargeDur, sz = lerp(32, 92 * ev.scale, easeOutCubic(cu)) * u;
        drawSprite(ctx, tex.solarBurst, ev.x, ev.y, sz, sz, ev.rot0 + ev.age * 7, 0.96, false);
        drawSprite(ctx, tex.plasmaOrb, ev.x, ev.y, sz * 0.82, sz * 0.82, -ev.age * 9, 0.68, true);
      } else {
        const bAge = ev.age - ev.chargeDur;
        const bu = clamp(bAge / (ev.dur - ev.chargeDur), 0, 1);
        const fade = 1 - Math.pow(bu, 1.38);
        const grow = easeOutQuint(clamp(bu / 0.32, 0, 1));
        const sz = lerp(64, 212 * ev.scale, grow) * u;

        // Radiating WebGL golden-blue crossover plasma arcs
        if (glFluid && bu < 0.72) {
          const lu = bu / 0.72;
          const segs = ev.arcs.map((a) => ({
            x0: ev.x, y0: ev.y,
            x1: ev.x + Math.cos(a.ang) * a.len * easeOutCubic(clamp(lu * 1.5, 0, 1)),
            y1: ev.y + Math.sin(a.ang) * a.len * 0.64 * easeOutCubic(clamp(lu * 1.5, 0, 1)),
            w: lerp(4.2, 2.0, lu) * u,
            seed: a.seed,
          }));
          ctx.drawImage(glFluid.renderFluidLightning(segs, ev.age, (1 - lu) * 0.95, 0.58), 0, 0, glFluid.width, glFluid.height);
        }

        // Blazing Painted Supernova Corona + Electric Blue Plasma Crossover (crisp golden-cyan detail, zero white blowout!)
        drawSprite(ctx, tex.solarBurst, ev.x, ev.y, sz, sz, ev.rot0 + bAge * 2.2, fade * 0.98, false);
        drawSprite(ctx, tex.plasmaOrb, ev.x, ev.y, sz * 0.68, sz * 0.68, -ev.rot0 - bAge * 3.8, fade * 0.56, true);
        drawSprite(ctx, tex.solarBurst, ev.x, ev.y, sz * 0.86, sz * 0.86, -ev.rot0 - bAge * 3.0, fade * 0.42, true);
        drawOpticalBloom(ctx, ev.x, ev.y, sz * 0.44, 'rgba(255,252,235,0.88)', 'rgba(255,196,52,0.52)', 'rgba(72,196,255,0.22)', fade * 0.56);
      }
    }

    // 6) Zeus Wrath (Triple Bridged Painted Sky Plasma Orbs + Divine Thunder Pillar & Bolts!)
    for (let i = 0; i < zeusEvents.length; i++) {
      const ev = zeusEvents[i], u = ev.unit, uAll = clamp(ev.age / ev.dur, 0, 1);
      const open = easeOutQuint(clamp(uAll / 0.14, 0, 1));
      const fade = uAll < 0.74 ? 1 : 1 - easeInOutQuad((uAll - 0.74) / 0.26);

      // WebGL Divine Central Pillar + Converging Sky Thunderbolts + Sky-to-Sky Bridges!
      if (glFluid && fade > 0.01) {
        if (ev.age >= 0.48) {
          const pu = clamp((ev.age - 0.48) / 0.72, 0, 1);
          const pf = pu < 0.55 ? easeOutQuint(clamp(pu / 0.14, 0, 1)) : 1 - easeInOutQuad((pu - 0.55) / 0.45);
          ctx.drawImage(glFluid.renderVolumetricShafts([
            { x0: ev.orbs[1].x, y0: ev.orbs[1].y + 8 * u, x1: ev.x, y1: ev.groundY - 4 * u, w: 32 * ev.scale * u, alt: true },
            { x0: ev.orbs[0].x, y0: ev.orbs[0].y + 8 * u, x1: ev.x - 28 * ev.scale * u, y1: ev.groundY - 4 * u, w: 18 * ev.scale * u, alt: false },
            { x0: ev.orbs[2].x, y0: ev.orbs[2].y + 8 * u, x1: ev.x + 28 * ev.scale * u, y1: ev.groundY - 4 * u, w: 18 * ev.scale * u, alt: false },
          ], ev.age, pf, 3), 0, 0, glFluid.width, glFluid.height);
        }
        const segs = [
          // Horizontal sky-to-sky bridges connecting the 3 thunder-god orbs
          { x0: ev.orbs[0].x, y0: ev.orbs[0].y, x1: ev.orbs[1].x, y1: ev.orbs[1].y, w: 3.6 * u, seed: 8.1 },
          { x0: ev.orbs[1].x, y0: ev.orbs[1].y, x1: ev.orbs[2].x, y1: ev.orbs[2].y, w: 3.6 * u, seed: 9.4 },
        ];
        for (let k = 0; k < ev.strikes.length; k++) {
          const st = ev.strikes[k], t = ev.age - st.delay;
          if (t < 0 || t > st.dur) continue;
          segs.push({ x0: st.ox, y0: st.oy + 4 * u, x1: st.tx, y1: st.ty, w: (st.gold ? 5.2 : 4.0) * u, seed: st.seed });
        }
        ctx.drawImage(glFluid.renderFluidLightning(segs, ev.age, fade, 0.46), 0, 0, glFluid.width, glFluid.height);
      }

      // Battlefield divine golden-blue impact bloom
      if (ev.age >= 0.50) {
        const bu = clamp((ev.age - 0.50) / 0.72, 0, 1);
        const bf = 1 - Math.pow(bu, 1.4);
        const sz = lerp(56, 178 * ev.scale, easeOutQuint(clamp(bu / 0.30, 0, 1))) * u;
        drawSprite(ctx, tex.solarBurst, ev.x, ev.y, sz, sz * 0.72, ev.age * 2.8, bf * 0.92, true);
        drawSprite(ctx, tex.plasmaOrb, ev.x, ev.y, sz * 0.80, sz * 0.62, -ev.age * 4.2, bf * 0.74, true);
      }

      // Three Overhead Hand-Painted Thunder-God Plasma Orbs drawn ON TOP!
      for (let k = 0; k < ev.orbs.length; k++) {
        const orb = ev.orbs[k];
        const sz = (orb.gold ? 96 : 74) * open * u;
        if (orb.gold) {
          drawSprite(ctx, tex.solarBurst, orb.x, orb.y, sz, sz, ev.age * 4.2, fade * 0.98, false);
          drawSprite(ctx, tex.plasmaOrb, orb.x, orb.y, sz * 0.68, sz * 0.68, -ev.age * 6.5, fade * 0.72, true);
        } else {
          drawSprite(ctx, tex.plasmaOrb, orb.x, orb.y, sz, sz, ev.age * 5.2 + k, fade * 0.98, false);
          drawSprite(ctx, tex.plasmaOrb, orb.x, orb.y, sz * 0.82, sz * 0.82, -ev.age * 7.2, fade * 0.74, true);
        }
      }
    }

    pool.drawLayer(ctx, 'front');
  }

  return {
    setUnit, clear, spawn, update, drawBack, drawFront,
    activeCount() {
      return sparkEvents.length + mineEvents.length + hasteEvents.length + chainEvents.length + solarEvents.length + zeusEvents.length + pool.count;
    },
  };
}
