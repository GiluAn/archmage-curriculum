/**
 * Unified 4-Spell x 6-Grade (C ~ EX) real patch-gg/pixelfx (MIT) VFX library
 * for daemaebeopsa-lite's official spell roster (src/game/magic-catalog.ts):
 * - fireball  (화염구)
 * - frost     (서리고리)
 * - lightning (연쇄번개)
 * - blackhole (블랙홀)
 *
 * Uses vendored MIT core & effects from public/pixelfx/ (Copyright (c) 2026 Patch & Hugo Duprez).
 * All 6-grade progression specs, palettes, and multi-beat timings are custom tuned for daemaebeopsa-lite.
 */
import {
  PIXELFX_GRADES as FIREBALL_GRADES,
  PIXELFX_PALETTES as FIRE_PALETTES,
  createPixelBlitter,
  createPixelFxPool,
  spawnCastFx as spawnFireCast,
  createProjectileFx as createFireProj,
  spawnImpactFx as spawnFireImpact,
} from './fireball-pixelfx.js';

import * as spellCharge from './fx/arcane/spell-charge.js';
import * as runeCircle from './fx/arcane/rune-circle.js';
import * as bigExplosion from './fx/explosions/big-explosion.js';
import * as implosionFx from './fx/explosions/implosion.js';
import * as fireRing from './fx/fire/fire-ring.js';
import * as critHit from './fx/impacts/crit-hit.js';
import * as hitSpark from './fx/impacts/hit-spark.js';

// Ice modules
import * as frostNova from './fx/ice/frost-nova.js';
import * as iceSpikes from './fx/ice/ice-spikes.js';
import * as iceShatter from './fx/ice/ice-shatter.js';
import * as icicleFall from './fx/ice/icicle-fall.js';
import * as blizzardVortex from './fx/ice/blizzard-vortex.js';
import * as snowflakeBurst from './fx/ice/snowflake-burst.js';

// Lightning modules
import * as chargeUp from './fx/lightning/charge-up.js';
import * as chainLightning from './fx/lightning/chain-lightning.js';
import * as lightningStrike from './fx/lightning/lightning-strike.js';
import * as thunderclap from './fx/lightning/thunderclap.js';
import * as stormCloud from './fx/lightning/storm-cloud.js';
import * as ballLightning from './fx/lightning/ball-lightning.js';
import * as zapHit from './fx/lightning/zap-hit.js';

// Shadow / Void modules
import * as voidOrb from './fx/shadow/void-orb.js';
import * as blackHole from './fx/shadow/black-hole.js';
import * as darkExplosion from './fx/shadow/dark-explosion.js';
import * as eclipseFx from './fx/shadow/eclipse.js';
import * as hexSigil from './fx/shadow/hex-sigil.js';
import * as shadowTendrils from './fx/shadow/shadow-tendrils.js';

export { createPixelBlitter, createPixelFxPool };

const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

const PAL_ICE_C  = ['#0a1d3a', '#163d6e', '#2668a6', '#4aa3db', '#86d6f7', '#c4f0ff', '#eefbff', '#ffffff'];
const PAL_ICE_S  = ['#0c1c46', '#1e428a', '#3578c8', '#60b8f0', '#9ee4ff', '#d4f6ff', '#f2fdff', '#ffffff'];
const PAL_ICE_EX = ['#12124a', '#2c2f96', '#4a74e2', '#70c4ff', '#b2eeff', '#e4fbff', '#ffffff', '#ffffff'];

const PAL_BOLT_C  = ['#0c1538', '#1c3278', '#2f60c4', '#4ea0f5', '#8ad6ff', '#d2f2ff', '#ffffff'];
const PAL_BOLT_S  = ['#141242', '#342c96', '#5664e8', '#78b4ff', '#b6e6ff', '#e6f8ff', '#ffffff'];
const PAL_BOLT_EX = ['#2e1206', '#7a3408', '#d47412', '#ffb628', '#ffe468', '#fff8ba', '#ffffff'];

const PAL_VOID_C  = ['#090412', '#1d0a36', '#401570', '#7028b8', '#a654f0', '#d8a6ff', '#ffffff'];
const PAL_VOID_SS = ['#120312', '#380938', '#76146e', '#bc2a9c', '#ee62cc', '#ffb4ec', '#ffffff'];
const PAL_VOID_EX = ['#0d0218', '#2c084c', '#66149e', '#aa30e6', '#e07aff', '#f8d4ff', '#ffffff'];

export const SPELL_META = {
  fireball: {
    id: 'fireball',
    name: '화염구',
    accent: '#ff8a2a',
    exBanner: 'EX 금주 해방 : 태양멸각',
    bannerColor: '#fff5b8',
    bannerBorder: 'rgba(255, 224, 118, 0.85)',
    grades: FIREBALL_GRADES,
  },
  frost: {
    id: 'frost',
    name: '서리고리',
    accent: '#7cdfff',
    exBanner: 'EX 금주 해방 : 절대영도',
    bannerColor: '#ddf8ff',
    bannerBorder: 'rgba(134, 218, 255, 0.88)',
    grades: [
      {
        grade: 0, code: 'C', rank: '초급', spellName: '서리고리', color: '#8fd16a', mult: 1.00,
        stop: 0.028, shake: 2.8, hitRadius: 96, cycleSec: 2.30, dmgCol: '#b6f2ff',
        badge: 'C 초급: 서리고리 (×1.00)',
        desc: '<strong>C 초급 [×1.00] 서리고리</strong> (pixelfx): ice/frost-nova 단일 원형 서리 파동과 빙결 결정.',
      },
      {
        grade: 1, code: 'B', rank: '중급', spellName: '눈보라 고리', color: '#4fb4ff', mult: 1.35,
        stop: 0.034, shake: 3.4, hitRadius: 112, cycleSec: 2.40, dmgCol: '#a6ecff',
        badge: 'B 중급: 눈보라 고리 (×1.35)',
        desc: '<strong>B 중급 [×1.35] 눈보라 고리</strong> (pixelfx): 확장 frost-nova + ice/snowflake-burst 눈꽃 결정 폭발.',
      },
      {
        grade: 2, code: 'A', rank: '상급', spellName: '빙결 가시진', color: '#c98bff', mult: 1.85,
        stop: 0.042, shake: 4.4, hitRadius: 122, cycleSec: 2.80, dmgCol: '#98e4ff',
        badge: 'A 상급: 빙결 가시진 (×1.85)',
        desc: '<strong>A 상급 [×1.85] 빙결 가시진</strong> (pixelfx): 빙청 rune-circle + frost-nova → 2차 ice/ice-spikes 연쇄 얼음가시 분출.',
      },
      {
        grade: 3, code: 'S', rank: '특급', spellName: '쇄빙 고드름', color: '#ffad42', mult: 2.55,
        stop: 0.050, shake: 5.4, hitRadius: 132, cycleSec: 3.05, dmgCol: '#d6f8ff',
        badge: 'S 특급: 쇄빙 고드름 (×2.55)',
        desc: '<strong>S 특급 [×2.55] 쇄빙 고드름</strong> (pixelfx): frost-nova + ice-shatter → 상공에서 ice/icicle-fall 2기 연속 낙하 쇄빙.',
      },
      {
        grade: 4, code: 'SS', rank: '초월', spellName: '빙하 회오리', color: '#ff5c7a', mult: 3.60,
        stop: 0.060, shake: 6.4, hitRadius: 142, cycleSec: 3.45, dmgCol: '#e4fbff',
        badge: 'SS 초월: 빙하 회오리 (×3.60)',
        desc: '<strong>SS 초월 [×3.60] 빙하 회오리</strong> (pixelfx): 빙결 룬진 + ice-spikes → ice/blizzard-vortex 눈보라 소용돌이 + 고드름 3기 낙하.',
      },
      {
        grade: 5, code: 'EX', rank: '신화', spellName: '금주: 절대영도', color: '#ffe97a', mult: 5.20,
        stop: 0.074, shake: 8.0, hitRadius: 158, cycleSec: 3.95, dmgCol: '#ffffff',
        badge: 'EX 신화: 절대영도 (×5.20)',
        desc: '<strong>EX 신화 [×5.20] 금주: 절대영도</strong> (pixelfx): 빙청 마법진 + 냉기 수축 → blizzard-vortex + frost-nova + ice-spikes + 고드름 3기 쇄빙.',
      },
    ],
  },
  lightning: {
    id: 'lightning',
    name: '연쇄번개',
    accent: '#7cbcff',
    exBanner: 'EX 금주 해방 : 천뢰심판',
    bannerColor: '#fff5b2',
    bannerBorder: 'rgba(255, 224, 108, 0.90)',
    grades: [
      {
        grade: 0, code: 'C', rank: '초급', spellName: '연쇄번개', color: '#8fd16a', mult: 1.00,
        stop: 0.028, shake: 3.0, hitRadius: 105, cycleSec: 2.15, dmgCol: '#c6f0ff',
        badge: 'C 초급: 연쇄번개 (×1.00)',
        desc: '<strong>C 초급 [×1.00] 연쇄번개</strong> (pixelfx): lightning/charge-up → lightning/chain-lightning 다중 전격 연쇄.',
      },
      {
        grade: 1, code: 'B', rank: '중급', spellName: '과전류 연쇄', color: '#4fb4ff', mult: 1.35,
        stop: 0.036, shake: 3.8, hitRadius: 118, cycleSec: 2.25, dmgCol: '#b6e6ff',
        badge: 'B 중급: 과전류 연쇄 (×1.35)',
        desc: '<strong>B 중급 [×1.35] 과전류 연쇄</strong> (pixelfx): chain-lightning + 다중 lightning/zap-hit 감전 스파크 연타.',
      },
      {
        grade: 2, code: 'A', rank: '상급', spellName: '뇌명 파동', color: '#c98bff', mult: 1.85,
        stop: 0.044, shake: 4.8, hitRadius: 128, cycleSec: 2.70, dmgCol: '#d4ecff',
        badge: 'A 상급: 뇌명 파동 (×1.85)',
        desc: '<strong>A 상급 [×1.85] 뇌명 파동</strong> (pixelfx): 전격 룬진 + chain-lightning → 2차 lightning/thunderclap 전격 돔 대방전.',
      },
      {
        grade: 3, code: 'S', rank: '특급', spellName: '구전 낙뢰', color: '#ffad42', mult: 2.55,
        stop: 0.052, shake: 5.8, hitRadius: 136, cycleSec: 3.05, dmgCol: '#e4f6ff',
        badge: 'S 특급: 구전 낙뢰 (×2.55)',
        desc: '<strong>S 특급 [×2.55] 구전 낙뢰</strong> (pixelfx): chain-lightning + lightning/ball-lightning → 천공 lightning/lightning-strike 직격.',
      },
      {
        grade: 4, code: 'SS', rank: '초월', spellName: '낙뢰 폭풍', color: '#ff5c7a', mult: 3.60,
        stop: 0.062, shake: 6.8, hitRadius: 146, cycleSec: 3.55, dmgCol: '#fff2a6',
        badge: 'SS 초월: 낙뢰 폭풍 (×3.60)',
        desc: '<strong>SS 초월 [×3.60] 낙뢰 폭풍</strong> (pixelfx): lightning/storm-cloud 먹구름 소환 + chain-lightning → 쌍발 lightning-strike + thunderclap.',
      },
      {
        grade: 5, code: 'EX', rank: '신화', spellName: '금주: 천뢰심판', color: '#ffe97a', mult: 5.20,
        stop: 0.075, shake: 8.4, hitRadius: 162, cycleSec: 4.05, dmgCol: '#fff69c',
        badge: 'EX 신화: 천뢰심판 (×5.20)',
        desc: '<strong>EX 신화 [×5.20] 금주: 천뢰심판</strong> (pixelfx): 황금 뇌신 마법진 + storm-cloud → 황금 chain-lightning → 3연속 천뢰 낙뢰 + thunderclap.',
      },
    ],
  },
  blackhole: {
    id: 'blackhole',
    name: '블랙홀',
    accent: '#c57aff',
    exBanner: 'EX 금주 해방 : 심연일식',
    bannerColor: '#f4d4ff',
    bannerBorder: 'rgba(210, 134, 255, 0.90)',
    grades: [
      {
        grade: 0, code: 'C', rank: '초급', spellName: '공허 수축', color: '#8fd16a', mult: 1.00,
        stop: 0.030, shake: 3.0, hitRadius: 96, cycleSec: 2.25, dmgCol: '#e0b8ff',
        badge: 'C 초급: 공허 수축 (×1.00)',
        desc: '<strong>C 초급 [×1.00] 공허 수축</strong> (pixelfx): shadow/void-orb 공허 구체 → explosions/implosion 중력 수축 타격.',
      },
      {
        grade: 1, code: 'B', rank: '중급', spellName: '심연 각인', color: '#4fb4ff', mult: 1.35,
        stop: 0.036, shake: 3.8, hitRadius: 110, cycleSec: 2.50, dmgCol: '#d6a4ff',
        badge: 'B 중급: 심연 각인 (×1.35)',
        desc: '<strong>B 중급 [×1.35] 심연 각인</strong> (pixelfx): shadow/hex-sigil 바닥 인장 → shadow/black-hole 중력 흡인 + crit-hit.',
      },
      {
        grade: 2, code: 'A', rank: '상급', spellName: '블랙홀 붕괴', color: '#c98bff', mult: 1.85,
        stop: 0.045, shake: 4.8, hitRadius: 124, cycleSec: 2.95, dmgCol: '#e8b6ff',
        badge: 'A 상급: 블랙홀 붕괴 (×1.85)',
        desc: '<strong>A 상급 [×1.85] 블랙홀 붕괴</strong> (pixelfx): hex-sigil + black-hole(적 중앙 흡인) → 2차 shadow/dark-explosion 암흑 돔 폭발.',
      },
      {
        grade: 3, code: 'S', rank: '특급', spellName: '공허 촉수진', color: '#ffad42', mult: 2.55,
        stop: 0.054, shake: 5.8, hitRadius: 136, cycleSec: 3.25, dmgCol: '#f2c2ff',
        badge: 'S 특급: 공허 촉수진 (×2.55)',
        desc: '<strong>S 특급 [×2.55] 공허 촉수진</strong> (pixelfx): black-hole 강력 흡인 + shadow/shadow-tendrils 속박 → dark-explosion 폭발.',
      },
      {
        grade: 4, code: 'SS', rank: '초월', spellName: '암흑 일식', color: '#ff5c7a', mult: 3.60,
        stop: 0.064, shake: 6.8, hitRadius: 148, cycleSec: 3.65, dmgCol: '#ffb8ec',
        badge: 'SS 초월: 암흑 일식 (×3.60)',
        desc: '<strong>SS 초월 [×3.60] 암흑 일식</strong> (pixelfx): shadow/eclipse 일식 강림 + black-hole 흡인 → dark-explosion + implosion 이중 붕괴.',
      },
      {
        grade: 5, code: 'EX', rank: '신화', spellName: '금주: 심연일식', color: '#ffe97a', mult: 5.20,
        stop: 0.076, shake: 8.6, hitRadius: 165, cycleSec: 4.20, dmgCol: '#ffe8ff',
        badge: 'EX 신화: 심연일식 (×5.20)',
        desc: '<strong>EX 신화 [×5.20] 금주: 심연일식</strong> (pixelfx): 이중 마법진 + eclipse + black-hole 전원 흡인 → dark-explosion + 공허 big-explosion + fire-ring.',
      },
    ],
  },
};

export const SPELL_LIST = ['fireball', 'frost', 'lightning', 'blackhole'];

/**
 * Spawn real patch-gg/pixelfx choreography for `frost` (서리고리, C ~ EX).
 * Coordinates are in pixelfx pixel units (1 px = 2 stage px).
 */
export function spawnFrostSpellFx(pool, grade, heroPx, targetPx, seed = 11, onBeat = null) {
  const g = SPELL_META.frost.grades[clamp(grade, 0, 5) | 0];
  const pal = grade >= 5 ? PAL_ICE_EX : grade >= 3 ? PAL_ICE_S : PAL_ICE_C;
  const tx = targetPx.x, ty = targetPx.y, groundY = ty + 6;

  // Cast charge at caster staff
  pool.add(spellCharge, {
    x: heroPx.x, y: heroPx.y + 4, palette: pal, light: 0.9, seed: seed + 1,
  }, { preStep: 0.2, stopAfter: 0.28, maxLife: 0.62, speedMul: 1.4, tag: 'frost-cast' });

  // A / SS / EX: Icy rune circle under target & caster
  if (grade >= 2) {
    pool.add(runeCircle, {
      x: tx, y: groundY, palette: pal, light: grade === 5 ? 1.15 : 0.9, seed: seed + 3,
    }, { preStep: 0.2, stopAfter: grade === 5 ? 2.1 : 1.0, maxLife: grade === 5 ? 2.5 : 1.35, speedMul: 1.25, tag: 'frost-seal' });
  }
  if (grade >= 4) {
    pool.add(runeCircle, {
      x: heroPx.x, y: heroPx.y + 4, palette: pal, light: 0.85, seed: seed + 5,
    }, { preStep: 0.15, stopAfter: 0.78, maxLife: 1.1, speedMul: 1.4, tag: 'frost-hero-seal' });
  }

  // Beat 1: Frost Nova (core identity of 서리고리!)
  const reach = [52, 66, 72, 78, 86, 98][grade];
  pool.add(frostNova, {
    x: tx, y: groundY, reach, palette: pal, light: 1.05 + grade * 0.05, seed: seed + 7,
  }, {
    delay: 0.10,
    preStep: 0.28,
    speedMul: 1.35,
    maxLife: 2.2,
    onTrigger: () => onBeat && onBeat({ kind: 'frost-nova', x: tx, y: ty, dmgMul: grade >= 2 ? 0.50 : 1.0, shake: g.shake, stop: g.stop, chill: 1.6 }),
    tag: 'frost-nova',
  });

  if (grade === 1) {
    // B: Snowflake burst swirling up
    pool.add(snowflakeBurst, {
      x: tx, y: groundY, count: 16, palette: pal, light: 1.0, seed: seed + 13,
    }, { delay: 0.14, preStep: 0.08, speedMul: 1.25, maxLife: 2.0, tag: 'snowflake' });
    return;
  }

  if (grade === 2) {
    // A: 2nd Beat ice-spikes erupting outward across the frozen monsters!
    pool.add(iceSpikes, {
      x: tx - 38, y: groundY, reach: 82, height: 42, palette: pal, light: 1.05, seed: seed + 17,
    }, {
      delay: 0.34,
      preStep: 0.06,
      speedMul: 1.35,
      maxLife: 2.0,
      onTrigger: () => onBeat && onBeat({ kind: 'ice-spikes', x: tx, y: ty, dmgMul: 0.65, shake: 4.8, stop: 0.040, chill: 2.0 }),
      tag: 'ice-spikes',
    });
    return;
  }

  if (grade === 3) {
    // S: Ice shatter + 2 giant Icicles falling from above!
    pool.add(iceShatter, {
      x: tx, y: groundY, palette: pal, light: 1.05, seed: seed + 19,
    }, { delay: 0.26, preStep: 0.12, speedMul: 1.3, maxLife: 1.8, tag: 'ice-shatter' });
    for (const [dx, dy, dly, sOff] of [[-18, -4, 0.22, 23], [18, 6, 0.42, 29]]) {
      pool.add(icicleFall, {
        x: tx + dx, y: groundY + dy, palette: pal, light: 1.1, seed: seed + sOff,
      }, {
        delay: dly,
        preStep: 0.64,
        speedMul: 1.35,
        maxLife: 1.7,
        onTrigger: () => onBeat && onBeat({ kind: 'icicle-hit', x: tx + dx, y: ty + dy, dmgMul: 0.56, shake: 5.5, stop: 0.042, chill: 2.2 }),
        tag: 'icicle',
      });
    }
    return;
  }

  if (grade === 4) {
    // SS: Ice spikes + raging Blizzard Vortex + 3 Icicles slamming down!
    pool.add(iceSpikes, {
      x: tx - 44, y: groundY, reach: 94, height: 48, palette: pal, light: 1.08, seed: seed + 31,
    }, { delay: 0.26, preStep: 0.06, speedMul: 1.4, maxLife: 1.9, tag: 'ice-spikes' });
    pool.add(blizzardVortex, {
      x: tx, y: groundY, height: 84, palette: pal, light: 1.12, seed: seed + 37,
    }, {
      delay: 0.34,
      stopAfter: 1.35,
      maxLife: 1.75,
      speedMul: 1.35,
      onTrigger: () => onBeat && onBeat({ kind: 'blizzard', x: tx, y: ty, dmgMul: 0.55, shake: 6.0, stop: 0.045, chill: 2.5 }),
      tag: 'blizzard',
    });
    for (const [dx, dy, dly, sOff] of [[-24, -6, 0.36, 41], [4, 2, 0.52, 43], [26, 8, 0.68, 47]]) {
      pool.add(icicleFall, {
        x: tx + dx, y: groundY + dy, palette: pal, light: 1.12, seed: seed + sOff,
      }, {
        delay: dly,
        preStep: 0.66,
        speedMul: 1.4,
        maxLife: 1.6,
        onTrigger: () => onBeat && onBeat({ kind: 'icicle-hit', x: tx + dx, y: ty + dy, dmgMul: 0.42, shake: 5.6, stop: 0.038, chill: 2.5 }),
        tag: 'icicle',
      });
    }
    return;
  }

  // EX: Absolute Zero! Cryo Implosion -> Blizzard Vortex + Giant Spikes + 3 Icicles + Grand Ice Shatter!
  pool.add(implosionFx, {
    x: tx, y: ty - 6, palette: pal, light: 1.15, seed: seed + 53,
  }, { delay: 0.16, preStep: 0.36, speedMul: 1.65, maxLife: 0.85, tag: 'cryo-implosion' });

  pool.add(blizzardVortex, {
    x: tx, y: groundY, height: 96, palette: pal, light: 1.22, seed: seed + 59,
  }, { delay: 0.34, stopAfter: 1.65, maxLife: 2.05, speedMul: 1.35, tag: 'blizzard' });

  pool.add(iceSpikes, {
    x: tx - 52, y: groundY, reach: 108, height: 54, palette: pal, light: 1.18, seed: seed + 61,
  }, {
    delay: 0.42,
    preStep: 0.06,
    speedMul: 1.35,
    maxLife: 2.2,
    onTrigger: () => onBeat && onBeat({ kind: 'ex-frost-climax', x: tx, y: ty, dmgMul: 0.92, shake: 8.2, stop: 0.068, grand: true, chill: 3.0 }),
    tag: 'ice-spikes',
  });

  for (const [dx, dy, dly, sOff] of [[-28, -4, 0.44, 67], [0, 4, 0.56, 71], [28, -2, 0.68, 73]]) {
    pool.add(icicleFall, {
      x: tx + dx, y: groundY + dy, palette: pal, light: 1.18, seed: seed + sOff,
    }, { delay: dly, preStep: 0.66, speedMul: 1.4, maxLife: 1.7, tag: 'icicle' });
  }
  pool.add(iceShatter, {
    x: tx, y: groundY, palette: pal, light: 1.22, seed: seed + 79,
  }, { delay: 0.62, preStep: 0.08, speedMul: 1.25, maxLife: 1.9, tag: 'ice-shatter' });
}

/**
 * Spawn real patch-gg/pixelfx choreography for `lightning` (연쇄번개, C ~ EX).
 */
export function spawnLightningSpellFx(pool, grade, heroPx, targetPx, seed = 21, onBeat = null) {
  const g = SPELL_META.lightning.grades[clamp(grade, 0, 5) | 0];
  const pal = grade >= 5 ? PAL_BOLT_EX : grade >= 3 ? PAL_BOLT_S : PAL_BOLT_C;
  const tx = targetPx.x, ty = targetPx.y, groundY = ty + 6;
  const hx = heroPx.x, hy = heroPx.y + 4;

  // Caster charge-up spark
  pool.add(chargeUp, {
    x: hx, y: hy, palette: pal, sparks: pal, charge: 0.24, light: 0.92, seed: seed + 1,
  }, { preStep: 0.08, stopAfter: 0.28, maxLife: 0.58, speedMul: 1.45, tag: 'bolt-charge' });

  // A / SS / EX: Electric rune seal
  if (grade >= 2) {
    pool.add(runeCircle, {
      x: tx, y: groundY, palette: pal, light: grade === 5 ? 1.15 : 0.9, seed: seed + 3,
    }, { preStep: 0.2, stopAfter: grade === 5 ? 2.1 : 1.0, maxLife: grade === 5 ? 2.4 : 1.3, speedMul: 1.3, tag: 'bolt-seal' });
  }
  if (grade >= 4) {
    pool.add(runeCircle, {
      x: hx, y: hy, palette: pal, light: 0.85, seed: seed + 5,
    }, { preStep: 0.15, stopAfter: 0.78, maxLife: 1.1, speedMul: 1.4, tag: 'bolt-hero-seal' });
  }

  // Beat 1: Chain Lightning leaping from caster across the target pack!
  const ang = Math.atan2(ty - (hy - 12), tx - hx);
  pool.add(chainLightning, {
    x: hx + 6, y: hy, angle: clamp(ang, -0.35, 0.35), palette: pal, sparks: pal, light: 1.08 + grade * 0.04, seed: seed + 7,
  }, {
    delay: 0.08,
    preStep: 0.14,
    speedMul: 1.25,
    maxLife: 1.55,
    onTrigger: () => onBeat && onBeat({ kind: 'chain-bolt', x: tx, y: ty, dmgMul: grade >= 2 ? 0.48 : 1.0, shake: g.shake, stop: g.stop, shock: 0.7 }),
    tag: 'chain-lightning',
  });

  if (grade === 0) return;

  if (grade === 1) {
    // B: Multi zap-hit crackles + crit-hit across monsters
    for (const [dx, dy, dly, sOff] of [[-16, -6, 0.18, 11], [12, 2, 0.30, 13], [22, -4, 0.42, 17]]) {
      pool.add(zapHit, {
        x: tx + dx, y: ty + dy, palette: pal, light: 1.1, seed: seed + sOff,
      }, { delay: dly, speedMul: 1.2, maxLife: 0.75, tag: 'zap-hit' });
    }
    pool.add(critHit, {
      x: tx, y: groundY, height: 18, palette: pal, light: 1.05, seed: seed + 19,
    }, { delay: 0.26, speedMul: 1.25, maxLife: 0.7, tag: 'bolt-crit' });
    return;
  }

  if (grade === 2) {
    // A: 2nd Beat Thunderclap electric dome shockwave!
    pool.add(thunderclap, {
      x: tx, y: groundY, reach: 74, palette: pal, sparks: pal, light: 1.12, seed: seed + 23,
    }, {
      delay: 0.34,
      preStep: 0.08,
      speedMul: 1.25,
      maxLife: 1.6,
      onTrigger: () => onBeat && onBeat({ kind: 'thunderclap', x: tx, y: ty, dmgMul: 0.68, shake: 5.2, stop: 0.042, shock: 1.0 }),
      tag: 'thunderclap',
    });
    return;
  }

  if (grade === 3) {
    // S: Ball Lightning hovering + Sky Lightning Strike slamming target!
    pool.add(ballLightning, {
      x: tx, y: groundY, palette: pal, sparks: pal, light: 1.1, seed: seed + 29,
    }, { delay: 0.16, stopAfter: 0.9, maxLife: 1.25, speedMul: 1.35, tag: 'ball-lightning' });
    pool.add(lightningStrike, {
      x: tx, y: groundY, palette: pal, sparks: pal, light: 1.18, seed: seed + 31,
    }, {
      delay: 0.24,
      preStep: 0.46,
      speedMul: 1.35,
      maxLife: 1.9,
      onTrigger: () => onBeat && onBeat({ kind: 'lightning-strike', x: tx, y: ty, dmgMul: 0.78, shake: 6.2, stop: 0.048, shock: 1.2 }),
      tag: 'lightning-strike',
    });
    return;
  }

  if (grade === 4) {
    // SS: Storm Cloud looming above + Twin Sky Lightning Strikes + Thunderclap!
    pool.add(stormCloud, {
      x: tx, y: groundY, palette: pal, sparks: pal, light: 1.1, seed: seed + 37,
    }, { delay: 0.08, preStep: 0.4, stopAfter: 1.65, maxLife: 2.05, speedMul: 1.3, tag: 'storm-cloud' });
    for (const [dx, dy, dly, sOff] of [[-18, -4, 0.26, 41], [20, 6, 0.50, 43]]) {
      pool.add(lightningStrike, {
        x: tx + dx, y: groundY + dy, palette: pal, sparks: pal, light: 1.18, seed: seed + sOff,
      }, {
        delay: dly,
        preStep: 0.52,
        speedMul: 1.4,
        maxLife: 1.8,
        onTrigger: () => onBeat && onBeat({ kind: 'lightning-strike', x: tx + dx, y: ty + dy, dmgMul: 0.56, shake: 6.4, stop: 0.045, shock: 1.2 }),
        tag: 'lightning-strike',
      });
    }
    pool.add(thunderclap, {
      x: tx, y: groundY, reach: 86, palette: pal, sparks: pal, light: 1.15, seed: seed + 47,
    }, { delay: 0.62, preStep: 0.08, speedMul: 1.25, maxLife: 1.6, tag: 'thunderclap' });
    return;
  }

  // EX: Golden Thunder Judgment (천뢰심판)! Storm Cloud + 3 Golden Lightning Strikes + Thunderclap + Implosion!
  pool.add(stormCloud, {
    x: tx, y: groundY, palette: pal, sparks: pal, light: 1.18, seed: seed + 53,
  }, { delay: 0.04, preStep: 0.5, stopAfter: 1.95, maxLife: 2.35, speedMul: 1.35, tag: 'storm-cloud' });

  pool.add(implosionFx, {
    x: tx, y: ty - 6, palette: pal, light: 1.15, seed: seed + 59,
  }, { delay: 0.16, preStep: 0.36, speedMul: 1.65, maxLife: 0.85, tag: 'bolt-implosion' });

  for (const [dx, dy, dly, sOff] of [[-24, -4, 0.30, 61], [24, 4, 0.44, 67], [0, 0, 0.60, 71]]) {
    const isGrand = sOff === 71;
    pool.add(lightningStrike, {
      x: tx + dx, y: groundY + dy, palette: pal, sparks: pal, light: 1.24, seed: seed + sOff,
    }, {
      delay: dly,
      preStep: 0.54,
      speedMul: 1.38,
      maxLife: 2.0,
      onTrigger: () => onBeat && onBeat({
        kind: isGrand ? 'ex-bolt-climax' : 'lightning-strike',
        x: tx + dx, y: ty + dy,
        dmgMul: isGrand ? 0.90 : 0.42,
        shake: isGrand ? 8.6 : 6.0,
        stop: isGrand ? 0.070 : 0.036,
        grand: isGrand,
        shock: 1.6,
      }),
      tag: 'lightning-strike',
    });
  }
  pool.add(thunderclap, {
    x: tx, y: groundY, reach: 98, palette: pal, sparks: pal, light: 1.24, seed: seed + 73,
  }, { delay: 0.64, preStep: 0.08, speedMul: 1.2, maxLife: 1.75, tag: 'thunderclap' });
}

/**
 * Spawn real patch-gg/pixelfx choreography for `blackhole` (블랙홀, C ~ EX).
 */
export function spawnBlackholeSpellFx(pool, grade, heroPx, targetPx, seed = 31, onBeat = null) {
  const g = SPELL_META.blackhole.grades[clamp(grade, 0, 5) | 0];
  const pal = grade === 5 ? PAL_VOID_EX : grade === 4 ? PAL_VOID_SS : PAL_VOID_C;
  const tx = targetPx.x, ty = targetPx.y, groundY = ty + 6;
  const hx = heroPx.x, hy = heroPx.y + 4;

  // Cast orb charge at hero staff
  pool.add(spellCharge, {
    x: hx, y: hy, palette: pal, light: 0.95, seed: seed + 1,
  }, { preStep: 0.2, stopAfter: 0.28, maxLife: 0.62, speedMul: 1.4, tag: 'void-cast' });

  // B ~ EX: Hex sigil ground seal under target
  if (grade >= 1) {
    pool.add(hexSigil, {
      x: tx, y: groundY, palette: pal, light: grade === 5 ? 1.18 : 0.96, seed: seed + 3,
    }, { preStep: 0.35, stopAfter: grade >= 4 ? 2.1 : 1.3, maxLife: grade >= 4 ? 2.5 : 1.7, speedMul: 1.35, tag: 'hex-sigil' });
  }
  if (grade >= 4) {
    pool.add(runeCircle, {
      x: hx, y: hy, palette: pal, light: 0.88, seed: seed + 5,
    }, { preStep: 0.15, stopAfter: 0.85, maxLife: 1.15, speedMul: 1.4, tag: 'void-hero-seal' });
  }

  if (grade === 0) {
    // C: Void Orb hovering -> Implosion collapse!
    pool.add(voidOrb, {
      x: tx, y: ty + 44, palette: pal, light: 1.0, seed: seed + 7,
    }, {
      delay: 0.10,
      stopAfter: 0.56,
      maxLife: 0.88,
      speedMul: 1.35,
      onTrigger: () => onBeat && onBeat({ kind: 'void-pull', x: tx, y: ty, pull: 0.65, dmgMul: 0.35, shake: 2.2, stop: 0 }),
      tag: 'void-orb',
    });
    pool.add(implosionFx, {
      x: tx, y: ty - 14, palette: pal, light: 1.08, seed: seed + 11,
    }, {
      delay: 0.42,
      preStep: 0.38,
      speedMul: 1.55,
      maxLife: 0.95,
      onTrigger: () => onBeat && onBeat({ kind: 'void-burst', x: tx, y: ty, dmgMul: 0.75, shake: g.shake, stop: g.stop }),
      tag: 'void-implosion',
    });
    return;
  }

  if (grade === 1) {
    // B: Hex Sigil + Black Hole spinning accretion disk -> Crit-hit implosion!
    pool.add(blackHole, {
      x: tx, y: ty + 52, palette: pal, light: 1.05, seed: seed + 13,
    }, {
      delay: 0.12,
      stopAfter: 0.82,
      maxLife: 1.15,
      speedMul: 1.35,
      onTrigger: () => onBeat && onBeat({ kind: 'void-pull', x: tx, y: ty, pull: 0.85, dmgMul: 0.35, shake: 2.8, stop: 0 }),
      tag: 'black-hole',
    });
    pool.add(critHit, {
      x: tx, y: groundY, height: 18, palette: pal, light: 1.1, seed: seed + 17,
    }, {
      delay: 0.72,
      speedMul: 1.2,
      maxLife: 0.72,
      onTrigger: () => onBeat && onBeat({ kind: 'void-burst', x: tx, y: ty, dmgMul: 0.85, shake: g.shake, stop: g.stop }),
      tag: 'void-crit',
    });
    return;
  }

  // A / S / SS / EX: Black Hole Gravity Pull -> Dark Explosion (+ Tendrils / Eclipse / Void Big-Explosion!)
  const pullDur = grade >= 4 ? 0.92 : 0.76;
  pool.add(blackHole, {
    x: tx, y: ty + 52, palette: pal, light: 1.10 + grade * 0.04, seed: seed + 19,
  }, {
    delay: 0.10,
    stopAfter: pullDur,
    maxLife: pullDur + 0.34,
    speedMul: 1.4,
    onTrigger: () => onBeat && onBeat({ kind: 'void-pull', x: tx, y: ty, pull: 0.95 + grade * 0.12, dmgMul: 0.34, shake: 3.4, stop: 0 }),
    tag: 'black-hole',
  });

  if (grade === 3) {
    // S: Shadow tendrils gripping monsters inside the black hole!
    pool.add(shadowTendrils, {
      x: tx, y: groundY, palette: pal, light: 1.08, seed: seed + 23,
    }, { delay: 0.22, preStep: 0.18, speedMul: 1.3, maxLife: 1.8, tag: 'shadow-tendrils' });
  }

  if (grade >= 4) {
    // SS / EX: Shadow Eclipse descending right behind the accretion disk!
    pool.add(eclipseFx, {
      x: tx, y: ty - 18, palette: pal, light: 1.18, seed: seed + 29,
    }, { delay: 0.16, stopAfter: grade === 5 ? 1.45 : 1.05, maxLife: grade === 5 ? 1.85 : 1.4, speedMul: 1.35, tag: 'eclipse' });
  }

  // Climax Dark Explosion right as the black hole collapses!
  const burstDelay = 0.10 + pullDur - 0.14;
  pool.add(darkExplosion, {
    x: tx, y: ty + 36, palette: pal, light: 1.18 + grade * 0.03, seed: seed + 37,
  }, {
    delay: burstDelay,
    preStep: 0.34,
    speedMul: 1.35,
    maxLife: 2.35,
    onTrigger: () => onBeat && onBeat({
      kind: grade === 5 ? 'ex-void-climax' : 'dark-explosion',
      x: tx, y: ty,
      dmgMul: grade === 5 ? 0.95 : 0.76,
      shake: g.shake,
      stop: g.stop,
      grand: grade === 5,
    }),
    tag: 'dark-explosion',
  });

  if (grade === 4) {
    pool.add(implosionFx, {
      x: tx, y: ty - 16, palette: pal, light: 1.15, seed: seed + 43,
    }, { delay: burstDelay + 0.16, preStep: 0.34, speedMul: 1.5, maxLife: 0.95, tag: 'void-implosion' });
  }

  if (grade === 5) {
    // EX Final Abyssal Collapse: Void-recolored Big Explosion + Void Fire Ring!
    pool.add(bigExplosion, {
      x: tx, y: groundY, palette: pal, light: 1.22, seed: seed + 51,
    }, { delay: burstDelay + 0.10, speedMul: 1.5, maxLife: 2.8, tag: 'void-big-explosion' });
    pool.add(fireRing, {
      x: tx, y: groundY, reach: 82, palette: pal, light: 1.12, seed: seed + 59,
    }, { delay: burstDelay + 0.14, preStep: 0.28, speedMul: 1.4, maxLife: 2.1, tag: 'void-ring' });
  }
}

export function spawnSpellBanner(ctx, spellId, x, y, age, life, unit = 1) {
  if (age < 0 || age >= life) return;
  const meta = SPELL_META[spellId] || SPELL_META.fireball;
  const t = age / life;
  const a = t < 0.14 ? t / 0.14 : t > 0.72 ? (1 - t) / 0.28 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(unit, unit);
  ctx.globalAlpha = clamp(a);
  const g = ctx.createLinearGradient(-126, 0, 126, 0);
  g.addColorStop(0, 'rgba(14, 10, 26, 0)');
  g.addColorStop(0.18, 'rgba(16, 12, 30, 0.88)');
  g.addColorStop(0.82, 'rgba(16, 12, 30, 0.88)');
  g.addColorStop(1, 'rgba(14, 10, 26, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(-126, -13, 252, 26);
  ctx.strokeStyle = meta.bannerBorder;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-102, -12.5); ctx.lineTo(102, -12.5);
  ctx.moveTo(-102, 12.5); ctx.lineTo(102, 12.5);
  ctx.stroke();
  ctx.font = '900 12px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = meta.bannerColor;
  ctx.fillText(meta.exBanner, 0, 0.5);
  ctx.restore();
}

export { spawnFireCast, createFireProj, spawnFireImpact, FIRE_PALETTES };
