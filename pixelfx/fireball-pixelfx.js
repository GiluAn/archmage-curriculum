/**
 * Real patch-gg/pixelfx (MIT) dual-buffer pixel VFX orchestrator shared by
 * public/vfx-test.html and src/fireball-vfx.ts.
 *
 * Uses vendored MIT core + effect modules from public/pixelfx/ (Copyright (c) 2026 Patch & Hugo Duprez).
 * C~EX progression specs, palettes, and multi-beat timings are custom tuned for daemaebeopsa-lite.
 */
import { createFrame, clearFrame, createFx } from './core/index.js';
import * as spellCharge from './fx/arcane/spell-charge.js';
import * as runeCircle from './fx/arcane/rune-circle.js';
import * as magicCircleCast from './fx/arcane/magic-circle-cast.js';
import * as fireballFx from './fx/fire/fireball.js';
import * as fireRing from './fx/fire/fire-ring.js';
import * as flamePillar from './fx/fire/flame-pillar.js';
import * as meteorFx from './fx/fire/meteor.js';
import * as fireTornado from './fx/fire/fire-tornado.js';
import * as smallExplosion from './fx/explosions/small-explosion.js';
import * as bigExplosion from './fx/explosions/big-explosion.js';
import * as implosionFx from './fx/explosions/implosion.js';
import * as sunburstFx from './fx/holy/sunburst.js';
import * as critHit from './fx/impacts/crit-hit.js';
import * as hitSpark from './fx/impacts/hit-spark.js';

const TAU = Math.PI * 2;
const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));

export const PIXELFX_PALETTES = {
  C:  ['#4a1712', '#8a1f17', '#c9281f', '#f2561d', '#ff8a2a', '#ffc23d', '#ffe26b', '#fff3a6', '#ffffff'],
  B:  ['#5c1208', '#a8240c', '#e64a14', '#ff7a1c', '#ffaa28', '#ffd44c', '#ffec84', '#fff8c4', '#ffffff'],
  A:  ['#380608', '#780c10', '#bc1818', '#ea3814', '#ff6c1e', '#ffa82e', '#ffdc58', '#fff3a2', '#ffffff'],
  S:  ['#6a1a08', '#b8360c', '#f26418', '#ff9624', '#ffc83d', '#ffe878', '#fff7b8', '#fffde2', '#ffffff'],
  SS: ['#320406', '#740a0c', '#ba1612', '#eb3610', '#ff6e1c', '#ffb232', '#ffe268', '#fff5b0', '#ffffff'],
  EX: ['#4a0a04', '#9e1c08', '#df440e', '#ff7c18', '#ffba2e', '#ffe666', '#fff6a8', '#fffde0', '#ffffff'],
};

export const PIXELFX_CATALOG = [
  { id: 'fire/fireball', label: 'Fireball', mod: fireballFx, anchor: 'mid' },
  { id: 'fire/meteor', label: 'Meteor', mod: meteorFx, anchor: 'ground' },
  { id: 'fire/fire-ring', label: 'Fire Ring', mod: fireRing, anchor: 'ground' },
  { id: 'fire/flame-pillar', label: 'Flame Pillar', mod: flamePillar, anchor: 'ground' },
  { id: 'fire/fire-tornado', label: 'Fire Tornado', mod: fireTornado, anchor: 'ground' },
  { id: 'explosions/small-explosion', label: 'Small Blast', mod: smallExplosion, anchor: 'ground' },
  { id: 'explosions/big-explosion', label: 'Big Blast', mod: bigExplosion, anchor: 'ground' },
  { id: 'explosions/implosion', label: 'Implosion', mod: implosionFx, anchor: 'mid' },
  { id: 'arcane/spell-charge', label: 'Spell Charge', mod: spellCharge, anchor: 'hero' },
  { id: 'arcane/rune-circle', label: 'Rune Circle', mod: runeCircle, anchor: 'ground' },
  { id: 'arcane/magic-circle-cast', label: 'Magic Circle', mod: magicCircleCast, anchor: 'ground' },
  { id: 'holy/sunburst', label: 'Sunburst', mod: sunburstFx, anchor: 'mid' },
  { id: 'impacts/crit-hit', label: 'Crit Hit', mod: critHit, anchor: 'ground' },
  { id: 'impacts/hit-spark', label: 'Hit Spark', mod: hitSpark, anchor: 'ground' },
];

export const PIXELFX_GRADES = [
  {
    grade: 0, code: 'C', rank: '초급', spellName: '불꽃탄', color: '#8fd16a', mult: 1.00,
    orbRadius: 4.5, speed: 120, satCount: 0, satRadius: 0, sunCore: false,
    arc: 10, windup: 0.16, flight: 0.34, stop: 0.030, shake: 3.0, hitRadius: 82, cycleSec: 2.15,
    palette: PIXELFX_PALETTES.C, dmgCol: '#ffe878',
    badge: 'C 초급: 불꽃탄 (×1.00)',
    desc: '<strong>C 초급 [×1.00] 불꽃탄</strong> (pixelfx): spell-charge 시전 → fire/fireball 단일 비행 → crit-hit + small-explosion(0.72x).',
  },
  {
    grade: 1, code: 'B', rank: '중급', spellName: '화염 유성창', color: '#4fb4ff', mult: 1.35,
    orbRadius: 6.2, speed: 195, satCount: 0, satRadius: 0, sunCore: false,
    arc: 4, windup: 0.14, flight: 0.28, stop: 0.036, shake: 3.8, hitRadius: 94.3, cycleSec: 2.25,
    palette: PIXELFX_PALETTES.B, dmgCol: '#ffdf64',
    badge: 'B 중급: 화염 유성창 (×1.35)',
    desc: '<strong>B 중급 [×1.35] 화염 유성창</strong> (pixelfx): 고속 대형 fire/fireball(195속도) → crit-hit + hit-spark 관통 연타 + small-explosion(0.96x).',
  },
  {
    grade: 2, code: 'A', rank: '상급', spellName: '쌍선 홍염구', color: '#c98bff', mult: 1.85,
    orbRadius: 6.8, speed: 155, satCount: 2, satRadius: 2.6, sunCore: false,
    arc: 12, windup: 0.16, flight: 0.35, stop: 0.044, shake: 4.6, hitRadius: 108, cycleSec: 2.75,
    palette: PIXELFX_PALETTES.A, dmgCol: '#ffd068',
    badge: 'A 상급: 쌍선 홍염구 (×1.85)',
    desc: '<strong>A 상급 [×1.85] 쌍선 홍염구</strong> (pixelfx): rune-circle + 위성 2기 공전 → implosion 수축 → fire/fire-ring 2차 화염 고리 폭발.',
  },
  {
    grade: 3, code: 'S', rank: '특급', spellName: '태양 성염구', color: '#ffad42', mult: 2.55,
    orbRadius: 7.6, speed: 165, satCount: 2, satRadius: 3.0, sunCore: true,
    arc: 13, windup: 0.18, flight: 0.36, stop: 0.052, shake: 5.5, hitRadius: 118, cycleSec: 3.05,
    palette: PIXELFX_PALETTES.S, dmgCol: '#ffe278',
    badge: 'S 특급: 태양 성염구 (×2.55)',
    desc: '<strong>S 특급 [×2.55] 태양 성염구</strong> (pixelfx): sunburst 태양광륜 + 위성 2기 → 1차 폭발 뒤 지면 균열에서 fire/flame-pillar 불기둥 분출.',
  },
  {
    grade: 4, code: 'SS', rank: '초월', spellName: '초월 화염성구', color: '#ff5c7a', mult: 3.60,
    orbRadius: 8.2, speed: 175, satCount: 3, satRadius: 3.2, sunCore: false,
    arc: 12, windup: 0.20, flight: 0.35, stop: 0.060, shake: 6.4, hitRadius: 126, cycleSec: 3.55,
    palette: PIXELFX_PALETTES.SS, dmgCol: '#ffdf6e',
    badge: 'SS 초월: 초월 화염성구 (×3.60)',
    desc: '<strong>SS 초월 [×3.60] 초월 화염성구</strong> (pixelfx): magic-circle-cast 소환 + 위성 3기 → 상공에서 fire/meteor 2기 연속 낙하와 용암 크레이터.',
  },
  {
    grade: 5, code: 'EX', rank: '신화', spellName: '금주: 태양멸각', color: '#ffe97a', mult: 5.20,
    orbRadius: 9.0, speed: 185, satCount: 4, satRadius: 3.4, sunCore: true,
    arc: 13, windup: 0.24, flight: 0.36, stop: 0.072, shake: 8.0, hitRadius: 146, cycleSec: 4.10,
    palette: PIXELFX_PALETTES.EX, dmgCol: '#fff082',
    badge: 'EX 신화: 태양멸각 (×5.20)',
    desc: '<strong>EX 신화 [×5.20] 금주: 태양멸각</strong> (pixelfx): 황금 마법진 + 태양 위성 4기 → implosion 수축 → fire/meteor 낙하 → big-explosion + fire-ring 피니시.',
  },
];

/**
 * Dual-buffer (color + additive light) zero-copy blitter for a pixelfx frame.
 */
export function createPixelBlitter(w, h) {
  const frame = createFrame(w, h, 0, 0);
  const colorCv = document.createElement('canvas');
  colorCv.width = w; colorCv.height = h;
  const colorCtx = colorCv.getContext('2d');
  const colorImg = new ImageData(new Uint8ClampedArray(frame.color.buffer), w, h);

  const lightCv = document.createElement('canvas');
  lightCv.width = w; lightCv.height = h;
  const lightCtx = lightCv.getContext('2d');
  const lightImg = new ImageData(new Uint8ClampedArray(frame.light.buffer), w, h);

  return {
    w, h, frame,
    clear() { clearFrame(frame); },
    blit(ctx, dx, dy, dw, dh, lightAlpha = 0.72) {
      colorCtx.putImageData(colorImg, 0, 0);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(colorCv, dx, dy, dw, dh);
      if (lightAlpha > 0.01) {
        lightCtx.putImageData(lightImg, 0, 0);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha *= lightAlpha;
        ctx.drawImage(lightCv, dx, dy, dw, dh);
      }
      ctx.restore();
    },
  };
}

/**
 * Live pool of real patch-gg/pixelfx instances supporting delayed triggers,
 * pre-stepping, auto-stop on loop effects, and dynamic position tracking.
 */
export function createPixelFxPool() {
  const entries = [];
  let seq = 1;

  function add(mod, opts = {}, cfg = {}) {
    const {
      delay = 0,
      preStep = 0,
      stopAfter = Infinity,
      maxLife = Infinity,
      speedMul = 1,
      onTrigger = null,
      tag = 'fx',
    } = cfg;
    const entry = {
      id: seq++,
      mod,
      opts: { seed: (seq * 7) % 97 + 1, ...opts },
      fx: null,
      delay,
      preStep,
      stopAfter,
      maxLife,
      speedMul,
      onTrigger,
      tag,
      age: 0,
      stopped: false,
      done: false,
      triggered: false,
    };
    if (delay <= 0) {
      entry.fx = createFx(entry.mod, entry.opts);
      if (preStep > 0) entry.fx.update(preStep);
      if (onTrigger) { entry.triggered = true; onTrigger(entry); }
    }
    entries.push(entry);
    if (entries.length > 48) entries.splice(0, entries.length - 48);
    return entry;
  }

  function update(dt) {
    if (dt <= 0) return;
    for (let i = entries.length - 1; i >= 0; i--) {
      const e = entries[i];
      if (e.delay > 0) {
        e.delay -= dt;
        if (e.delay <= 0) {
          const carry = -e.delay;
          e.delay = 0;
          e.fx = createFx(e.mod, e.opts);
          if (e.preStep > 0) e.fx.update(e.preStep);
          if (e.onTrigger && !e.triggered) { e.triggered = true; e.onTrigger(e); }
          if (carry > 0) {
            e.age += carry;
            e.fx.update(carry * e.speedMul);
          }
        }
        continue;
      }
      e.age += dt;
      if (e.fx) {
        e.fx.update(dt * e.speedMul);
        if (!e.stopped && e.age >= e.stopAfter) {
          e.stopped = true;
          e.fx.stop();
        }
        if (e.fx.done() || e.age >= e.maxLife) {
          e.done = true;
          entries.splice(i, 1);
        }
      } else {
        entries.splice(i, 1);
      }
    }
  }

  function draw(frame, layer) {
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      if (e.fx && e.delay <= 0) e.fx.draw(frame, layer);
    }
  }

  function clear() { entries.length = 0; }

  return {
    entries,
    add,
    update,
    draw,
    clear,
    count() { return entries.length; },
  };
}

/**
 * Spawn real pixelfx cast choreography (staff charge, rune circle, hero magic pillar).
 * Coordinates are in pixelfx frame pixel units!
 */
export function spawnCastFx(pool, grade, heroPx, staffPx, targetPx, seed = 7) {
  const g = PIXELFX_GRADES[clamp(grade, 0, 5) | 0];
  const pal = g.palette;

  // Spell charge orb anchored precisely at the staff tip (spell-charge draws orb at +15, -22)
  pool.add(spellCharge, {
    x: staffPx.x - 15,
    y: staffPx.y + 22,
    palette: pal,
    light: 0.9 + grade * 0.08,
    seed: seed + 3,
  }, {
    preStep: 0.25,
    stopAfter: g.windup + 0.22,
    maxLife: g.windup + 0.56,
    speedMul: 1.35,
    tag: 'cast',
  });

  // A / S / EX: Rotating 3D pixel rune-circle under the target feet
  if (grade === 2 || grade === 3 || grade === 5) {
    pool.add(runeCircle, {
      x: targetPx.x,
      y: targetPx.y + 6,
      palette: pal,
      light: grade === 5 ? 1.15 : 0.88,
      seed: seed + 11,
    }, {
      preStep: 0.2,
      stopAfter: grade === 5 ? 2.25 : 0.72,
      maxLife: grade === 5 ? 2.60 : 1.05,
      speedMul: grade === 5 ? 1.15 : 1.3,
      tag: 'seal',
    });
  }

  // SS / EX: Crisp rotating pixel rune-circle under the caster's feet (keeps hero face clear!)
  if (grade >= 4) {
    pool.add(runeCircle, {
      x: heroPx.x,
      y: heroPx.y + 4,
      palette: pal,
      light: grade === 5 ? 0.92 : 0.78,
      seed: seed + 19,
    }, {
      preStep: 0.15,
      stopAfter: grade === 5 ? 0.92 : 0.68,
      maxLife: grade === 5 ? 1.25 : 1.0,
      speedMul: 1.45,
      tag: 'hero-cast',
    });
  }
}

/**
 * Create a live pixelfx projectile bundle: main fire/fireball + orbiting mini fire/fireball satellites + optional sunburst core.
 */
export function createProjectileFx(grade, x, y, angle, sizeMul = 1, seed = 7) {
  const g = PIXELFX_GRADES[clamp(grade, 0, 5) | 0];
  const pal = g.palette;
  const main = createFx(fireballFx, {
    x, y, angle,
    radius: g.orbRadius * sizeMul,
    speed: g.speed,
    palette: pal,
    light: 0.95 + grade * 0.08,
    seed,
  });
  main.update(0.35);

  const sats = [];
  for (let k = 0; k < g.satCount; k++) {
    const sat = createFx(fireballFx, {
      x, y, angle,
      radius: g.satRadius * sizeMul,
      speed: g.speed * 0.72,
      palette: (grade === 4 && k % 2 === 0) ? PIXELFX_PALETTES.S : pal,
      light: 0.85,
      seed: seed + 13 + k * 7,
    });
    sat.update(0.2 + k * 0.14);
    sats.push({ fx: sat, depth: 0 });
  }

  let sun = null;
  if (g.sunCore) {
    sun = createFx(sunburstFx, {
      x, y,
      rays: grade === 5 ? 10 : 8,
      palette: pal,
      light: grade === 5 ? 0.92 : 0.75,
      seed: seed + 29,
    });
    sun.update(0.2);
  }

  return {
    g, main, sats, sun, seed,
    update(dt, nx, ny, nang, clock) {
      main.options.x = nx;
      main.options.y = ny;
      main.options.angle = nang;
      main.update(dt);
      if (sun) {
        sun.options.x = nx;
        sun.options.y = ny;
        sun.update(dt * 1.4);
      }
      const n = sats.length;
      if (n > 0) {
        const rx = (9 + g.grade * 1.5) * sizeMul;
        const ry = (15 + g.grade * 2.2) * sizeMul;
        const cosA = Math.cos(nang - 0.25), sinA = Math.sin(nang - 0.25);
        for (let k = 0; k < n; k++) {
          const oa = clock * (7.8 + g.grade * 0.75) + k * (TAU / n) + seed;
          const depth = Math.sin(oa);
          const lx = Math.cos(oa) * rx, ly = depth * ry;
          const st = sats[k];
          st.depth = depth;
          st.fx.options.x = nx + lx * cosA - ly * sinA;
          st.fx.options.y = ny + lx * sinA + ly * cosA;
          st.fx.options.angle = nang;
          st.fx.update(dt);
        }
      }
    },
    draw(frame, layer) {
      if (layer === 'back') return;
      for (const st of sats) if (st.depth < 0) st.fx.draw(frame, 'front');
      if (sun) sun.draw(frame, 'front');
      main.draw(frame, 'front');
      for (const st of sats) if (st.depth >= 0) st.fx.draw(frame, 'front');
    },
  };
}

/**
 * Spawn grade-specific 1st-beat & heavy 2nd/3rd-beat real pixelfx impacts.
 * `onBeat(beatInfo)` fires when delayed heavy finishers (fire-ring, flame-pillar, meteors, big-explosion) land
 * so the host can sync screen shake, hitstop, monster knockback, and damage popups!
 */
export function spawnImpactFx(pool, grade, tx, ty, angle, seed = 7, onBeat = null) {
  const g = PIXELFX_GRADES[clamp(grade, 0, 5) | 0];
  const pal = g.palette;
  const groundY = ty + 6;

  // Beat 1: Crisp crit-hit starburst on EVERY grade
  pool.add(critHit, {
    x: tx,
    y: groundY,
    height: 14 + grade * 2,
    aim: clamp(angle, -0.5, 0.5),
    palette: pal,
    light: 1.0,
    seed: seed + 1,
  }, { speedMul: 1.25, maxLife: 0.72, tag: 'hit-flash' });

  if (grade === 0) {
    // C: Clean compact small-explosion
    pool.add(smallExplosion, {
      x: tx, y: groundY, size: 0.72, palette: pal, light: 0.92, seed: seed + 5,
    }, { speedMul: 1.35, maxLife: 1.95, tag: 'blast' });
    return;
  }

  if (grade === 1) {
    // B: Piercing hit-spark burst + larger fiery small-explosion
    pool.add(hitSpark, {
      x: tx + Math.cos(angle) * 8,
      y: groundY,
      height: 15,
      aim: clamp(angle, -0.45, 0.45),
      palette: pal,
      light: 1.1,
      seed: seed + 9,
    }, { speedMul: 1.15, maxLife: 0.55, tag: 'spark' });
    pool.add(smallExplosion, {
      x: tx + Math.cos(angle) * 6, y: groundY, size: 0.98, palette: pal, light: 1.0, seed: seed + 13,
    }, { speedMul: 1.3, maxLife: 2.1, tag: 'blast' });
    return;
  }

  if (grade === 2) {
    // A: Beat 1 fiery implosion suction -> Beat 2 fire-ring blooming around the whole pack!
    pool.add(implosionFx, {
      x: tx, y: ty - 4, palette: pal, light: 1.0, seed: seed + 17,
    }, { preStep: 0.36, speedMul: 1.7, maxLife: 0.85, tag: 'implosion' });
    pool.add(fireRing, {
      x: tx, y: groundY, reach: 64, palette: pal, light: 1.05, seed: seed + 21,
    }, {
      delay: 0.14,
      preStep: 0.28,
      speedMul: 1.35,
      maxLife: 2.15,
      onTrigger: () => onBeat && onBeat({ kind: 'fire-ring', x: tx, y: ty, dmgMul: 0.65, shake: 4.6, stop: 0.036 }),
      tag: 'fire-ring',
    });
    return;
  }

  if (grade === 3) {
    // S: Beat 1 solar explosion -> Beat 2 towering flame-pillar bursting from glowing ground cracks!
    pool.add(smallExplosion, {
      x: tx, y: groundY, size: 0.92, palette: pal, light: 1.05, seed: seed + 23,
    }, { speedMul: 1.4, maxLife: 1.8, tag: 'blast' });
    pool.add(flamePillar, {
      x: tx, y: groundY, height: 112, palette: pal, light: 1.12, seed: seed + 27,
    }, {
      delay: 0.10,
      preStep: 0.34,
      speedMul: 1.45,
      maxLife: 2.35,
      onTrigger: () => onBeat && onBeat({ kind: 'flame-pillar', x: tx, y: ty, dmgMul: 0.72, shake: 5.8, stop: 0.044 }),
      tag: 'flame-pillar',
    });
    return;
  }

  if (grade === 4) {
    // SS: Beat 1 crisp impact -> Beat 2 TWO real fire/meteor strikes crashing from the upper sky!
    pool.add(smallExplosion, {
      x: tx, y: groundY, size: 0.85, palette: pal, light: 0.95, seed: seed + 31,
    }, { speedMul: 1.45, maxLife: 1.5, tag: 'blast' });

    const meteors = [
      { dx: -16, dy: -4, delay: 0.02, seedOff: 37 },
      { dx: 18,  dy: 6,  delay: 0.28, seedOff: 43 },
    ];
    for (const m of meteors) {
      const mx = tx + m.dx, my = groundY + m.dy;
      pool.add(meteorFx, {
        x: mx, y: my, palette: pal, light: 1.12, seed: seed + m.seedOff,
      }, {
        delay: m.delay,
        preStep: 0.08,
        speedMul: 1.35,
        maxLife: 2.6,
        tag: 'meteor',
      });
      // Meteor impacts ground at (0.62 - 0.08) / 1.35 = 0.40s after spawn
      pool.add(hitSpark, {
        x: mx, y: my, height: 14, aim: 0.15, palette: pal, light: 1.15, seed: seed + m.seedOff + 3,
      }, {
        delay: m.delay + 0.40,
        speedMul: 1.2,
        maxLife: 0.48,
        onTrigger: () => onBeat && onBeat({ kind: 'meteor-hit', x: mx, y: ty + m.dy, dmgMul: 0.56, shake: 6.2, stop: 0.045 }),
        tag: 'meteor-impact',
      });
    }
    return;
  }

  // EX: Beat 1 golden implosion -> Beat 2 Grand Sky Meteor -> Beat 3 Big Explosion + Fire Ring Climax!
  pool.add(implosionFx, {
    x: tx, y: ty - 4, palette: pal, light: 1.12, seed: seed + 51,
  }, { preStep: 0.34, speedMul: 1.65, maxLife: 0.78, tag: 'implosion' });

  pool.add(meteorFx, {
    x: tx, y: groundY, palette: pal, light: 1.22, seed: seed + 57,
  }, {
    delay: 0.06,
    preStep: 0.06,
    speedMul: 1.32,
    maxLife: 2.8,
    tag: 'meteor-grand',
  });

  // Grand Meteor slams ground at 0.06 + (0.62 - 0.06) / 1.32 = 0.484s -> detonate big-explosion + fire-ring!
  const climaxDelay = 0.48;
  pool.add(bigExplosion, {
    x: tx, y: groundY, palette: pal, light: 1.22, seed: seed + 63,
  }, {
    delay: climaxDelay,
    speedMul: 1.48,
    maxLife: 3.1,
    onTrigger: () => onBeat && onBeat({ kind: 'ex-climax', x: tx, y: ty, dmgMul: 0.92, shake: 8.6, stop: 0.068, grand: true }),
    tag: 'big-explosion',
  });

  pool.add(fireRing, {
    x: tx, y: groundY, reach: 78, palette: pal, light: 1.10, seed: seed + 71,
  }, {
    delay: climaxDelay + 0.02,
    preStep: 0.30,
    speedMul: 1.42,
    maxLife: 2.3,
    tag: 'fire-ring',
  });
}

/**
 * Crisp EX mythic title banner (pixel-styled header bar).
 */
export function paintMythicTitle(ctx, x, y, age, life, unit = 1) {
  if (age < 0 || age >= life) return;
  const t = age / life;
  const a = t < 0.14 ? t / 0.14 : t > 0.72 ? (1 - t) / 0.28 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(unit, unit);
  ctx.globalAlpha = clamp(a);
  const g = ctx.createLinearGradient(-122, 0, 122, 0);
  g.addColorStop(0, 'rgba(32, 6, 4, 0)');
  g.addColorStop(0.18, 'rgba(42, 8, 4, 0.88)');
  g.addColorStop(0.82, 'rgba(42, 8, 4, 0.88)');
  g.addColorStop(1, 'rgba(32, 6, 4, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(-122, -13, 244, 26);
  ctx.strokeStyle = 'rgba(255, 224, 118, 0.85)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-98, -12.5); ctx.lineTo(98, -12.5);
  ctx.moveTo(-98, 12.5); ctx.lineTo(98, 12.5);
  ctx.stroke();
  ctx.font = '900 12px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff5b8';
  ctx.fillText('EX 금주 해방 : 태양멸각', 0, 0.5);
  ctx.restore();
}
