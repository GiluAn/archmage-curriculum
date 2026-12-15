/**
 * MapleStory-inspired 2D Cel-Shaded Fireball VFX Engine (C -> EX)
 * Built directly from the 137-source VFX Research Archive (public/vfx-research/):
 * - Riot VFX Style Guide & VFX Apprentice: 3-tier Value Hierarchy (dark smoke / mid flame / white core)
 * - CLIP STUDIO TIPS #4514 / #4552 / #7666 / #8068: Dark ink contour, internal negative-space tears, geometric magic circles
 * - DucVuFX / Ivan Boyko / RTFX / Ansimuz: SML asymmetric silhouettes, S-curve flame advection, center-out erosion dissolve
 * - MapleStory 5th V-Matrix & 6th HEXA Origin / FF Fire->Firaja / LoL / Soul Strike: True 6-tier structural escalation
 */

export const MAPLE_GRADES = [
  {
    index: 0, code: 'C', rank: '초급', color: '#8fd16a',
    title: '파이어 애로우', subtitle: '기초 술식 / 단발 화염탄',
    arc: 14, shake: 2.2, scale: 0.92,
  },
  {
    index: 1, code: 'B', rank: '중급', color: '#4fb4ff',
    title: '블레이즈 볼트', subtitle: '쌍위성 호위 / 충격파 +15%',
    arc: 22, shake: 3.4, scale: 1.04,
  },
  {
    index: 2, code: 'A', rank: '상급', color: '#c98bff',
    title: '이그나이트 필러', subtitle: '충격 콘 비행 / 불기둥 + 화상',
    arc: 26, shake: 5.0, scale: 1.14,
  },
  {
    index: 3, code: 'S', rank: '특급', color: '#ffad42',
    title: '블루코어 노바', subtitle: '고온 백청 코어 / 지속 용암 장판',
    arc: 28, shake: 6.8, scale: 1.22,
  },
  {
    index: 4, code: 'SS', rank: '초월', color: '#ff5c7a',
    title: '피닉스 유성군', subtitle: '초월 오라 / 천공 마법진 3연 유성',
    arc: 20, shake: 9.2, scale: 1.28,
  },
  {
    index: 5, code: 'EX', rank: '신화', color: '#ffe97a',
    title: '금주: 태양신 강림', subtitle: '삼중 금주 마법진 / 태양 왕관 대폭발',
    arc: 16, shake: 12.0, scale: 1.36,
  },
];

// ============================================================================
// Palettes (Hue-Shifted 5-band MapleStory Cel Shading: Ink -> Outer -> Mid -> Hot -> Core)
// ============================================================================
const PALETTES = {
  classic: {
    ink:   [44, 9, 14],      // crisp dark crimson-umber anime ink
    outer: [194, 30, 22],    // deep scarlet flame rim
    mid:   [255, 102, 18],   // signature Maple vivid orange
    hot:   [255, 214, 64],   // luminous amber-gold
    core:  [255, 253, 234],  // incandescent white-cream core
    glow:  'rgba(255, 118, 28, 0.34)',
    ring:  '#ffae3c',
    ring2: '#ffe994',
    spark: '#ffe478',
  },
  ignite: {
    ink:   [48, 8, 28],
    outer: [198, 26, 48],
    mid:   [255, 92, 26],
    hot:   [255, 206, 72],
    core:  [255, 250, 236],
    glow:  'rgba(255, 86, 56, 0.38)',
    ring:  '#ff8a5c',
    ring2: '#e4b4ff',
    spark: '#ffd87a',
  },
  bluecore: {
    // S-grade: fiery crimson-orange outer body with searing white-cyan inner plasma core
    // (preserves fire identity while delivering unmistakable S-grade core color shift)
    ink:   [34, 12, 30],
    outer: [212, 42, 24],
    mid:   [255, 122, 24],
    hot:   [118, 226, 255],
    core:  [244, 254, 255],
    glow:  'rgba(255, 146, 54, 0.40)',
    ring:  '#ffbe4f',
    ring2: '#8ae8ff',
    spark: '#a8f2ff',
  },
  transcend: {
    // SS-grade: deep rose-crimson transcendence fire with scorching gold core
    ink:   [46, 6, 24],
    outer: [216, 24, 68],
    mid:   [255, 84, 42],
    hot:   [255, 212, 82],
    core:  [255, 254, 242],
    glow:  'rgba(255, 68, 98, 0.44)',
    ring:  '#ff6688',
    ring2: '#ffe27c',
    spark: '#ff9cb4',
  },
  solar: {
    // EX-grade: Mythic Sun-God crimson-gold plasma with radiant white-gold core
    ink:   [56, 14, 10],
    outer: [224, 52, 18],
    mid:   [255, 148, 22],
    hot:   [255, 234, 96],
    core:  [255, 255, 246],
    glow:  'rgba(255, 204, 62, 0.48)',
    ring:  '#ffe36e',
    ring2: '#fff7c4',
    spark: '#fff098',
  },
};

function paletteForGrade(grade) {
  if (grade <= 1) return 'classic';
  if (grade === 2) return 'ignite';
  if (grade === 3) return 'bluecore';
  if (grade === 4) return 'transcend';
  return 'solar';
}

// ============================================================================
// Deterministic Fast 2D Value Noise & FBM (Zero external dependencies)
// ============================================================================
function hash2(ix, iy, seed) {
  let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function smooth(t) {
  return t * t * (3 - 2 * t);
}

function vnoise(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smooth(x - ix);
  const fy = smooth(y - iy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

function fbm(x, y, seed, octaves = 3) {
  let sum = 0;
  let amp = 0.54;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += vnoise(x * freq, y * freq, seed + i * 31) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.04;
  }
  return sum / norm;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function makeRng(seed) {
  let s = (seed * 1664525 + 1013904223) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ============================================================================
// Cel-Field Sprite Rasterizer (Quantized MapleStory Cel Bands + Crisp Dark Ink Outline)
// ============================================================================
function rasterizeCelField(w, h, pal, sampleFn, inkThickness = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;

  // Band map: 0 = empty, 1 = outer, 2 = mid (vivid orange), 3 = hot (luminous gold), 4 = core (white)
  // Tuned for rich MapleStory orange-gold-white ratio (thin crisp scarlet rim, generous bright orange/gold body!)
  const bands = new Uint8Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const v = sampleFn(x, y);
      let b = 0;
      if (v > 0.72) b = 4;
      else if (v > 0.48) b = 3;
      else if (v > 0.25) b = 2;
      else if (v > 0.15) b = 1;
      bands[y * w + x] = b;
    }
  }

  const colors = [null, pal.outer, pal.mid, pal.hot, pal.core];

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const b = bands[idx];
      const o = idx * 4;
      if (b > 0) {
        const c = colors[b];
        data[o] = c[0];
        data[o + 1] = c[1];
        data[o + 2] = c[2];
        data[o + 3] = 255;
      } else {
        // Check neighborhood for crisp dark anime ink contour
        let near = false;
        const r = inkThickness;
        for (let dy = -r; dy <= r && !near; dy++) {
          const ny = y + dy;
          if (ny < 0 || ny >= h) continue;
          for (let dx = -r; dx <= r; dx++) {
            if (dx * dx + dy * dy > r * r + 1) continue;
            const nx = x + dx;
            if (nx < 0 || nx >= w) continue;
            if (bands[ny * w + nx] > 0) {
              near = true;
              break;
            }
          }
        }
        if (near) {
          data[o] = pal.ink[0];
          data[o + 1] = pal.ink[1];
          data[o + 2] = pal.ink[2];
          data[o + 3] = 232;
        }
      }
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas;
}

// ============================================================================
// Lazy Pre-Baked 12fps MapleStory Cel-Art Sprite Bank
// ============================================================================
const spriteCache = {
  ready: false,
  comet: {},
  burst: {},
  pillar: {},
  lick: {},
  smoke: [],
};

function ensureSpriteBank() {
  if (spriteCache.ready || typeof document === 'undefined') return;
  spriteCache.ready = true;

  const palKeys = Object.keys(PALETTES);

  // 1) Comet Projectile Frames (8 frames looping, nose facing +X at x=0.73w, center y=0.5h)
  // Sharp aerodynamic flame head + S-curve advected cel-shaded flame mane + internal tears + break-off droplets
  for (const key of palKeys) {
    const pal = PALETTES[key];
    const frames = [];
    const W = 136, H = 84;
    for (let f = 0; f < 8; f++) {
      const phase = (f / 8) * Math.PI * 2;
      const scroll = f * 1.15;
      const c = rasterizeCelField(W, H, pal, (px, py) => {
        // Normalized coords: head center at (0.72, 0.5)
        const nx = (px - W * 0.72) / (H * 0.36);
        const ny = (py - H * 0.5) / (H * 0.36);

        // Front aerodynamic teardrop head
        let headVal = 0;
        if (nx >= -0.35) {
          const sx = nx * 0.92;
          const sy = ny * (nx > 0 ? 1.0 + nx * 0.45 : 1.0);
          const d = Math.hypot(sx, sy);
          headVal = 1.08 - d * 1.12;
        }

        // Streaming cel-shaded flame mane to the left (-X) with S-curve wave
        let tailVal = 0;
        if (nx < 0.28) {
          const t = clamp(-nx / 3.15, 0, 1); // 0 at head, 1 at far tail tip
          // Undulating S-curve spine
          const spineY = Math.sin(t * 5.6 + phase) * (0.20 + t * 0.34);
          const halfW = (0.94 - t * 0.84) * (1.0 + 0.16 * Math.sin(t * 7.5 - phase));
          const dy = Math.abs(ny - spineY);
          const base = 1.0 - dy / Math.max(0.06, halfW);

          // Wind-advected multi-octave flame noise (periodic via cos/sin phase blend)
          const n1 = fbm(nx * 2.2 + scroll, ny * 2.8 + Math.sin(phase) * 0.35, 11, 3);
          const n2 = fbm(nx * 3.8 + scroll * 1.5, ny * 3.8 - Math.cos(phase) * 0.4, 29, 2);

          // Upper & lower licking flame fins
          const finWave = Math.sin(nx * 4.5 + phase * 2) * 0.24;
          tailVal = (base + (n1 - 0.44) * 0.92 + finWave * t) * (1.0 - t * 0.78);

          // CLIP STUDIO #4514 internal negative-space flame tears in mid-tail
          if (t > 0.24 && t < 0.86 && n2 < 0.34 && Math.abs(ny - spineY) > 0.10) {
            tailVal -= (0.34 - n2) * 2.2;
          }

          // Detached break-off flame droplets shedding near tail tip
          if (t > 0.55 && t < 0.96) {
            const drop = fbm(nx * 4.4 + scroll * 1.35, ny * 4.2, 71, 2);
            if (drop > 0.68 && Math.abs(ny - spineY) < 0.72) {
              tailVal = Math.max(tailVal, (drop - 0.58) * 2.4 * (1 - (t - 0.55) * 1.2));
            }
          }
        }

        // Combine head & tail smoothly, keeping bright hot core centered slightly forward
        let v = Math.max(headVal, tailVal);
        const coreDist = Math.hypot((nx - 0.08) * 1.05, ny * 1.12);
        const coreBoost = Math.max(0, 1.0 - coreDist * 1.55) * 0.36;
        v += coreBoost;
        // Edge soft-guard so ink never clips canvas border
        const bx = Math.min(px, W - 1 - px);
        const by = Math.min(py, H - 1 - py);
        const border = clamp(Math.min(bx, by) / 5, 0, 1);
        return v * border;
      }, 1);
      frames.push(c);
    }
    spriteCache.comet[key] = frames;
  }

  // 2) Asymmetric SML Cel-Shaded Explosion Frames (12 frames: Fast-in -> Lush Billowing SML Burst -> Center-Out Erosion)
  // Large 164x164 canvas with generous margin & radial envelope so flame tips NEVER clip flat against square edges!
  const lobes = [
    { a: 0.18, d: 0.08, r: 0.46 },  // Big central core billow
    { a: 2.25, d: 0.26, r: 0.34 },  // Medium upper-left billow
    { a: 4.18, d: 0.27, r: 0.33 },  // Medium lower-left billow
    { a: 5.55, d: 0.25, r: 0.32 },  // Medium right billow
    { a: 1.05, d: 0.38, r: 0.23 },  // Small top-right tongue
    { a: 3.15, d: 0.39, r: 0.21 },  // Small left tongue
    { a: 4.95, d: 0.36, r: 0.22 },  // Small bottom tongue
  ];

  for (const key of palKeys) {
    const pal = PALETTES[key];
    const frames = [];
    const S = 164;
    for (let f = 0; f < 12; f++) {
      const t = f / 11; // 0 .. 1
      const expand = 0.34 + 0.66 * (1 - Math.pow(1 - Math.min(1, t * 2.2), 2.3));
      const erode = Math.max(0, (t - 0.34) / 0.66);

      const c = rasterizeCelField(S, S, pal, (px, py) => {
        // Generous margin: radius 1.0 sits well inside canvas (at 34% of S -> max extent ~92% of half-width)
        const nx = (px - S * 0.5) / (S * 0.33);
        const ny = (py - S * 0.5) / (S * 0.33);
        const r = Math.hypot(nx, ny);
        if (r > 1.38) return 0;
        const ang = Math.atan2(ny, nx);

        // Smooth union of billowing MapleStory fire lobes
        let field = 0;
        for (let i = 0; i < lobes.length; i++) {
          const lb = lobes[i];
          const lx = Math.cos(lb.a + t * 0.22) * lb.d * expand;
          const ly = Math.sin(lb.a + t * 0.22) * lb.d * expand - t * 0.08;
          const dist = Math.hypot(nx - lx, ny - ly);
          const rad = lb.r * (0.74 + expand * 0.48);
          const v = 1.0 - dist / rad;
          if (v > field) field = v;
        }

        // Tapered pointed MapleStory flame petals (7-fold asymmetric burst!)
        const petal = Math.pow(Math.max(0, Math.cos(ang * 3.5 + 0.5)), 2.4) * 0.24
                    + Math.pow(Math.max(0, Math.sin(ang * 5.0 - 0.3)), 3.0) * 0.16;
        const n = fbm(nx * 2.4 + t * 1.2, ny * 2.4 - t * 1.6, 53, 3);
        // Radial soft falloff guarantees natural pointed flame tips with ZERO flat square edges!
        const radialMask = clamp(1.0 - Math.pow(r / 1.34, 2.8), 0, 1);
        let val = (field + petal * (1 - t * 0.45) + (n - 0.42) * 0.52) * radialMask;

        // Lush incandescent gold/white center on peak frames 0~4
        const coreGlow = Math.max(0, 1.0 - r * 1.15) * (0.58 - t * 0.45);
        val += Math.max(0, coreGlow);

        // Center-out negative-space erosion after peak (frames 4~11)
        if (erode > 0) {
          const innerHole = 1.0 - r / (0.14 + erode * 0.88);
          const nErode = fbm(nx * 3.4 - t * 1.5, ny * 3.4 + t * 1.3, 97, 3);
          val -= Math.max(0, innerHole) * (1.15 + erode * 0.85);
          val -= erode * (0.48 + (1 - nErode) * 0.78);
        }

        return val;
      }, 1);
      frames.push(c);
    }
    spriteCache.burst[key] = frames;
  }

  // 3) Dark Cel-Shaded Smoke Cloud Frames (10 frames - lush billowing dark clouds framing the bright fire!)
  const smokePal = {
    ink:   [16, 10, 22],
    outer: [36, 24, 46],
    mid:   [62, 42, 68],
    hot:   [108, 58, 58],
    core:  [172, 82, 46],
  };
  {
    const S = 148;
    for (let f = 0; f < 10; f++) {
      const t = f / 9;
      const expand = 0.42 + 0.58 * Math.pow(t, 0.52);
      const erode = Math.max(0, (t - 0.42) / 0.58);
      const c = rasterizeCelField(S, S, smokePal, (px, py) => {
        const nx = (px - S * 0.5) / (S * 0.34);
        const ny = (py - S * 0.5) / (S * 0.34) + t * 0.16;
        const r = Math.hypot(nx, ny);
        if (r > 1.38) return 0;
        let field = 0;
        for (let i = 0; i < lobes.length; i++) {
          const lb = lobes[i];
          const lx = Math.cos(lb.a + 0.65) * lb.d * 1.24 * expand;
          const ly = Math.sin(lb.a + 0.65) * lb.d * 1.12 * expand;
          const v = 1.0 - Math.hypot(nx - lx, ny - ly) / (lb.r * (0.90 + expand * 0.45));
          if (v > field) field = v;
        }
        const n = fbm(nx * 2.2, ny * 2.2 + t * 1.3, 131, 3);
        const radialMask = clamp(1.0 - Math.pow(r / 1.34, 2.8), 0, 1);
        let val = (field + (n - 0.45) * 0.48) * radialMask;
        const coolCap = f <= 1 ? 0.74 : f <= 3 ? 0.52 : 0.42;
        val = Math.min(val, coolCap);
        if (erode > 0) {
          const hole = 1.0 - r / (0.20 + erode * 0.85);
          val -= Math.max(0, hole) * 0.90 + erode * (0.42 + (1 - n) * 0.60);
        }
        return val;
      }, 1);
      spriteCache.smoke.push(c);
    }
  }

  // 4) MapleStory Roaring Flame Pillar (불기둥 - 10 frames, bold helical orange-gold-white roaring spire!)
  for (const key of ['classic', 'ignite', 'bluecore', 'transcend', 'solar']) {
    const pal = PALETTES[key];
    const frames = [];
    const W = 112, H = 172;
    for (let f = 0; f < 10; f++) {
      const t = f / 9;
      const rise = Math.min(1, 0.35 + t * 2.4);
      const decay = Math.max(0, (t - 0.48) / 0.52);
      const c = rasterizeCelField(W, H, pal, (px, py) => {
        const nx = (px - W * 0.5) / (W * 0.30);
        const hNorm = 1.0 - py / H;
        if (hNorm > rise * 1.04 || hNorm < 0.03) return 0;

        // Bold helical S-curve swirl ascending skyward
        const swirl = Math.sin(hNorm * 6.0 - t * 8.5) * (0.14 + hNorm * 0.22);
        const baseFlare = hNorm < 0.24 ? (0.24 - hNorm) * 1.9 : 0;
        const halfW = (0.82 - hNorm * 0.62 + baseFlare) * (1.0 - decay * 0.48);
        const dx = Math.abs(nx - swirl);
        const n = fbm(nx * 2.4, hNorm * 3.8 - t * 5.0, 173, 3);
        const nCut = fbm(nx * 4.2, hNorm * 5.2 - t * 6.2, 211, 2);

        let val = (1.0 - dx / Math.max(0.08, halfW)) + (n - 0.40) * 0.68;
        // Luminous central orange-gold-white energy spine
        val += Math.max(0, 1 - dx * 1.8) * (1 - hNorm * 0.55) * 0.42;
        if (nCut < 0.32 && hNorm > 0.20 && dx > 0.14) {
          val -= (0.32 - nCut) * 2.0;
        }
        const hMask = clamp((hNorm - 0.03) / 0.08, 0, 1) * clamp((rise * 1.02 - hNorm) / 0.18, 0, 1);
        const xMask = clamp(1.0 - Math.pow(Math.abs(nx) / 1.48, 3.0), 0, 1);
        val = val * hMask * xMask - decay * (0.44 + (1 - nCut) * 0.60);
        return val;
      }, 1);
      frames.push(c);
    }
    spriteCache.pillar[key] = frames;
  }

  // 5) Looping Ground Flame Lick (8 frames, for Burn debuff & Lava Burn Zones)
  for (const key of palKeys) {
    const pal = PALETTES[key];
    const frames = [];
    const W = 54, H = 64;
    for (let f = 0; f < 8; f++) {
      const ph = (f / 8) * Math.PI * 2;
      const c = rasterizeCelField(W, H, pal, (px, py) => {
        const nx = (px - W * 0.5) / (W * 0.36);
        const hNorm = 1.0 - py / H;
        const sway = Math.sin(hNorm * 4.8 - ph) * (0.14 + hNorm * 0.34);
        const halfW = Math.max(0.06, 0.88 - hNorm * 0.86);
        const dx = Math.abs(nx - sway);
        const n = fbm(nx * 2.6, hNorm * 3.4 - f * 0.7, 251, 2);
        let val = (1.0 - dx / halfW) + (n - 0.46) * 0.68;
        val *= clamp(hNorm / 0.12, 0, 1) * clamp((0.96 - hNorm) / 0.18, 0, 1);
        const border = clamp(Math.min(px, W - 1 - px, py, H - 1 - py) / 3, 0, 1);
        return val * border;
      }, 1);
      frames.push(c);
    }
    spriteCache.lick[key] = frames;
  }
}

// ============================================================================
// Crisp Geometric MapleStory Magic Circle & Impact Flash Painters
// ============================================================================
function drawStarPolygon(ctx, rOuter, rInner, points, rot = 0) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = rot + (i * Math.PI) / points;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawRegularPoly(ctx, r, sides, rot = 0) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = rot + (i * Math.PI * 2) / sides;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawMapleMagicCircle(ctx, x, y, radius, grade, t, alpha, flatScaleY = 0.44, tiltAngle = 0) {
  if (alpha <= 0.01 || radius <= 2) return;
  const pal = PALETTES[paletteForGrade(grade)];
  ctx.save();
  ctx.translate(x, y);
  if (tiltAngle) ctx.rotate(tiltAngle);
  ctx.scale(1, flatScaleY);
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.globalCompositeOperation = 'lighter';

  const rot1 = t * (1.2 + grade * 0.25);
  const rot2 = -t * (1.6 + grade * 0.3);

  // Subtle colored halo stroke (NOT an opaque disc!)
  ctx.strokeStyle = pal.ring;
  ctx.lineWidth = Math.max(2.2, radius * 0.085);
  ctx.globalAlpha = clamp(alpha * 0.32, 0, 1);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp outer circle
  ctx.globalAlpha = clamp(alpha * 0.95, 0, 1);
  ctx.strokeStyle = pal.ring;
  ctx.lineWidth = Math.max(1.5, radius * 0.036);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Inner circle for B+
  if (grade >= 1) {
    ctx.strokeStyle = pal.ring2;
    ctx.lineWidth = Math.max(1.1, radius * 0.025);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.78, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Geometric rune polygon scaled by grade
  ctx.strokeStyle = pal.ring2;
  ctx.lineWidth = Math.max(1.2, radius * 0.028);
  if (grade === 0) {
    // C: crisp 4-point arcane diamond
    drawRegularPoly(ctx, radius * 0.76, 4, rot1);
    ctx.stroke();
  } else if (grade === 1) {
    // B: counter-rotated twin squares (8-corner star)
    drawRegularPoly(ctx, radius * 0.78, 4, rot1);
    ctx.stroke();
    drawRegularPoly(ctx, radius * 0.78, 4, rot1 + Math.PI / 4);
    ctx.stroke();
  } else if (grade === 2 || grade === 3) {
    // A/S: classic MapleStory 6-point hexagram + inner ring
    drawRegularPoly(ctx, radius * 0.80, 3, rot1);
    ctx.stroke();
    drawRegularPoly(ctx, radius * 0.80, 3, rot1 + Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.44, 0, Math.PI * 2);
    ctx.stroke();
  } else if (grade === 4) {
    // SS: 8-point transcendence star + outer arcane ticks
    drawStarPolygon(ctx, radius * 0.94, radius * 0.46, 8, rot1);
    ctx.stroke();
    drawRegularPoly(ctx, radius * 0.74, 6, rot2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.36, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // EX: Triple-layer Forbidden Sun-Crown Circle (12-point solar crown + rune ticks + inner hexagram)
    ctx.strokeStyle = '#ffe36e';
    ctx.lineWidth = Math.max(1.5, radius * 0.032);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.14, 0, Math.PI * 2);
    ctx.stroke();

    // 12 outer solar crown spikes
    drawStarPolygon(ctx, radius * 1.18, radius * 0.94, 12, rot1 * 0.7);
    ctx.strokeStyle = '#fff5b8';
    ctx.lineWidth = Math.max(1.2, radius * 0.022);
    ctx.stroke();

    // Counter-rotating hexagram
    drawRegularPoly(ctx, radius * 0.86, 3, rot2);
    ctx.strokeStyle = '#ff9838';
    ctx.stroke();
    drawRegularPoly(ctx, radius * 0.86, 3, rot2 + Math.PI);
    ctx.stroke();

    // Inner white-gold core ring
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1.3, radius * 0.025);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.42, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Crisp arcane glyph ticks between outer and inner rings (A+)
  if (grade >= 2) {
    const tickCount = grade >= 5 ? 16 : grade >= 4 ? 12 : 8;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1.0, radius * 0.022);
    for (let i = 0; i < tickCount; i++) {
      const a = rot2 + (i * Math.PI * 2) / tickCount;
      const r0 = radius * 0.81;
      const r1 = radius * 0.96;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawDiamondSpark(ctx, x, y, len, wid, angle, fill, core = '#ffffff') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(len, 0);
  ctx.lineTo(0, wid);
  ctx.lineTo(-len * 0.75, 0);
  ctx.lineTo(0, -wid);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.moveTo(len * 0.55, 0);
  ctx.lineTo(0, wid * 0.48);
  ctx.lineTo(-len * 0.4, 0);
  ctx.lineTo(0, -wid * 0.48);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawImpactStarFlash(ctx, x, y, radius, alpha, rot, color, points = 6) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(alpha, 0, 1);
  // Outer colored starburst
  drawStarPolygon(ctx, radius, radius * 0.16, points, 0);
  ctx.fillStyle = color;
  ctx.fill();
  // Pure crisp white inner cross-star
  drawStarPolygon(ctx, radius * 0.72, radius * 0.09, points, 0);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();
}

function drawShockRing(ctx, x, y, radius, thickness, alpha, color, flatY = 0.46) {
  if (alpha <= 0.01 || radius <= 2) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, flatY);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.2, thickness);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(0.8, thickness * 0.42);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.96, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// MapleStory Fireball Engine Factory (Matches cartoonEngine / cc0Engine API!)
// ============================================================================
export function createMapleFireballEngine(unitScale = 0.82) {
  ensureSpriteBank();

  const casts = [];
  const bursts = [];
  const pillars = [];
  const rings = [];
  const flashes = [];
  const zones = [];
  const meteors = [];
  const particles = [];
  const trailRings = [];
  const scheduled = [];
  const dimPulses = [];
  let clock = 0;

  function clear() {
    casts.length = 0;
    bursts.length = 0;
    pillars.length = 0;
    rings.length = 0;
    flashes.length = 0;
    zones.length = 0;
    meteors.length = 0;
    particles.length = 0;
    trailRings.length = 0;
    scheduled.length = 0;
    dimPulses.length = 0;
  }

  function addSpark(x, y, vx, vy, len, wid, life, color, grav = 45) {
    particles.push({
      kind: 'spark', x, y, vx, vy, len, wid, age: 0, life, color, grav,
    });
  }

  function addEmberDrop(x, y, vx, vy, r, life, palKey) {
    particles.push({
      kind: 'drop', x, y, vx, vy, r, age: 0, life, palKey,
    });
  }

  function addSpeedSlash(x, y, angle, len, life, color) {
    particles.push({
      kind: 'slash', x, y, angle, len, age: 0, life, color,
    });
  }

  // --------------------------------------------------------------------------
  // 1) CAST: MapleStory Rune Circle + Staff Muzzle Flash + Converging Needles
  // --------------------------------------------------------------------------
  function spawnCast(grade, footPos, muzzlePos, targetPos, seed = 1) {
    ensureSpriteBank();
    const g = clamp(Math.round(grade), 0, 5);
    const palKey = paletteForGrade(g);
    const pal = PALETTES[palKey];
    const rng = makeRng(seed + g * 19);
    const aim = Math.atan2(targetPos.y - muzzlePos.y, targetPos.x - muzzlePos.x);
    const sc = unitScale * MAPLE_GRADES[g].scale;

    // Ground/foot magic circle (A+) or staff vertical casting ring (C~EX)
    casts.push({
      x: muzzlePos.x + Math.cos(aim) * 10 * sc,
      y: muzzlePos.y + Math.sin(aim) * 6 * sc,
      radius: (18 + g * 4.5) * sc,
      grade: g,
      age: 0,
      life: 0.28 + g * 0.055,
      flatY: 0.92,
      tilt: aim,
      layer: 'front',
    });

    if (g >= 2) {
      casts.push({
        x: footPos.x,
        y: footPos.y + 2 * sc,
        radius: (34 + g * 9.5) * sc,
        grade: g,
        age: 0,
        life: 0.44 + g * 0.09,
        flatY: 0.42,
        tilt: 0,
        layer: 'back',
      });
    }

    // Brief caster transcendence / origin wing-flare & background dimming for EX
    if (g >= 4) {
      flashes.push({
        x: footPos.x,
        y: footPos.y - 24 * sc,
        radius: (g === 5 ? 64 : 44) * sc,
        age: 0,
        life: 0.22,
        rot: 0,
        color: pal.ring,
        points: g === 5 ? 8 : 4,
      });
    }
    if (g === 5) {
      dimPulses.push({ age: 0, life: 0.58, peak: 0.38 });
    }

    // Muzzle flash burst
    flashes.push({
      x: muzzlePos.x,
      y: muzzlePos.y,
      radius: (18 + g * 5) * sc,
      age: 0,
      life: 0.14,
      rot: aim,
      color: pal.ring,
      points: g >= 3 ? 6 : 4,
    });

    // Crisp converging/launching spark needles
    const cnt = 6 + g * 3;
    for (let i = 0; i < cnt; i++) {
      const a = aim + (rng() - 0.5) * 1.4;
      const spd = (55 + rng() * 110) * sc;
      addSpark(
        muzzlePos.x + (rng() - 0.5) * 8 * sc,
        muzzlePos.y + (rng() - 0.5) * 8 * sc,
        Math.cos(a) * spd,
        Math.sin(a) * spd,
        (7 + rng() * 8) * sc,
        (1.6 + rng() * 1.4) * sc,
        0.16 + rng() * 0.16,
        pal.spark,
        -20,
      );
    }
  }

  // --------------------------------------------------------------------------
  // 2) FLIGHT TRAIL: Shedding Cel Flame Droplets, Sparks & EX Rune Rings
  // --------------------------------------------------------------------------
  function emitFlightTrail(x, y, angle, grade, scale = 1, seed = 1, dt = 0.016) {
    ensureSpriteBank();
    const g = clamp(Math.round(grade), 0, 5);
    const palKey = paletteForGrade(g);
    const pal = PALETTES[palKey];
    const sc = unitScale * scale * MAPLE_GRADES[g].scale;
    const rng = makeRng(Math.floor(clock * 1000) + seed * 37);

    const bx = x - Math.cos(angle) * 14 * sc;
    const by = y - Math.sin(angle) * 14 * sc;

    // Shedding inked flame droplets (C~EX all get crisp flying detail!)
    const dropRate = (26 + g * 8) * dt;
    const dropN = Math.floor(dropRate) + (rng() < (dropRate % 1) ? 1 : 0);
    for (let i = 0; i < dropN; i++) {
      const spread = (rng() - 0.5) * 0.85;
      const spd = (24 + rng() * 58) * sc;
      addEmberDrop(
        bx + (rng() - 0.5) * 10 * sc,
        by + (rng() - 0.5) * 10 * sc,
        -Math.cos(angle + spread) * spd,
        -Math.sin(angle + spread) * spd - (14 + rng() * 24) * sc,
        (2.4 + rng() * 2.8) * sc,
        0.18 + rng() * 0.16,
        palKey,
      );
    }

    // Crisp diamond sparks trailing off mane
    const sparkRate = (20 + g * 9) * dt;
    const sparkN = Math.floor(sparkRate) + (rng() < (sparkRate % 1) ? 1 : 0);
    for (let i = 0; i < sparkN; i++) {
      const spread = (rng() - 0.5) * 1.1;
      const spd = (35 + rng() * 75) * sc;
      addSpark(
        bx + (rng() - 0.5) * 12 * sc,
        by + (rng() - 0.5) * 12 * sc,
        -Math.cos(angle + spread) * spd,
        -Math.sin(angle + spread) * spd - 12 * sc,
        (6 + rng() * 7) * sc,
        (1.4 + rng() * 1.3) * sc,
        0.16 + rng() * 0.16,
        i % 2 === 0 ? pal.spark : pal.ring2,
        -25,
      );
    }

    // EX (and SS) shed crisp miniature MapleStory rune rings along the flight path!
    if (g >= 4) {
      const ringRate = (g === 5 ? 11 : 6.5) * dt;
      if (rng() < ringRate) {
        trailRings.push({
          x: bx,
          y: by,
          angle,
          radius: (g === 5 ? 20 : 14) * sc,
          age: 0,
          life: 0.22,
          color: g === 5 ? '#ffe474' : '#ff7c98',
        });
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3) DRAW PROJECTILE: Pre-Baked 12fps Cel Comet + Grade-Specific Signature Overlays
  // --------------------------------------------------------------------------
  function drawProjectile(ctx, x, y, angle, grade, scale = 1, seed = 1) {
    ensureSpriteBank();
    const g = clamp(Math.round(grade), 0, 5);
    const palKey = paletteForGrade(g);
    const pal = PALETTES[palKey];
    const frames = spriteCache.comet[palKey];
    if (!frames || !frames.length) return;

    const sc = unitScale * scale * MAPLE_GRADES[g].scale;
    // Authentic 12fps stepped MapleStory animation cadence
    const frameIdx = Math.floor(clock * 12 + seed) % frames.length;
    const spr = frames[frameIdx];

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Subtle colored aura glow behind the inked cel sprite (low alpha so ink stays razor sharp!)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = pal.glow;
    ctx.beginPath();
    ctx.ellipse(-6 * sc, 0, 34 * sc, 18 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Grade B+: Twin helical energy ribbons wrapping the projectile
    if (g >= 1) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      for (let r = 0; r < 2; r++) {
        ctx.beginPath();
        const phase = clock * 14 + r * Math.PI;
        for (let i = 0; i <= 14; i++) {
          const u = i / 14;
          const rx = (12 - u * (54 + g * 6)) * sc;
          const ry = Math.sin(u * 5.2 + phase) * (9 + u * 8 + g * 1.4) * sc;
          if (i === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.strokeStyle = r === 0 ? pal.ring : pal.ring2;
        ctx.lineWidth = (2.1 + g * 0.25) * sc;
        ctx.globalAlpha = 0.78;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Grade B: 2 orbiting mini cel-flame escort wisps!
    if (g === 1) {
      for (let w = 0; w < 2; w++) {
        const ph = clock * 11 + w * Math.PI;
        const wx = (-6 + Math.cos(ph) * 14) * sc;
        const wy = Math.sin(ph) * 16 * sc;
        ctx.drawImage(spr, wx - 22 * sc, wy - 13 * sc, 32 * sc, 20 * sc);
      }
    }

    // Main 12fps crisp cel-shaded MapleStory fireball sprite (nose anchored near +X!)
    const drawW = 86 * sc;
    const drawH = 53 * sc;
    ctx.drawImage(spr, -drawW * 0.72, -drawH * 0.5, drawW, drawH);

    // Grade A+: Sharp aerodynamic shock-cone (bow wave) slicing the air in front of nose
    if (g >= 2) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = pal.ring2;
      ctx.lineWidth = (2.2 + g * 0.25) * sc;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.moveTo(-4 * sc, -17 * sc);
      ctx.quadraticCurveTo(28 * sc, 0, -4 * sc, 17 * sc);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2 * sc;
      ctx.beginPath();
      ctx.moveTo(2 * sc, -11 * sc);
      ctx.quadraticCurveTo(25 * sc, 0, 2 * sc, 11 * sc);
      ctx.stroke();
      ctx.restore();
    }

    // Grade S: Luminous white-cyan plasma star inside the nose core
    if (g === 3) {
      drawImpactStarFlash(ctx, 6 * sc, 0, 14 * sc, 0.92, clock * 7, '#7ce8ff', 4);
    }

    // Grade SS / EX: Swept crimson-gold / solar plasma wing arcs framing the comet!
    if (g >= 4) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const wingColor = g === 5 ? '#ffe46c' : '#ff6a8c';
      const wingLen = (g === 5 ? 48 : 38) * sc;
      const wingSpan = (g === 5 ? 29 : 23) * sc;
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(16 * sc, sgn * 4 * sc);
        ctx.quadraticCurveTo(-8 * sc, sgn * (wingSpan + 5 * sc), -wingLen, sgn * (wingSpan * 0.65));
        ctx.quadraticCurveTo(-10 * sc, sgn * (wingSpan * 0.45), 6 * sc, sgn * 2 * sc);
        ctx.closePath();
        ctx.fillStyle = wingColor;
        ctx.globalAlpha = 0.72;
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4 * sc;
        ctx.globalAlpha = 0.9;
        ctx.stroke();
      }
      if (g === 5) {
        drawImpactStarFlash(ctx, 10 * sc, 0, 18 * sc, 0.96, clock * 8, '#ffe36e', 6);
      }
      ctx.restore();
    }

    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 4) IMPACT: True Grade-by-Grade MapleStory Escalation (C -> EX)
  // --------------------------------------------------------------------------
  function spawnCelDetonation(x, y, grade, sizeMult, palKey, rng, withSmoke = true) {
    const pal = PALETTES[palKey];
    const sc = unitScale * sizeMult;

    // 1-frame crisp white/gold impact star flash
    flashes.push({
      x, y,
      radius: 44 * sc,
      age: 0,
      life: 0.14,
      rot: rng() * Math.PI,
      color: pal.ring,
      points: grade >= 4 ? 8 : 6,
    });

    // Dark cel smoke behind bright fire (Riot 3-tier value hierarchy - wider 1.24x billowing halo!)
    if (withSmoke) {
      bursts.push({
        kind: 'smoke',
        x, y: y - 8 * sc,
        size: 146 * sc,
        rot: (rng() - 0.5) * 1.4,
        age: 0,
        life: 0.60,
        palKey,
      });
    }

    // Main asymmetric SML cel-shaded explosion with center-out erosion (generous 132 size on 164px canvas)
    bursts.push({
      kind: 'fire',
      x, y: y - 5 * sc,
      size: 132 * sc,
      rot: (rng() - 0.5) * 1.2,
      age: 0,
      life: 0.48,
      palKey,
    });

    // Sharp MapleStory radial comic impact slash spikes
    const slashCnt = 5 + Math.min(6, grade * 1);
    for (let i = 0; i < slashCnt; i++) {
      const a = (i / slashCnt) * Math.PI * 2 + (rng() - 0.5) * 0.42;
      addSpeedSlash(
        x + Math.cos(a) * 16 * sc,
        y + Math.sin(a) * 16 * sc,
        a,
        (24 + rng() * 26) * sc,
        0.16 + rng() * 0.09,
        i % 2 === 0 ? '#ffffff' : pal.ring2,
      );
    }

    // Crisp outward diamond sparks & fleeing outer ember flicks (spawned outside center so no bead cluster!)
    const sparkCnt = 12 + grade * 4;
    for (let i = 0; i < sparkCnt; i++) {
      const a = rng() * Math.PI * 2;
      const spd = (110 + rng() * 210) * sc;
      const off = (12 + rng() * 14) * sc;
      addSpark(
        x + Math.cos(a) * off, y + Math.sin(a) * off,
        Math.cos(a) * spd,
        Math.sin(a) * spd - 40 * sc,
        (8 + rng() * 12) * sc,
        (1.7 + rng() * 1.8) * sc,
        0.24 + rng() * 0.24,
        i % 3 === 0 ? '#ffffff' : pal.spark,
        140,
      );
    }
    const dropCnt = 5 + grade * 2;
    for (let i = 0; i < dropCnt; i++) {
      const a = rng() * Math.PI * 2;
      const spd = (115 + rng() * 155) * sc;
      const off = (18 + rng() * 14) * sc;
      addEmberDrop(
        x + Math.cos(a) * off, y + Math.sin(a) * off,
        Math.cos(a) * spd,
        Math.sin(a) * spd - 65 * sc,
        (2.2 + rng() * 2.2) * sc,
        0.26 + rng() * 0.22,
        palKey,
      );
    }
  }

  function spawnImpact(grade, x, y, _angle = 0, seed = 1, onBeat = null) {
    ensureSpriteBank();
    const g = clamp(Math.round(grade), 0, 5);
    const palKey = paletteForGrade(g);
    const pal = PALETTES[palKey];
    const rng = makeRng(seed + g * 53);
    const sc = unitScale * MAPLE_GRADES[g].scale;

    if (onBeat) onBeat({ shake: MAPLE_GRADES[g].shake });

    // Grade C (초급): Crisp SML cel fire burst + dark cel smoke + radial slash sparks
    if (g === 0) {
      spawnCelDetonation(x, y, 0, 0.96, 'classic', rng, true);
      rings.push({ x, y: y + 8 * sc, r0: 8 * sc, r1: 42 * sc, thick: 3.5 * sc, age: 0, life: 0.24, color: pal.ring });
      return;
    }

    // Grade B (중급): Bigger cel burst (+18%) + crisp ground shockwave ring + scorch decal
    if (g === 1) {
      spawnCelDetonation(x, y, 1, 1.14, 'classic', rng, true);
      rings.push({ x, y: y + 10 * sc, r0: 10 * sc, r1: 64 * sc, thick: 4.5 * sc, age: 0, life: 0.30, color: pal.ring });
      rings.push({ x, y: y + 10 * sc, r0: 6 * sc, r1: 44 * sc, thick: 2.4 * sc, age: 0, life: 0.24, color: pal.ring2 });
      zones.push({ x, y: y + 10 * sc, radius: 36 * sc, age: 0, life: 0.95, grade: 1, palKey: 'classic', flames: 0 });
      return;
    }

    // Grade A (상급): 2-Stage MapleStory Impact -> fast piercing flash -> roaring Cel Flame Pillar + Burn debuff!
    if (g === 2) {
      // Stage 1: sharp piercing contact hit
      flashes.push({ x, y, radius: 48 * sc, age: 0, life: 0.14, rot: 0.3, color: pal.ring2, points: 6 });
      rings.push({ x, y: y + 10 * sc, r0: 10 * sc, r1: 68 * sc, thick: 4.8 * sc, age: 0, life: 0.30, color: pal.ring });
      spawnCelDetonation(x, y, 2, 1.05, 'ignite', rng, true);

      // Stage 2 (+0.07s): Towering MapleStory Roaring Flame Pillar + Burn zone!
      scheduled.push({
        delay: 0.07,
        fn: () => {
          if (onBeat) onBeat({ shake: 5.8 });
          pillars.push({
            x, y: y + 14 * sc,
            w: 106 * sc, h: 174 * sc,
            age: 0, life: 0.56, palKey: 'ignite',
          });
          rings.push({ x, y: y + 12 * sc, r0: 14 * sc, r1: 86 * sc, thick: 5.0 * sc, age: 0, life: 0.34, color: '#e8b6ff' });
          zones.push({ x, y: y + 12 * sc, radius: 46 * sc, age: 0, life: 1.45, grade: 2, palKey: 'ignite', flames: 3 });
        },
      });
      return;
    }

    // Grade S (특급): Blue-Core Blazing Nova + Persistent Cracking Magma Burn Field!
    if (g === 3) {
      casts.push({ x, y: y + 12 * sc, radius: 66 * sc, grade: 3, age: 0, life: 0.62, flatY: 0.44, tilt: 0, layer: 'back' });
      spawnCelDetonation(x, y, 3, 1.28, 'bluecore', rng, true);
      pillars.push({
        x, y: y + 14 * sc,
        w: 116 * sc, h: 184 * sc,
        age: 0, life: 0.58, palKey: 'bluecore',
      });
      rings.push({ x, y: y + 12 * sc, r0: 12 * sc, r1: 96 * sc, thick: 5.5 * sc, age: 0, life: 0.36, color: '#8ae8ff' });
      rings.push({ x, y: y + 12 * sc, r0: 8 * sc, r1: 72 * sc, thick: 3.4 * sc, age: 0, life: 0.30, color: '#ffbe4f' });
      zones.push({ x, y: y + 12 * sc, radius: 62 * sc, age: 0, life: 2.1, grade: 3, palKey: 'bluecore', flames: 5 });
      return;
    }

    // Grade SS (초월): Setup Hit -> Crimson Sky Magic Circle -> 3 Sequential High-Speed Cel Meteors -> Grand Crowning Burst!
    if (g === 4) {
      // Beat 1: crisp setup hit (compact & punchy so final crowning explosion dominates!)
      spawnCelDetonation(x, y, 4, 0.96, 'transcend', rng, false);
      rings.push({ x, y: y + 12 * sc, r0: 10 * sc, r1: 68 * sc, thick: 4.0 * sc, age: 0, life: 0.28, color: '#ff6688' });

      // Crimson Sky Magic Circle overhead where 3 meteors rain from!
      casts.push({
        x: x - 36 * sc,
        y: y - 108 * sc,
        radius: 58 * sc,
        grade: 4,
        age: 0,
        life: 0.68,
        flatY: 0.40,
        tilt: 0.24,
        layer: 'front',
      });

      const offsets = [
        { dx: -34 * sc, dy: 4 * sc, delay: 0.06, isFinal: false },
        { dx:  34 * sc, dy: 6 * sc, delay: 0.14, isFinal: false },
        { dx:   0,      dy: 0,      delay: 0.22, isFinal: true },
      ];
      for (const m of offsets) {
        const tx = x + m.dx;
        const ty = y + m.dy;
        const sx = tx - 56 * sc;
        const sy = ty - 122 * sc;
        scheduled.push({
          delay: m.delay,
          fn: () => {
            meteors.push({
              sx, sy, tx, ty,
              age: 0,
              dur: m.isFinal ? 0.15 : 0.13,
              scale: m.isFinal ? 1.16 * sc : 0.82 * sc,
              palKey: 'transcend',
              onHit: () => {
                const r2 = makeRng(seed + Math.floor(tx * 13));
                if (m.isFinal) {
                  // GRAND CROWNING FINISH (bigger & sharper than every earlier hit!)
                  if (onBeat) onBeat({ shake: 10.5 });
                  spawnCelDetonation(tx, ty, 4, 1.44, 'transcend', r2, true);
                  pillars.push({
                    x: tx, y: ty + 16 * sc,
                    w: 136 * sc, h: 204 * sc,
                    age: 0, life: 0.64, palKey: 'transcend',
                  });
                  rings.push({ x: tx, y: ty + 14 * sc, r0: 14 * sc, r1: 118 * sc, thick: 6.2 * sc, age: 0, life: 0.40, color: '#ff6688' });
                  rings.push({ x: tx, y: ty + 14 * sc, r0: 8 * sc, r1: 88 * sc, thick: 3.6 * sc, age: 0, life: 0.34, color: '#ffe27c' });
                  zones.push({ x: tx, y: ty + 14 * sc, radius: 74 * sc, age: 0, life: 2.3, grade: 4, palKey: 'transcend', flames: 6 });
                } else {
                  if (onBeat) onBeat({ shake: 5.5 });
                  spawnCelDetonation(tx, ty, 4, 0.88, 'transcend', r2, true);
                  rings.push({ x: tx, y: ty + 10 * sc, r0: 8 * sc, r1: 56 * sc, thick: 3.6 * sc, age: 0, life: 0.26, color: '#ffe27c' });
                }
              },
            });
          },
        });
      }
      return;
    }

    // Grade EX (신화 - 금주: 태양신 강림 / MapleStory 6th-Job Origin):
    // 1) Subtle dim + Grand Triple Forbidden Sun-Crown Circle on ground
    // 2) Crisp 0.06s Impact Cross-Flare
    // 3) Colossal Solar Crown Eruption + Twin Golden Shockwaves + Orbiting Twin Solar Lances + Persistent Golden Solar Crater!
    dimPulses.push({ age: 0, life: 0.72, peak: 0.44 });
    casts.push({ x, y: y + 14 * sc, radius: 96 * sc, grade: 5, age: 0, life: 0.92, flatY: 0.44, tilt: 0, layer: 'back' });

    // Immediate crisp golden-white impact flash + twin shockwaves
    flashes.push({ x, y: y - 8 * sc, radius: 98 * sc, age: 0, life: 0.19, rot: 0, color: '#ffe36e', points: 8 });
    spawnCelDetonation(x, y, 5, 1.48, 'solar', rng, true);
    pillars.push({
      x, y: y + 16 * sc,
      w: 152 * sc, h: 228 * sc,
      age: 0, life: 0.72, palKey: 'solar',
    });
    rings.push({ x, y: y + 14 * sc, r0: 16 * sc, r1: 138 * sc, thick: 7.0 * sc, age: 0, life: 0.44, color: '#ffe36e' });
    rings.push({ x, y: y + 14 * sc, r0: 10 * sc, r1: 104 * sc, thick: 4.2 * sc, age: 0, life: 0.36, color: '#ff8a2a' });

    // Crown accent beams & secondary solar burst (+0.11s) for true Origin crescendo
    scheduled.push({
      delay: 0.11,
      fn: () => {
        if (onBeat) onBeat({ shake: 12.8 });
        const r2 = makeRng(seed + 409);
        flashes.push({ x, y: y - 16 * sc, radius: 114 * sc, age: 0, life: 0.22, rot: Math.PI / 8, color: '#fff2a6', points: 12 });
        rings.push({ x, y: y + 14 * sc, r0: 20 * sc, r1: 154 * sc, thick: 6.4 * sc, age: 0, life: 0.46, color: '#fff5b8' });
        // Twin flanking solar flame columns (symmetric Origin framing!)
        pillars.push({ x: x - 48 * sc, y: y + 10 * sc, w: 70 * sc, h: 124 * sc, age: 0, life: 0.54, palKey: 'solar' });
        pillars.push({ x: x + 48 * sc, y: y + 10 * sc, w: 70 * sc, h: 124 * sc, age: 0, life: 0.54, palKey: 'solar' });
        // Radial golden embers shower
        for (let i = 0; i < 22; i++) {
          const a = (i / 22) * Math.PI * 2 + (r2() - 0.5) * 0.2;
          const spd = (110 + r2() * 190) * sc;
          addSpark(x, y - 6 * sc, Math.cos(a) * spd, Math.sin(a) * spd - 60 * sc, (12 + r2() * 12) * sc, (2.2 + r2() * 1.8) * sc, 0.34 + r2() * 0.26, i % 2 === 0 ? '#ffffff' : '#ffe36e', 110);
        }
        zones.push({ x, y: y + 14 * sc, radius: 88 * sc, age: 0, life: 2.6, grade: 5, palKey: 'solar', flames: 8 });
      },
    });
  }

  // --------------------------------------------------------------------------
  // 5) UPDATE LOOP
  // --------------------------------------------------------------------------
  function update(dt) {
    if (dt <= 0) return;
    clock += dt;

    for (let i = scheduled.length - 1; i >= 0; i--) {
      scheduled[i].delay -= dt;
      if (scheduled[i].delay <= 0) {
        const fn = scheduled[i].fn;
        scheduled.splice(i, 1);
        fn();
      }
    }

    for (let i = dimPulses.length - 1; i >= 0; i--) {
      dimPulses[i].age += dt;
      if (dimPulses[i].age >= dimPulses[i].life) dimPulses.splice(i, 1);
    }

    for (let i = casts.length - 1; i >= 0; i--) {
      casts[i].age += dt;
      if (casts[i].age >= casts[i].life) casts.splice(i, 1);
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      bursts[i].age += dt;
      if (bursts[i].age >= bursts[i].life) bursts.splice(i, 1);
    }

    for (let i = pillars.length - 1; i >= 0; i--) {
      pillars[i].age += dt;
      if (pillars[i].age >= pillars[i].life) pillars.splice(i, 1);
    }

    for (let i = rings.length - 1; i >= 0; i--) {
      rings[i].age += dt;
      if (rings[i].age >= rings[i].life) rings.splice(i, 1);
    }

    for (let i = flashes.length - 1; i >= 0; i--) {
      flashes[i].age += dt;
      if (flashes[i].age >= flashes[i].life) flashes.splice(i, 1);
    }

    for (let i = zones.length - 1; i >= 0; i--) {
      zones[i].age += dt;
      if (zones[i].age >= zones[i].life) zones.splice(i, 1);
    }

    for (let i = trailRings.length - 1; i >= 0; i--) {
      trailRings[i].age += dt;
      if (trailRings[i].age >= trailRings[i].life) trailRings.splice(i, 1);
    }

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.age += dt;
      if (m.age >= m.dur) {
        meteors.splice(i, 1);
        if (m.onHit) m.onHit();
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        particles.splice(i, 1);
        continue;
      }
      if (p.kind === 'spark' || p.kind === 'drop') {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += (p.grav || 0) * dt;
        p.vx *= Math.pow(0.25, dt);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 6) DRAW BACK (Behind characters: subtle EX dim, ground circles, craters, lava fields)
  // --------------------------------------------------------------------------
  function drawBack(ctx) {
    // EX subtle radial dimming so golden fire pops with 2x contrast
    if (dimPulses.length > 0) {
      let maxDim = 0;
      for (const d of dimPulses) {
        const u = d.age / d.life;
        const env = u < 0.16 ? u / 0.16 : Math.pow(1 - (u - 0.16) / 0.84, 1.5);
        maxDim = Math.max(maxDim, env * d.peak);
      }
      if (maxDim > 0.01) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = `rgba(12, 4, 18, ${maxDim.toFixed(3)})`;
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.restore();
      }
    }

    // Persistent Ground Scorch / Magma Burn Zones (B~EX)
    for (const z of zones) {
      const u = z.age / z.life;
      const env = u < 0.10 ? u / 0.10 : u > 0.72 ? (1 - u) / 0.28 : 1;
      const pal = PALETTES[z.palKey];
      ctx.save();
      ctx.translate(z.x, z.y);
      ctx.scale(1, 0.44);
      ctx.globalAlpha = clamp(env * 0.78, 0, 1);

      // Dark crisp scorch crater rim
      ctx.fillStyle = '#1d0d14';
      ctx.beginPath();
      ctx.arc(0, 0, z.radius * 0.96, 0, Math.PI * 2);
      ctx.fill();

      // Inner glowing magma/ember crust (A+)
      if (z.grade >= 2) {
        ctx.strokeStyle = pal.ring;
        ctx.lineWidth = Math.max(1.8, z.radius * 0.045);
        ctx.beginPath();
        ctx.arc(0, 0, z.radius * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        // Cracking jagged lava fissures radiating from center (S+)
        if (z.grade >= 3) {
          const cracks = z.grade >= 5 ? 8 : 6;
          ctx.globalCompositeOperation = 'lighter';
          ctx.strokeStyle = z.grade === 3 ? '#8ae8ff' : pal.ring2;
          ctx.lineWidth = Math.max(1.6, z.radius * 0.042);
          for (let i = 0; i < cracks; i++) {
            const a = (i / cracks) * Math.PI * 2 + 0.25;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * z.radius * 0.14, Math.sin(a) * z.radius * 0.14);
            ctx.lineTo(Math.cos(a + 0.16) * z.radius * 0.48, Math.sin(a + 0.16) * z.radius * 0.48);
            ctx.lineTo(Math.cos(a - 0.08) * z.radius * 0.82, Math.sin(a - 0.08) * z.radius * 0.82);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // Looping 12fps cel-shaded ground flame tongues (A~EX Burn / Lava Field)
      if (z.flames > 0 && spriteCache.lick[z.palKey]) {
        const lFrames = spriteCache.lick[z.palKey];
        ctx.save();
        ctx.globalAlpha = clamp(env, 0, 1);
        for (let i = 0; i < z.flames; i++) {
          const a = (i / z.flames) * Math.PI * 2 + 0.4;
          const dist = z.radius * (i % 2 === 0 ? 0.56 : 0.30);
          const fx = z.x + Math.cos(a) * dist;
          const fy = z.y + Math.sin(a) * dist * 0.44;
          const fIdx = (Math.floor(clock * 12) + i * 3) % lFrames.length;
          const fw = (26 + (i % 3) * 6) * unitScale;
          const fh = fw * 1.18;
          ctx.drawImage(lFrames[fIdx], fx - fw * 0.5, fy - fh * 0.86, fw, fh);
        }
        ctx.restore();
      }
    }

    // Back-layer Ground Magic Circles
    for (const c of casts) {
      if (c.layer !== 'back') continue;
      const u = c.age / c.life;
      const pop = u < 0.18 ? 0.45 + 0.55 * (u / 0.18) : 1.0 + u * 0.08;
      const alpha = u < 0.14 ? u / 0.14 : Math.pow(1 - (u - 0.14) / 0.86, 1.3);
      drawMapleMagicCircle(ctx, c.x, c.y, c.radius * pop, c.grade, clock, alpha, c.flatY, c.tilt);
    }

    // Ground shockwave rings
    for (const r of rings) {
      const u = r.age / r.life;
      const ease = 1 - Math.pow(1 - u, 2.4);
      const rad = r.r0 + (r.r1 - r.r0) * ease;
      const alpha = Math.pow(1 - u, 1.35);
      drawShockRing(ctx, r.x, r.y, rad, r.thick * (1 - u * 0.55), alpha, r.color, 0.46);
    }
  }

  // --------------------------------------------------------------------------
  // 7) DRAW FRONT (In front of characters: dark smoke -> cel bursts -> pillars -> meteors -> flashes -> sparks)
  // --------------------------------------------------------------------------
  function drawFront(ctx) {
    // Trailing EX/SS mini rune rings
    for (const tr of trailRings) {
      const u = tr.age / tr.life;
      ctx.save();
      ctx.translate(tr.x, tr.y);
      ctx.rotate(tr.angle);
      ctx.scale(0.42, 1);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = (1 - u) * 0.85;
      ctx.strokeStyle = tr.color;
      ctx.lineWidth = Math.max(1.2, 2.6 * (1 - u));
      ctx.beginPath();
      ctx.arc(0, 0, tr.radius * (0.75 + u * 0.65), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Front cast magic circles (staff muzzle & SS sky sigil)
    for (const c of casts) {
      if (c.layer !== 'front') continue;
      const u = c.age / c.life;
      const pop = u < 0.2 ? 0.5 + 0.5 * (u / 0.2) : 1.0 + u * 0.1;
      const alpha = u < 0.12 ? u / 0.12 : Math.pow(1 - (u - 0.12) / 0.88, 1.3);
      drawMapleMagicCircle(ctx, c.x, c.y, c.radius * pop, c.grade, clock, alpha, c.flatY, c.tilt);
    }

    // 1) Dark Cel-Shaded Smoke Layer FIRST (behind bright fire bursts for Riot 3-tier contrast!)
    for (const b of bursts) {
      if (b.kind !== 'smoke' || !spriteCache.smoke.length) continue;
      const u = clamp(b.age / b.life, 0, 0.999);
      const fi = Math.floor(u * spriteCache.smoke.length);
      const spr = spriteCache.smoke[fi];
      const alpha = u > 0.72 ? (1 - u) / 0.28 : 0.90;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.drawImage(spr, -b.size * 0.5, -b.size * 0.5, b.size, b.size);
      ctx.restore();
    }

    // 2) Bright Cel-Shaded Fire Bursts (12-frame SML + center-out erosion!)
    for (const b of bursts) {
      if (b.kind !== 'fire') continue;
      const arr = spriteCache.burst[b.palKey];
      if (!arr || !arr.length) continue;
      const u = clamp(b.age / b.life, 0, 0.999);
      const fi = Math.floor(u * arr.length);
      const spr = arr[fi];
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.drawImage(spr, -b.size * 0.5, -b.size * 0.5, b.size, b.size);
      ctx.restore();
    }

    // 3) MapleStory Roaring Cel Flame Pillars (A/S/SS/EX)
    for (const p of pillars) {
      const arr = spriteCache.pillar[p.palKey];
      if (!arr || !arr.length) continue;
      const u = clamp(p.age / p.life, 0, 0.999);
      const fi = Math.floor(u * arr.length);
      const spr = arr[fi];
      ctx.drawImage(spr, p.x - p.w * 0.5, p.y - p.h * 0.92, p.w, p.h);
    }

    // 4) SS Diagonal High-Speed Cel Meteors
    for (const m of meteors) {
      const u = clamp(m.age / m.dur, 0, 1);
      const ease = Math.pow(u, 1.35);
      const mx = m.sx + (m.tx - m.sx) * ease;
      const my = m.sy + (m.ty - m.sy) * ease;
      const ang = Math.atan2(m.ty - m.sy, m.tx - m.sx);
      const arr = spriteCache.comet[m.palKey];
      if (!arr || !arr.length) continue;
      const fi = Math.floor(clock * 14) % arr.length;
      const spr = arr[fi];
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(ang);
      const w = 82 * m.scale;
      const h = 50 * m.scale;
      ctx.drawImage(spr, -w * 0.72, -h * 0.5, w, h);
      ctx.restore();
    }

    // 5) Crisp Impact Star Flashes
    for (const f of flashes) {
      const u = f.age / f.life;
      const grow = u < 0.35 ? 0.55 + 0.45 * (u / 0.35) : 1.0 + (u - 0.35) * 0.25;
      const alpha = Math.pow(1 - u, 1.4);
      drawImpactStarFlash(ctx, f.x, f.y, f.radius * grow, alpha, f.rot, f.color, f.points);
    }

    // 6) Crisp Inked Flame Droplets, Diamond Sparks & Comic Speed Slashes
    for (const p of particles) {
      const u = p.age / p.life;
      const alpha = Math.pow(1 - u, 1.2);
      if (p.kind === 'drop') {
        const pal = PALETTES[p.palKey] || PALETTES.classic;
        const r = Math.max(0.8, p.r * (1 - u * 0.72));
        ctx.save();
        ctx.globalAlpha = alpha;
        // Dark ink rim
        ctx.fillStyle = `rgb(${pal.ink[0]},${pal.ink[1]},${pal.ink[2]})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r + 1.1, 0, Math.PI * 2);
        ctx.fill();
        // Vivid cel fill
        const c = u < 0.35 ? pal.hot : pal.mid;
        ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.kind === 'spark') {
        const ang = Math.atan2(p.vy, p.vx);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = alpha;
        drawDiamondSpark(ctx, p.x, p.y, p.len * (1 - u * 0.4), p.wid * (1 - u * 0.5), ang, p.color);
        ctx.restore();
      } else if (p.kind === 'slash') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = alpha;
        const move = u * p.len * 0.9;
        const curLen = p.len * (1 - u * 0.55);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(move + curLen, 0);
        ctx.lineTo(move, 2.2 * (1 - u));
        ctx.lineTo(move - curLen * 0.25, 0);
        ctx.lineTo(move, -2.2 * (1 - u));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
  }

  return {
    clear,
    update,
    spawnCast,
    emitFlightTrail,
    drawProjectile,
    spawnImpact,
    drawBack,
    drawFront,
  };
}
