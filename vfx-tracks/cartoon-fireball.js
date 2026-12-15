/**
 * Track A: Custom Cartoon Cel-Shaded Physics Fireball VFX (C ~ EX)
 * Built specifically to match daemaebeopsa-lite's bold-outlined cute chibi fantasy art style.
 *
 * Design principles extracted from patch-gg/pixelfx (MIT) + Brawl Stars / Legend of Mushroom 2D VFX anatomy:
 * 1) Real 120Hz physics particles: billowing fire lobes cool through cel temperature bands into pillowy smoke clouds.
 * 2) 2-Pass Unified Ink Silhouette: overlapping fire/smoke lobes draw a shared bold dark-ink contour first,
 *    then flat cel-shaded midtone -> highlight -> white-hot core bands (zero internal seams, zero pixel stair-stepping).
 * 3) Separate subtle additive light glow + 60ms pure-white cartoon hero flash + 3D perspective floor runes & shockwaves.
 */

const TAU = Math.PI * 2;
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const outCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
const outQuart = (t) => 1 - Math.pow(1 - clamp(t), 4);

function makeRng(seed = 41) {
  let s = (seed >>> 0) || 1;
  const next = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  return {
    next,
    range: (a, b) => a + next() * (b - a),
    chance: (p) => next() < p,
  };
}

export const CARTOON_PALETTES = [
  // C: Classic warm chibi fire
  { ink: '#2b0d09', rim: '#b82414', mid: '#f2561d', hi: '#ffc63a', core: '#fff8cc', glow: 'rgba(255,156,52,', smokeInk: '#2b2430', smokeDark: '#5b5263', smokeMid: '#8a8296', smokeHi: '#c4bfd0' },
  // B: Blazing supersonic gold-orange spear
  { ink: '#2c1008', rim: '#c4320e', mid: '#ff6e1a', hi: '#ffdb4d', core: '#ffffff', glow: 'rgba(255,186,62,', smokeInk: '#2e242c', smokeDark: '#635664', smokeMid: '#968999', smokeHi: '#cfc5d4' },
  // A: Deep crimson-gold lotus fire
  { ink: '#26080a', rim: '#9e1414', mid: '#e63414', hi: '#ffae30', core: '#fff5b8', glow: 'rgba(255,112,48,', smokeInk: '#2a1f2b', smokeDark: '#59485c', smokeMid: '#86748c', smokeHi: '#bfb2c7' },
  // S: Incandescent solar gold-white
  { ink: '#331206', rim: '#cf4210', mid: '#ff8a1e', hi: '#ffe564', core: '#ffffff', glow: 'rgba(255,212,96,', smokeInk: '#30272e', smokeDark: '#6a5d66', smokeMid: '#9e929c', smokeHi: '#d6cdd6' },
  // SS: Imperial crimson & molten gold
  { ink: '#240606', rim: '#9a100c', mid: '#eb3610', hi: '#ffbe38', core: '#fff7c4', glow: 'rgba(255,126,42,', smokeInk: '#261d26', smokeDark: '#524454', smokeMid: '#7e6e82', smokeHi: '#b8aac0' },
  // EX: Mythic supernova solar gold
  { ink: '#2c0a04', rim: '#c22a08', mid: '#ff6e14', hi: '#ffe252', core: '#ffffff', glow: 'rgba(255,204,84,', smokeInk: '#292029', smokeDark: '#5c4d5c', smokeMid: '#8c7e8f', smokeHi: '#cbc0cf' },
];

export const CARTOON_GRADES = [
  {
    grade: 0, code: 'C', rank: '초급', spellName: '불꽃탄', color: '#8fd16a', mult: 1.00,
    orbR: 13, speed: 1.0, satCount: 0, satR: 0, sunCore: false,
    arc: 10, windup: 0.14, flight: 0.34, stop: 0.030, shake: 3.0, hitRadius: 82, cycleSec: 2.05,
    dmgCol: '#ffe878', badge: 'C 초급: 불꽃탄 (×1.00)',
    desc: '<strong>C 초급 [×1.00] 불꽃탄</strong> (우리화풍 셀셰이딩): 잉크 외곽선 불꽃 구슬 + 불→연기 냉각 꼬리 → 60ms 순백 별섬광과 뭉게 셀 폭발.',
  },
  {
    grade: 1, code: 'B', rank: '중급', spellName: '화염 유성창', color: '#4fb4ff', mult: 1.35,
    orbR: 16, speed: 1.35, satCount: 0, satR: 0, sunCore: false,
    arc: 4, windup: 0.12, flight: 0.28, stop: 0.036, shake: 3.8, hitRadius: 94.3, cycleSec: 2.15,
    dmgCol: '#ffdf64', badge: 'B 중급: 화염 유성창 (×1.35)',
    desc: '<strong>B 중급 [×1.35] 화염 유성창</strong> (우리화풍 셀셰이딩): 유선형 불꽃창과 마하 쐐기 → 전방 관통 일섬과 초승달 충격파, 넓은 카툰 폭발.',
  },
  {
    grade: 2, code: 'A', rank: '상급', spellName: '쌍선 홍염구', color: '#c98bff', mult: 1.85,
    orbR: 16.5, speed: 1.15, satCount: 2, satR: 6.5, sunCore: false,
    arc: 12, windup: 0.15, flight: 0.35, stop: 0.044, shake: 4.6, hitRadius: 108, cycleSec: 2.65,
    dmgCol: '#ffd068', badge: 'A 상급: 쌍선 홍염구 (×1.85)',
    desc: '<strong>A 상급 [×1.85] 쌍선 홍염구</strong> (우리화풍 셀셰이딩): 입체 룬진 + 공전 화염 위성 2기 → 수축 링 뒤 적홍 8엽 화염 고리 2차 폭발.',
  },
  {
    grade: 3, code: 'S', rank: '특급', spellName: '태양 성염구', color: '#ffad42', mult: 2.55,
    orbR: 18.5, speed: 1.18, satCount: 2, satR: 7.5, sunCore: true,
    arc: 13, windup: 0.17, flight: 0.36, stop: 0.052, shake: 5.6, hitRadius: 118, cycleSec: 2.95,
    dmgCol: '#ffe278', badge: 'S 특급: 태양 성염구 (×2.55)',
    desc: '<strong>S 특급 [×2.55] 태양 성염구</strong> (우리화풍 셀셰이딩): 백열 태양 광륜 + 위성 2기 → 지면 용암 균열에서 솟는 잉크 셀 불기둥.',
  },
  {
    grade: 4, code: 'SS', rank: '초월', spellName: '초월 화염성구', color: '#ff5c7a', mult: 3.60,
    orbR: 19.5, speed: 1.22, satCount: 3, satR: 8.0, sunCore: false,
    arc: 12, windup: 0.19, flight: 0.35, stop: 0.060, shake: 6.5, hitRadius: 126, cycleSec: 3.45,
    dmgCol: '#ffdf6e', badge: 'SS 초월: 초월 화염성구 (×3.60)',
    desc: '<strong>SS 초월 [×3.60] 초월 화염성구</strong> (우리화풍 셀셰이딩): 발밑 룬진 + 위성 3기 → 상공에서 떨어지는 카툰 암석 메테오 2기와 용암 크레이터.',
  },
  {
    grade: 5, code: 'EX', rank: '신화', spellName: '금주: 태양멸각', color: '#ffe97a', mult: 5.20,
    orbR: 21, speed: 1.28, satCount: 4, satR: 8.5, sunCore: true,
    arc: 13, windup: 0.22, flight: 0.36, stop: 0.072, shake: 8.2, hitRadius: 146, cycleSec: 3.95,
    dmgCol: '#fff082', badge: 'EX 신화: 태양멸각 (×5.20)',
    desc: '<strong>EX 신화 [×5.20] 금주: 태양멸각</strong> (우리화풍 셀셰이딩): 황금 마법진 + 태양 위성 4기 → 수축 → 초대형 메테오 → 버섯 화구와 화염 링 대폭발.',
  },
];

function drawStar4(ctx, x, y, r, rot = 0) {
  if (r <= 0.4) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    const rad = i % 2 === 0 ? r : r * 0.22;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawInkedBlob(ctx, x, y, r, rot, lobes, wobble) {
  ctx.beginPath();
  const steps = Math.max(12, lobes * 4);
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * TAU;
    const rad = r * (1 + Math.sin(a * lobes + rot) * wobble + Math.cos(a * (lobes - 1) - rot * 1.3) * wobble * 0.45);
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/**
 * Full 120Hz physics cartoon VFX world shared by vfx-test.html and src/fireball-vfx.ts.
 * Coordinates are in host logical units (e.g. 540x360 in lab, or world units in live game scaled by `unit`).
 */
export function createCartoonVfxEngine(unit = 1) {
  const puffs = [];      // Fire lobes that cool and transition into cel-shaded smoke clouds!
  const sparks = [];     // Velocity streaks, gravity-arcing embers, bouncing ground sparks
  const debris = [];     // Inked cartoon lava rock chunks bouncing off ground
  const rings = [];      // 3D perspective floor runes, expanding shockwaves, inward implosions
  const flashes = [];    // 60ms pure-white cartoon starburst hero frames & slashes
  const pillars = [];    // S-grade inked cel-shaded flame pillars
  const meteors = [];    // SS/EX plunging inked cartoon burning boulders
  const craters = [];    // Cooling inked volcanic scorch & lava crack craters
  const blazes = [];     // Lingering little ground flames around impact craters
  const scheduled = [];  // Delayed beat callbacks
  const casts = [];      // Staff-tip swirling cel charge rings
  let clock = 0;

  function clear() {
    puffs.length = 0;
    sparks.length = 0;
    debris.length = 0;
    rings.length = 0;
    flashes.length = 0;
    pillars.length = 0;
    meteors.length = 0;
    craters.length = 0;
    blazes.length = 0;
    scheduled.length = 0;
    casts.length = 0;
    clock = 0;
  }

  function spawnFirePuff(x, y, vx, vy, r, life, grade, smokes = true, rng = makeRng(1)) {
    puffs.push({
      kind: 'fire',
      x, y, vx, vy,
      r0: r, r,
      age: 0, life,
      grade,
      smokes,
      rot: rng.range(0, TAU),
      vrot: rng.range(-3.2, 3.2),
      lobes: rng.chance(0.5) ? 5 : 6,
      wobble: rng.range(0.08, 0.16),
      drag: rng.range(3.2, 5.2),
      buoy: rng.range(48, 92) * unit,
      groundY: y + 18 * unit,
    });
    if (puffs.length > 260) puffs.shift();
  }

  function spawnSmokePuff(x, y, vx, vy, r, life, grade, rng = makeRng(1)) {
    puffs.push({
      kind: 'smoke',
      x, y, vx, vy,
      r0: r, r,
      age: 0, life,
      grade,
      smokes: false,
      rot: rng.range(0, TAU),
      vrot: rng.range(-1.4, 1.4),
      lobes: 5,
      wobble: rng.range(0.06, 0.12),
      drag: rng.range(2.0, 3.4),
      buoy: rng.range(32, 62) * unit,
      groundY: y + 24 * unit,
    });
    if (puffs.length > 260) puffs.shift();
  }

  function spawnSpark(x, y, vx, vy, life, size, grade, kind = 'streak', groundY = y + 32 * unit) {
    sparks.push({ x, y, vx, vy, age: 0, life, size, grade, kind, groundY, rot: Math.atan2(vy, vx) });
    if (sparks.length > 220) sparks.shift();
  }

  function spawnCast(grade, heroPos, staffPos, targetPos, seed = 41) {
    const g = CARTOON_GRADES[clamp(grade, 0, 5) | 0];
    const rng = makeRng(seed);
    casts.push({
      grade,
      x: staffPos.x,
      y: staffPos.y,
      angle: Math.atan2(targetPos.y - staffPos.y, targetPos.x - staffPos.x),
      age: 0,
      life: g.windup + 0.30,
      seed,
    });
    // Inward energy sparks pulling into staff tip
    for (let i = 0; i < 8 + grade * 2; i++) {
      const a = rng.range(0, TAU);
      const d = rng.range(26, 48 + grade * 5) * unit;
      spawnSpark(
        staffPos.x + Math.cos(a) * d,
        staffPos.y + Math.sin(a) * d,
        -Math.cos(a) * d * 3.8,
        -Math.sin(a) * d * 3.8,
        0.22,
        (2.4 + grade * 0.25) * unit,
        grade,
        i % 2 === 0 ? 'star' : 'streak',
        staffPos.y + 80 * unit,
      );
    }

    // A / S / EX: Crisp inked 3D floor rune circle under target
    if (grade === 2 || grade === 3 || grade === 5) {
      rings.push({
        kind: 'rune',
        grade,
        x: targetPos.x,
        y: targetPos.y + 8 * unit,
        rx: (grade === 5 ? 74 : 54) * unit,
        ry: (grade === 5 ? 29 : 21) * unit,
        age: 0,
        life: grade === 5 ? 2.6 : 1.05,
        rot: 0,
        seed,
      });
    }
    // SS / EX: Inked caster rune ring under hero feet (clean, never blocks hero's face!)
    if (grade >= 4) {
      rings.push({
        kind: 'rune',
        grade,
        x: heroPos.x,
        y: heroPos.y + 8 * unit,
        rx: (grade === 5 ? 46 : 38) * unit,
        ry: (grade === 5 ? 18 : 15) * unit,
        age: 0,
        life: grade === 5 ? 1.25 : 0.95,
        rot: 0,
        seed: seed + 17,
      });
    }
  }

  function spawnExplosionCore(x, y, grade, scaleMul, seed, opts = {}) {
    const { isGrand = false, isMeteor = false, angle = 0 } = opts;
    const rng = makeRng(seed);
    const groundY = y + 10 * unit;

    // 1) 60ms pure-white cartoon hero flash + stylized slash
    flashes.push({
      x, y: y - 4 * unit,
      r: (38 + grade * 7) * scaleMul * unit,
      grade,
      angle,
      kind: grade === 1 && !isMeteor ? 'pierce' : (isGrand || grade >= 3 ? 'supernova' : 'starburst'),
      age: 0,
      life: isGrand ? 0.22 : 0.16,
      seed,
    });

    // 2) Perspective ground shockwave ring
    rings.push({
      kind: 'shock',
      grade,
      x, y: groundY,
      rx: (52 + grade * 12) * scaleMul * unit,
      ry: (20 + grade * 5) * scaleMul * unit,
      age: 0,
      life: isGrand ? 0.56 : 0.42,
      rot: 0,
      seed,
    });

    // 3) Billowing cel-shaded fire lobes that physically expand, slow down, and cool into cartoon smoke!
    const fireCount = Math.round((isGrand ? 34 : isMeteor ? 22 : 14 + grade * 3) * Math.min(1.4, scaleMul));
    for (let i = 0; i < fireCount; i++) {
      const a = rng.range(-Math.PI, 0.25);
      const spd = rng.range(48, (isGrand ? 220 : 155) * scaleMul) * unit;
      const vx = Math.cos(a) * spd + (grade === 1 ? Math.cos(angle) * 55 * unit : 0);
      const vy = Math.sin(a) * spd * 0.78 - rng.range(24, 65) * unit;
      const r = rng.range(10, (isGrand ? 26 : 19) * scaleMul) * unit;
      spawnFirePuff(
        x + rng.range(-10, 10) * unit,
        y + rng.range(-8, 6) * unit,
        vx, vy, r,
        rng.range(0.32, isGrand ? 0.78 : 0.56),
        grade,
        rng.chance(0.68),
        rng,
      );
    }

    // Grand EX mushroom stem + cap rising column!
    if (isGrand) {
      for (let i = 0; i < 16; i++) {
        spawnFirePuff(
          x + rng.range(-14, 14) * unit,
          y - rng.range(4, 24) * unit,
          rng.range(-26, 26) * unit,
          -rng.range(145, 255) * unit,
          rng.range(16, 28) * unit,
          rng.range(0.52, 0.92),
          grade,
          true,
          rng,
        );
      }
      // Dome shockwave sphere!
      rings.push({
        kind: 'dome',
        grade,
        x, y: groundY,
        rx: 122 * unit,
        ry: 108 * unit,
        age: 0,
        life: 0.44,
        rot: 0,
        seed: seed + 5,
      });
    }

    // 4) Low ground-hugging smoke cushion rolling outward (Brawl Stars / pixelfx recipe)
    const smokeC = isGrand ? 16 : 8 + grade;
    for (let i = 0; i < smokeC; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      spawnSmokePuff(
        x + side * rng.range(6, 22) * unit,
        groundY - rng.range(2, 10) * unit,
        side * rng.range(45, (isGrand ? 175 : 115) * scaleMul) * unit,
        -rng.range(10, 42) * unit,
        rng.range(11, 20 * scaleMul) * unit,
        rng.range(0.65, 1.25),
        grade,
        rng,
      );
    }

    // 5) Gravity-arcing sparks & inked 4-point star glints
    const spCount = isGrand ? 36 : 16 + grade * 4;
    for (let i = 0; i < spCount; i++) {
      const a = rng.range(-Math.PI, 0.2);
      const spd = rng.range(80, (isGrand ? 280 : 190) * scaleMul) * unit;
      spawnSpark(
        x + rng.range(-8, 8) * unit,
        y - rng.range(0, 12) * unit,
        Math.cos(a) * spd,
        Math.sin(a) * spd - rng.range(25, 70) * unit,
        rng.range(0.28, 0.65),
        rng.range(2.6, isGrand ? 6.2 : 4.6) * unit,
        grade,
        rng.chance(0.45) ? 'star' : 'streak',
        groundY,
      );
    }

    // 6) Scorched inked volcanic crater & bouncing cartoon rock chunks on S/SS/EX/Meteor
    if (isMeteor || isGrand || grade >= 3) {
      craters.push({
        x, y: groundY,
        rx: (isGrand ? 76 : isMeteor ? 56 : 52) * unit,
        ry: (isGrand ? 27 : 20) * unit,
        grade,
        age: 0,
        life: isGrand ? 2.6 : 2.0,
        seed,
      });
      const rCount = isGrand ? 14 : isMeteor ? 9 : 5;
      for (let i = 0; i < rCount; i++) {
        const a = rng.range(-Math.PI * 0.92, -Math.PI * 0.08);
        const spd = rng.range(70, (isGrand ? 210 : 160)) * unit;
        debris.push({
          x: x + rng.range(-12, 12) * unit,
          y: groundY - 4 * unit,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 35 * unit,
          r: rng.range(3.2, isGrand ? 6.5 : 5.2) * unit,
          rot: rng.range(0, TAU),
          vrot: rng.range(-10, 10),
          groundY: groundY + rng.range(-4, 6) * unit,
          age: 0,
          life: rng.range(0.9, 1.6),
          grade,
        });
      }
      // Little lingering ground flames around the rim
      const bCount = isGrand ? 10 : isMeteor ? 6 : 4;
      for (let i = 0; i < bCount; i++) {
        const ba = rng.range(0, TAU);
        const dist = rng.range(0.35, 0.92);
        blazes.push({
          x: x + Math.cos(ba) * (isGrand ? 64 : 46) * dist * unit,
          y: groundY + Math.sin(ba) * (isGrand ? 22 : 16) * dist * unit,
          h: rng.range(10, 18) * unit,
          age: 0,
          life: rng.range(0.9, 1.75),
          grade,
          phase: rng.range(0, TAU),
        });
      }
    }
  }

  function spawnImpact(grade, tx, ty, angle, seed = 41, onBeat = null) {
    const rng = makeRng(seed + 101);
    const groundY = ty + 10 * unit;

    if (grade === 0) {
      spawnExplosionCore(tx, ty, 0, 0.84, seed, { angle });
      return;
    }

    if (grade === 1) {
      // B: Forward piercing slash + wide cartoon crescent + expanded explosion
      spawnExplosionCore(tx + Math.cos(angle) * 10 * unit, ty, 1, 1.05, seed, { angle });
      rings.push({
        kind: 'crescent',
        grade: 1,
        x: tx, y: ty - 4 * unit,
        rx: 68 * unit, ry: 54 * unit,
        age: 0, life: 0.34,
        rot: angle,
        seed,
      });
      return;
    }

    if (grade === 2) {
      // A: Beat 1 fiery cartoon implosion suction -> Beat 2 8-lobe Inked Cel Fire Ring!
      rings.push({
        kind: 'implosion',
        grade: 2,
        x: tx, y: ty - 4 * unit,
        rx: 68 * unit, ry: 68 * unit,
        age: 0, life: 0.24,
        rot: 0, seed,
      });
      flashes.push({ x: tx, y: ty - 4 * unit, r: 42 * unit, grade: 2, angle, kind: 'starburst', age: 0, life: 0.14, seed });
      scheduled.push({
        delay: 0.18,
        run() {
          if (onBeat) onBeat({ kind: 'fire-ring', x: tx, y: ty, dmgMul: 0.68, shake: 4.8, stop: 0.036 });
          rings.push({ kind: 'shock', grade: 2, x: tx, y: groundY, rx: 94 * unit, ry: 38 * unit, age: 0, life: 0.52, rot: 0, seed: seed + 9 });
          flashes.push({ x: tx, y: ty - 4 * unit, r: 54 * unit, grade: 2, angle: 0, kind: 'supernova', age: 0, life: 0.16, seed: seed + 12 });
          // 12-site blazing cartoon Fire Ring blooming around the entire monster pack!
          const sites = 14;
          for (let k = 0; k < sites; k++) {
            const a = (k / sites) * TAU;
            const rx = 68 * unit, ry = 27 * unit;
            const fx = tx + Math.cos(a) * rx, fy = groundY + Math.sin(a) * ry;
            spawnFirePuff(fx, fy - 4 * unit, Math.cos(a) * 42 * unit, -rng.range(48, 92) * unit, rng.range(13, 19) * unit, rng.range(0.42, 0.68), 2, true, rng);
            blazes.push({ x: fx, y: fy, h: rng.range(16, 26) * unit, age: 0, life: rng.range(0.85, 1.35), grade: 2, phase: k * 0.7 });
          }
          for (let i = 0; i < 18; i++) {
            const a = rng.range(0, TAU);
            spawnSpark(tx + Math.cos(a) * 32 * unit, groundY + Math.sin(a) * 12 * unit, Math.cos(a) * 145 * unit, -rng.range(40, 120) * unit, 0.48, 4.2 * unit, 2, 'star', groundY);
          }
        },
      });
      return;
    }

    if (grade === 3) {
      // S: Beat 1 solar blast -> Beat 2 Towering Inked Cel Flame Pillar from cracked lava ground!
      spawnExplosionCore(tx, ty, 3, 0.92, seed, { angle });
      scheduled.push({
        delay: 0.14,
        run() {
          if (onBeat) onBeat({ kind: 'flame-pillar', x: tx, y: ty, dmgMul: 0.74, shake: 5.8, stop: 0.044 });
          pillars.push({
            x: tx, y: groundY,
            w: 44 * unit, h: 175 * unit,
            grade: 3,
            age: 0, life: 0.88,
            seed: seed + 23,
          });
          rings.push({ kind: 'shock', grade: 3, x: tx, y: groundY, rx: 102 * unit, ry: 40 * unit, age: 0, life: 0.50, rot: 0, seed: seed + 25 });
          for (let i = 0; i < 16; i++) {
            spawnFirePuff(
              tx + rng.range(-18, 18) * unit,
              groundY - rng.range(10, 130) * unit,
              rng.range(-38, 38) * unit,
              -rng.range(90, 185) * unit,
              rng.range(12, 20) * unit,
              rng.range(0.35, 0.65),
              3, true, rng,
            );
          }
        },
      });
      return;
    }

    if (grade === 4) {
      // SS: Beat 1 crisp impact -> Beat 2 TWO Huge Inked Cartoon Sky Meteors!
      spawnExplosionCore(tx, ty, 4, 0.82, seed, { angle });
      const specs = [
        { dx: -26 * unit, dy: -8 * unit, delay: 0.06, r: 22 * unit, s: seed + 31 },
        { dx: 28 * unit,  dy: 10 * unit, delay: 0.28, r: 24 * unit, s: seed + 47 },
      ];
      for (const sp of specs) {
        scheduled.push({
          delay: sp.delay,
          run() {
            const mx = tx + sp.dx, my = ty + sp.dy;
            const sx = mx - 135 * unit, sy = my - 215 * unit;
            meteors.push({
              sx, sy, tx: mx, ty: my, x: sx, y: sy,
              r: sp.r, grade: 4, grand: false,
              age: 0, dur: 0.34, seed: sp.s, emitAcc: 0,
              onHit() {
                if (onBeat) onBeat({ kind: 'meteor-hit', x: mx, y: my, dmgMul: 0.58, shake: 6.4, stop: 0.045 });
                spawnExplosionCore(mx, my, 4, 1.12, sp.s, { isMeteor: true, angle: Math.atan2(my - sy, mx - sx) });
              },
            });
          },
        });
      }
      return;
    }

    // EX: Beat 1 Golden Implosion -> Beat 2 COLOSSAL Grand Cartoon Meteor -> Beat 3 Mushroom Fireball + Fire Ring Climax!
    rings.push({ kind: 'implosion', grade: 5, x: tx, y: ty - 4 * unit, rx: 86 * unit, ry: 86 * unit, age: 0, life: 0.28, rot: 0, seed });
    flashes.push({ x: tx, y: ty - 4 * unit, r: 52 * unit, grade: 5, angle, kind: 'supernova', age: 0, life: 0.14, seed });

    scheduled.push({
      delay: 0.12,
      run() {
        const sx = tx - 165 * unit, sy = ty - 245 * unit;
        meteors.push({
          sx, sy, tx, ty, x: sx, y: sy,
          r: 32 * unit, grade: 5, grand: true,
          age: 0, dur: 0.38, seed: seed + 61, emitAcc: 0,
          onHit() {
            if (onBeat) onBeat({ kind: 'ex-climax', x: tx, y: ty, dmgMul: 0.95, shake: 8.8, stop: 0.068, grand: true });
            spawnExplosionCore(tx, ty, 5, 1.38, seed + 73, { isGrand: true, isMeteor: true, angle: Math.atan2(ty - sy, tx - sx) });
            // Outer Mythic Fire Ring blooming wide around the crater!
            const sites = 18;
            for (let k = 0; k < sites; k++) {
              const a = (k / sites) * TAU;
              const fx = tx + Math.cos(a) * 92 * unit, fy = groundY + Math.sin(a) * 36 * unit;
              spawnFirePuff(fx, fy - 6 * unit, Math.cos(a) * 58 * unit, -rng.range(60, 115) * unit, rng.range(14, 22) * unit, rng.range(0.48, 0.78), 5, true, rng);
              blazes.push({ x: fx, y: fy, h: rng.range(18, 30) * unit, age: 0, life: rng.range(1.0, 1.65), grade: 5, phase: k * 0.55 });
            }
          },
        });
      },
    });
  }

  function emitFlightTrail(x, y, angle, grade, sizeMul, seed, dt) {
    const g = CARTOON_GRADES[clamp(grade, 0, 5) | 0];
    const rng = makeRng(Math.floor(seed * 97 + clock * 180));
    const rate = (34 + grade * 6) * dt;
    const count = Math.floor(rate) + (rng.chance(rate % 1) ? 1 : 0);
    const backX = -Math.cos(angle), backY = -Math.sin(angle);
    const perpX = -backY, perpY = backX;
    for (let i = 0; i < count; i++) {
      const lat = rng.range(-0.55, 0.55) * g.orbR * sizeMul * unit;
      const px = x + backX * (g.orbR * 0.55 * sizeMul * unit) + perpX * lat;
      const py = y + backY * (g.orbR * 0.55 * sizeMul * unit) + perpY * lat;
      spawnFirePuff(
        px, py,
        backX * rng.range(28, 76) * unit + perpX * rng.range(-18, 18) * unit,
        backY * rng.range(28, 76) * unit + perpY * rng.range(-18, 18) * unit - 10 * unit,
        rng.range(5.5, (9.5 + grade * 1.1) * sizeMul) * unit,
        rng.range(0.18, 0.34),
        grade,
        rng.chance(0.48),
        rng,
      );
      if (rng.chance(0.65)) {
        spawnSpark(
          px, py,
          backX * rng.range(45, 115) * unit + rng.range(-25, 25) * unit,
          backY * rng.range(45, 115) * unit + rng.range(-25, 25) * unit,
          rng.range(0.16, 0.34),
          rng.range(2.2, 4.2) * unit,
          grade,
          rng.chance(0.45) ? 'star' : 'streak',
          y + 60 * unit,
        );
      }
    }
  }

  function update(dt) {
    if (dt <= 0) return;
    const sub = Math.max(1, Math.ceil(dt * 120 - 1e-6));
    const h = dt / sub;
    for (let step = 0; step < sub; step++) {
      clock += h;

      for (let i = scheduled.length - 1; i >= 0; i--) {
        scheduled[i].delay -= h;
        if (scheduled[i].delay <= 0) {
          const item = scheduled.splice(i, 1)[0];
          item.run();
        }
      }

      for (let i = casts.length - 1; i >= 0; i--) {
        casts[i].age += h;
        if (casts[i].age >= casts[i].life) casts.splice(i, 1);
      }
      for (let i = flashes.length - 1; i >= 0; i--) {
        flashes[i].age += h;
        if (flashes[i].age >= flashes[i].life) flashes.splice(i, 1);
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        rings[i].age += h;
        rings[i].rot += h * (rings[i].kind === 'rune' ? 1.8 : 0);
        if (rings[i].age >= rings[i].life) rings.splice(i, 1);
      }
      for (let i = pillars.length - 1; i >= 0; i--) {
        pillars[i].age += h;
        if (pillars[i].age >= pillars[i].life) pillars.splice(i, 1);
      }
      for (let i = craters.length - 1; i >= 0; i--) {
        craters[i].age += h;
        if (craters[i].age >= craters[i].life) craters.splice(i, 1);
      }
      for (let i = blazes.length - 1; i >= 0; i--) {
        blazes[i].age += h;
        if (blazes[i].age >= blazes[i].life) blazes.splice(i, 1);
      }

      // Meteors plunging with billowing fused cel-shaded fire+smoke trails
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.age += h;
        const u = clamp(m.age / m.dur);
        const k = u * 0.65 + u * u * 0.35;
        const px = m.x, py = m.y;
        m.x = m.sx + (m.tx - m.sx) * k;
        m.y = m.sy + (m.ty - m.sy) * k;
        const ang = Math.atan2(m.y - py, m.x - px);
        m.emitAcc += h * (m.grand ? 64 : 48);
        while (m.emitAcc >= 1) {
          m.emitAcc -= 1;
          const rng = makeRng(Math.floor(m.seed * 31 + clock * 900 + m.emitAcc * 13));
          const perpX = -Math.sin(ang), perpY = Math.cos(ang);
          const lat = rng.range(-m.r * 0.55, m.r * 0.55);
          spawnFirePuff(
            m.x - Math.cos(ang) * m.r * 0.55 + perpX * lat,
            m.y - Math.sin(ang) * m.r * 0.55 + perpY * lat,
            -Math.cos(ang) * rng.range(16, 48) * unit + perpX * rng.range(-32, 32) * unit,
            -Math.sin(ang) * rng.range(16, 48) * unit - rng.range(18, 46) * unit,
            rng.range(m.r * 0.36, m.r * 0.72),
            rng.range(0.16, 0.30),
            m.grade,
            true,
            rng,
          );
          if (rng.chance(0.55)) {
            spawnSpark(
              m.x + rng.range(-m.r * 0.5, m.r * 0.5),
              m.y + rng.range(-m.r * 0.5, m.r * 0.5),
              -Math.cos(ang) * rng.range(50, 130) * unit + rng.range(-30, 30) * unit,
              -Math.sin(ang) * rng.range(50, 130) * unit + rng.range(-30, 30) * unit,
              rng.range(0.20, 0.42),
              rng.range(3.0, m.grand ? 5.6 : 4.2) * unit,
              m.grade,
              rng.chance(0.5) ? 'star' : 'streak',
              m.ty + 14 * unit,
            );
          }
        }
        if (u >= 1) {
          meteors.splice(i, 1);
          if (m.onHit) m.onHit();
        }
      }

      // Physics puffs (fire -> cooling into smoke!)
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.age += h;
        const u = p.age / p.life;
        if (u >= 1) {
          if (p.kind === 'fire' && p.smokes) {
            const rng = makeRng(Math.floor(p.x * 13 + p.y * 7 + clock * 100));
            spawnSmokePuff(p.x, p.y, p.vx * 0.55, p.vy * 0.55 - 16 * unit, p.r * 0.92, rng.range(0.45, 0.85), p.grade, rng);
          }
          puffs.splice(i, 1);
          continue;
        }
        const damp = Math.exp(-p.drag * h);
        p.vx *= damp;
        p.vy = p.vy * damp - p.buoy * h;
        p.x += p.vx * h;
        p.y += p.vy * h;
        p.rot += p.vrot * h;
        if (p.kind === 'fire') {
          p.r = p.r0 * (u < 0.25 ? 0.72 + (u / 0.25) * 0.48 : 1.20 * (1 - (u - 0.25) / 0.75 * 0.55));
        } else {
          p.r = p.r0 * (0.95 + u * 0.72);
        }
      }

      // Sparks with gravity & ground bounce
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.age += h;
        if (s.age >= s.life) { sparks.splice(i, 1); continue; }
        s.vx *= Math.exp(-2.2 * h);
        s.vy += 320 * unit * h;
        s.x += s.vx * h;
        s.y += s.vy * h;
        if (s.y > s.groundY && s.vy > 0) {
          s.y = s.groundY;
          s.vy = -s.vy * 0.42;
          s.vx *= 0.65;
        }
        s.rot = Math.atan2(s.vy, s.vx);
      }

      // Cartoon bouncing volcanic rubble
      for (let i = debris.length - 1; i >= 0; i--) {
        const d = debris[i];
        d.age += h;
        if (d.age >= d.life) { debris.splice(i, 1); continue; }
        d.vy += 520 * unit * h;
        d.x += d.vx * h;
        d.y += d.vy * h;
        d.rot += d.vrot * h;
        if (d.y > d.groundY && d.vy > 0) {
          d.y = d.groundY;
          d.vy = -d.vy * 0.36;
          d.vx *= 0.58;
          d.vrot *= 0.5;
        }
      }
    }
  }

  // ---- BACK LAYER (Drawn under hero & monsters: craters, 3D rune seals, ground shockwaves) ----
  function drawBack(ctx, isDark = false) {
    // 1) Inked volcanic craters with glowing molten cracks
    for (const c of craters) {
      const t = c.age / c.life;
      const a = t < 0.08 ? t / 0.08 : Math.pow(clamp(1 - (t - 0.08) / 0.92), 1.25);
      const pal = CARTOON_PALETTES[c.grade];
      const heat = Math.pow(clamp(1 - t * 1.15), 1.1);
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.globalAlpha = a * 0.92;
      // Dark inked scorch body
      ctx.fillStyle = pal.ink;
      ctx.beginPath(); ctx.ellipse(0, 0, c.rx, c.ry, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#471510';
      ctx.beginPath(); ctx.ellipse(0, 0, c.rx * 0.86, c.ry * 0.82, 0, 0, TAU); ctx.fill();
      // Jagged radial lava cracks
      if (heat > 0.05) {
        const rng = makeRng(c.seed + 7);
        const lines = 7;
        for (let k = 0; k < lines; k++) {
          const ang = (k / lines) * TAU + rng.range(-0.22, 0.22);
          const len = rng.range(0.55, 0.94);
          const mx = Math.cos(ang + 0.14) * c.rx * len * 0.52;
          const my = Math.sin(ang + 0.14) * c.ry * len * 0.52;
          const ex = Math.cos(ang) * c.rx * len;
          const ey = Math.sin(ang) * c.ry * len;
          ctx.strokeStyle = pal.mid;
          ctx.lineWidth = (3.4 * heat + 1.2) * unit;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(mx, my); ctx.lineTo(ex, ey); ctx.stroke();
          ctx.strokeStyle = heat > 0.45 ? pal.core : pal.hi;
          ctx.lineWidth = (1.6 * heat + 0.6) * unit;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(mx, my); ctx.lineTo(ex, ey); ctx.stroke();
        }
        ctx.fillStyle = heat > 0.4 ? pal.hi : pal.mid;
        ctx.beginPath(); ctx.ellipse(0, 0, c.rx * 0.30 * heat, c.ry * 0.30 * heat, 0, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }

    // 2) 3D Perspective Inked Floor Runes & Ground Shockwaves
    for (const r of rings) {
      if (r.kind !== 'rune' && r.kind !== 'shock') continue;
      const t = r.age / r.life;
      const pal = CARTOON_PALETTES[r.grade];
      ctx.save();
      ctx.translate(r.x, r.y);
      if (r.kind === 'rune') {
        const env = t < 0.12 ? outCubic(t / 0.12) : (t > 0.78 ? clamp((1 - t) / 0.22) : 1);
        const sc = 0.75 + 0.25 * Math.min(1, t / 0.16);
        ctx.globalAlpha = env * 0.94;
        ctx.scale(sc, sc * (r.ry / Math.max(1, r.rx)));
        ctx.rotate(r.rot);
        // Dark ink base ring for crisp cartoon contrast on sunny grass!
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 6.2 * unit;
        ctx.beginPath(); ctx.arc(0, 0, r.rx, 0, TAU); ctx.stroke();
        ctx.strokeStyle = pal.hi; ctx.lineWidth = 3.0 * unit;
        ctx.beginPath(); ctx.arc(0, 0, r.rx, 0, TAU); ctx.stroke();
        ctx.strokeStyle = pal.core; ctx.lineWidth = 1.4 * unit;
        ctx.beginPath(); ctx.arc(0, 0, r.rx * 0.76, 0, TAU); ctx.stroke();
        // Geometric star polygon inside rune circle
        const pts = r.grade === 5 ? 6 : 4;
        ctx.strokeStyle = pal.hi; ctx.lineWidth = 2.0 * unit;
        for (let s = 0; s < 2; s++) {
          ctx.beginPath();
          for (let k = 0; k < pts; k++) {
            const a = (k / pts) * TAU + s * (Math.PI / pts);
            const px = Math.cos(a) * r.rx * 0.94, py = Math.sin(a) * r.rx * 0.94;
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath(); ctx.stroke();
        }
      } else {
        const e = outQuart(t);
        const a = Math.pow(1 - t, 1.15);
        ctx.globalAlpha = a * 0.94;
        ctx.scale(1, r.ry / Math.max(1, r.rx));
        const rad = Math.max(4, r.rx * (0.22 + 0.78 * e));
        ctx.strokeStyle = pal.ink; ctx.lineWidth = Math.max(1.5, 7.5 * (1 - t * 0.6)) * unit;
        ctx.beginPath(); ctx.arc(0, 0, rad, 0, TAU); ctx.stroke();
        ctx.strokeStyle = t < 0.25 ? pal.core : pal.hi; ctx.lineWidth = Math.max(1, 3.6 * (1 - t * 0.65)) * unit;
        ctx.beginPath(); ctx.arc(0, 0, rad, 0, TAU); ctx.stroke();
      }
      ctx.restore();
    }
  }

  // ---- CARTOON PROJECTILE (Inked Cel-Shaded Orb + Satellites + Optional Sunburst) ----
  function drawProjectile(ctx, x, y, angle, grade, sizeMul = 1, seed = 41, isDark = false) {
    const g = CARTOON_GRADES[clamp(grade, 0, 5) | 0];
    const pal = CARTOON_PALETTES[grade];
    const R = g.orbR * sizeMul * unit;

    // 3D Orbiting Cartoon Mini-Fireball Satellites
    const sats = [];
    if (g.satCount > 0) {
      const rx = R * 1.15, ry = R * 1.65;
      const cosA = Math.cos(angle - 0.28), sinA = Math.sin(angle - 0.28);
      for (let k = 0; k < g.satCount; k++) {
        const oa = clock * (8.2 + grade * 0.7) + (k / g.satCount) * TAU + seed;
        const depth = Math.sin(oa);
        const lx = Math.cos(oa) * rx, ly = depth * ry;
        sats.push({
          x: x + lx * cosA - ly * sinA,
          y: y + lx * sinA + ly * cosA,
          r: g.satR * sizeMul * unit * (0.86 + 0.16 * (depth * 0.5 + 0.5)),
          depth,
          k,
        });
      }
    }

    const paintOrb = (ox, oy, rad, isMain, satIdx = 0) => {
      ctx.save();
      ctx.translate(ox, oy);
      if (isMain && grade === 1) ctx.rotate(angle);

      // Subtle warm radial glow behind inked orb
      const gr = rad * 2.1;
      const gl = ctx.createRadialGradient(0, 0, rad * 0.2, 0, 0, Math.max(2, gr));
      gl.addColorStop(0, pal.glow + (isDark ? '0.68)' : '0.42)'));
      gl.addColorStop(1, pal.glow + '0)');
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = gl;
      ctx.beginPath(); ctx.arc(0, 0, gr, 0, TAU); ctx.fill();
      ctx.restore();

      // S / EX Inked Cartoon Sunburst Rays behind main orb
      if (isMain && g.sunCore) {
        const rays = grade === 5 ? 10 : 8;
        ctx.save();
        ctx.rotate(clock * 2.8 + seed);
        for (let i = 0; i < rays; i++) {
          const a = (i / rays) * TAU;
          const len = rad * (1.75 + 0.28 * Math.sin(clock * 14 + i * 2.1));
          const w = rad * 0.24;
          ctx.fillStyle = pal.ink;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a - 0.18) * rad * 0.7, Math.sin(a - 0.18) * rad * 0.7);
          ctx.lineTo(Math.cos(a) * (len + 2.2 * unit), Math.sin(a) * (len + 2.2 * unit));
          ctx.lineTo(Math.cos(a + 0.18) * rad * 0.7, Math.sin(a + 0.18) * rad * 0.7);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = i % 2 === 0 ? pal.core : pal.hi;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a - 0.12) * rad * 0.6, Math.sin(a - 0.12) * rad * 0.6);
          ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
          ctx.lineTo(Math.cos(a + 0.12) * rad * 0.6, Math.sin(a + 0.12) * rad * 0.6);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }

      if (isMain && grade === 1) {
        // B Grade: Sleek Inked Cartoon Flame-Spear Comet Silhouette!
        const L = rad * 2.85;
        // 1. Bold dark ink silhouette
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(rad * 1.32, 0);
        ctx.quadraticCurveTo(rad * 0.3, -rad * 1.15, -L, -rad * 0.12 + Math.sin(clock * 24) * 2.2 * unit);
        ctx.quadraticCurveTo(-L * 0.65, 0, -L, rad * 0.12 + Math.cos(clock * 22) * 2.2 * unit);
        ctx.quadraticCurveTo(rad * 0.3, rad * 1.15, rad * 1.32, 0);
        ctx.closePath(); ctx.fill();
        // 2. Crimson-orange body
        ctx.fillStyle = pal.mid;
        ctx.beginPath();
        ctx.moveTo(rad * 1.14, 0);
        ctx.quadraticCurveTo(rad * 0.25, -rad * 0.92, -L * 0.88, 0);
        ctx.quadraticCurveTo(rad * 0.25, rad * 0.92, rad * 1.14, 0);
        ctx.closePath(); ctx.fill();
        // 3. Hot gold inner spear
        ctx.fillStyle = pal.hi;
        ctx.beginPath();
        ctx.moveTo(rad * 0.94, 0);
        ctx.quadraticCurveTo(rad * 0.22, -rad * 0.58, -L * 0.52, 0);
        ctx.quadraticCurveTo(rad * 0.22, rad * 0.58, rad * 0.94, 0);
        ctx.closePath(); ctx.fill();
        // 4. White-hot leading nose
        ctx.fillStyle = pal.core;
        ctx.beginPath(); ctx.ellipse(rad * 0.25, 0, rad * 0.50, rad * 0.32, 0, 0, TAU); ctx.fill();
        // Crisp cartoon Mach shock-chevron
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 4.2 * unit; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-rad * 0.55, -rad * 1.15); ctx.lineTo(rad * 1.38, 0); ctx.lineTo(-rad * 0.55, rad * 1.15); ctx.stroke();
        ctx.strokeStyle = pal.core; ctx.lineWidth = 2.0 * unit;
        ctx.beginPath(); ctx.moveTo(-rad * 0.45, -rad * 1.05); ctx.lineTo(rad * 1.32, 0); ctx.lineTo(-rad * 0.45, rad * 1.05); ctx.stroke();
      } else {
        // Boiling Inked Cel-Shaded Cartoon Fireball (4 crisp stepped layers: Ink -> Rim -> Mid -> Hi -> Core!)
        const rot = clock * (isMain ? 7.5 : 10.5) + satIdx * 2.1 + seed;
        const inkW = (isMain ? 2.6 : 1.9) * unit;
        // 1. Bold dark ink contour
        ctx.fillStyle = pal.ink;
        drawInkedBlob(ctx, 0, 0, rad + inkW, rot, 6, 0.12); ctx.fill();
        // 2. Deep crimson rim
        ctx.fillStyle = pal.rim;
        drawInkedBlob(ctx, 0, 0, rad, rot, 6, 0.11); ctx.fill();
        // 3. Vibrant orange cel body (slightly shifted forward/up-left for cartoon lighting!)
        ctx.fillStyle = pal.mid;
        drawInkedBlob(ctx, -rad * 0.06, -rad * 0.06, rad * 0.84, -rot * 1.1, 5, 0.09); ctx.fill();
        // 4. Golden yellow inner cel lobe
        ctx.fillStyle = pal.hi;
        drawInkedBlob(ctx, -rad * 0.08, -rad * 0.08, rad * 0.62, rot * 1.3, 5, 0.07); ctx.fill();
        // 5. White-hot specular core
        ctx.fillStyle = pal.core;
        ctx.beginPath(); ctx.arc(-rad * 0.10, -rad * 0.10, rad * 0.34, 0, TAU); ctx.fill();
      }
      ctx.restore();
    };

    for (const st of sats) if (st.depth < 0) paintOrb(st.x, st.y, st.r, false, st.k);
    paintOrb(x, y, R, true, 0);
    for (const st of sats) if (st.depth >= 0) paintOrb(st.x, st.y, st.r, false, st.k);
  }

  // ---- FRONT LAYER (2-Pass Unified Inked Silhouettes for Smoke + Fire + Pillars + Meteors + Flashes + Sparks) ----
  function drawFront(ctx, isDark = false) {
    // 1) 2-PASS UNIFIED INKED CARTOON SMOKE CLOUDS (Zero ugly internal circle seams!)
    const smokes = puffs.filter((p) => p.kind === 'smoke');
    if (smokes.length > 0) {
      // Pass 1: Shared bold ink outline for all smoke puffs
      for (const s of smokes) {
        const t = s.age / s.life;
        const a = (t < 0.12 ? t / 0.12 : Math.pow(1 - (t - 0.12) / 0.88, 1.35)) * 0.86;
        const pal = CARTOON_PALETTES[s.grade];
        ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = pal.smokeInk;
        drawInkedBlob(ctx, s.x, s.y, s.r + 2.4 * unit, s.rot, s.lobes, s.wobble); ctx.fill();
        ctx.restore();
      }
      // Pass 2: Cel-shaded shadow + midtone + top-left highlight inside smoke clouds
      for (const s of smokes) {
        const t = s.age / s.life;
        const a = (t < 0.12 ? t / 0.12 : Math.pow(1 - (t - 0.12) / 0.88, 1.35)) * 0.88;
        const pal = CARTOON_PALETTES[s.grade];
        ctx.save(); ctx.globalAlpha = a;
        ctx.fillStyle = pal.smokeDark;
        drawInkedBlob(ctx, s.x, s.y, s.r, s.rot, s.lobes, s.wobble); ctx.fill();
        ctx.fillStyle = pal.smokeMid;
        drawInkedBlob(ctx, s.x - s.r * 0.12, s.y - s.r * 0.14, s.r * 0.80, s.rot, s.lobes, s.wobble * 0.8); ctx.fill();
        ctx.fillStyle = pal.smokeHi;
        ctx.beginPath(); ctx.arc(s.x - s.r * 0.24, s.y - s.r * 0.26, s.r * 0.36, 0, TAU); ctx.fill();
        ctx.restore();
      }
    }

    // 2) Lingering inked ground flames around craters
    for (const b of blazes) {
      const t = b.age / b.life;
      const env = t < 0.12 ? t / 0.12 : clamp(1 - (t - 0.12) / 0.88);
      const pal = CARTOON_PALETTES[b.grade];
      const h = b.h * env * (0.85 + 0.22 * Math.sin(clock * 18 + b.phase));
      const w = h * 0.42;
      const sway = Math.sin(clock * 15 + b.phase) * w * 0.45;
      ctx.save(); ctx.translate(b.x, b.y);
      ctx.fillStyle = pal.ink;
      ctx.beginPath(); ctx.moveTo(-w - 1.8 * unit, 0); ctx.quadraticCurveTo(-w * 0.8, -h * 0.55, sway, -h - 2.2 * unit); ctx.quadraticCurveTo(w * 0.8, -h * 0.55, w + 1.8 * unit, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.mid;
      ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(-w * 0.7, -h * 0.52, sway, -h); ctx.quadraticCurveTo(w * 0.7, -h * 0.52, w, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.hi;
      ctx.beginPath(); ctx.moveTo(-w * 0.56, 0); ctx.quadraticCurveTo(-w * 0.35, -h * 0.42, sway * 0.6, -h * 0.68); ctx.quadraticCurveTo(w * 0.35, -h * 0.42, w * 0.56, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    // 3) 2-PASS UNIFIED INKED CARTOON FIRE PUFFS (Fused hand-drawn billowing flames!)
    const fires = puffs.filter((p) => p.kind === 'fire');
    if (fires.length > 0) {
      // Pass 1: Unified bold warm-ink contour around ALL overlapping fire lobes!
      for (const f of fires) {
        const pal = CARTOON_PALETTES[f.grade];
        ctx.fillStyle = pal.ink;
        drawInkedBlob(ctx, f.x, f.y, f.r + 2.5 * unit, f.rot, f.lobes, f.wobble); ctx.fill();
      }
      // Pass 2: Deep crimson-orange rim band
      for (const f of fires) {
        const pal = CARTOON_PALETTES[f.grade];
        ctx.fillStyle = pal.rim;
        drawInkedBlob(ctx, f.x, f.y, f.r, f.rot, f.lobes, f.wobble); ctx.fill();
      }
      // Pass 3: Vibrant cel midtone (cooling shrinks hot area!)
      for (const f of fires) {
        const u = f.age / f.life;
        if (u > 0.85) continue;
        const pal = CARTOON_PALETTES[f.grade];
        ctx.fillStyle = pal.mid;
        drawInkedBlob(ctx, f.x, f.y - f.r * 0.05, f.r * (0.86 - u * 0.32), -f.rot, f.lobes, f.wobble * 0.8); ctx.fill();
      }
      // Pass 4: Bright golden yellow highlight
      for (const f of fires) {
        const u = f.age / f.life;
        if (u > 0.62) continue;
        const pal = CARTOON_PALETTES[f.grade];
        ctx.fillStyle = pal.hi;
        drawInkedBlob(ctx, f.x, f.y - f.r * 0.06, f.r * (0.64 - u * 0.55), f.rot * 1.2, 5, f.wobble * 0.6); ctx.fill();
      }
      // Pass 5: White-hot heart on freshly born lobes
      for (const f of fires) {
        const u = f.age / f.life;
        if (u > 0.32) continue;
        const pal = CARTOON_PALETTES[f.grade];
        ctx.fillStyle = pal.core;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.40 - u * 0.85), 0, TAU); ctx.fill();
      }
    }

    // 4) S-Grade Towering Inked Cel-Shaded Flame Pillars!
    for (const pl of pillars) {
      const t = pl.age / pl.life;
      const pal = CARTOON_PALETTES[pl.grade];
      const rise = t < 0.14 ? outQuart(t / 0.14) : 1;
      const thin = t > 0.52 ? clamp(1 - (t - 0.52) / 0.48) : 1;
      const h = pl.h * rise;
      const w = pl.w * thin * (0.92 + 0.08 * Math.sin(clock * 28));
      if (w < 1.5) continue;
      ctx.save();
      ctx.translate(pl.x, pl.y);
      const drawCol = (halfW, height, col) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(-halfW * 1.35, 0);
        for (let k = 1; k <= 8; k++) {
          const f = k / 8;
          const sway = Math.sin(clock * 22 + f * 7 + pl.seed) * halfW * 0.22;
          const bw = halfW * (1.15 - f * 0.35 + 0.16 * Math.sin(f * 10 - clock * 26));
          ctx.lineTo(-bw + sway, -height * f);
        }
        ctx.lineTo(Math.sin(clock * 20) * halfW * 0.2, -height * 1.08);
        for (let k = 8; k >= 1; k--) {
          const f = k / 8;
          const sway = Math.sin(clock * 22 + f * 7 + pl.seed) * halfW * 0.22;
          const bw = halfW * (1.15 - f * 0.35 + 0.16 * Math.cos(f * 10 - clock * 26));
          ctx.lineTo(bw + sway, -height * f);
        }
        ctx.lineTo(halfW * 1.35, 0);
        ctx.closePath(); ctx.fill();
      };
      drawCol(w * 0.55 + 3 * unit, h + 4 * unit, pal.ink);
      drawCol(w * 0.55, h, pal.rim);
      drawCol(w * 0.42, h * 0.96, pal.mid);
      drawCol(w * 0.28, h * 0.92, pal.hi);
      drawCol(w * 0.14, h * 0.86, pal.core);
      // Swirling spiral ink bands climbing the pillar
      ctx.strokeStyle = pal.core; ctx.lineWidth = 2.4 * unit;
      ctx.globalAlpha = thin * 0.85;
      for (let b = 0; b < 3; b++) {
        const yOff = -((clock * 260 * unit + b * h * 0.34) % h);
        ctx.beginPath(); ctx.ellipse(0, yOff, w * 0.72, w * 0.22, -0.18, 0, Math.PI); ctx.stroke();
      }
      ctx.restore();
    }

    // 5) SS / EX Plunging Inked Cartoon Meteors (Chunky Burning Boulders!)
    for (const m of meteors) {
      const pal = CARTOON_PALETTES[m.grade];
      const ang = Math.atan2(m.ty - m.sy, m.tx - m.sx);
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(ang);
      // Blazing cel-shaded flame mane wrapping the plunging boulder
      const maneL = m.r * (m.grand ? 3.8 : 3.2);
      ctx.fillStyle = pal.ink;
      ctx.beginPath();
      ctx.moveTo(m.r * 1.24, 0);
      ctx.quadraticCurveTo(m.r * 0.4, -m.r * 1.38, -maneL, -m.r * 0.36);
      ctx.lineTo(-maneL * 0.72, 0);
      ctx.lineTo(-maneL, m.r * 0.36);
      ctx.quadraticCurveTo(m.r * 0.4, m.r * 1.38, m.r * 1.24, 0);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.mid;
      ctx.beginPath();
      ctx.moveTo(m.r * 1.12, 0);
      ctx.quadraticCurveTo(m.r * 0.35, -m.r * 1.16, -maneL * 0.86, -m.r * 0.24);
      ctx.lineTo(-maneL * 0.60, 0);
      ctx.lineTo(-maneL * 0.86, m.r * 0.24);
      ctx.quadraticCurveTo(m.r * 0.35, m.r * 1.16, m.r * 1.12, 0);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.hi;
      ctx.beginPath();
      ctx.moveTo(m.r * 1.02, 0);
      ctx.quadraticCurveTo(m.r * 0.28, -m.r * 0.86, -maneL * 0.56, 0);
      ctx.quadraticCurveTo(m.r * 0.28, m.r * 0.86, m.r * 1.02, 0);
      ctx.closePath(); ctx.fill();
      // Chunky inked volcanic rock core with white-hot leading face!
      ctx.fillStyle = pal.ink;
      drawInkedBlob(ctx, 0, 0, m.r * 0.84, m.seed, 7, 0.14); ctx.fill();
      ctx.fillStyle = '#472a28';
      drawInkedBlob(ctx, 0, 0, m.r * 0.72, m.seed, 7, 0.13); ctx.fill();
      // Leading atmospheric re-entry white-hot bow arc
      ctx.strokeStyle = pal.core; ctx.lineWidth = (m.grand ? 5.2 : 3.8) * unit; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, m.r * 0.96, -1.05, 1.05); ctx.stroke();
      ctx.fillStyle = pal.core;
      ctx.beginPath(); ctx.arc(m.r * 0.28, 0, m.r * 0.36, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // 6) Cast Charge Rings at Staff Tip
    for (const c of casts) {
      const t = c.age / c.life;
      const pal = CARTOON_PALETTES[c.grade];
      const env = t < 0.18 ? t / 0.18 : clamp(1 - (t - 0.18) / 0.82);
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      ctx.globalAlpha = env;
      const nRings = c.grade >= 4 ? 3 : 2;
      for (let j = 0; j < nRings; j++) {
        const rad = (20 + c.grade * 2.5 - j * 5) * (0.65 + t * 0.45) * unit;
        ctx.save();
        ctx.translate(j * 8 * unit, 0);
        ctx.scale(0.42, 1);
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 5.4 * unit;
        ctx.beginPath(); ctx.arc(0, 0, rad, 0, TAU); ctx.stroke();
        ctx.strokeStyle = j === 0 ? pal.hi : pal.core; ctx.lineWidth = 2.4 * unit;
        ctx.beginPath(); ctx.arc(0, 0, rad, 0, TAU); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    // 7) Implosion Suction Rings, Crescents, and EX Shockwave Dome
    for (const r of rings) {
      if (r.kind === 'rune' || r.kind === 'shock') continue;
      const t = r.age / r.life;
      const pal = CARTOON_PALETTES[r.grade];
      ctx.save();
      ctx.translate(r.x, r.y);
      if (r.kind === 'implosion') {
        const rad = Math.max(4, r.rx * (1 - outCubic(t) * 0.84));
        ctx.globalAlpha = Math.sin(t * Math.PI) * 0.95;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 6.0 * unit;
        ctx.beginPath(); ctx.arc(0, 0, rad, 0, TAU); ctx.stroke();
        ctx.strokeStyle = pal.hi; ctx.lineWidth = 3.0 * unit;
        ctx.beginPath(); ctx.arc(0, 0, rad, 0, TAU); ctx.stroke();
        ctx.strokeStyle = pal.core; ctx.lineWidth = 1.6 * unit;
        ctx.beginPath(); ctx.arc(0, 0, rad * 0.62, 0, TAU); ctx.stroke();
      } else if (r.kind === 'crescent') {
        ctx.rotate(r.rot);
        const e = outQuart(t);
        const rad = r.rx * (0.35 + e * 0.72);
        ctx.globalAlpha = (1 - t) * 0.96;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = (10 * (1 - t * 0.65)) * unit; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(0, 0, rad, -1.0, 1.0); ctx.stroke();
        ctx.strokeStyle = pal.hi; ctx.lineWidth = (5.5 * (1 - t * 0.65)) * unit;
        ctx.beginPath(); ctx.arc(0, 0, rad, -0.92, 0.92); ctx.stroke();
        ctx.strokeStyle = pal.core; ctx.lineWidth = (2.4 * (1 - t * 0.7)) * unit;
        ctx.beginPath(); ctx.arc(0, 0, rad, -0.75, 0.75); ctx.stroke();
      } else if (r.kind === 'dome') {
        const e = outQuart(t);
        const rx = r.rx * (0.28 + 0.72 * e);
        const ry = r.ry * (0.28 + 0.72 * e);
        ctx.globalAlpha = Math.pow(1 - t, 1.15) * 0.92;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = (7.2 * (1 - t * 0.55)) * unit;
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, Math.PI, TAU); ctx.stroke();
        ctx.strokeStyle = pal.core; ctx.lineWidth = (3.4 * (1 - t * 0.55)) * unit;
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, Math.PI, TAU); ctx.stroke();
      }
      ctx.restore();
    }

    // 8) 60ms High-Contrast Pure-White Cartoon Hero Flash & Starbursts
    for (const f of flashes) {
      const t = f.age / f.life;
      const pal = CARTOON_PALETTES[f.grade];
      const e = outCubic(t);
      const a = Math.pow(1 - t, 1.35);
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.globalAlpha = a;
      if (f.kind === 'pierce') {
        ctx.rotate(f.angle);
        const len = f.r * (1.2 + e * 0.8), w = f.r * 0.24 * (1 - t * 0.5);
        ctx.fillStyle = pal.ink;
        ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(0, -w - 2.4 * unit); ctx.lineTo(len * 1.15, 0); ctx.lineTo(0, w + 2.4 * unit); ctx.closePath(); ctx.fill();
        ctx.fillStyle = pal.hi;
        ctx.beginPath(); ctx.moveTo(-len * 0.92, 0); ctx.lineTo(0, -w); ctx.lineTo(len * 1.05, 0); ctx.lineTo(0, w); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(-len * 0.75, 0); ctx.lineTo(0, -w * 0.55); ctx.lineTo(len * 0.88, 0); ctx.lineTo(0, w * 0.55); ctx.closePath(); ctx.fill();
      } else {
        const rad = f.r * (0.72 + e * 0.52);
        ctx.fillStyle = pal.ink;
        drawStar4(ctx, 0, 0, rad + 3 * unit, Math.PI * 0.25);
        if (f.kind === 'supernova') drawStar4(ctx, 0, 0, rad * 0.86 + 3 * unit, 0);
        ctx.fillStyle = pal.hi;
        drawStar4(ctx, 0, 0, rad, Math.PI * 0.25);
        if (f.kind === 'supernova') drawStar4(ctx, 0, 0, rad * 0.84, 0);
        ctx.fillStyle = '#ffffff';
        drawStar4(ctx, 0, 0, rad * 0.65, Math.PI * 0.25);
        if (f.kind === 'supernova') drawStar4(ctx, 0, 0, rad * 0.56, 0);
      }
      ctx.restore();
    }

    // 9) Inked Bouncing Volcanic Rubble
    for (const d of debris) {
      const t = d.age / d.life;
      const pal = CARTOON_PALETTES[d.grade];
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.rot);
      ctx.globalAlpha = t > 0.7 ? (1 - t) / 0.3 : 1;
      ctx.fillStyle = pal.ink;
      ctx.beginPath(); ctx.arc(0, 0, d.r + 1.6 * unit, 0, TAU); ctx.fill();
      ctx.fillStyle = '#4e3c47';
      ctx.beginPath(); ctx.arc(0, 0, d.r, 0, TAU); ctx.fill();
      ctx.fillStyle = t < 0.45 ? pal.hi : '#7c6b78';
      ctx.beginPath(); ctx.arc(-d.r * 0.28, -d.r * 0.28, d.r * 0.45, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // 10) Crisp Inked Cartoon Sparks & Twinkling 4-Point Stars
    for (const s of sparks) {
      const t = s.age / s.life;
      const a = Math.pow(1 - t, 1.15);
      const pal = CARTOON_PALETTES[s.grade];
      ctx.save();
      ctx.globalAlpha = a;
      if (s.kind === 'star') {
        const sr = s.size * (1.25 - t * 0.45);
        ctx.fillStyle = pal.ink; drawStar4(ctx, s.x, s.y, sr + 1.5 * unit, s.rot + clock * 4);
        ctx.fillStyle = t < 0.35 ? '#ffffff' : pal.hi; drawStar4(ctx, s.x, s.y, sr, s.rot + clock * 4);
      } else {
        const len = Math.max(4 * unit, Math.hypot(s.vx, s.vy) * 0.065 * (1 - t * 0.5));
        const x1 = s.x - Math.cos(s.rot) * len, y1 = s.y - Math.sin(s.rot) * len;
        ctx.strokeStyle = pal.ink; ctx.lineWidth = s.size * 1.15; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.strokeStyle = t < 0.35 ? '#ffffff' : pal.hi; ctx.lineWidth = s.size * 0.62;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(x1, y1); ctx.stroke();
      }
      ctx.restore();
    }
  }

  return {
    clear,
    update,
    spawnCast,
    spawnImpact,
    emitFlightTrail,
    drawBack,
    drawProjectile,
    drawFront,
    count() {
      return puffs.length + sparks.length + debris.length + rings.length + flashes.length + pillars.length + meteors.length + craters.length + blazes.length;
    },
  };
}
