/**
 * Track B: Retouched External CC0 Stylized VFX (C ~ EX)
 * Sources (both CC0 1.0 Public Domain, licenses bundled in public/cc0-vfx/):
 * 1) vetyj2/open-RPGFXS (CC0): ORFX-04-001-01 / 03 / 05 smooth cel-shaded fireball explosion sheets
 * 2) Kenney Particle Pack 1.1 (CC0): fire_01, flame_01/02/04, smoke_04/07, magic_02/04/05,
 *    scorch_01/02, star_07/08, slash_01, twirl_02, circle_03
 *
 * Style-Retouch Pipeline (adapted to daemaebeopsa-lite's bold-outlined cute chibi fantasy look):
 * - Grayscale Kenney masks -> cel-stepped 4-tone fire/gold/smoke/scorch ramp + 2px warm ink rim (#2b0d09)
 * - open-RPGFXS sheets -> crisp warm ink silhouette reinforcement + snappy frame range (frames 5..30)
 */

const TAU = Math.PI * 2;
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const outCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
const outQuart = (t) => 1 - Math.pow(1 - clamp(t), 4);

function makeRng(seed = 41) {
  let s = (seed >>> 0) || 1;
  const next = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  return { next, range: (a, b) => a + next() * (b - a), chance: (p) => next() < p };
}

export const CC0_GRADES = [
  {
    grade: 0, code: 'C', rank: '초급', spellName: '불꽃탄', color: '#8fd16a', mult: 1.00,
    orbSize: 48, satCount: 0, arc: 10, windup: 0.14, flight: 0.34, stop: 0.030, shake: 3.0, hitRadius: 82, cycleSec: 2.05,
    dmgCol: '#ffe878', badge: 'C 초급: 불꽃탄 (×1.00)',
    desc: '<strong>C 초급 [×1.00] 불꽃탄</strong> (CC0 리터칭): Kenney 불꽃 스탬프 잉크 리터칭 비행 → open-RPGFXS(01) 셀 폭발 + Kenney 연기.',
  },
  {
    grade: 1, code: 'B', rank: '중급', spellName: '화염 유성창', color: '#4fb4ff', mult: 1.35,
    orbSize: 64, satCount: 0, arc: 4, windup: 0.12, flight: 0.28, stop: 0.036, shake: 3.8, hitRadius: 94.3, cycleSec: 2.15,
    dmgCol: '#ffdf64', badge: 'B 중급: 화염 유성창 (×1.35)',
    desc: '<strong>B 중급 [×1.35] 화염 유성창</strong> (CC0 리터칭): Kenney flame_04 유성창 → slash_01 관통 궤적 + open-RPGFXS(03) 셀 폭발.',
  },
  {
    grade: 2, code: 'A', rank: '상급', spellName: '쌍선 홍염구', color: '#c98bff', mult: 1.85,
    orbSize: 56, satCount: 2, arc: 12, windup: 0.15, flight: 0.35, stop: 0.044, shake: 4.6, hitRadius: 108, cycleSec: 2.65,
    dmgCol: '#ffd068', badge: 'A 상급: 쌍선 홍염구 (×1.85)',
    desc: '<strong>A 상급 [×1.85] 쌍선 홍염구</strong> (CC0 리터칭): Kenney magic_04 마법진 + 위성 2기 → twirl_02 수축 → open-RPGFXS(05) + 화염 고리.',
  },
  {
    grade: 3, code: 'S', rank: '특급', spellName: '태양 성염구', color: '#ffad42', mult: 2.55,
    orbSize: 62, satCount: 2, arc: 13, windup: 0.17, flight: 0.36, stop: 0.052, shake: 5.6, hitRadius: 118, cycleSec: 2.95,
    dmgCol: '#ffe278', badge: 'S 특급: 태양 성염구 (×2.55)',
    desc: '<strong>S 특급 [×2.55] 태양 성염구</strong> (CC0 리터칭): Kenney star_07 태양 광륜 + 위성 2기 → scorch_02 용암 균열과 다층 불기둥.',
  },
  {
    grade: 4, code: 'SS', rank: '초월', spellName: '초월 화염성구', color: '#ff5c7a', mult: 3.60,
    orbSize: 66, satCount: 3, arc: 12, windup: 0.19, flight: 0.35, stop: 0.060, shake: 6.5, hitRadius: 126, cycleSec: 3.45,
    dmgCol: '#ffdf6e', badge: 'SS 초월: 초월 화염성구 (×3.60)',
    desc: '<strong>SS 초월 [×3.60] 초월 화염성구</strong> (CC0 리터칭): magic_02 시전진 + 위성 3기 → 대형 화염 메테오 2기 낙하 + open-RPGFXS(05) 연쇄 폭발.',
  },
  {
    grade: 5, code: 'EX', rank: '신화', spellName: '금주: 태양멸각', color: '#ffe97a', mult: 5.20,
    orbSize: 72, satCount: 4, arc: 13, windup: 0.22, flight: 0.36, stop: 0.072, shake: 8.2, hitRadius: 146, cycleSec: 3.95,
    dmgCol: '#fff082', badge: 'EX 신화: 태양멸각 (×5.20)',
    desc: '<strong>EX 신화 [×5.20] 금주: 태양멸각</strong> (CC0 리터칭): magic_05 황금진 + 위성 4기 → 초대형 메테오 → 거대 open-RPGFXS(05) + circle_03 돔 충격파.',
  },
];

// Cel-retouch ramps: [darkInk, crimsonRim, midOrange, hiGold, whiteCore]
const RAMP_FIRE   = [[43, 13, 9], [188, 34, 16], [248, 102, 24], [255, 212, 68], [255, 252, 216]];
const RAMP_GOLD   = [[48, 18, 6], [206, 84, 14], [255, 166, 36], [255, 232, 102], [255, 255, 240]];
const RAMP_SMOKE  = [[44, 34, 48], [86, 74, 96], [134, 122, 148], [186, 178, 198], [220, 214, 230]];
const RAMP_SCORCH = [[32, 10, 8], [88, 22, 14], [218, 68, 16], [255, 186, 52], [255, 246, 176]];

/**
 * Retouch a grayscale Kenney CC0 mask into a bold-inked cel-shaded chibi cartoon sprite!
 */
function retouchMaskToCartoon(img, ramp, inkPx = 2, alphaBoost = 1.25) {
  const w = img.width, h = img.height;
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const cx = cv.getContext('2d');
  cx.drawImage(img, 0, 0);
  const src = cx.getImageData(0, 0, w, h);
  const s = src.data;
  const mask = new Float32Array(w * h);

  // Extract normalized luminance mask with clean circular edge falloff (zero square border artifacts!)
  const cx0 = w * 0.5, cy0 = h * 0.5, maxR = Math.min(w, h) * 0.47;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const j = i * 4;
      const d = Math.hypot(x - cx0, y - cy0) / maxR;
      const edgeMask = d >= 1 ? 0 : d > 0.88 ? 1 - (d - 0.88) / 0.12 : 1;
      const lum = (s[j] * 0.3 + s[j + 1] * 0.59 + s[j + 2] * 0.11) / 255;
      const a = s[j + 3] / 255;
      mask[i] = clamp(lum * a * alphaBoost * edgeMask);
    }
  }

  const out = cx.createImageData(w, h);
  const o = out.data;
  const ink = ramp[0];

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const v = mask[i];
      const j = i * 4;
      if (v > 0.16) {
        // Cel-posterized 4-band cartoon shading!
        const col = v > 0.78 ? ramp[4] : v > 0.54 ? ramp[3] : v > 0.34 ? ramp[2] : ramp[1];
        o[j] = col[0]; o[j + 1] = col[1]; o[j + 2] = col[2];
        o[j + 3] = Math.round(clamp((v - 0.14) / 0.18) * 255);
      } else if (inkPx > 0) {
        // Bold cartoon ink contour around the silhouette!
        let near = 0;
        for (let dy = -inkPx; dy <= inkPx; dy++) {
          const ny = y + dy;
          if (ny < 0 || ny >= h) continue;
          for (let dx = -inkPx; dx <= inkPx; dx++) {
            const nx = x + dx;
            if (nx < 0 || nx >= w) continue;
            if (mask[ny * w + nx] > 0.22) { near = 1; break; }
          }
          if (near) break;
        }
        if (near) {
          o[j] = ink[0]; o[j + 1] = ink[1]; o[j + 2] = ink[2]; o[j + 3] = 235;
        }
      }
    }
  }
  cx.putImageData(out, 0, 0);
  return cv;
}

/**
 * Retouch an open-RPGFXS CC0 sheet by adding a crisp warm dark-ink cartoon contour around every cell!
 */
function retouchOrfxSheet(img) {
  const w = img.width, h = img.height;
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const cx = cv.getContext('2d');
  // Draw bold warm-ink silhouette dilation (8-direction 2px contour) behind original cel sheet
  cx.drawImage(img, 0, 0);
  const inkCv = document.createElement('canvas');
  inkCv.width = w; inkCv.height = h;
  const ix = inkCv.getContext('2d');
  ix.drawImage(img, 0, 0);
  ix.globalCompositeOperation = 'source-in';
  ix.fillStyle = '#2b0d09';
  ix.fillRect(0, 0, w, h);

  cx.clearRect(0, 0, w, h);
  const dirs = [[-2, 0], [2, 0], [0, -2], [0, 2], [-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]];
  cx.globalAlpha = 0.88;
  for (const [dx, dy] of dirs) cx.drawImage(inkCv, dx, dy);
  cx.globalAlpha = 1;
  cx.drawImage(img, 0, 0);
  return cv;
}

let assetPromise = null;
let assetsCache = null;

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function ensureCc0Assets(basePath = 'cc0-vfx') {
  if (assetsCache) return Promise.resolve(assetsCache);
  if (assetPromise) return assetPromise;

  const entries = [
    ['orfx1', `${basePath}/ORFX-04-001-01.webp`, 'orfx'],
    ['orfx3', `${basePath}/ORFX-04-001-03.webp`, 'orfx'],
    ['orfx5', `${basePath}/ORFX-04-001-05.webp`, 'orfx'],
    ['fire1', `${basePath}/fire_01.webp`, 'fire'],
    ['flame1', `${basePath}/flame_01.webp`, 'fire'],
    ['flame2', `${basePath}/flame_02.webp`, 'fire'],
    ['flame4', `${basePath}/flame_04.webp`, 'gold'],
    ['smoke4', `${basePath}/smoke_04.webp`, 'smoke'],
    ['smoke7', `${basePath}/smoke_07.webp`, 'smoke'],
    ['magic2', `${basePath}/magic_02.webp`, 'gold'],
    ['magic4', `${basePath}/magic_04.webp`, 'fire'],
    ['magic5', `${basePath}/magic_05.webp`, 'gold'],
    ['scorch1', `${basePath}/scorch_01.webp`, 'scorch'],
    ['scorch2', `${basePath}/scorch_02.webp`, 'scorch'],
    ['star7', `${basePath}/star_07.webp`, 'gold'],
    ['star8', `${basePath}/star_08.webp`, 'gold'],
    ['slash1', `${basePath}/slash_01.webp`, 'gold'],
    ['twirl2', `${basePath}/twirl_02.webp`, 'fire'],
    ['circle3', `${basePath}/circle_03.webp`, 'gold'],
  ];

  assetPromise = Promise.all(entries.map(async ([key, url, kind]) => {
    const img = await loadImage(url);
    if (!img) return [key, null];
    if (kind === 'orfx') return [key, retouchOrfxSheet(img)];
    const ramp = kind === 'gold' ? RAMP_GOLD : kind === 'smoke' ? RAMP_SMOKE : kind === 'scorch' ? RAMP_SCORCH : RAMP_FIRE;
    const ink = kind === 'smoke' ? 2 : (kind === 'scorch' ? 1 : 2);
    return [key, retouchMaskToCartoon(img, ramp, ink, kind === 'smoke' ? 1.15 : 1.32)];
  })).then((pairs) => {
    assetsCache = Object.fromEntries(pairs);
    return assetsCache;
  });

  return assetPromise;
}

export function createRetouchedCc0Engine(unit = 1, basePath = 'cc0-vfx') {
  ensureCc0Assets(basePath);

  const sheets = [];     // Playing retouched open-RPGFXS explosion sprite sheets
  const stamps = [];     // Physics retouched Kenney sprites (fire, smoke, sparks, pillars, slashes)
  const floorFx = [];    // 3D perspective retouched magic circles & scorch craters
  const meteors = [];    // Plunging retouched Kenney meteors
  const scheduled = [];
  let clock = 0;

  function clear() {
    sheets.length = 0;
    stamps.length = 0;
    floorFx.length = 0;
    meteors.length = 0;
    scheduled.length = 0;
    clock = 0;
  }

  function addStamp(key, x, y, vx, vy, size0, size1, life, opts = {}) {
    stamps.push({
      key, x, y, vx, vy,
      size0, size1,
      age: 0, life,
      rot: opts.rot ?? 0,
      vrot: opts.vrot ?? 0,
      drag: opts.drag ?? 2.8,
      buoy: opts.buoy ?? 0,
      alpha: opts.alpha ?? 1,
      additive: Boolean(opts.additive),
      layer: opts.layer ?? 'front',
    });
    if (stamps.length > 220) stamps.shift();
  }

  function spawnCast(grade, heroPos, staffPos, targetPos, seed = 41) {
    const g = CC0_GRADES[clamp(grade, 0, 5) | 0];
    const ang = Math.atan2(targetPos.y - staffPos.y, targetPos.x - staffPos.x);

    // Retouched Kenney twirl_02 + star_08 charge swirl at staff tip
    addStamp('twirl2', staffPos.x, staffPos.y, 0, 0, 46 * unit, 16 * unit, g.windup + 0.22, { rot: ang, vrot: 10, drag: 0, alpha: 0.94 });
    addStamp('star8', staffPos.x, staffPos.y, 0, 0, 18 * unit, 44 * unit, g.windup + 0.16, { rot: 0, vrot: -6, drag: 0, alpha: 0.95 });

    // A / S / EX: Retouched Kenney magic_04 / magic_05 rotating 3D floor seal under target
    if (grade === 2 || grade === 3 || grade === 5) {
      floorFx.push({
        key: grade === 5 ? 'magic5' : 'magic4',
        kind: 'magic',
        x: targetPos.x,
        y: targetPos.y + 8 * unit,
        rx: (grade === 5 ? 162 : 122) * unit,
        ry: (grade === 5 ? 64 : 48) * unit,
        age: 0,
        life: grade === 5 ? 2.6 : 1.05,
        rot: 0,
        vrot: 1.9,
      });
    }
    // SS / EX: Retouched Kenney magic_02 caster seal under hero feet
    if (grade >= 4) {
      floorFx.push({
        key: 'magic2',
        kind: 'magic',
        x: heroPos.x,
        y: heroPos.y + 8 * unit,
        rx: (grade === 5 ? 104 : 88) * unit,
        ry: (grade === 5 ? 40 : 34) * unit,
        age: 0,
        life: grade === 5 ? 1.25 : 0.95,
        rot: 0,
        vrot: -2.2,
      });
    }
  }

  function spawnOrfxBurst(x, y, sheetKey, size, life, grade, seed, opts = {}) {
    const rng = makeRng(seed);
    const groundY = y + 10 * unit;
    sheets.push({
      key: sheetKey,
      x, y: y - 4 * unit,
      size: size * unit,
      age: 0, life,
      startFrame: 10,
      endFrame: 31,
      rot: rng.range(-0.35, 0.35),
    });

    // Crisp Kenney star_08 60ms hero flash + circle_03 shockwave
    addStamp('star8', x, y - 4 * unit, 0, 0, size * 0.42 * unit, size * 0.85 * unit, 0.16, { vrot: 4, alpha: 1 });
    floorFx.push({
      key: 'circle3',
      kind: 'shock',
      x, y: groundY,
      rx: size * 0.95 * unit,
      ry: size * 0.38 * unit,
      age: 0,
      life: 0.44,
      rot: 0,
      vrot: 0,
    });

    // Retouched Kenney cel-shaded smoke puffs rolling outward
    const sc = opts.grand ? 12 : 6 + grade;
    for (let i = 0; i < sc; i++) {
      const a = rng.range(-Math.PI, 0.25);
      const spd = rng.range(45, (opts.grand ? 180 : 125)) * unit;
      addStamp(
        i % 2 === 0 ? 'smoke4' : 'smoke7',
        x + rng.range(-12, 12) * unit,
        y + rng.range(-8, 8) * unit,
        Math.cos(a) * spd,
        Math.sin(a) * spd * 0.7 - 24 * unit,
        rng.range(24, 38) * unit,
        rng.range(48, opts.grand ? 86 : 64) * unit,
        rng.range(0.55, 1.05),
        { rot: rng.range(0, TAU), vrot: rng.range(-2.5, 2.5), drag: 2.8, buoy: 42 * unit, alpha: 0.82 },
      );
    }

    // Retouched Kenney flame tongues & spark stars
    const fc = opts.grand ? 14 : 6 + grade;
    for (let i = 0; i < fc; i++) {
      const a = rng.range(-Math.PI, 0.2);
      const spd = rng.range(60, (opts.grand ? 210 : 145)) * unit;
      addStamp(
        i % 3 === 0 ? 'star7' : 'flame2',
        x + rng.range(-8, 8) * unit,
        y - 4 * unit,
        Math.cos(a) * spd,
        Math.sin(a) * spd - 30 * unit,
        rng.range(18, 30) * unit,
        rng.range(8, 16) * unit,
        rng.range(0.26, 0.54),
        { rot: a + Math.PI * 0.5, vrot: rng.range(-4, 4), drag: 2.5, buoy: 35 * unit },
      );
    }

    if (opts.crater || grade >= 3) {
      floorFx.push({
        key: opts.grand ? 'scorch1' : 'scorch2',
        kind: 'scorch',
        x, y: groundY,
        rx: (opts.grand ? 164 : 118) * unit,
        ry: (opts.grand ? 62 : 46) * unit,
        age: 0,
        life: opts.grand ? 2.5 : 1.9,
        rot: rng.range(0, TAU),
        vrot: 0,
      });
    }
  }

  function spawnImpact(grade, tx, ty, angle, seed = 41, onBeat = null) {
    const rng = makeRng(seed + 71);
    const groundY = ty + 10 * unit;

    if (grade === 0) {
      spawnOrfxBurst(tx, ty, 'orfx1', 124, 0.62, 0, seed);
      return;
    }

    if (grade === 1) {
      addStamp('slash1', tx + Math.cos(angle) * 14 * unit, ty - 4 * unit, Math.cos(angle) * 90 * unit, Math.sin(angle) * 90 * unit, 52 * unit, 118 * unit, 0.28, { rot: angle - Math.PI * 0.5, drag: 3.5 });
      spawnOrfxBurst(tx + Math.cos(angle) * 10 * unit, ty, 'orfx3', 152, 0.68, 1, seed);
      return;
    }

    if (grade === 2) {
      // A: Retouched Kenney twirl_02 implosion -> open-RPGFXS(05) + 10-site retouched flame_02 ring!
      addStamp('twirl2', tx, ty - 4 * unit, 0, 0, 128 * unit, 22 * unit, 0.24, { vrot: 14, drag: 0 });
      addStamp('star8', tx, ty - 4 * unit, 0, 0, 28 * unit, 64 * unit, 0.16, { vrot: -4 });
      scheduled.push({
        delay: 0.18,
        run() {
          if (onBeat) onBeat({ kind: 'fire-ring', x: tx, y: ty, dmgMul: 0.68, shake: 4.8, stop: 0.036 });
          spawnOrfxBurst(tx, ty, 'orfx5', 168, 0.72, 2, seed + 11);
          const sites = 10;
          for (let k = 0; k < sites; k++) {
            const a = (k / sites) * TAU;
            addStamp(
              'flame2',
              tx + Math.cos(a) * 62 * unit,
              groundY + Math.sin(a) * 24 * unit - 10 * unit,
              Math.cos(a) * 30 * unit,
              -42 * unit,
              34 * unit,
              46 * unit,
              0.56,
              { rot: 0, drag: 2.4, buoy: 30 * unit },
            );
          }
        },
      });
      return;
    }

    if (grade === 3) {
      // S: open-RPGFXS(03) -> Retouched Kenney scorch_02 + rising multi-stack flame_01/flame_04 pillar!
      spawnOrfxBurst(tx, ty, 'orfx3', 148, 0.62, 3, seed, { crater: true });
      scheduled.push({
        delay: 0.14,
        run() {
          if (onBeat) onBeat({ kind: 'flame-pillar', x: tx, y: ty, dmgMul: 0.74, shake: 5.8, stop: 0.044 });
          for (let k = 0; k < 10; k++) {
            addStamp(
              k % 2 === 0 ? 'flame1' : 'flame4',
              tx + rng.range(-10, 10) * unit,
              groundY - k * 14 * unit,
              rng.range(-14, 14) * unit,
              -155 * unit,
              (58 - k * 2.5) * unit,
              (74 - k * 2) * unit,
              0.52 + k * 0.03,
              { rot: rng.range(-0.18, 0.18), drag: 1.8, buoy: 65 * unit },
            );
          }
          spawnOrfxBurst(tx, ty - 16 * unit, 'orfx5', 178, 0.72, 3, seed + 19, { crater: true });
        },
      });
      return;
    }

    if (grade === 4) {
      // SS: open-RPGFXS(03) -> TWO plunging retouched Kenney fire meteors -> double open-RPGFXS(05)!
      spawnOrfxBurst(tx, ty, 'orfx3', 136, 0.56, 4, seed);
      const specs = [
        { dx: -26 * unit, dy: -8 * unit, delay: 0.06, size: 74 * unit, s: seed + 31 },
        { dx: 28 * unit,  dy: 10 * unit, delay: 0.28, size: 80 * unit, s: seed + 47 },
      ];
      for (const sp of specs) {
        scheduled.push({
          delay: sp.delay,
          run() {
            const mx = tx + sp.dx, my = ty + sp.dy;
            const sx = mx - 135 * unit, sy = my - 215 * unit;
            meteors.push({
              sx, sy, tx: mx, ty: my, x: sx, y: sy,
              size: sp.size, grade: 4, grand: false,
              age: 0, dur: 0.34, seed: sp.s, emitAcc: 0,
              onHit() {
                if (onBeat) onBeat({ kind: 'meteor-hit', x: mx, y: my, dmgMul: 0.58, shake: 6.4, stop: 0.045 });
                spawnOrfxBurst(mx, my, 'orfx5', 196, 0.76, 4, sp.s, { crater: true });
              },
            });
          },
        });
      }
      return;
    }

    // EX: twirl_02 implosion -> HUGE plunging retouched Grand Meteor -> GIANT open-RPGFXS(05) + circle_03 dome + outer flame ring!
    addStamp('twirl2', tx, ty - 4 * unit, 0, 0, 152 * unit, 24 * unit, 0.28, { vrot: 16, drag: 0 });
    addStamp('star7', tx, ty - 4 * unit, 0, 0, 32 * unit, 78 * unit, 0.16, { vrot: 5 });
    scheduled.push({
      delay: 0.12,
      run() {
        const sx = tx - 165 * unit, sy = ty - 245 * unit;
        meteors.push({
          sx, sy, tx, ty, x: sx, y: sy,
          size: 108 * unit, grade: 5, grand: true,
          age: 0, dur: 0.38, seed: seed + 61, emitAcc: 0,
          onHit() {
            if (onBeat) onBeat({ kind: 'ex-climax', x: tx, y: ty, dmgMul: 0.95, shake: 8.8, stop: 0.068, grand: true });
            spawnOrfxBurst(tx, ty, 'orfx5', 258, 0.88, 5, seed + 73, { grand: true, crater: true });
            addStamp('circle3', tx, ty - 14 * unit, 0, 0, 62 * unit, 232 * unit, 0.44, { drag: 0, alpha: 0.92 });
            const sites = 14;
            for (let k = 0; k < sites; k++) {
              const a = (k / sites) * TAU;
              addStamp(
                'flame2',
                tx + Math.cos(a) * 86 * unit,
                groundY + Math.sin(a) * 34 * unit - 12 * unit,
                Math.cos(a) * 44 * unit,
                -56 * unit,
                40 * unit,
                56 * unit,
                0.68,
                { drag: 2.2, buoy: 35 * unit },
              );
            }
          },
        });
      },
    });
  }

  function emitFlightTrail(x, y, angle, grade, sizeMul, seed, dt) {
    const rng = makeRng(Math.floor(seed * 83 + clock * 180));
    const rate = (26 + grade * 4) * dt;
    const count = Math.floor(rate) + (rng.chance(rate % 1) ? 1 : 0);
    const bx = -Math.cos(angle), by = -Math.sin(angle);
    for (let i = 0; i < count; i++) {
      addStamp(
        rng.chance(0.35) ? 'smoke4' : (rng.chance(0.5) ? 'fire1' : 'flame2'),
        x + bx * 10 * unit + rng.range(-6, 6) * unit,
        y + by * 10 * unit + rng.range(-6, 6) * unit,
        bx * rng.range(24, 64) * unit + rng.range(-16, 16) * unit,
        by * rng.range(24, 64) * unit - rng.range(8, 24) * unit,
        (16 + grade * 2.2) * sizeMul * unit,
        (28 + grade * 3.0) * sizeMul * unit,
        rng.range(0.22, 0.42),
        { rot: rng.range(0, TAU), vrot: rng.range(-4, 4), drag: 2.6, buoy: 28 * unit, alpha: 0.88 },
      );
    }
  }

  function update(dt) {
    if (dt <= 0) return;
    clock += dt;

    for (let i = scheduled.length - 1; i >= 0; i--) {
      scheduled[i].delay -= dt;
      if (scheduled[i].delay <= 0) scheduled.splice(i, 1)[0].run();
    }
    for (let i = sheets.length - 1; i >= 0; i--) {
      sheets[i].age += dt;
      if (sheets[i].age >= sheets[i].life) sheets.splice(i, 1);
    }
    for (let i = floorFx.length - 1; i >= 0; i--) {
      const f = floorFx[i];
      f.age += dt;
      f.rot += f.vrot * dt;
      if (f.age >= f.life) floorFx.splice(i, 1);
    }
    for (let i = stamps.length - 1; i >= 0; i--) {
      const s = stamps[i];
      s.age += dt;
      if (s.age >= s.life) { stamps.splice(i, 1); continue; }
      const damp = Math.exp(-s.drag * dt);
      s.vx *= damp;
      s.vy = s.vy * damp - s.buoy * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.rot += s.vrot * dt;
    }
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.age += dt;
      const u = clamp(m.age / m.dur);
      const k = u * 0.65 + u * u * 0.35;
      const px = m.x, py = m.y;
      m.x = m.sx + (m.tx - m.sx) * k;
      m.y = m.sy + (m.ty - m.sy) * k;
      const ang = Math.atan2(m.y - py, m.x - px);
      m.emitAcc += dt * (m.grand ? 58 : 42);
      while (m.emitAcc >= 1) {
        m.emitAcc -= 1;
        const rng = makeRng(Math.floor(m.seed * 19 + clock * 700 + m.emitAcc * 11));
        addStamp(
          rng.chance(0.45) ? 'smoke7' : 'fire1',
          m.x - Math.cos(ang) * m.size * 0.25 + rng.range(-10, 10) * unit,
          m.y - Math.sin(ang) * m.size * 0.25 + rng.range(-10, 10) * unit,
          -Math.cos(ang) * 28 * unit + rng.range(-18, 18) * unit,
          -Math.sin(ang) * 28 * unit - 18 * unit,
          m.size * 0.42,
          m.size * 0.72,
          rng.range(0.32, 0.58),
          { rot: rng.range(0, TAU), vrot: rng.range(-3, 3), drag: 2.2, buoy: 28 * unit, alpha: 0.86 },
        );
      }
      if (u >= 1) {
        meteors.splice(i, 1);
        if (m.onHit) m.onHit();
      }
    }
  }

  function drawBack(ctx) {
    if (!assetsCache) return;
    for (const f of floorFx) {
      const img = assetsCache[f.key];
      if (!img) continue;
      const t = f.age / f.life;
      ctx.save();
      ctx.translate(f.x, f.y);
      if (f.kind === 'magic') {
        const env = t < 0.14 ? outCubic(t / 0.14) : (t > 0.78 ? clamp((1 - t) / 0.22) : 1);
        const sc = 0.76 + 0.24 * Math.min(1, t / 0.16);
        ctx.globalAlpha = env * 0.94;
        ctx.scale(sc, sc * (f.ry / Math.max(1, f.rx)));
        ctx.rotate(f.rot);
        ctx.drawImage(img, -f.rx * 0.5, -f.rx * 0.5, f.rx, f.rx);
      } else if (f.kind === 'shock') {
        const e = outQuart(t);
        ctx.globalAlpha = Math.pow(1 - t, 1.15) * 0.92;
        ctx.scale(1, f.ry / Math.max(1, f.rx));
        const sz = f.rx * (0.28 + 0.72 * e);
        ctx.drawImage(img, -sz * 0.5, -sz * 0.5, sz, sz);
      } else {
        const a = t < 0.08 ? t / 0.08 : Math.pow(1 - (t - 0.08) / 0.92, 1.15);
        ctx.globalAlpha = a * 0.90;
        ctx.scale(1, f.ry / Math.max(1, f.rx));
        ctx.rotate(f.rot);
        ctx.drawImage(img, -f.rx * 0.5, -f.rx * 0.5, f.rx, f.rx);
      }
      ctx.restore();
    }
  }

  function drawProjectile(ctx, x, y, angle, grade, sizeMul = 1, seed = 41) {
    if (!assetsCache) return;
    const g = CC0_GRADES[clamp(grade, 0, 5) | 0];
    const sz = g.orbSize * sizeMul * unit;
    const fireImg = assetsCache[grade === 1 ? 'flame4' : 'fire1'];
    const starImg = assetsCache['star7'];
    const satImg = assetsCache['fire1'];

    const sats = [];
    if (g.satCount > 0) {
      const rx = sz * 0.38, ry = sz * 0.54;
      const cosA = Math.cos(angle - 0.25), sinA = Math.sin(angle - 0.25);
      for (let k = 0; k < g.satCount; k++) {
        const oa = clock * (8.0 + grade * 0.7) + (k / g.satCount) * TAU + seed;
        const depth = Math.sin(oa);
        const lx = Math.cos(oa) * rx, ly = depth * ry;
        sats.push({
          x: x + lx * cosA - ly * sinA,
          y: y + lx * sinA + ly * cosA,
          sz: (24 + grade * 2.2) * sizeMul * unit * (0.86 + 0.16 * (depth * 0.5 + 0.5)),
          depth,
          k,
        });
      }
    }

    const drawSat = (st) => {
      if (!satImg) return;
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.rotate(clock * 8 + st.k * 2);
      ctx.drawImage(satImg, -st.sz * 0.5, -st.sz * 0.5, st.sz, st.sz);
      ctx.restore();
    };

    for (const st of sats) if (st.depth < 0) drawSat(st);

    ctx.save();
    ctx.translate(x, y);
    if ((grade === 3 || grade === 5) && starImg) {
      ctx.save();
      ctx.rotate(clock * 3.4);
      const ss = sz * (grade === 5 ? 1.45 : 1.25);
      ctx.drawImage(starImg, -ss * 0.5, -ss * 0.5, ss, ss);
      ctx.restore();
    }
    if (fireImg) {
      ctx.rotate(grade === 1 ? angle + Math.PI * 0.5 : clock * 6.5);
      const drawW = grade === 1 ? sz * 1.15 : sz;
      const drawH = grade === 1 ? sz * 1.48 : sz;
      ctx.drawImage(fireImg, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
    }
    ctx.restore();

    for (const st of sats) if (st.depth >= 0) drawSat(st);
  }

  function drawFront(ctx) {
    if (!assetsCache) return;

    // 1) Retouched Kenney physics stamps (smoke first, then flames/stars/slashes)
    for (const pass of [0, 1]) {
      for (const s of stamps) {
        const isSmoke = s.key === 'smoke4' || s.key === 'smoke7';
        if ((pass === 0) !== isSmoke) continue;
        const img = assetsCache[s.key];
        if (!img) continue;
        const t = s.age / s.life;
        const sz = s.size0 + (s.size1 - s.size0) * outCubic(t);
        const a = (t < 0.12 ? t / 0.12 : Math.pow(1 - (t - 0.12) / 0.88, 1.2)) * s.alpha;
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.globalAlpha = clamp(a);
        if (s.additive) ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(img, -sz * 0.5, -sz * 0.5, sz, sz);
        ctx.restore();
      }
    }

    // 2) Retouched open-RPGFXS smooth cel-shaded cartoon explosion sheets!
    for (const sh of sheets) {
      const img = assetsCache[sh.key];
      if (!img) continue;
      const t = clamp(sh.age / sh.life);
      const fr = Math.min(sh.endFrame, Math.floor(sh.startFrame + t * (sh.endFrame - sh.startFrame + 1)));
      const cols = 8, cw = img.width / 8, ch = img.height / 7;
      const col = fr % cols, row = Math.floor(fr / cols);
      ctx.save();
      ctx.translate(sh.x, sh.y);
      ctx.rotate(sh.rot);
      ctx.globalAlpha = t > 0.82 ? (1 - t) / 0.18 : 1;
      ctx.drawImage(img, col * cw, row * ch, cw, ch, -sh.size * 0.5, -sh.size * 0.5, sh.size, sh.size);
      ctx.restore();
    }

    // 3) Plunging retouched Kenney Meteors
    for (const m of meteors) {
      const flameImg = assetsCache['flame4'];
      const fireImg = assetsCache['fire1'];
      const starImg = assetsCache['star8'];
      const ang = Math.atan2(m.ty - m.sy, m.tx - m.sx);
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(ang + Math.PI * 0.5);
      if (flameImg) ctx.drawImage(flameImg, -m.size * 0.62, -m.size * 0.30, m.size * 1.24, m.size * 1.65);
      if (fireImg) ctx.drawImage(fireImg, -m.size * 0.45, -m.size * 0.45, m.size * 0.90, m.size * 0.90);
      if (starImg) ctx.drawImage(starImg, -m.size * 0.36, -m.size * 0.42, m.size * 0.72, m.size * 0.72);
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
    count() { return sheets.length + stamps.length + floorFx.length + meteors.length; },
  };
}
