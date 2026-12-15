/**
 * Signature "Arcane Luminous" Fireball VFX Engine (C -> EX)
 * Original high-craft stylized fantasy style synthesized from the 137-source VFX Research Archive:
 * - Domain-Warped Polar FBM & Voronoi Erosion volumetric flipbook sprites (The Book of Shaders / Inigo Quilez / MinionsArt)
 * - 3-Tier Value Hierarchy: Dark plum-charcoal smoke base (Alpha) -> Rich blackbody flame body (Alpha) -> Additive plasma core & calligraphic arcs (Riot Style Guide / VFX Apprentice)
 * - Continuous 18-point tapered fluid ribbon trails + velocity-stretched embers + Hades/Genshin calligraphic energy crescents
 * - True 6-Tier Architectural Escalation (C -> B -> A -> S -> SS -> EX Solar Eclipse) with ZERO late-tier degradation
 */

export const SIGNATURE_GRADES = [
  {
    index: 0, code: 'C', rank: '초급', color: '#8fd16a',
    title: '엠버 코멧', subtitle: '유체 리본 화염탄 / 볼류메트릭 침식 폭발',
    arc: 14, shake: 2.5, scale: 0.94,
  },
  {
    index: 1, code: 'B', rank: '중급', color: '#4fb4ff',
    title: '트윈 아크 블레이즈', subtitle: '이중 나선 리본 / 호위 성화 + 충격파',
    arc: 22, shake: 3.8, scale: 1.05,
  },
  {
    index: 2, code: 'A', rank: '상급', color: '#c98bff',
    title: '이그니스 볼텍스', subtitle: '초음속 충격 콘 / 회오리 화염 기둥 + 화상',
    arc: 26, shake: 5.4, scale: 1.14,
  },
  {
    index: 3, code: 'S', rank: '특급', color: '#ffad42',
    title: '스타파이어 노바', subtitle: '백청 성화 코어 / 지속 용암 균열 장판',
    arc: 28, shake: 7.4, scale: 1.22,
  },
  {
    index: 4, code: 'SS', rank: '초월', color: '#ff5c7a',
    title: '아스트랄 메테오', subtitle: '불사조 날개 오라 / 3연 성운 유성 + 초신성',
    arc: 20, shake: 10.0, scale: 1.28,
  },
  {
    index: 5, code: 'EX', rank: '신화', color: '#ffe97a',
    title: '금주: 솔라 이클립스', subtitle: '일식 암전 / 흑태양 임팩트 + 황금 태양관 대폭발',
    arc: 15, shake: 13.5, scale: 1.36,
  },
];

// ============================================================================
// Physically-Inspired Smooth Blackbody Color Ramps (No flat MS-Paint banding!)
// Each stop: [threshold 0..1, r, g, b, alpha 0..1]
// ============================================================================
const RAMPS = {
  fire: [
    [0.00,  46,   8,  28, 0.00],
    [0.14,  88,  12,  34, 0.62],
    [0.30, 186,  24,  38, 0.92],
    [0.50, 248,  88,  18, 0.98],
    [0.72, 255, 194,  54, 1.00],
    [0.90, 255, 244, 178, 1.00],
    [1.00, 255, 255, 248, 1.00],
  ],
  ignite: [
    [0.00,  48,   6,  42, 0.00],
    [0.14, 110,  16,  64, 0.65],
    [0.32, 212,  32,  54, 0.94],
    [0.52, 255,  96,  24, 0.98],
    [0.74, 255, 204,  72, 1.00],
    [0.92, 255, 246, 200, 1.00],
    [1.00, 255, 255, 252, 1.00],
  ],
  starfire: [
    // S-grade: fiery scarlet-amber exterior with searing azure-white plasma core!
    [0.00,  36,   8,  42, 0.00],
    [0.15, 138,  20,  44, 0.68],
    [0.32, 232,  76,  24, 0.94],
    [0.52, 255, 168,  46, 0.98],
    [0.68, 110, 224, 255, 1.00],
    [0.86, 210, 250, 255, 1.00],
    [1.00, 255, 255, 255, 1.00],
  ],
  astral: [
    // SS-grade: transcendence crimson-rose nebula fire + hot gold core
    [0.00,  38,   4,  34, 0.00],
    [0.14, 128,  14,  66, 0.68],
    [0.32, 226,  30,  78, 0.95],
    [0.54, 255,  94,  52, 0.99],
    [0.76, 255, 210,  86, 1.00],
    [0.92, 255, 246, 198, 1.00],
    [1.00, 255, 255, 252, 1.00],
  ],
  eclipse: [
    // EX-grade: Mythic Solar Eclipse crimson-gold corona + blinding white-gold core
    [0.00,  36,   8,  24, 0.00],
    [0.14, 124,  24,  20, 0.68],
    [0.32, 224,  66,  16, 0.95],
    [0.54, 255, 152,  26, 0.99],
    [0.75, 255, 228,  84, 1.00],
    [0.92, 255, 250, 196, 1.00],
    [1.00, 255, 255, 255, 1.00],
  ],
  smoke: [
    [0.00,  18,  10,  28, 0.00],
    [0.18,  26,  14,  38, 0.44],
    [0.42,  44,  24,  54, 0.72],
    [0.68,  78,  40,  58, 0.80],
    [0.88, 168,  72,  46, 0.74],
    [1.00, 236, 126,  58, 0.78],
  ],
};

const ACCENTS = {
  fire:     { outer: '#ff4818', mid: '#ff9628', hot: '#ffe478', core: '#ffffff', glow: 'rgba(255, 108, 24, 0.42)', ring: '#ffae44', ring2: '#fff0a8' },
  ignite:   { outer: '#e82458', mid: '#ff6e24', hot: '#ffd86b', core: '#ffffff', glow: 'rgba(255, 84, 62, 0.46)',  ring: '#ff9468', ring2: '#eab8ff' },
  starfire: { outer: '#ea3824', mid: '#ff9c28', hot: '#7ceeff', core: '#ffffff', glow: 'rgba(114, 228, 255, 0.44)', ring: '#ffc456', ring2: '#9cf4ff' },
  astral:   { outer: '#dc1e5e', mid: '#ff6446', hot: '#ffe078', core: '#ffffff', glow: 'rgba(255, 68, 106, 0.48)', ring: '#ff7096', ring2: '#ffe694' },
  eclipse:  { outer: '#e04214', mid: '#ffa420', hot: '#fff08a', core: '#ffffff', glow: 'rgba(255, 206, 68, 0.54)', ring: '#ffe46c', ring2: '#fff9cc' },
};

function rampKeyForGrade(g) {
  if (g <= 1) return 'fire';
  if (g === 2) return 'ignite';
  if (g === 3) return 'starfire';
  if (g === 4) return 'astral';
  return 'eclipse';
}

function sampleRamp(ramp, t) {
  const u = t <= 0 ? 0 : t >= 1 ? 1 : t;
  for (let i = 0; i < ramp.length - 1; i++) {
    const a = ramp[i], b = ramp[i + 1];
    if (u <= b[0]) {
      const f = (u - a[0]) / Math.max(1e-5, b[0] - a[0]);
      return [
        a[1] + (b[1] - a[1]) * f,
        a[2] + (b[2] - a[2]) * f,
        a[3] + (b[3] - a[3]) * f,
        a[4] + (b[4] - a[4]) * f,
      ];
    }
  }
  const last = ramp[ramp.length - 1];
  return [last[1], last[2], last[3], last[4]];
}

// ============================================================================
// Fast Deterministic 2D Smooth Noise + Domain-Warped FBM + Voronoi Cellular
// ============================================================================
function hash2(ix, iy, seed) {
  let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function sstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function vnoise(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, seed, octaves = 3) {
  let sum = 0, amp = 0.55, freq = 1, norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += vnoise(x * freq, y * freq, seed + i * 37) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

// Domain-warped FBM (Inigo Quilez technique — produces silky organic curling flame wisps!)
function warpedFbm(x, y, seed) {
  const qx = fbm(x, y, seed, 2) - 0.5;
  const qy = fbm(x + 4.3, y + 1.9, seed + 17, 2) - 0.5;
  return fbm(x + qx * 1.45, y + qy * 1.45, seed + 53, 3);
}

function makeRng(seed) {
  let s = (seed * 1664525 + 1013904223) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ============================================================================
// Smooth HDR-Style Volumetric Texture Rasterizer (Zero jaggedness, zero flat outlines!)
// ============================================================================
function bakeVolumetricSprite(w, h, ramp, sampleFn) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const v = sampleFn(x, y);
      if (v <= 0.01) continue;
      const [r, g, b, a] = sampleRamp(ramp, v);
      if (a <= 0.005) continue;
      const o = (y * w + x) * 4;
      data[o] = r | 0;
      data[o + 1] = g | 0;
      data[o + 2] = b | 0;
      data[o + 3] = clamp(a * 255, 0, 255) | 0;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

// ============================================================================
// Lazy Pre-Baked Shader-Quality Volumetric Flipbook Bank
// ============================================================================
const bank = {
  ready: false,
  burst: {},      // 12-frame polar domain-warped swirling fireball + glowing erosion rim
  vortex: {},     // 10-frame twisting volumetric flame cyclone (replaces stiff pillar!)
  smoke: [],      // 10-frame soft shadowed plum-charcoal volumetric smoke
  emberWisp: {},  // 8-frame silky ground burn flame wisp
  orbCore: {},    // 6-frame swirling plasma orb core for projectile head
};

function ensureBank() {
  if (bank.ready || typeof document === 'undefined') return;
  bank.ready = true;

  const keys = ['fire', 'ignite', 'starfire', 'astral', 'eclipse'];

  // 1) Swirling Plasma Orb Core (6 frames, 96x96) - polar domain-warped fireball head!
  for (const k of keys) {
    const ramp = RAMPS[k];
    const frames = [];
    const S = 96;
    for (let f = 0; f < 6; f++) {
      const ph = (f / 6) * Math.PI * 2;
      frames.push(bakeVolumetricSprite(S, S, ramp, (px, py) => {
        const nx = (px - S * 0.56) / (S * 0.30);
        const ny = (py - S * 0.50) / (S * 0.30);
        const r = Math.hypot(nx, ny);
        if (r > 1.55) return 0;
        const ang = Math.atan2(ny, nx);
        // Polar swirl + aerodynamic tail stretch to the left
        const stretchX = nx < 0 ? nx * 0.62 : nx * 1.08;
        const d = Math.hypot(stretchX, ny * (nx > 0 ? 1.0 + nx * 0.28 : 1.0));
        const swirl = warpedFbm(
          Math.cos(ang - r * 1.4 + ph) * 1.3 + r * 1.8 - f * 0.35,
          Math.sin(ang - r * 1.4 + ph) * 1.3 + ny * 1.4,
          19,
        );
        const env = sstep(1.32, 0.14, d);
        const core = Math.pow(Math.max(0, 1 - d * 1.08), 1.65) * 0.62;
        return clamp((env * (0.42 + swirl * 0.85) + core) * sstep(1.52, 0.92, r), 0, 1);
      }));
    }
    bank.orbCore[k] = frames;
  }

  // 2) Polar Domain-Warped Supernova Burst + Glowing Erosion Rim (12 frames, 156x156)
  // Smooth volumetric swirling corona that expands fast and erodes into glowing plasma crescents!
  for (const k of keys) {
    const ramp = RAMPS[k];
    const frames = [];
    const S = 156;
    for (let f = 0; f < 12; f++) {
      const t = f / 11;
      const expand = 0.32 + 0.68 * (1 - Math.pow(1 - Math.min(1, t * 2.1), 2.5));
      const erode = Math.max(0, (t - 0.26) / 0.74);

      frames.push(bakeVolumetricSprite(S, S, ramp, (px, py) => {
        const nx = (px - S * 0.5) / (S * 0.34);
        const ny = (py - S * 0.5) / (S * 0.34);
        const r = Math.hypot(nx, ny);
        if (r > 1.42) return 0;
        const ang = Math.atan2(ny, nx);

        // Polar coordinate domain-warped swirl (Unity/Unreal Polar Coordinates + FBM!)
        const swirlAng = ang + r * 0.72 - t * 1.35;
        const u = Math.cos(swirlAng) * r * 1.9;
        const v = Math.sin(swirlAng) * r * 1.9;
        const n = warpedFbm(u * 1.15, v * 1.15 - t * 1.5, 43);

        // Asymmetric silky radial fire plumes (no blocky shapes!)
        const plumes = 0.16 * Math.sin(ang * 3 + 0.6) + 0.11 * Math.cos(ang * 5 - 0.9);
        const rad = (0.94 + plumes) * expand;
        let density = sstep(rad * 1.24, rad * 0.16, r) * (0.38 + n * 0.95);

        // Blinding white-gold initial flash core (frames 0~3)
        if (t < 0.36) {
          const flash = (1 - t / 0.36) * Math.pow(Math.max(0, 1 - r / (0.85 * expand)), 1.7) * 0.78;
          density += flash;
        }

        // MinionsArt-style Glowing Erosion Rim: center carves open while dissolving edge glows hotter!
        if (erode > 0) {
          const cutField = r / Math.max(0.12, expand) + (n - 0.45) * 0.68;
          const threshold = 0.14 + erode * 0.96;
          const keep = sstep(threshold - 0.10, threshold + 0.16, cutField);
          // Bright rim right along the erosion boundary!
          const rimBand = Math.exp(-Math.pow((cutField - threshold) / 0.14, 2)) * (1 - erode * 0.55) * 0.42;
          density = density * keep * (1 - erode * 0.45) + rimBand * sstep(1.34, 0.75, r);
        }

        return clamp(density * sstep(1.40, 1.05, r), 0, 1);
      }));
    }
    bank.burst[k] = frames;
  }

  // 3) Soft Billowing Shadowed Smoke Ring (10 frames, 152x152) - Riot 3-tier contrast base!
  {
    const S = 152;
    const smokeRamp = RAMPS.smoke;
    for (let f = 0; f < 10; f++) {
      const t = f / 9;
      const expand = 0.42 + 0.58 * Math.pow(t, 0.55);
      const erode = Math.max(0, (t - 0.36) / 0.64);
      bank.smoke.push(bakeVolumetricSprite(S, S, smokeRamp, (px, py) => {
        const nx = (px - S * 0.5) / (S * 0.34);
        const ny = (py - S * 0.5) / (S * 0.34) + t * 0.14;
        const r = Math.hypot(nx, ny);
        if (r > 1.42) return 0;
        const n = warpedFbm(nx * 1.75, ny * 1.75 + t * 1.1, 109);
        const outer = sstep(1.25 * expand, 0.25 * expand, r);
        let d = outer * (0.28 + n * 0.85);
        // Warm inner ember bounce only on early frames
        const maxHeat = f <= 1 ? 0.95 : f <= 3 ? 0.72 : 0.54;
        d = Math.min(d, maxHeat);
        if (erode > 0) {
          const hole = sstep(0.18 + erode * 0.88, 0.52 + erode * 0.88, r + (n - 0.5) * 0.55);
          d *= hole * (1 - erode * 0.62);
        }
        return clamp(d * sstep(1.40, 1.02, r), 0, 1);
      }));
    }
  }

  // 4) Swirling Volumetric Flame Cyclone (10 frames, 124x186) - twisting energy vortex, NOT a flat red stick!
  for (const k of keys) {
    const ramp = RAMPS[k];
    const frames = [];
    const W = 124, H = 186;
    for (let f = 0; f < 10; f++) {
      const t = f / 9;
      const rise = Math.min(1, 0.38 + t * 2.2);
      const fade = Math.max(0, (t - 0.45) / 0.55);
      frames.push(bakeVolumetricSprite(W, H, ramp, (px, py) => {
        const nx = (px - W * 0.5) / (W * 0.32);
        const hNorm = 1.0 - py / H;
        if (hNorm < 0.02 || hNorm > rise * 1.05) return 0;

        // Funnel profile: flared luminous vortex base -> tight twisting waist -> flared curling plume top!
        const waist = 0.54 + 0.42 * Math.pow(hNorm - 0.42, 2) * 3.2;
        const twist1 = Math.sin(hNorm * 7.2 - t * 10.5) * (0.16 + hNorm * 0.26);
        const twist2 = Math.cos(hNorm * 5.0 - t * 8.2) * (0.24 + hNorm * 0.18);

        const dCore = Math.abs(nx - twist1 * 0.55) / (waist * 0.86);
        const dStrand = Math.abs(nx - twist2) / (waist * 0.42);
        const n = warpedFbm(nx * 2.0, hNorm * 3.4 - t * 4.6, 163);

        const body = sstep(1.18, 0.08, dCore) * (0.34 + n * 0.78);
        const ribbon = sstep(1.10, 0.10, dStrand) * 0.48 * (1 - hNorm * 0.35);
        const vMask = sstep(0.02, 0.12, hNorm) * sstep(rise * 1.04, rise * 0.72, hNorm);
        const xMask = sstep(1.50, 1.02, Math.abs(nx));

        let val = (body + ribbon) * vMask * xMask;
        if (fade > 0) {
          val *= sstep(fade * 0.92, fade * 0.92 + 0.35, n + (1 - hNorm) * 0.25) * (1 - fade * 0.55);
        }
        return clamp(val, 0, 1);
      }));
    }
    bank.vortex[k] = frames;
  }

  // 5) Silky Ground Burn Wisp (8 frames, 64x76)
  for (const k of keys) {
    const ramp = RAMPS[k];
    const frames = [];
    const W = 64, H = 76;
    for (let f = 0; f < 8; f++) {
      const ph = (f / 8) * Math.PI * 2;
      frames.push(bakeVolumetricSprite(W, H, ramp, (px, py) => {
        const nx = (px - W * 0.5) / (W * 0.30);
        const hNorm = 1.0 - py / H;
        if (hNorm < 0.04 || hNorm > 0.96) return 0;
        const sway = Math.sin(hNorm * 5.4 - ph) * (0.14 + hNorm * 0.38);
        const halfW = Math.max(0.08, 0.92 - hNorm * 0.88);
        const d = Math.abs(nx - sway) / halfW;
        const n = fbm(nx * 2.2, hNorm * 3.0 - f * 0.75, 227, 2);
        const vMask = sstep(0.04, 0.18, hNorm) * sstep(0.95, 0.55, hNorm);
        return clamp(sstep(1.15, 0.05, d) * (0.45 + n * 0.75) * vMask, 0, 1);
      }));
    }
    bank.emberWisp[k] = frames;
  }
}

// ============================================================================
// High-Craft Calligraphic Vector Primitives (Hades / Genshin / LoL Style)
// ============================================================================
function drawStar(ctx, rOut, rIn, pts, rot = 0) {
  ctx.beginPath();
  for (let i = 0; i < pts * 2; i++) {
    const r = i % 2 === 0 ? rOut : rIn;
    const a = rot + (i * Math.PI) / pts;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawPoly(ctx, r, sides, rot = 0) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = rot + (i * Math.PI * 2) / sides;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

// Tapered Calligraphic Crescent Slash Arc (Hades / Genshin signature energy stroke!)
function drawCrescentArc(ctx, x, y, radius, startAng, sweep, maxThick, color, coreColor, alpha, flatY = 1) {
  if (alpha <= 0.01 || radius <= 2) return;
  ctx.save();
  ctx.translate(x, y);
  if (flatY !== 1) ctx.scale(1, flatY);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(alpha, 0, 1);

  const steps = 16;
  const outer = [];
  const inner = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const a = startAng + sweep * u;
    const bell = Math.sin(u * Math.PI);
    const th = maxThick * Math.pow(bell, 1.35);
    const ca = Math.cos(a), sa = Math.sin(a);
    outer.push([ca * (radius + th * 0.65), sa * (radius + th * 0.65)]);
    inner.push([ca * (radius - th * 0.45), sa * (radius - th * 0.45)]);
  }

  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    if (i === 0) ctx.moveTo(outer[i][0], outer[i][1]);
    else ctx.lineTo(outer[i][0], outer[i][1]);
  }
  for (let i = steps; i >= 0; i--) ctx.lineTo(inner[i][0], inner[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();

  // Razor-sharp white inner highlight filament
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const a = startAng + sweep * u;
    const px = Math.cos(a) * (radius + maxThick * 0.1 * Math.sin(u * Math.PI));
    const py = Math.sin(a) * (radius + maxThick * 0.1 * Math.sin(u * Math.PI));
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = coreColor;
  ctx.lineWidth = Math.max(0.9, maxThick * 0.24);
  ctx.stroke();

  ctx.restore();
}

// Continuous Tapered Fluid Ribbon Trail (follows actual curved projectile path!)
function drawFluidRibbon(ctx, pts, baseWidth, acc, alpha = 1) {
  if (!pts || pts.length < 3) return;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const drawPass = (wMul, color, op, comp) => {
    ctx.globalCompositeOperation = comp;
    ctx.globalAlpha = clamp(op * alpha, 0, 1);
    const left = [];
    const right = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1); // 0 = oldest tail tip, 1 = newest comet head
      const p = pts[i];
      const pPrev = pts[Math.max(0, i - 1)];
      const pNext = pts[Math.min(n - 1, i + 1)];
      let dx = pNext.x - pPrev.x;
      let dy = pNext.y - pPrev.y;
      const len = Math.hypot(dx, dy) || 1;
      dx /= len; dy /= len;
      const nx = -dy, ny = dx;
      // Organic sinusoidal flame taper
      const w = baseWidth * wMul * Math.pow(u, 1.15) * (0.88 + 0.16 * Math.sin(u * 11 - p.t * 22));
      const wobble = (1 - u) * Math.sin(u * 9 - p.t * 18) * baseWidth * 0.22;
      left.push([p.x + nx * (w + wobble), p.y + ny * (w + wobble)]);
      right.push([p.x - nx * (w - wobble), p.y - ny * (w - wobble)]);
    }
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      if (i === 0) ctx.moveTo(left[i][0], left[i][1]);
      else ctx.lineTo(left[i][0], left[i][1]);
    }
    for (let i = n - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };

  // 3-tier value hierarchy even inside the ribbon itself!
  drawPass(1.48, '#2b081e', 0.44, 'source-over');  // subtle dark plum shadow under-ribbon
  drawPass(1.18, acc.outer, 0.90, 'source-over');  // rich saturated crimson-orange flame ribbon
  drawPass(0.76, acc.mid,   0.86, 'lighter');      // luminous inner amber glow
  drawPass(0.32, acc.core,  0.92, 'lighter');      // searing white plasma filament
  ctx.restore();
}

// Luminous Arcane Mandala (Perspective ground or tilted cast portal)
function drawArcaneMandala(ctx, x, y, radius, grade, clock, alpha, flatY = 0.44, tilt = 0) {
  if (alpha <= 0.01 || radius <= 2) return;
  const acc = ACCENTS[rampKeyForGrade(grade)];
  ctx.save();
  ctx.translate(x, y);
  if (tilt) ctx.rotate(tilt);
  ctx.scale(1, flatY);

  // Soft dark shadow rim under the mandala so bright gold lines pop against bright green grass!
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = clamp(alpha * 0.36, 0, 1);
  ctx.strokeStyle = '#180720';
  ctx.lineWidth = Math.max(4, radius * 0.14);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalCompositeOperation = 'lighter';
  const r1 = clock * (1.2 + grade * 0.24);
  const r2 = -clock * (1.6 + grade * 0.28);

  // Outer feathered bloom stroke
  ctx.globalAlpha = clamp(alpha * 0.36, 0, 1);
  ctx.strokeStyle = acc.outer;
  ctx.lineWidth = Math.max(3.5, radius * 0.11);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp luminous outer & inner rings
  ctx.globalAlpha = clamp(alpha * 0.94, 0, 1);
  ctx.strokeStyle = acc.ring;
  ctx.lineWidth = Math.max(1.5, radius * 0.032);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  if (grade >= 1) {
    ctx.strokeStyle = acc.ring2;
    ctx.lineWidth = Math.max(1.0, radius * 0.02);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.80, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Rotating geometric sigil per grade
  ctx.strokeStyle = acc.ring2;
  ctx.lineWidth = Math.max(1.2, radius * 0.025);
  if (grade === 0) {
    drawPoly(ctx, radius * 0.78, 4, r1);
    ctx.stroke();
  } else if (grade === 1) {
    drawPoly(ctx, radius * 0.80, 4, r1);
    ctx.stroke();
    drawPoly(ctx, radius * 0.80, 4, r1 + Math.PI / 4);
    ctx.stroke();
  } else if (grade === 2 || grade === 3) {
    drawPoly(ctx, radius * 0.82, 3, r1);
    ctx.stroke();
    drawPoly(ctx, radius * 0.82, 3, r1 + Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.44, 0, Math.PI * 2);
    ctx.stroke();
  } else if (grade === 4) {
    drawStar(ctx, radius * 0.96, radius * 0.46, 8, r1);
    ctx.stroke();
    drawPoly(ctx, radius * 0.76, 6, r2);
    ctx.stroke();
  } else {
    // EX Triple-Layer Golden Solar Eclipse Mandala
    ctx.strokeStyle = '#ffe46c';
    ctx.lineWidth = Math.max(1.6, radius * 0.03);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.15, 0, Math.PI * 2);
    ctx.stroke();

    drawStar(ctx, radius * 1.20, radius * 0.94, 12, r1 * 0.65);
    ctx.strokeStyle = '#fff5be';
    ctx.lineWidth = Math.max(1.1, radius * 0.02);
    ctx.stroke();

    drawPoly(ctx, radius * 0.86, 3, r2);
    ctx.strokeStyle = '#ff9c34';
    ctx.stroke();
    drawPoly(ctx, radius * 0.86, 3, r2 + Math.PI);
    ctx.stroke();

    // Inner bright eclipse ring
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1.5, radius * 0.028);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.42, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Arcane tick runes (A+)
  if (grade >= 2) {
    const ticks = grade >= 5 ? 18 : grade >= 4 ? 12 : 8;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1.0, radius * 0.02);
    for (let i = 0; i < ticks; i++) {
      const a = r2 + (i * Math.PI * 2) / ticks;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * radius * 0.82, Math.sin(a) * radius * 0.82);
      ctx.lineTo(Math.cos(a) * radius * 0.96, Math.sin(a) * radius * 0.96);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawCrossFlare(ctx, x, y, radius, alpha, rot, color, points = 6) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(alpha, 0, 1);

  // Soft radial bloom halo
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.92);
  g.addColorStop(0, 'rgba(255,255,255,0.92)');
  g.addColorStop(0.28, color);
  g.addColorStop(1, 'rgba(255,120,20,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.92, 0, Math.PI * 2);
  ctx.fill();

  // Sharp anamorphic star spikes
  drawStar(ctx, radius, radius * 0.11, points, 0);
  ctx.fillStyle = color;
  ctx.fill();
  drawStar(ctx, radius * 0.72, radius * 0.06, points, 0);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();
}

function drawPrismaticShockwave(ctx, x, y, radius, thick, alpha, color, flatY = 0.45) {
  if (alpha <= 0.01 || radius <= 2) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, flatY);
  ctx.globalCompositeOperation = 'lighter';

  // Subtle chromatic split rim (crimson outer / gold main / pure white inner)
  ctx.globalAlpha = clamp(alpha * 0.55, 0, 1);
  ctx.strokeStyle = '#ff3858';
  ctx.lineWidth = Math.max(1.4, thick * 1.35);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.03, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = clamp(alpha * 0.92, 0, 1);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.2, thick);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = clamp(alpha * 0.95, 0, 1);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(0.8, thick * 0.36);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.96, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// Signature Engine Factory (Drop-in API compatible with vfx-test & fireball-vfx.ts!)
// ============================================================================
export function createSignatureFireballEngine(unitScale = 0.90) {
  ensureBank();

  const casts = [];
  const bursts = [];
  const vortices = [];
  const crescents = [];
  const rings = [];
  const flashes = [];
  const eclipses = [];
  const zones = [];
  const meteors = [];
  const particles = [];
  const trailRings = [];
  const scheduled = [];
  const dimPulses = [];
  const ribbons = new Map(); // seed -> { pts: [{x,y,t}], lastSeen }
  let clock = 0;

  function clear() {
    casts.length = 0;
    bursts.length = 0;
    vortices.length = 0;
    crescents.length = 0;
    rings.length = 0;
    flashes.length = 0;
    eclipses.length = 0;
    zones.length = 0;
    meteors.length = 0;
    particles.length = 0;
    trailRings.length = 0;
    scheduled.length = 0;
    dimPulses.length = 0;
    ribbons.clear();
  }

  function addStreakSpark(x, y, vx, vy, len, wid, life, color, grav = 90) {
    particles.push({ kind: 'spark', x, y, vx, vy, len, wid, age: 0, life, color, grav });
  }

  function addFloatEmber(x, y, vx, vy, r, life, color) {
    particles.push({ kind: 'ember', x, y, vx, vy, r, age: 0, life, color });
  }

  function addSpeedNeedle(x, y, angle, len, life, color) {
    particles.push({ kind: 'needle', x, y, angle, len, age: 0, life, color });
  }

  // --------------------------------------------------------------------------
  // 1) CAST: Arcane Mandala + Converging Light Needles + Caster Aura
  // --------------------------------------------------------------------------
  function spawnCast(grade, footPos, muzzlePos, targetPos, seed = 1) {
    ensureBank();
    const g = clamp(Math.round(grade), 0, 5);
    const rk = rampKeyForGrade(g);
    const acc = ACCENTS[rk];
    const rng = makeRng(seed + g * 29);
    const aim = Math.atan2(targetPos.y - muzzlePos.y, targetPos.x - muzzlePos.x);
    const sc = unitScale * SIGNATURE_GRADES[g].scale;

    // Reset ribbon history for this shot
    ribbons.set(seed, { pts: [{ x: muzzlePos.x, y: muzzlePos.y, t: clock }], lastSeen: clock });

    // Staff muzzle portal mandala
    casts.push({
      x: muzzlePos.x + Math.cos(aim) * 10 * sc,
      y: muzzlePos.y + Math.sin(aim) * 6 * sc,
      radius: (18 + g * 4.2) * sc,
      grade: g,
      age: 0,
      life: 0.30 + g * 0.055,
      flatY: 0.90,
      tilt: aim,
      layer: 'front',
    });

    // Ground caster mandala (A+)
    if (g >= 2) {
      casts.push({
        x: footPos.x,
        y: footPos.y + 3 * sc,
        radius: (36 + g * 10.5) * sc,
        grade: g,
        age: 0,
        life: 0.48 + g * 0.10,
        flatY: 0.44,
        tilt: 0,
        layer: 'back',
      });
    }

    // SS Phoenix Wing Flare / EX Solar Eclipse Dusk
    if (g >= 4) {
      crescents.push({
        x: footPos.x, y: footPos.y - 24 * sc,
        r0: 14 * sc, r1: (g === 5 ? 68 : 48) * sc,
        ang: -Math.PI * 0.85, sweep: Math.PI * 0.7,
        rotSpd: 2.2, thick: 11 * sc,
        age: 0, life: 0.30, color: acc.mid, core: '#ffffff', flatY: 1,
      });
      crescents.push({
        x: footPos.x, y: footPos.y - 24 * sc,
        r0: 14 * sc, r1: (g === 5 ? 68 : 48) * sc,
        ang: Math.PI * 0.15, sweep: Math.PI * 0.7,
        rotSpd: -2.2, thick: 11 * sc,
        age: 0, life: 0.30, color: acc.ring2, core: '#ffffff', flatY: 1,
      });
    }
    if (g === 5) {
      dimPulses.push({ age: 0, life: 0.70, peak: 0.44 });
    }

    // Crisp muzzle cross-flare
    flashes.push({
      x: muzzlePos.x, y: muzzlePos.y,
      radius: (22 + g * 5.5) * sc,
      age: 0, life: 0.16, rot: aim, color: acc.ring, points: g >= 3 ? 6 : 4,
    });

    // Launching light needles
    const cnt = 7 + g * 3;
    for (let i = 0; i < cnt; i++) {
      const a = aim + (rng() - 0.5) * 1.4;
      const spd = (70 + rng() * 130) * sc;
      addStreakSpark(
        muzzlePos.x, muzzlePos.y,
        Math.cos(a) * spd, Math.sin(a) * spd,
        (9 + rng() * 9) * sc, (1.5 + rng() * 1.2) * sc,
        0.18 + rng() * 0.16,
        i % 2 === 0 ? acc.hot : acc.ring2, -15,
      );
    }
  }

  // --------------------------------------------------------------------------
  // 2) FLIGHT TRAIL: Continuous Ribbon History + Silky Floating Embers + Halo Rings
  // --------------------------------------------------------------------------
  function emitFlightTrail(x, y, angle, grade, scale = 1, seed = 1, dt = 0.016) {
    ensureBank();
    const g = clamp(Math.round(grade), 0, 5);
    const rk = rampKeyForGrade(g);
    const acc = ACCENTS[rk];
    const sc = unitScale * scale * SIGNATURE_GRADES[g].scale;
    const rng = makeRng(Math.floor(clock * 1000) + seed * 41);

    let rib = ribbons.get(seed);
    if (!rib) {
      rib = { pts: [], lastSeen: clock };
      ribbons.set(seed, rib);
    }
    rib.lastSeen = clock;
    const last = rib.pts[rib.pts.length - 1];
    if (!last || Math.hypot(x - last.x, y - last.y) >= 3.0) {
      rib.pts.push({ x, y, t: clock });
      const maxPts = 14 + g * 2;
      if (rib.pts.length > maxPts) rib.pts.shift();
    }

    const bx = x - Math.cos(angle) * 12 * sc;
    const by = y - Math.sin(angle) * 12 * sc;

    // Velocity-stretched glowing sparks
    const sparkRate = (26 + g * 10) * dt;
    const sparkN = Math.floor(sparkRate) + (rng() < (sparkRate % 1) ? 1 : 0);
    for (let i = 0; i < sparkN; i++) {
      const spread = (rng() - 0.5) * 1.15;
      const spd = (42 + rng() * 88) * sc;
      addStreakSpark(
        bx + (rng() - 0.5) * 12 * sc,
        by + (rng() - 0.5) * 12 * sc,
        -Math.cos(angle + spread) * spd,
        -Math.sin(angle + spread) * spd - 16 * sc,
        (7 + rng() * 8) * sc, (1.3 + rng() * 1.2) * sc,
        0.18 + rng() * 0.18,
        i % 3 === 0 ? '#ffffff' : acc.hot, -22,
      );
    }

    // Soft rising glowing ember motes
    const moteRate = (18 + g * 7) * dt;
    const moteN = Math.floor(moteRate) + (rng() < (moteRate % 1) ? 1 : 0);
    for (let i = 0; i < moteN; i++) {
      addFloatEmber(
        bx + (rng() - 0.5) * 14 * sc,
        by + (rng() - 0.5) * 14 * sc,
        -Math.cos(angle) * (16 + rng() * 30) * sc + (rng() - 0.5) * 26 * sc,
        -Math.sin(angle) * (16 + rng() * 30) * sc - (22 + rng() * 30) * sc,
        (1.6 + rng() * 2.2) * sc,
        0.24 + rng() * 0.24,
        i % 2 === 0 ? acc.hot : acc.ring2,
      );
    }

    // SS & EX shed glowing halo rings along the trajectory!
    if (g >= 4) {
      const ringRate = (g === 5 ? 12 : 7) * dt;
      if (rng() < ringRate) {
        trailRings.push({
          x: bx, y: by, angle,
          radius: (g === 5 ? 21 : 15) * sc,
          age: 0, life: 0.24,
          color: g === 5 ? '#ffe474' : '#ff7c9c',
        });
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3) DRAW PROJECTILE: Continuous Fluid Ribbon + Swirling Volumetric Core + Calligraphic Arcs
  // --------------------------------------------------------------------------
  function drawProjectile(ctx, x, y, angle, grade, scale = 1, seed = 1) {
    ensureBank();
    const g = clamp(Math.round(grade), 0, 5);
    const rk = rampKeyForGrade(g);
    const acc = ACCENTS[rk];
    const sc = unitScale * scale * SIGNATURE_GRADES[g].scale;

    // 1) Draw continuous curved fluid ribbon trail behind comet (lush flame body!)
    const rib = ribbons.get(seed);
    if (rib && rib.pts.length >= 3) {
      drawFluidRibbon(ctx, rib.pts, (12.2 + g * 1.5) * sc, acc, 0.96);
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // 2) Twin weaving helix ribbons for B+
    if (g >= 1) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      for (let h = 0; h < 2; h++) {
        ctx.beginPath();
        const ph = clock * 15 + h * Math.PI;
        for (let i = 0; i <= 14; i++) {
          const u = i / 14;
          const rx = (10 - u * (56 + g * 6)) * sc;
          const ry = Math.sin(u * 5.6 + ph) * (8 + u * 10 + g * 1.3) * sc;
          if (i === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.strokeStyle = h === 0 ? acc.ring : acc.ring2;
        ctx.lineWidth = (2.0 + g * 0.22) * sc;
        ctx.globalAlpha = 0.82;
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3) Grade B: 2 orbiting glowing star-embers!
    if (g === 1) {
      for (let w = 0; w < 2; w++) {
        const ph = clock * 11 + w * Math.PI;
        const wx = (-6 + Math.cos(ph) * 14) * sc;
        const wy = Math.sin(ph) * 17 * sc;
        drawCrossFlare(ctx, wx, wy, 13 * sc, 0.90, clock * 8 + w, acc.hot, 4);
      }
    }

    // 4) Soft dark-plum atmospheric backing halo (keeps comet vibrant over bright meadow!)
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    const bg = ctx.createRadialGradient(-2 * sc, 0, 2 * sc, -4 * sc, 0, 32 * sc);
    bg.addColorStop(0, 'rgba(38, 6, 26, 0.45)');
    bg.addColorStop(1, 'rgba(38, 6, 26, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(-4 * sc, 0, 32 * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5) Swirling Polar-FBM Volumetric Plasma Orb Head
    const orbFrames = bank.orbCore[rk];
    if (orbFrames && orbFrames.length) {
      const fi = Math.floor(clock * 14 + seed) % orbFrames.length;
      const sz = (58 + g * 4.5) * sc;
      ctx.drawImage(orbFrames[fi], -sz * 0.56, -sz * 0.50, sz, sz);
    }

    // 6) Calligraphic swirling energy crescents hugging the comet head & licking backward!
    drawCrescentArc(ctx, 2 * sc, 0, (14 + g * 1.4) * sc, -1.2 + Math.sin(clock * 12) * 0.3, 2.4, (4.4 + g * 0.4) * sc, acc.hot, '#ffffff', 0.90, 1);
    drawCrescentArc(ctx, -10 * sc, 0, (16 + g * 1.6) * sc, 2.0 + Math.cos(clock * 14) * 0.25, 2.1, (3.8 + g * 0.35) * sc, acc.outer, acc.hot, 0.82, 0.72);

    // 7) Grade A+: Supersonic parabolic shock-cone slicing the air
    if (g >= 2) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = acc.ring2;
      ctx.lineWidth = (2.4 + g * 0.25) * sc;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.moveTo(-6 * sc, -18 * sc);
      ctx.quadraticCurveTo(30 * sc, 0, -6 * sc, 18 * sc);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2 * sc;
      ctx.beginPath();
      ctx.moveTo(2 * sc, -12 * sc);
      ctx.quadraticCurveTo(27 * sc, 0, 2 * sc, 12 * sc);
      ctx.stroke();
      ctx.restore();
    }

    // 8) Grade S: Starfire incandescent blue-white star flare in core
    if (g === 3) {
      drawCrossFlare(ctx, 6 * sc, 0, 20 * sc, 0.95, clock * 7, '#7cf2ff', 4);
    }

    // 9) Grade SS & EX: Swept Phoenix / Solar Plasma Wings!
    if (g >= 4) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const wCol = g === 5 ? '#ffe368' : '#ff6488';
      const wLen = (g === 5 ? 52 : 42) * sc;
      const wSpan = (g === 5 ? 31 : 25) * sc;
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(16 * sc, sgn * 3 * sc);
        ctx.quadraticCurveTo(-8 * sc, sgn * (wSpan + 5 * sc), -wLen, sgn * (wSpan * 0.68));
        ctx.quadraticCurveTo(-12 * sc, sgn * (wSpan * 0.42), 6 * sc, sgn * 2 * sc);
        ctx.closePath();
        ctx.fillStyle = wCol;
        ctx.globalAlpha = 0.65;
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4 * sc;
        ctx.globalAlpha = 0.92;
        ctx.stroke();
      }
      if (g === 5) {
        drawCrossFlare(ctx, 8 * sc, 0, 24 * sc, 0.96, clock * 9, '#ffe36e', 6);
      }
      ctx.restore();
    }

    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 4) IMPACT: Choreographed Multi-Layer AAA Detonation (C -> EX Solar Eclipse!)
  // --------------------------------------------------------------------------
  function spawnVolumetricBlast(x, y, grade, sizeMult, rk, rng, withSmoke = true) {
    const acc = ACCENTS[rk];
    const sc = unitScale * sizeMult;

    // 1) Blinding cross-star flash (Fast-in impact frame!)
    flashes.push({
      x, y: y - 4 * sc,
      radius: 54 * sc,
      age: 0, life: 0.16,
      rot: rng() * Math.PI * 0.5,
      color: acc.ring,
      points: grade >= 4 ? 8 : 6,
    });

    // 2) Billowing dark plum-charcoal smoke base (Alpha behind bright fire!)
    if (withSmoke) {
      bursts.push({
        kind: 'smoke', x, y: y - 6 * sc,
        size: 148 * sc, rot: (rng() - 0.5) * 1.4,
        age: 0, life: 0.62, rk,
      });
    }

    // 3) Swirling Domain-Warped Fireball Corona with Glowing Erosion Rim!
    bursts.push({
      kind: 'fire', x, y: y - 5 * sc,
      size: 136 * sc, rot: (rng() - 0.5) * 1.6,
      age: 0, life: 0.50, rk,
    });

    // 4) Hades/Genshin-style Calligraphic Crescent Energy Slashes whipping outward!
    const arcCnt = 2 + Math.min(3, Math.floor(grade * 0.7));
    for (let i = 0; i < arcCnt; i++) {
      const a0 = (i / arcCnt) * Math.PI * 2 + rng() * 0.9;
      crescents.push({
        x, y: y - 4 * sc,
        r0: 14 * sc,
        r1: (52 + grade * 9 + rng() * 14) * sc,
        ang: a0,
        sweep: 1.5 + rng() * 0.9,
        rotSpd: (i % 2 === 0 ? 1 : -1) * (3.2 + rng() * 2.0),
        thick: (7.5 + grade * 1.1) * sc,
        age: 0,
        life: 0.26 + rng() * 0.08,
        color: i % 2 === 0 ? acc.mid : acc.hot,
        core: '#ffffff',
        flatY: 0.78,
      });
    }

    // 5) Crisp radial anime impact speed-needles
    const needleCnt = 6 + grade * 2;
    for (let i = 0; i < needleCnt; i++) {
      const a = (i / needleCnt) * Math.PI * 2 + (rng() - 0.5) * 0.35;
      addSpeedNeedle(
        x + Math.cos(a) * 14 * sc,
        y + Math.sin(a) * 14 * sc,
        a, (28 + rng() * 32) * sc,
        0.16 + rng() * 0.08,
        i % 2 === 0 ? '#ffffff' : acc.ring2,
      );
    }

    // 6) Velocity-stretched outward sparks + softly rising ember motes
    const sparkCnt = 14 + grade * 4;
    for (let i = 0; i < sparkCnt; i++) {
      const a = rng() * Math.PI * 2;
      const spd = (115 + rng() * 220) * sc;
      const off = (10 + rng() * 14) * sc;
      addStreakSpark(
        x + Math.cos(a) * off, y + Math.sin(a) * off,
        Math.cos(a) * spd, Math.sin(a) * spd - 45 * sc,
        (9 + rng() * 12) * sc, (1.5 + rng() * 1.6) * sc,
        0.24 + rng() * 0.26,
        i % 3 === 0 ? '#ffffff' : acc.hot, 145,
      );
    }
    const moteCnt = 8 + grade * 3;
    for (let i = 0; i < moteCnt; i++) {
      const a = rng() * Math.PI * 2;
      const dist = (14 + rng() * 28) * sc;
      addFloatEmber(
        x + Math.cos(a) * dist, y + Math.sin(a) * dist * 0.55,
        Math.cos(a) * (25 + rng() * 45) * sc,
        -(45 + rng() * 75) * sc,
        (1.8 + rng() * 2.4) * sc,
        0.45 + rng() * 0.40,
        i % 2 === 0 ? acc.hot : acc.ring2,
      );
    }
  }

  function spawnImpact(grade, x, y, _angle = 0, seed = 1, onBeat = null) {
    ensureBank();
    const g = clamp(Math.round(grade), 0, 5);
    const rk = rampKeyForGrade(g);
    const acc = ACCENTS[rk];
    const rng = makeRng(seed + g * 59);
    const sc = unitScale * SIGNATURE_GRADES[g].scale;

    if (onBeat) onBeat({ shake: SIGNATURE_GRADES[g].shake });

    // C (초급): Crisp volumetric burst + shadowed smoke + calligraphic arcs + shock ring
    if (g === 0) {
      spawnVolumetricBlast(x, y, 0, 0.94, 'fire', rng, true);
      rings.push({ x, y: y + 8 * sc, r0: 10 * sc, r1: 48 * sc, thick: 3.6 * sc, age: 0, life: 0.26, color: acc.ring });
      return;
    }

    // B (중급): Expanded burst (+16%) + double prismatic shockwave + glowing scorch crater
    if (g === 1) {
      spawnVolumetricBlast(x, y, 1, 1.12, 'fire', rng, true);
      rings.push({ x, y: y + 10 * sc, r0: 12 * sc, r1: 72 * sc, thick: 4.8 * sc, age: 0, life: 0.32, color: acc.ring });
      rings.push({ x, y: y + 10 * sc, r0: 6 * sc, r1: 48 * sc, thick: 2.6 * sc, age: 0, life: 0.24, color: acc.ring2 });
      zones.push({ x, y: y + 10 * sc, radius: 42 * sc, age: 0, life: 1.05, grade: 1, rk: 'fire', flames: 0 });
      return;
    }

    // A (상급): Fast piercing flash -> Swirling Volumetric Flame Cyclone + Burn Wisps!
    if (g === 2) {
      flashes.push({ x, y, radius: 56 * sc, age: 0, life: 0.15, rot: 0.3, color: acc.ring2, points: 6 });
      rings.push({ x, y: y + 10 * sc, r0: 10 * sc, r1: 72 * sc, thick: 4.8 * sc, age: 0, life: 0.30, color: acc.ring });
      spawnVolumetricBlast(x, y, 2, 1.04, 'ignite', rng, true);

      scheduled.push({
        delay: 0.06,
        fn: () => {
          if (onBeat) onBeat({ shake: 6.2 });
          vortices.push({ x, y: y + 14 * sc, w: 118 * sc, h: 178 * sc, age: 0, life: 0.58, rk: 'ignite' });
          // Horizontal swirling energy ring wrapping the flame cyclone!
          crescents.push({
            x, y: y - 34 * sc, r0: 20 * sc, r1: 58 * sc,
            ang: 0.2, sweep: Math.PI * 1.4, rotSpd: 7.5, thick: 9 * sc,
            age: 0, life: 0.38, color: acc.ring2, core: '#ffffff', flatY: 0.38,
          });
          rings.push({ x, y: y + 12 * sc, r0: 14 * sc, r1: 92 * sc, thick: 5.2 * sc, age: 0, life: 0.36, color: '#eab8ff' });
          zones.push({ x, y: y + 12 * sc, radius: 52 * sc, age: 0, life: 1.55, grade: 2, rk: 'ignite', flames: 4 });
        },
      });
      return;
    }

    // S (특급): Starfire Azure-Core Nova + Swirling Vortex + Cracking Blue-Magma Burn Field!
    if (g === 3) {
      casts.push({ x, y: y + 12 * sc, radius: 74 * sc, grade: 3, age: 0, life: 0.66, flatY: 0.44, tilt: 0, layer: 'back' });
      spawnVolumetricBlast(x, y, 3, 1.26, 'starfire', rng, true);
      vortices.push({ x, y: y + 14 * sc, w: 126 * sc, h: 186 * sc, age: 0, life: 0.60, rk: 'starfire' });
      crescents.push({
        x, y: y - 28 * sc, r0: 24 * sc, r1: 72 * sc,
        ang: 0.8, sweep: Math.PI * 1.5, rotSpd: -8.0, thick: 10 * sc,
        age: 0, life: 0.40, color: '#7ceeff', core: '#ffffff', flatY: 0.40,
      });
      rings.push({ x, y: y + 12 * sc, r0: 14 * sc, r1: 104 * sc, thick: 5.8 * sc, age: 0, life: 0.38, color: '#8ae8ff' });
      rings.push({ x, y: y + 12 * sc, r0: 8 * sc, r1: 76 * sc, thick: 3.6 * sc, age: 0, life: 0.30, color: '#ffbe4f' });
      zones.push({ x, y: y + 12 * sc, radius: 68 * sc, age: 0, life: 2.2, grade: 3, rk: 'starfire', flames: 5 });
      return;
    }

    // SS (초월): Setup Hit -> Crimson Sky Portal -> 3 Streaked Astral Meteors -> Grand Supernova Crowning Finish!
    if (g === 4) {
      spawnVolumetricBlast(x, y, 4, 0.92, 'astral', rng, false);
      rings.push({ x, y: y + 12 * sc, r0: 10 * sc, r1: 70 * sc, thick: 4.2 * sc, age: 0, life: 0.28, color: '#ff7096' });

      casts.push({
        x: x - 40 * sc, y: y - 116 * sc,
        radius: 62 * sc, grade: 4, age: 0, life: 0.72, flatY: 0.40, tilt: 0.24, layer: 'front',
      });

      const drops = [
        { dx: -36 * sc, dy: 4 * sc, delay: 0.06, isFinal: false },
        { dx:  36 * sc, dy: 6 * sc, delay: 0.14, isFinal: false },
        { dx:   0,      dy: 0,      delay: 0.22, isFinal: true },
      ];
      for (const m of drops) {
        const tx = x + m.dx, ty = y + m.dy;
        const sx = tx - 62 * sc, sy = ty - 130 * sc;
        scheduled.push({
          delay: m.delay,
          fn: () => {
            meteors.push({
              sx, sy, tx, ty, age: 0,
              dur: m.isFinal ? 0.15 : 0.13,
              scale: m.isFinal ? 1.18 * sc : 0.82 * sc,
              rk: 'astral',
              onHit: () => {
                const r2 = makeRng(seed + Math.floor(tx * 13));
                if (m.isFinal) {
                  if (onBeat) onBeat({ shake: 11.2 });
                  spawnVolumetricBlast(tx, ty, 4, 1.46, 'astral', r2, true);
                  vortices.push({ x: tx, y: ty + 16 * sc, w: 146 * sc, h: 210 * sc, age: 0, life: 0.66, rk: 'astral' });
                  crescents.push({
                    x: tx, y: ty - 26 * sc, r0: 26 * sc, r1: 88 * sc,
                    ang: 0, sweep: Math.PI * 1.55, rotSpd: 8.5, thick: 12 * sc,
                    age: 0, life: 0.42, color: '#ff7096', core: '#ffffff', flatY: 0.42,
                  });
                  rings.push({ x: tx, y: ty + 14 * sc, r0: 14 * sc, r1: 126 * sc, thick: 6.5 * sc, age: 0, life: 0.42, color: '#ff7096' });
                  rings.push({ x: tx, y: ty + 14 * sc, r0: 8 * sc, r1: 92 * sc, thick: 3.8 * sc, age: 0, life: 0.34, color: '#ffe694' });
                  zones.push({ x: tx, y: ty + 14 * sc, radius: 78 * sc, age: 0, life: 2.4, grade: 4, rk: 'astral', flames: 6 });
                } else {
                  if (onBeat) onBeat({ shake: 5.8 });
                  spawnVolumetricBlast(tx, ty, 4, 0.86, 'astral', r2, true);
                  rings.push({ x: tx, y: ty + 10 * sc, r0: 8 * sc, r1: 58 * sc, thick: 3.6 * sc, age: 0, life: 0.26, color: '#ffe694' });
                }
              },
            });
          },
        });
      }
      return;
    }

    // EX (신화 - 금주: 솔라 이클립스):
    // 1) Atmospheric Dusk Dimming + Triple Golden Eclipse Mandala
    // 2) Iconic Black-Sun Eclipse Singularity Flash (0.09s obsidian core ringed by blinding white-gold corona!)
    // 3) Colossal Solar Crown Supernova + Radial Golden God-Rays + Twin Orbiting Solar Crescents + Triple Vortex + Golden Crater!
    dimPulses.push({ age: 0, life: 0.82, peak: 0.50 });
    casts.push({ x, y: y + 14 * sc, radius: 102 * sc, grade: 5, age: 0, life: 0.96, flatY: 0.44, tilt: 0, layer: 'back' });

    // Iconic Black-Core Solar Eclipse Singularity beat!
    eclipses.push({ x, y: y - 10 * sc, r0: 44 * sc, r1: 18 * sc, age: 0, life: 0.13 });
    rings.push({ x, y: y + 14 * sc, r0: 110 * sc, r1: 22 * sc, thick: 4.5 * sc, age: 0, life: 0.14, color: '#ffe46c' }); // Implosion inward ring!

    // Main Solar Supernova eruption right after the 0.10s Eclipse Singularity!
    scheduled.push({
      delay: 0.10,
      fn: () => {
        if (onBeat) onBeat({ shake: 13.8 });
        const r2 = makeRng(seed + 503);
        flashes.push({ x, y: y - 12 * sc, radius: 112 * sc, age: 0, life: 0.20, rot: 0, color: '#ffe46c', points: 12 });
        spawnVolumetricBlast(x, y, 5, 1.56, 'eclipse', r2, true);
        vortices.push({ x, y: y + 16 * sc, w: 164 * sc, h: 238 * sc, age: 0, life: 0.76, rk: 'eclipse', tilt: 0 });
        vortices.push({ x: x - 44 * sc, y: y + 12 * sc, w: 86 * sc, h: 158 * sc, age: 0, life: 0.62, rk: 'eclipse', tilt: -0.24 });
        vortices.push({ x: x + 44 * sc, y: y + 12 * sc, w: 86 * sc, h: 158 * sc, age: 0, life: 0.62, rk: 'eclipse', tilt: 0.24 });

        // Twin counter-sweeping golden eclipse arcs
        crescents.push({
          x, y: y - 18 * sc, r0: 28 * sc, r1: 112 * sc,
          ang: 0.3, sweep: Math.PI * 1.45, rotSpd: 6.5, thick: 14 * sc,
          age: 0, life: 0.44, color: '#ffe46c', core: '#ffffff', flatY: 0.44,
        });
        crescents.push({
          x, y: y - 34 * sc, r0: 24 * sc, r1: 94 * sc,
          ang: 3.4, sweep: Math.PI * 1.35, rotSpd: -7.2, thick: 11 * sc,
          age: 0, life: 0.42, color: '#ff9824', core: '#ffffff', flatY: 0.52,
        });

        rings.push({ x, y: y + 14 * sc, r0: 18 * sc, r1: 158 * sc, thick: 7.4 * sc, age: 0, life: 0.48, color: '#ffe46c' });
        rings.push({ x, y: y + 14 * sc, r0: 10 * sc, r1: 116 * sc, thick: 4.5 * sc, age: 0, life: 0.38, color: '#ff9624' });
        zones.push({ x, y: y + 14 * sc, radius: 92 * sc, age: 0, life: 2.7, grade: 5, rk: 'eclipse', flames: 8 });
      },
    });
  }

  // --------------------------------------------------------------------------
  // 5) UPDATE
  // --------------------------------------------------------------------------
  function update(dt) {
    if (dt <= 0) return;
    clock += dt;

    for (const [k, rib] of ribbons) {
      if (clock - rib.lastSeen > 0.25) ribbons.delete(k);
    }

    for (let i = scheduled.length - 1; i >= 0; i--) {
      scheduled[i].delay -= dt;
      if (scheduled[i].delay <= 0) {
        const fn = scheduled[i].fn;
        scheduled.splice(i, 1);
        fn();
      }
    }

    for (const list of [dimPulses, casts, bursts, vortices, crescents, rings, flashes, eclipses, zones, trailRings]) {
      for (let i = list.length - 1; i >= 0; i--) {
        list[i].age += dt;
        if (list[i].age >= list[i].life) list.splice(i, 1);
      }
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
      if (p.age >= p.life) { particles.splice(i, 1); continue; }
      if (p.kind === 'spark') {
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vy += (p.grav || 0) * dt;
        p.vx *= Math.pow(0.24, dt);
      } else if (p.kind === 'ember') {
        p.x += p.vx * dt + Math.sin(clock * 11 + i) * 14 * dt;
        p.y += p.vy * dt;
        p.vx *= Math.pow(0.35, dt);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 6) DRAW BACK (Behind characters: EX dusk vignette, scorched magma zones, ground mandalas, shockwaves)
  // --------------------------------------------------------------------------
  function drawBack(ctx) {
    if (dimPulses.length > 0) {
      let maxDim = 0;
      for (const d of dimPulses) {
        const u = d.age / d.life;
        const env = u < 0.14 ? u / 0.14 : Math.pow(1 - (u - 0.14) / 0.86, 1.5);
        maxDim = Math.max(maxDim, env * d.peak);
      }
      if (maxDim > 0.01) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const w = ctx.canvas.width, h = ctx.canvas.height;
        const vg = ctx.createRadialGradient(w * 0.55, h * 0.55, w * 0.12, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
        vg.addColorStop(0, `rgba(22, 6, 30, ${(maxDim * 0.65).toFixed(3)})`);
        vg.addColorStop(1, `rgba(8, 3, 16, ${maxDim.toFixed(3)})`);
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
    }

    // Scorched Magma Ground Zones (soft radial obsidian scorch + glowing magma cracks + silky flame wisps)
    for (const z of zones) {
      const u = z.age / z.life;
      const env = u < 0.10 ? u / 0.10 : u > 0.70 ? (1 - u) / 0.30 : 1;
      const acc = ACCENTS[z.rk];

      ctx.save();
      ctx.translate(z.x, z.y);
      ctx.scale(1, 0.45);
      ctx.globalAlpha = clamp(env * 0.84, 0, 1);

      // Feathered scorch crater (soft volcanic char, NOT a hard black circle!)
      const sg = ctx.createRadialGradient(0, 0, z.radius * 0.12, 0, 0, z.radius * 1.05);
      sg.addColorStop(0, 'rgba(18, 6, 18, 0.88)');
      sg.addColorStop(0.65, 'rgba(28, 10, 22, 0.72)');
      sg.addColorStop(1, 'rgba(28, 10, 22, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(0, 0, z.radius * 1.05, 0, Math.PI * 2);
      ctx.fill();

      // Glowing molten heat core + fissures (A+)
      if (z.grade >= 2) {
        ctx.globalCompositeOperation = 'lighter';
        const hg = ctx.createRadialGradient(0, 0, 0, 0, 0, z.radius * 0.86);
        hg.addColorStop(0, acc.glow);
        hg.addColorStop(1, 'rgba(255,100,20,0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(0, 0, z.radius * 0.86, 0, Math.PI * 2);
        ctx.fill();

        if (z.grade >= 3) {
          const cracks = z.grade >= 5 ? 9 : 6;
          ctx.strokeStyle = z.grade === 3 ? '#8ae8ff' : acc.ring2;
          ctx.lineWidth = Math.max(1.6, z.radius * 0.04);
          for (let i = 0; i < cracks; i++) {
            const a = (i / cracks) * Math.PI * 2 + 0.2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * z.radius * 0.12, Math.sin(a) * z.radius * 0.12);
            ctx.lineTo(Math.cos(a + 0.18) * z.radius * 0.46, Math.sin(a + 0.18) * z.radius * 0.46);
            ctx.lineTo(Math.cos(a - 0.08) * z.radius * 0.84, Math.sin(a - 0.08) * z.radius * 0.84);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // Silky volumetric ground flame wisps
      if (z.flames > 0 && bank.emberWisp[z.rk]) {
        const arr = bank.emberWisp[z.rk];
        ctx.save();
        ctx.globalAlpha = clamp(env * 0.94, 0, 1);
        for (let i = 0; i < z.flames; i++) {
          const a = (i / z.flames) * Math.PI * 2 + 0.4;
          const dist = z.radius * (i % 2 === 0 ? 0.56 : 0.28);
          const fx = z.x + Math.cos(a) * dist;
          const fy = z.y + Math.sin(a) * dist * 0.45;
          const fi = (Math.floor(clock * 12) + i * 3) % arr.length;
          const fw = (32 + (i % 3) * 8) * unitScale;
          const fh = fw * 1.18;
          ctx.drawImage(arr[fi], fx - fw * 0.5, fy - fh * 0.86, fw, fh);
        }
        ctx.restore();
      }
    }

    // Back-layer Ground Arcane Mandalas
    for (const c of casts) {
      if (c.layer !== 'back') continue;
      const u = c.age / c.life;
      const pop = u < 0.16 ? 0.48 + 0.52 * (u / 0.16) : 1.0 + u * 0.08;
      const alpha = u < 0.12 ? u / 0.12 : Math.pow(1 - (u - 0.12) / 0.88, 1.3);
      drawArcaneMandala(ctx, c.x, c.y, c.radius * pop, c.grade, clock, alpha, c.flatY, c.tilt);
    }

    // Prismatic Ground Shockwave Rings
    for (const r of rings) {
      const u = r.age / r.life;
      const ease = 1 - Math.pow(1 - u, 2.3);
      const rad = r.r0 + (r.r1 - r.r0) * ease;
      const alpha = Math.pow(1 - u, 1.3);
      drawPrismaticShockwave(ctx, r.x, r.y, rad, r.thick * (1 - u * 0.55), alpha, r.color, 0.45);
    }
  }

  // --------------------------------------------------------------------------
  // 7) DRAW FRONT (Smoke -> Volumetric Fire -> Swirling Vortex -> Eclipse -> Crescents -> Flashes -> Sparks)
  // --------------------------------------------------------------------------
  function drawFront(ctx) {
    // Trailing EX/SS halo rings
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

    // Front cast mandalas (staff portal & SS sky rift)
    for (const c of casts) {
      if (c.layer !== 'front') continue;
      const u = c.age / c.life;
      const pop = u < 0.18 ? 0.5 + 0.5 * (u / 0.18) : 1.0 + u * 0.1;
      const alpha = u < 0.12 ? u / 0.12 : Math.pow(1 - (u - 0.12) / 0.88, 1.3);
      drawArcaneMandala(ctx, c.x, c.y, c.radius * pop, c.grade, clock, alpha, c.flatY, c.tilt);
    }

    // 1) Billowing Dark Shadow Smoke FIRST (Alpha blend — Riot 3-tier contrast!)
    for (const b of bursts) {
      if (b.kind !== 'smoke' || !bank.smoke.length) continue;
      const u = clamp(b.age / b.life, 0, 0.999);
      const fi = Math.floor(u * bank.smoke.length);
      const alpha = u > 0.68 ? (1 - u) / 0.32 : 0.92;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot + u * 0.25);
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.drawImage(bank.smoke[fi], -b.size * 0.5, -b.size * 0.5, b.size, b.size);
      ctx.restore();
    }

    // 2) Domain-Warped Volumetric Fire Bursts (Rich Alpha base + subtle Additive bloom)
    for (const b of bursts) {
      if (b.kind !== 'fire') continue;
      const arr = bank.burst[b.rk];
      if (!arr || !arr.length) continue;
      const u = clamp(b.age / b.life, 0, 0.999);
      const fi = Math.floor(u * arr.length);
      const spr = arr[fi];
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot + u * 0.35);
      ctx.drawImage(spr, -b.size * 0.5, -b.size * 0.5, b.size, b.size);
      // Subtle additive plasma bloom on peak frames
      if (u < 0.55) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = (1 - u / 0.55) * 0.42;
        ctx.drawImage(spr, -b.size * 0.54, -b.size * 0.54, b.size * 1.08, b.size * 1.08);
      }
      ctx.restore();
    }

    // 3) Swirling Volumetric Flame Cyclones (A / S / SS / EX - supports Solar Crown outward tilt!)
    for (const v of vortices) {
      const arr = bank.vortex[v.rk];
      if (!arr || !arr.length) continue;
      const u = clamp(v.age / v.life, 0, 0.999);
      const fi = Math.floor(u * arr.length);
      const spr = arr[fi];
      ctx.save();
      ctx.translate(v.x, v.y);
      if (v.tilt) ctx.rotate(v.tilt);
      ctx.drawImage(spr, -v.w * 0.5, -v.h * 0.92, v.w, v.h);
      if (u < 0.65) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = (1 - u / 0.65) * 0.34;
        ctx.drawImage(spr, -v.w * 0.54, -v.h * 0.95, v.w * 1.08, v.h * 1.04);
      }
      ctx.restore();
    }

    // 4) SS Streaked Diagonal Astral Meteors (with blazing trail beams!)
    for (const m of meteors) {
      const u = clamp(m.age / m.dur, 0, 1);
      const ease = Math.pow(u, 1.3);
      const mx = m.sx + (m.tx - m.sx) * ease;
      const my = m.sy + (m.ty - m.sy) * ease;
      const ang = Math.atan2(m.ty - m.sy, m.tx - m.sx);
      const acc = ACCENTS[m.rk];

      // Blazing tapered meteor streak beam
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(ang);
      ctx.globalCompositeOperation = 'lighter';
      const grad = ctx.createLinearGradient(8 * m.scale, 0, -110 * m.scale, 0);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.25, acc.hot);
      grad.addColorStop(0.65, acc.outer);
      grad.addColorStop(1, 'rgba(255,40,80,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(14 * m.scale, 0);
      ctx.lineTo(-10 * m.scale, 10 * m.scale);
      ctx.lineTo(-110 * m.scale, 0);
      ctx.lineTo(-10 * m.scale, -10 * m.scale);
      ctx.closePath();
      ctx.fill();

      const orbFrames = bank.orbCore[m.rk];
      if (orbFrames && orbFrames.length) {
        const fi = Math.floor(clock * 14) % orbFrames.length;
        const sz = 52 * m.scale;
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(orbFrames[fi], -sz * 0.55, -sz * 0.50, sz, sz);
      }
      ctx.restore();
    }

    // 5) EX Iconic Black-Sun Solar Eclipse Singularity Orb!
    for (const ec of eclipses) {
      const u = ec.age / ec.life;
      const r = ec.r0 + (ec.r1 - ec.r0) * Math.pow(u, 0.65);
      ctx.save();
      ctx.translate(ec.x, ec.y);
      // Blinding golden-white corona behind obsidian eclipse sphere
      ctx.globalCompositeOperation = 'lighter';
      const cg = ctx.createRadialGradient(0, 0, r * 0.78, 0, 0, r * 2.1);
      cg.addColorStop(0, '#ffffff');
      cg.addColorStop(0.25, '#ffe46c');
      cg.addColorStop(0.6, 'rgba(255, 110, 20, 0.45)');
      cg.addColorStop(1, 'rgba(255, 110, 20, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, r * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Pure obsidian eclipse center (extreme contrast!)
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#090310';
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff9d6';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }

    // 6) Calligraphic Energy Crescent Slashes
    for (const c of crescents) {
      const u = c.age / c.life;
      const ease = 1 - Math.pow(1 - u, 2.2);
      const r = c.r0 + (c.r1 - c.r0) * ease;
      const alpha = Math.pow(1 - u, 1.3);
      drawCrescentArc(ctx, c.x, c.y, r, c.ang + c.rotSpd * c.age, c.sweep * (1 - u * 0.25), c.thick * (1 - u * 0.55), c.color, c.core, alpha, c.flatY);
    }

    // 7) Cross-Star Impact Flashes
    for (const f of flashes) {
      const u = f.age / f.life;
      const grow = u < 0.30 ? 0.55 + 0.45 * (u / 0.30) : 1.0 + (u - 0.30) * 0.25;
      const alpha = Math.pow(1 - u, 1.45);
      drawCrossFlare(ctx, f.x, f.y, f.radius * grow, alpha, f.rot, f.color, f.points);
    }

    // 8) Velocity-Stretched Sparks, Floating Glowing Ember Motes & Anime Speed Needles
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of particles) {
      const u = p.age / p.life;
      const alpha = Math.pow(1 - u, 1.25);
      ctx.globalAlpha = clamp(alpha, 0, 1);
      if (p.kind === 'spark') {
        const ang = Math.atan2(p.vy, p.vx);
        const l = p.len * (1 - u * 0.42);
        const w = p.wid * (1 - u * 0.52);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(ang);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(l, 0); ctx.lineTo(0, w); ctx.lineTo(-l * 0.8, 0); ctx.lineTo(0, -w);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(l * 0.55, 0); ctx.lineTo(0, w * 0.45); ctx.lineTo(-l * 0.4, 0); ctx.lineTo(0, -w * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else if (p.kind === 'ember') {
        const r = Math.max(0.7, p.r * (1 - u * 0.55));
        const eg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 2.2);
        eg.addColorStop(0, '#ffffff');
        eg.addColorStop(0.38, p.color);
        eg.addColorStop(1, 'rgba(255,140,30,0)');
        ctx.fillStyle = eg;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'needle') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        const move = u * p.len * 1.1;
        const curLen = p.len * (1 - u * 0.55);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(move + curLen, 0);
        ctx.lineTo(move, 2.0 * (1 - u));
        ctx.lineTo(move - curLen * 0.28, 0);
        ctx.lineTo(move, -2.0 * (1 - u));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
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
