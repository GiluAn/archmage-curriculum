/**
 * 10 Completely Distinct Real Flame-Detail Fireball Engines (WebGL GLSL + Per-Style Dynamic Layers)
 *
 * ZERO gimmick filters (no halftone/pixel/oil-grid). Every single one of the 10 focuses 100% on
 * REAL FLAME DETAIL, SILHOUETTE, COMBUSTION STRUCTURE & LIVING FIRE MOTION:
 *   0) sakuga_licks  - Sakuga Anime Curling Flame Tongues & Detached Rising Fire Drops (Demon Slayer / Guilty Gear)
 *   1) lol_erosion   - LoL Brand Lacy Shredded Alpha-Erosion Fire Wisps (League of Legends)
 *   2) curl_vortex   - Aerodynamic Karman Curl-Vortex Swirling Fire Eddies (Real-Time Fluid Sim)
 *   3) jet_burner    - High-Velocity Jet Afterburner & Wind-Sheared Flame Streams (Plasma Jet)
 *   4) soot_smoke    - Diablo Dual Combustion: Dark Rolling Soot Smoke + Roaring Inner Fire (Diablo 4)
 *   5) ember_storm   - Elden Ring / Dark Souls Dense Swirling Ash & Dancing Ember Storm
 *   6) lotus_petals  - Genshin Layered Blooming Flame Petals & Fiery Flower Crown (Hu Tao / Yanfei)
 *   7) solar_corona  - Boiling Solar Core + Arching Magnetic Prominence Fire Loops (Solar Flare)
 *   8) twin_helix    - Braided Twin-Helix Fire Serpents -> Spiraling Fire Tornado (MapleStory / DNF)
 *   9) blue_heart    - Real Physics Superheated Blue-Core Combustion -> Wild Orange-Red Outer Licks
 *
 * Strictly adheres to AGENTS.md: ZERO pointy crosses/stars, ZERO radial sea-urchin needles,
 * ZERO angular triangle/square/diamond spikes, ZERO opaque dark ground discs.
 */

const TAU = Math.PI * 2;
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const FLAME_DETAIL_STYLES = [
  {
    id: 0,
    key: 'sakuga_licks',
    name: '01. 사쿠가 애니 불꽃 혀 + 뜯겨나가는 불방울',
    ref: '귀멸의 칼날 / 길티기어',
    tag: '말려오르는 불꽃 혀',
    desc: '화염구에서 S자로 휘감겨 올라가는 선명한 불꽃 혀(Flame Tongues)와 꼬리에서 톡톡 떨어져 위로 사라지는 독립 불꽃 방울 디테일.',
  },
  {
    id: 1,
    key: 'lol_erosion',
    name: '02. 롤 브랜드 레이스 침식 불꽃',
    ref: '리그 오브 레전드 (브랜드)',
    tag: '고대비 침식 불결',
    desc: '가장자리가 레이스처럼 얇게 찢기며 타들어가는(Alpha Erosion) 8FPS 고대비 화염 덩어리와 날카롭게 일렁이는 내부 열기 맥.',
  },
  {
    id: 2,
    key: 'curl_vortex',
    name: '03. 유체 소용돌이 와류 화염',
    ref: '실시간 유체 시뮬레이션',
    tag: '카르만 와류 소용돌이',
    desc: '공기를 가르며 위아래로 둥글게 말려 나가는 카르만 와류(Curl Vortex) 불꽃 소용돌이와 부드럽게 휘감기는 열기 기류.',
  },
  {
    id: 3,
    key: 'jet_burner',
    name: '04. 초고압 화염 제트 / 마하 펄스',
    ref: '화염 방사 / 애프터버너',
    tag: '고속 분사 + 압축 고리',
    desc: '강한 추진력으로 뒤로 길게 찢기는 고속 화염 줄기, 내부에 번쩍이는 마하 압축 파동, 착탄 시 사방으로 뿜어지는 열기 화염.',
  },
  {
    id: 4,
    key: 'soot_smoke',
    name: '05. 그을음 연기 + 내부 발화 이중 연소',
    ref: '디아블로 4 / 리얼 화염',
    tag: '검은 연기 속 맹렬한 불길',
    desc: '짙은 숯빛 그을음 연기가 뭉게뭉게 피어오르고, 그 연기 사이사이로 주황·황금 불길이 맹렬하게 뚫고 나오는 실사풍 화염.',
  },
  {
    id: 5,
    key: 'ember_storm',
    name: '06. 불씨 폭풍 + 타오르는 재 가루',
    ref: '엘든링 / 다크소울',
    tag: '120+ 흩날리는 불씨·재',
    desc: '작열하는 화염 핵 주위로 수백 개의 붉은 불씨와 타오르는 재 가루가 상승 기류를 타고 아지랑이처럼 흩날리는 서정적 화염.',
  },
  {
    id: 6,
    key: 'lotus_petals',
    name: '07. 겹겹이 피어오르는 화염 꽃잎',
    ref: '원신 (호두 / 연비)',
    tag: '다층 화염관 · 연꽃 불꽃',
    desc: '부드럽게 겹쳐진 반투명 화염 꽃잎 레이어가 바람에 나부끼듯 흐르고, 착탄 시 겹겹이 피어나는 화염 연꽃 폭풍으로 개화.',
  },
  {
    id: 7,
    key: 'solar_corona',
    name: '08. 태양 코로나 + 홍염 아크 루프',
    ref: '태양 홍염 / 플라즈마',
    tag: '끓는 핵 + 홍염 고리',
    desc: '표면이 끓어오르는 태양 화염구에서 거대한 불꽃 고리(홍염 루프)가 솟구쳐 휘어졌다 다시 빨려 들어가는 압도적 에너지 디테일.',
  },
  {
    id: 8,
    key: 'twin_helix',
    name: '09. 이중 나선 용화염 트위스터',
    ref: '메이플 / 던파 용염',
    tag: '쌍나선 꼬임 + 화염 회오리',
    desc: '두 갈래의 굵은 불꽃 줄기가 서로 꽈배기처럼 휘감으며 날아가, 착탄 지점에서 쌍나선 화염 토네이도로 솟구치는 연출.',
  },
  {
    id: 9,
    key: 'blue_heart',
    name: '10. 초고열 푸른 심장 연소 화염',
    ref: '실제 완전연소 / 초고열 마염',
    tag: '청백 코어 -> 주홍 외염',
    desc: '실제 초고온 불꽃처럼 중심부는 눈부신 청백·사파이어로 타오르고, 바깥으로 갈수록 거칠게 핥아 오르는 주홍·적염으로 변하는 디테일.',
  },
];

// Audited organic Kenney CC0 masks for billowing smoke & fire wisps (ZERO stars/crosses!)
const MASK_URLS = {
  mFire: './cc0-vfx/fire_01.webp',
  mFlame: './cc0-vfx/flame_01.webp',
  mFlameSoft: './cc0-vfx/flame_04.webp',
  mSmoke: './cc0-vfx/smoke_07.webp',
  mTwirl: './cc0-vfx/twirl_02.webp',
};

let _masks = null;
let _masksPromise = null;
export function loadFlameDetailAssets() {
  if (_masksPromise) return _masksPromise;
  _masks = {};
  _masksPromise = Promise.all(
    Object.entries(MASK_URLS).map(([k, src]) => new Promise((res) => {
      const im = new Image();
      im.onload = () => { _masks[k] = im; res(im); };
      im.onerror = () => { _masks[k] = null; res(null); };
      im.src = src;
    })),
  ).then(() => _masks);
  return _masksPromise;
}

const _tintCv = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const _tintCtx = _tintCv ? _tintCv.getContext('2d') : null;
if (_tintCv) { _tintCv.width = 128; _tintCv.height = 128; }

function drawTintedMask(ctx, img, x, y, size, rot, colorHex, alpha, blend = 'lighter', squashY = 1) {
  if (!img || !_tintCtx || alpha <= 0.01 || size <= 2) return;
  _tintCtx.globalCompositeOperation = 'source-over';
  _tintCtx.clearRect(0, 0, 128, 128);
  _tintCtx.drawImage(img, 0, 0, 128, 128);
  _tintCtx.globalCompositeOperation = 'source-in';
  _tintCtx.fillStyle = colorHex;
  _tintCtx.fillRect(0, 0, 128, 128);
  ctx.save();
  ctx.translate(x, y);
  if (squashY !== 1) ctx.scale(1, squashY);
  if (rot) ctx.rotate(rot);
  ctx.globalCompositeOperation = blend;
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.drawImage(_tintCv, -size * 0.5, -size * 0.5, size, size);
  ctx.restore();
}

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform int u_style;
uniform vec4 u_head;      // xy=pos, z=radius, w=active(0/1)
uniform vec2 u_dir;       // normalized flight direction
uniform vec4 u_trail[14]; // xy=world pos, z=ageNorm(0..1), w=radius
uniform int u_tCount;
uniform vec2 u_boomPt;
uniform float u_boomProg; // <0 if none, 0..1 if exploding

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = m * p * 2.06 + vec2(11.7, 7.3);
    a *= 0.50;
  }
  return v;
}

float ridged(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    float n = 1.0 - abs(vnoise(p) * 2.0 - 1.0);
    v += n * n * a;
    p = m * p * 2.12 + vec2(6.3, 13.7);
    a *= 0.50;
  }
  return clamp(v, 0.0, 1.0);
}

// Curl-like 2D swirl vector for authentic rolling flame tongues & eddies
vec2 curlOffset(vec2 p, float t) {
  float e = 0.12;
  float n1 = fbm(p + vec2(0.0, e) + vec2(-t * 0.7, t * 1.1));
  float n2 = fbm(p - vec2(0.0, e) + vec2(-t * 0.7, t * 1.1));
  float n3 = fbm(p + vec2(e, 0.0) + vec2(-t * 0.7, t * 1.1));
  float n4 = fbm(p - vec2(e, 0.0) + vec2(-t * 0.7, t * 1.1));
  return vec2(n1 - n2, n4 - n3) * 2.6;
}

// Tapered dynamic fireball + rising torn tail + multi-lobe explosion (NO thick sausage!)
void evalDynamicFire(vec2 px, float t, float curlStrength, float tailPinch, out float field, out float heat, out float isBoom) {
  field = 0.0;
  heat = 0.0;
  isBoom = 0.0;

  // Apply fluid curl displacement so EVERY flame silhouette curls organically!
  vec2 cVec = curlOffset(px * 0.022, t * 1.4) * (16.0 * curlStrength);
  vec2 p = px + cVec;

  // 1) Compact fiery head (teardrop-tapered, NOT uniform sausage)
  if (u_head.w > 0.5) {
    vec2 rel = p - u_head.xy;
    vec2 dir = normalize(u_dir + vec2(0.001));
    vec2 perp = vec2(-dir.y, dir.x);
    float along = dot(rel, dir);
    float across = dot(rel, perp);
    // Elongate gently backward, tighter in front
    float ax = along > 0.0 ? along / (u_head.z * 0.92) : along / (u_head.z * 1.55);
    float ay = across / (u_head.z * (along < 0.0 ? mix(0.88, 0.56, clamp(-along / (u_head.z * 1.8), 0.0, 1.0)) : 0.88));
    float d = length(vec2(ax, ay));
    if (d < 2.2) {
      float hVal = exp(-d * d * 2.15) * 1.18;
      field = max(field, hVal);
      heat = max(heat, exp(-d * d * 3.1));
    }
  }

  // 2) Tearing, fragmenting upward-rising tail wisps (breaks cleanly into licks, NOT a solid tube!)
  for (int i = 0; i < 14; i++) {
    if (i >= u_tCount) break;
    vec4 pt = u_trail[i];
    float an = pt.z;
    // Pinch radius strongly as age grows so tail tapers & fractures into curling licks!
    float r = pt.w * mix(0.76, 0.34, pow(an, tailPinch));
    vec2 dp = p - pt.xy;
    // Stretch tail licks slightly upward as buoyancy pulls flames skyward
    dp.y *= 0.80;
    float d = length(dp) / max(2.0, r);
    if (d < 2.0) {
      float fresh = 1.0 - an;
      float lick = exp(-d * d * (2.2 + an * 1.2)) * (0.30 + 0.72 * fresh);
      field = max(field, lick);
      heat = max(heat, lick * fresh * 0.88);
    }
  }

  // 3) Multi-lobe flame burst on impact (curling flame crown, NOT a plain circle!)
  if (u_boomProg >= 0.0 && u_boomProg < 1.0) {
    float expn = 1.0 - pow(1.0 - clamp(u_boomProg * 1.5, 0.0, 1.0), 3.0);
    float fade = 1.0 - smoothstep(0.42, 1.0, u_boomProg);
    float rad = mix(34.0, 108.0, expn);
    vec2 center = u_boomPt + vec2(0.0, -rad * (0.36 + u_boomProg * 0.28));
    vec2 rel = p - center;
    float ang = atan(rel.y, rel.x);
    // 5-6 undulating organic flame crown lobes licking upward!
    float lobe = 1.0 + 0.24 * sin(ang * 5.0 + t * 5.0) * smoothstep(0.2, -0.8, sin(ang)) + 0.14 * cos(ang * 3.0 - t * 4.0);
    vec2 dDome = rel / (vec2(rad * 0.82, rad * 1.06) * lobe);
    float rD = length(dDome);
    vec2 dRing = (p - u_boomPt) / vec2(rad * 1.22, rad * 0.40);
    float rR = length(dRing);
    if (rD < 2.1 || rR < 1.9) {
      float dome = exp(-rD * rD * 1.85) * 1.15;
      float ring = exp(-pow((rR - (0.44 + expn * 0.54)) * 5.5, 2.0)) * 0.82;
      float bv = max(dome, ring) * fade;
      if (bv > field) {
        field = bv;
        heat = max(heat, exp(-rD * rD * 2.8) * fade);
        isBoom = 1.0;
      }
    }
  }
}

void main() {
  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
  // 8FPS anime timing for Sakuga / LoL Erosion / Lotus; smooth fluid for Curl / Jet / Smoke / Solar
  float t = (u_style == 0 || u_style == 1 || u_style == 6) ? floor(u_time * 10.0) / 10.0 : u_time;

  float curlAmt = (u_style == 2) ? 1.85 : (u_style == 0) ? 1.35 : (u_style == 3) ? 0.55 : (u_style == 8) ? 1.25 : 1.05;
  float tailPinch = (u_style == 3) ? 0.55 : (u_style == 1) ? 0.85 : 0.72;

  float field, heat, isBoom;
  evalDynamicFire(px, t, curlAmt, tailPinch, field, heat, isBoom);
  if (field < 0.02) discard;

  vec2 upFlow = vec2(-t * 2.2, t * 4.2);
  float nF = fbm(px * 0.032 + upFlow);
  float rF = ridged(px * 0.040 + upFlow * 1.25);

  vec3 col = vec3(0.0);
  float alpha = 0.0;

  // === 0: SAKUGA ANIME CURLING FLAME TONGUES (sharp leaping flame curls + crisp yellow-orange steps) ===
  if (u_style == 0) {
    float nCurl = fbm(px * 0.030 + curlOffset(px * 0.018, t * 1.6) * 1.8 + vec2(-t * 2.0, t * 4.6));
    float f = field * (0.46 + 0.98 * nCurl);
    float cut = smoothstep(0.32, 0.35, f);
    if (cut < 0.01) discard;
    vec3 c1 = vec3(0.86, 0.10, 0.12);
    vec3 c2 = vec3(1.00, 0.42, 0.06);
    vec3 c3 = vec3(1.00, 0.88, 0.24);
    vec3 c4 = vec3(1.00, 0.99, 0.92);
    col = f > 0.80 ? c4 : f > 0.60 ? c3 : f > 0.42 ? c2 : c1;
    // Thin crisp hot-crimson sakuga rim accent
    float rim = smoothstep(0.32, 0.34, f) * (1.0 - smoothstep(0.37, 0.40, f));
    col = mix(col, vec3(0.62, 0.04, 0.08), rim * 0.72);
    alpha = cut * 0.98;
  }

  // === 1: LOL BRAND LACY SHREDDED ALPHA EROSION ===
  else if (u_style == 1) {
    float erodeN = fbm(px * 0.048 + vec2(-t * 3.0, t * 5.2)) * 0.65 + rF * 0.55;
    float f = field * (0.36 + 1.15 * erodeN) - 0.14;
    float body = smoothstep(0.26, 0.31, f);
    float halo = smoothstep(0.10, 0.28, f) * 0.38;
    if (body < 0.01 && halo < 0.01) discard;
    vec3 cRim = vec3(0.76, 0.06, 0.24);
    vec3 cMid = vec3(1.00, 0.28, 0.06);
    vec3 cHot = vec3(1.00, 0.78, 0.18);
    vec3 cCore = vec3(1.00, 0.99, 0.90);
    col = mix(cRim, cMid, smoothstep(0.26, 0.44, f));
    col = mix(col, cHot, smoothstep(0.44, 0.68, f + rF * 0.18));
    col = mix(col, cCore, smoothstep(0.72, 0.92, f) * smoothstep(0.35, 0.75, rF));
    col = mix(cRim * 1.1, col, body);
    alpha = max(body * 0.97, halo);
  }

  // === 2: FLUID KARMAN CURL-VORTEX SWIRLING EDDIES ===
  else if (u_style == 2) {
    vec2 cv = curlOffset(px * 0.028, t * 1.9);
    float eddy = ridged(px * 0.036 + cv * 2.4 + vec2(-t * 2.2, t * 3.6));
    float f = field * (0.44 + 0.96 * eddy);
    float body = smoothstep(0.24, 0.38, f);
    if (body < 0.01) discard;
    col = mix(vec3(0.74, 0.10, 0.08), vec3(1.00, 0.44, 0.10), smoothstep(0.24, 0.54, f));
    col = mix(col, vec3(1.00, 0.84, 0.28), smoothstep(0.48, 0.76, f + eddy * 0.22));
    col = mix(col, vec3(1.00, 0.99, 0.92), smoothstep(0.78, 0.96, f));
    alpha = body * 0.94;
  }

  // === 3: HIGH-VELOCITY JET AFTERBURNER + MACH COMPRESSION PULSES ===
  else if (u_style == 3) {
    // Strongly stretched along flight axis for roaring jet flame streaks!
    float jetStreak = ridged(vec2(px.x * 0.014 - t * 6.5, px.y * 0.085 + (nF - 0.5) * 2.6));
    float machPulse = 0.5 + 0.5 * sin(px.x * 0.14 - t * 24.0);
    float f = field * (0.48 + 0.88 * jetStreak) + heat * machPulse * 0.22;
    float body = smoothstep(0.25, 0.36, f);
    if (body < 0.01) discard;
    col = mix(vec3(0.92, 0.18, 0.06), vec3(1.00, 0.56, 0.14), smoothstep(0.25, 0.52, f));
    col = mix(col, vec3(1.00, 0.90, 0.46), smoothstep(0.50, 0.76, f));
    col = mix(col, vec3(1.00, 1.00, 0.96), smoothstep(0.74, 0.94, f));
    alpha = body * 0.95;
  }

  // === 4: DIABLO DUAL COMBUSTION — DARK CHARCOAL SMOKE + ROARING INNER FIRE ===
  else if (u_style == 4) {
    float smokeN = fbm(px * 0.036 + vec2(-t * 1.4, t * 2.6));
    float fireLick = ridged(px * 0.045 + vec2(-t * 2.8, t * 5.0));
    float smokeField = field * (0.52 + 0.84 * smokeN);
    float fireField = field * (0.34 + 1.08 * fireLick) * (0.55 + 0.65 * heat);
    float sBody = smoothstep(0.22, 0.38, smokeField);
    if (sBody < 0.01) discard;
    // Rich warm charcoal-brown billowing smoke exterior
    vec3 smokeCol = mix(vec3(0.14, 0.09, 0.10), vec3(0.32, 0.18, 0.16), smokeN);
    // Roaring fiery orange-gold flames breaking violently through the smoke pockets!
    float fMask = smoothstep(0.34, 0.52, fireField);
    vec3 fCol = mix(vec3(0.96, 0.24, 0.04), vec3(1.00, 0.76, 0.18), smoothstep(0.42, 0.72, fireField));
    fCol = mix(fCol, vec3(1.00, 0.98, 0.88), smoothstep(0.74, 0.94, fireField));
    col = mix(smokeCol, fCol, fMask);
    alpha = sBody * mix(0.84, 0.98, fMask);
  }

  // === 5: ELDEN RING / DARK SOULS EMBER-STORM CORE ===
  else if (u_style == 5) {
    // Tight blazing hearth + wispy soft fiery haze (paired with 120+ dancing embers in JS!)
    float wisp = fbm(px * 0.042 + vec2(-t * 2.0, t * 3.8));
    float f = field * (0.38 + 0.96 * wisp);
    float body = smoothstep(0.28, 0.50, f);
    float haze = smoothstep(0.10, 0.38, f) * 0.45;
    if (body < 0.01 && haze < 0.01) discard;
    vec3 cEmber = vec3(0.84, 0.18, 0.05);
    vec3 cGold  = vec3(1.00, 0.64, 0.14);
    vec3 cHot   = vec3(1.00, 0.95, 0.76);
    col = mix(cEmber, cGold, smoothstep(0.26, 0.60, f));
    col = mix(col, cHot, smoothstep(0.64, 0.92, f));
    alpha = max(body * 0.92, haze);
  }

  // === 6: GENSHIN LAYERED BLOOMING FLAME PETALS ===
  else if (u_style == 6) {
    // Smooth overlapping scalloped petal waves inside the flame!
    float w1 = fbm(px * 0.026 + vec2(-t * 2.0, t * 3.6));
    float w2 = fbm(px * 0.048 + vec2(-t * 2.8, t * 5.0) + 4.2);
    float f1 = field * (0.54 + 0.78 * w1);
    float f2 = field * (0.44 + 0.92 * w2);
    float outerPetal = smoothstep(0.28, 0.33, f1);
    float innerPetal = smoothstep(0.46, 0.51, f2);
    float corePetal  = smoothstep(0.68, 0.74, f1 * 0.6 + f2 * 0.5);
    if (outerPetal < 0.01) discard;
    // Translucent layered rose-vermilion -> warm peach-gold -> incandescent ivory petals!
    vec3 p1 = vec3(0.96, 0.22, 0.26);
    vec3 p2 = vec3(1.00, 0.58, 0.16);
    vec3 p3 = vec3(1.00, 0.94, 0.64);
    col = p1;
    col = mix(col, p2, innerPetal * 0.88);
    col = mix(col, p3, corePetal * 0.95);
    // Luminous rim highlight on each overlapping petal layer
    float pRim = smoothstep(0.44, 0.48, f2) * (1.0 - smoothstep(0.50, 0.56, f2));
    col += vec3(0.35, 0.18, 0.08) * pRim;
    alpha = outerPetal * mix(0.76, 0.98, max(innerPetal, corePetal));
  }

  // === 7: SOLAR CORONA BOILING GRANULATION ===
  else if (u_style == 7) {
    float gran = ridged(px * 0.068 + vec2(-t * 1.6, t * 2.4));
    float flare = fbm(px * 0.026 + vec2(-t * 2.6, t * 3.8));
    float f = field * (0.50 + 0.82 * flare);
    float body = smoothstep(0.26, 0.36, f);
    if (body < 0.01) discard;
    // Deep solar crimson spots + blinding boiling solar granulation cells!
    col = mix(vec3(0.78, 0.12, 0.04), vec3(1.00, 0.48, 0.06), smoothstep(0.26, 0.55, f));
    col = mix(col, vec3(1.00, 0.88, 0.32), smoothstep(0.40, 0.82, f * 0.7 + gran * 0.45));
    col = mix(col, vec3(1.00, 1.00, 0.94), smoothstep(0.76, 0.98, f) * (0.5 + 0.5 * gran));
    alpha = body * 0.97;
  }

  // === 8: TWIN-HELIX BRAIDED DRAGON FIRE ===
  else if (u_style == 8) {
    // Braided double-wave flame ribbons carved into the fluid density!
    float waveA = sin(px.x * 0.055 - t * 14.0 + px.y * 0.02) * 0.5 + 0.5;
    float waveB = sin(px.x * 0.055 - t * 14.0 - px.y * 0.02 + 3.14159) * 0.5 + 0.5;
    float braid = max(pow(waveA, 2.2), pow(waveB, 2.2));
    float f = field * (0.42 + 0.72 * nF + 0.56 * braid);
    float body = smoothstep(0.28, 0.36, f);
    if (body < 0.01) discard;
    col = mix(vec3(0.84, 0.10, 0.14), vec3(1.00, 0.44, 0.08), smoothstep(0.28, 0.54, f));
    col = mix(col, vec3(1.00, 0.86, 0.24), smoothstep(0.52, 0.78, f));
    col = mix(col, vec3(1.00, 0.99, 0.92), smoothstep(0.78, 0.96, f));
    alpha = body * 0.96;
  }

  // === 9: REAL PHYSICS SUPERHEATED BLUE-HEART COMBUSTION ===
  else {
    float lick = ridged(px * 0.044 + vec2(-t * 2.6, t * 4.8));
    float f = field * (0.46 + 0.92 * nF);
    float body = smoothstep(0.24, 0.34, f);
    if (body < 0.01) discard;
    // Outer cooler tongues: fiery red-orange -> golden yellow -> incandescent white -> SUPERHEATED BLUE-CYAN HEART!
    vec3 cOuter = vec3(0.92, 0.16, 0.06);
    vec3 cMid   = vec3(1.00, 0.58, 0.12);
    vec3 cBlue  = vec3(0.16, 0.68, 1.00);
    vec3 cCyanW = vec3(0.88, 0.98, 1.00);
    col = mix(cOuter, cMid, smoothstep(0.24, 0.50, f));
    // Hot inner combustion zone shifts into real gas-flame sapphire blue & white-cyan!
    float blueZone = smoothstep(0.46, 0.76, heat * 0.85 + f * 0.35);
    col = mix(col, cBlue, blueZone * 0.92);
    col = mix(col, cCyanW, smoothstep(0.72, 0.96, heat * 0.9 + lick * 0.25));
    alpha = body * 0.96;
  }

  alpha = clamp(alpha, 0.0, 1.0);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('GLSL compile error: ' + gl.getShaderInfoLog(s));
  return s;
}

let _sharedGL = null;
function getSharedGL(w = 720, h = 405) {
  if (_sharedGL && _sharedGL.w === w && _sharedGL.h === h) return _sharedGL;
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT_SRC));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('GLSL link error: ' + gl.getProgramInfoLog(prog));
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  _sharedGL = { w, h, cv, gl, prog, buf };
  return _sharedGL;
}

export function createFlameDetailInstance(styleId) {
  const HERO = { x: 178, y: 244 };
  const DEFAULT_TARGET = { x: 486, y: 238 };
  const CHARGE_DUR = 0.14;
  const FLY_DUR = 0.38;
  const BOOM_DUR = 1.04;

  let age = 0;
  let sx = HERO.x + 26, sy = HERO.y - 16;
  let tx = DEFAULT_TARGET.x, ty = DEFAULT_TARGET.y - 6;
  let groundY = DEFAULT_TARGET.y + 18;
  let headX = sx, headY = sy, prevX = sx, prevY = sy;
  let parcels = [];
  let droplets = [];     // Style 0: detached rising anime flame drops
  let smokePuffs = [];   // Style 4 & 6: smoke billows / blooming petals
  let embers = [];       // Style 5 & all: dancing embers & sparks
  let ribbons = [];      // Style 2/3/7/8/9: swirl/jet/corona/helix dynamic flame strands
  let parcelAcc = 0, extraAcc = 0;
  let hitDone = false, boomAge = 0;
  let onBeatCb = null;
  let rand = mulberry32(styleId * 997 + 1337);

  function cast(customTarget = null, onBeat = null) {
    age = 0;
    rand = mulberry32(styleId * 997 + 4242);
    tx = customTarget ? customTarget.x : DEFAULT_TARGET.x;
    ty = customTarget ? customTarget.y - 6 : DEFAULT_TARGET.y - 6;
    groundY = (customTarget ? customTarget.y : DEFAULT_TARGET.y) + 18;
    headX = sx; headY = sy; prevX = sx; prevY = sy;
    parcels = []; droplets = []; smokePuffs = []; embers = []; ribbons = [];
    parcelAcc = 0; extraAcc = 0;
    hitDone = false; boomAge = 0;
    onBeatCb = onBeat;

    // Style 8 (Twin Helix): 2 thick braided dragon-fire helical strands coiling around flight!
    if (styleId === 8) {
      for (let k = 0; k < 2; k++) {
        ribbons.push({
          phase: k * Math.PI,
          colOuter: k === 0 ? '#c81422' : '#ff440c',
          colMid: k === 0 ? '#ff6a14' : '#ffbe24',
          colCore: '#fffce8',
          width: 9.5,
          pts: [],
        });
      }
    }
    // Style 2 (Curl Vortex): 3 delicate curling flame eddy streams
    if (styleId === 2) {
      for (let k = 0; k < 3; k++) {
        ribbons.push({
          phase: (k / 3) * TAU,
          colOuter: '#c21814', colMid: '#ff7e1c', colCore: '#fff6cc',
          width: 5.5, pts: [],
        });
      }
    }
  }

  function spawnEmber(x, y, vx, vy, grav, life, sz, col) {
    if (embers.length > 180) embers.shift();
    embers.push({ x, y, px: x, py: y, vx, vy, grav, life, age: 0, sz, col, ph: rand() * TAU });
  }

  function update(dt) {
    age += dt;
    const flyAge = age - CHARGE_DUR;

    for (let i = parcels.length - 1; i >= 0; i--) {
      const p = parcels[i];
      p.age += dt;
      if (p.age >= p.life) { parcels.splice(i, 1); continue; }
      p.vx *= Math.exp(-3.2 * dt);
      p.vy = p.vy * Math.exp(-2.0 * dt) - p.rise * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = droplets.length - 1; i >= 0; i--) {
      const d = droplets[i];
      d.age += dt;
      if (d.age >= d.life) { droplets.splice(i, 1); continue; }
      d.vx *= Math.exp(-2.4 * dt);
      d.vy -= 92 * dt;
      d.x += d.vx * dt + Math.sin(d.age * 14 + d.ph) * 28 * dt;
      d.y += d.vy * dt;
    }

    for (let i = smokePuffs.length - 1; i >= 0; i--) {
      const m = smokePuffs[i];
      m.age += dt;
      if (m.age >= m.life) { smokePuffs.splice(i, 1); continue; }
      m.vx *= Math.exp(-2.2 * dt);
      m.vy = m.vy * Math.exp(-1.8 * dt) - m.rise * dt;
      m.x += m.vx * dt; m.y += m.vy * dt; m.rot += m.vrot * dt;
    }

    for (let i = embers.length - 1; i >= 0; i--) {
      const s = embers[i];
      s.age += dt;
      if (s.age >= s.life) { embers.splice(i, 1); continue; }
      s.px = s.x; s.py = s.y;
      s.vx = s.vx * Math.exp(-1.7 * dt) + Math.cos(s.age * 12 + s.ph) * 42 * dt;
      s.vy = s.vy * Math.exp(-1.4 * dt) + s.grav * dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
    }

    if (flyAge >= 0 && !hitDone) {
      const fu = clamp(flyAge / FLY_DUR, 0, 1);
      prevX = headX; prevY = headY;
      headX = lerp(sx, tx, fu);
      headY = lerp(sy, ty, fu) - Math.sin(fu * Math.PI) * (styleId === 3 ? 6 : 32);

      parcelAcc += dt * 42;
      while (parcelAcc >= 1) {
        parcelAcc -= 1;
        parcels.unshift({
          x: headX + (rand() - 0.5) * 8,
          y: headY + (rand() - 0.5) * 8,
          vx: -lerp(20, 58, rand()),
          vy: (rand() - 0.65) * 26,
          rise: styleId === 3 ? 24 : 74,
          age: 0,
          life: styleId === 3 ? 0.38 : 0.54,
          rad: styleId === 3 ? 28 : 30,
        });
        if (parcels.length > 14) parcels.pop();
      }

      // Per-style signature flight flame details!
      extraAcc += dt * (styleId === 5 ? 95 : 28);
      while (extraAcc >= 1) {
        extraAcc -= 1;
        if (styleId === 0) {
          // Detached curling Sakuga flame droplets rising off the fireball!
          droplets.push({
            x: headX - lerp(8, 28, rand()), y: headY + (rand() - 0.5) * 18,
            vx: -lerp(18, 55, rand()), vy: -lerp(28, 75, rand()),
            r0: lerp(5.5, 11.5, rand()), age: 0, life: lerp(0.28, 0.52, rand()), ph: rand() * TAU,
          });
        } else if (styleId === 4) {
          // Dark rolling charcoal soot smoke clouds billowing UP from the fireball!
          smokePuffs.push({
            imgKey: 'mSmoke', x: headX - 10, y: headY - 4,
            vx: -lerp(24, 60, rand()), vy: -lerp(28, 68, rand()),
            rise: 65, age: 0, life: lerp(0.45, 0.78, rand()),
            s0: 28, s1: 88, rot: rand() * TAU, vrot: (rand() - 0.5) * 3.5,
            col: rand() < 0.65 ? '#26181a' : '#4a1d14', alpha: 0.72, blend: 'source-over',
          });
        } else if (styleId === 5) {
          // Dense Elden Ring swirling ember & glowing ash storm!
          spawnEmber(
            headX + (rand() - 0.5) * 28, headY + (rand() - 0.5) * 24,
            -lerp(30, 120, rand()), (rand() - 0.65) * 75,
            -55, lerp(0.42, 0.92, rand()), lerp(1.8, 4.2, rand()),
            rand() < 0.3 ? '#fff6c8' : rand() < 0.7 ? '#ff8e1c' : '#ff340a',
          );
        } else if (styleId === 6) {
          // Layered blooming translucent flame petals drifting off!
          smokePuffs.push({
            imgKey: 'mFlameSoft', x: headX - 6, y: headY + (rand() - 0.5) * 14,
            vx: -lerp(25, 65, rand()), vy: -lerp(20, 55, rand()),
            rise: 50, age: 0, life: lerp(0.36, 0.62, rand()),
            s0: 26, s1: 78, rot: rand() * TAU, vrot: (rand() - 0.5) * 4.5,
            col: rand() < 0.5 ? '#ff5828' : '#ffb838', alpha: 0.56, blend: 'screen',
          });
        } else if (styleId === 9) {
          // Superheated blue-heart & orange outer sparks
          spawnEmber(
            headX, headY + (rand() - 0.5) * 14,
            -lerp(35, 95, rand()), (rand() - 0.6) * 60,
            -45, lerp(0.28, 0.58, rand()), lerp(2.0, 3.6, rand()),
            rand() < 0.45 ? '#5ce4ff' : '#ff7a1c',
          );
        } else {
          spawnEmber(
            headX, headY + (rand() - 0.5) * 14,
            -lerp(30, 85, rand()), (rand() - 0.6) * 52,
            -48, lerp(0.28, 0.55, rand()), lerp(1.8, 3.2, rand()),
            rand() < 0.5 ? '#ffd448' : '#ff4c14',
          );
        }
      }

      // Update flight ribbons for Style 8 (Twin Helix) & Style 2 (Curl Vortex)
      if (styleId === 8) {
        ribbons.forEach((rb) => {
          const a = rb.phase + age * 24;
          const rad = 26 * Math.sin(fu * Math.PI);
          rb.pts.unshift({ x: headX + Math.cos(a) * rad * 0.4, y: headY + Math.sin(a) * rad });
          if (rb.pts.length > 20) rb.pts.pop();
        });
      } else if (styleId === 2) {
        ribbons.forEach((rb, k) => {
          const a = rb.phase + age * 19;
          const rad = 18 + Math.sin(age * 9 + k) * 10;
          rb.pts.unshift({ x: headX - 10 + Math.cos(a) * rad * 0.6, y: headY + Math.sin(a) * rad });
          if (rb.pts.length > 18) rb.pts.pop();
        });
      }

      if (fu >= 1) {
        hitDone = true;
        boomAge = 0;
        if (onBeatCb) onBeatCb({ shake: 10, flash: true });

        // Style-specific Impact Bursts!
        if (styleId === 0) {
          for (let k = 0; k < 12; k++) {
            const a = (k / 12) * TAU + (rand() - 0.5) * 0.3;
            const rStart = lerp(34, 58, rand());
            droplets.push({
              x: tx + Math.cos(a) * rStart, y: ty - 10 + Math.sin(a) * rStart * 0.48,
              vx: Math.cos(a) * lerp(55, 130, rand()), vy: -lerp(65, 145, rand()),
              r0: lerp(4.5, 9.0, rand()), age: 0, life: lerp(0.36, 0.68, rand()), ph: rand() * TAU,
            });
          }
        } else if (styleId === 4) {
          for (let k = 0; k < 14; k++) {
            const a = (k / 14) * TAU;
            smokePuffs.push({
              imgKey: 'mSmoke', x: tx + Math.cos(a) * 22, y: ty,
              vx: Math.cos(a) * lerp(55, 145, rand()), vy: -lerp(45, 125, rand()),
              rise: 60, age: 0, life: lerp(0.65, 1.05, rand()),
              s0: 44, s1: 138, rot: rand() * TAU, vrot: (rand() - 0.5) * 3.2,
              col: k % 3 === 0 ? '#5c2016' : '#221518', alpha: 0.78, blend: 'source-over',
            });
          }
        } else if (styleId === 5) {
          for (let k = 0; k < 110; k++) {
            const a = rand() * TAU;
            const spd = lerp(40, 260, Math.pow(rand(), 1.1));
            spawnEmber(
              tx + (rand() - 0.5) * 34, ty + (rand() - 0.5) * 20,
              Math.cos(a) * spd, Math.sin(a) * spd * 0.55 - lerp(35, 155, rand()),
              k > 55 ? -62 : 165, lerp(0.55, 1.18, rand()), lerp(1.8, 4.6, rand()),
              k % 4 === 0 ? '#fffbe2' : k % 4 === 1 ? '#ffc436' : k % 4 === 2 ? '#ff6414' : '#e02412',
            );
          }
        } else if (styleId === 6) {
          for (let k = 0; k < 10; k++) {
            const a = (k / 10) * TAU;
            smokePuffs.push({
              imgKey: k % 2 === 0 ? 'mFlameSoft' : 'mFire',
              x: tx + Math.cos(a) * 18, y: groundY - 12,
              vx: Math.cos(a) * 115, vy: Math.sin(a) * 45 - 65,
              rise: 45, age: 0, life: 0.85,
              s0: 46, s1: 144, rot: a, vrot: (k % 2 === 0 ? 1 : -1) * 2.4,
              col: k % 2 === 0 ? '#ff6a28' : '#ffd258', alpha: 0.65, blend: 'screen',
            });
          }
        }
        const cnt = styleId === 5 ? 20 : 34;
        for (let k = 0; k < cnt; k++) {
          const a = rand() * TAU, spd = lerp(65, 240, rand());
          spawnEmber(
            tx, ty, Math.cos(a) * spd, Math.sin(a) * spd * 0.5 - lerp(45, 150, rand()),
            k > cnt * 0.5 ? -58 : 195, lerp(0.42, 0.92, rand()), lerp(2.0, 4.0, rand()),
            styleId === 9 && k % 3 === 0 ? '#5ce8ff' : k % 2 === 0 ? '#ffd84c' : '#ff4c12',
          );
        }
      }
    } else if (hitDone) {
      boomAge += dt;
      // Style 8 (Twin Helix): post-impact rising twin fire-serpent tornado!
      if (styleId === 8 && boomAge < BOOM_DUR * 0.85) {
        const bu = clamp(boomAge / BOOM_DUR, 0, 1);
        ribbons.forEach((rb) => {
          const a = rb.phase + boomAge * 13.5;
          const r = lerp(26, 98, easeOutCubic(bu));
          rb.pts.unshift({ x: tx + Math.cos(a) * r, y: groundY - bu * 145 + Math.sin(a) * r * 0.38 });
          if (rb.pts.length > 22) rb.pts.pop();
        });
      }
    }
  }

  function draw(ctx) {
    const g = getSharedGL(ctx.canvas.width, ctx.canvas.height);
    if (!g) return;
    const { gl, prog, buf, w, h, cv } = g;
    const masks = _masks || {};

    // Style 4 (Diablo Soot Smoke): draw rolling dark smoke BEHIND the bright roaring fire core!
    if (styleId === 4) {
      for (let i = 0; i < smokePuffs.length; i++) {
        const m = smokePuffs[i];
        const u = clamp(m.age / m.life, 0, 1);
        const sz = lerp(m.s0, m.s1, easeOutCubic(u));
        const fade = u < 0.14 ? u / 0.14 : 1 - Math.pow((u - 0.14) / 0.86, 1.3);
        drawTintedMask(ctx, masks[m.imgKey], m.x, m.y, sz, m.rot, m.col, fade * m.alpha, m.blend);
      }
    }

    // MAIN GLSL FLAME LAYER
    const flyAge = age - CHARGE_DUR;
    const dx = headX - prevX, dy = headY - prevY;
    const dLen = Math.max(0.01, Math.hypot(dx, dy));
    const headActive = !hitDone ? 1.0 : 0.0;
    const headRad = flyAge < 0 ? lerp(14, 34, clamp(age / CHARGE_DUR, 0, 1)) : (styleId === 7 ? 38 : 34);
    const boomProg = hitDone && boomAge < BOOM_DUR ? clamp(boomAge / BOOM_DUR, 0, 1) : -1.0;

    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(gl.getUniformLocation(prog, 'u_res'), w, h);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_time'), age);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_style'), styleId);
    gl.uniform4f(gl.getUniformLocation(prog, 'u_head'), headX, headY, headRad, headActive);
    gl.uniform2f(gl.getUniformLocation(prog, 'u_dir'), dx / dLen, dy / dLen);

    const flat = new Float32Array(14 * 4);
    const cnt = Math.min(14, parcels.length);
    for (let i = 0; i < cnt; i++) {
      const p = parcels[i];
      flat[i * 4] = p.x; flat[i * 4 + 1] = p.y;
      flat[i * 4 + 2] = clamp(p.age / p.life, 0.04, 1);
      flat[i * 4 + 3] = p.rad;
    }
    gl.uniform4fv(gl.getUniformLocation(prog, 'u_trail'), flat);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_tCount'), cnt);
    gl.uniform2f(gl.getUniformLocation(prog, 'u_boomPt'), tx, groundY);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_boomProg'), boomProg);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    ctx.drawImage(cv, 0, 0, w, h);

    // Style 0: Detached rising anime Sakuga curling flame droplets (sleek outer licks, no egg cluster!)
    if (styleId === 0 && droplets.length > 0) {
      ctx.save();
      for (let i = 0; i < droplets.length; i++) {
        const d = droplets[i];
        const u = clamp(d.age / d.life, 0, 1);
        const r = d.r0 * (1 - u * 0.84);
        if (r <= 1.2) continue;
        ctx.fillStyle = u < 0.30 ? '#ffe040' : u < 0.65 ? '#ff5410' : '#c21418';
        ctx.globalAlpha = (1 - Math.pow(u, 2.0)) * 0.92;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, r * 0.62, r * 1.45, Math.sin(d.age * 10 + d.ph) * 0.35, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    // Style 6: Blooming translucent flame petals on top
    if (styleId === 6) {
      for (let i = 0; i < smokePuffs.length; i++) {
        const m = smokePuffs[i];
        const u = clamp(m.age / m.life, 0, 1);
        const sz = lerp(m.s0, m.s1, easeOutCubic(u));
        const fade = u < 0.14 ? u / 0.14 : 1 - Math.pow((u - 0.14) / 0.86, 1.3);
        drawTintedMask(ctx, masks[m.imgKey], m.x, m.y, sz, m.rot, m.col, fade * m.alpha, 'screen');
      }
    }

    // Style 7 (Solar Corona): 3 asymmetric arching magnetic prominence fire loops (organic solar flares!)
    if (styleId === 7) {
      const cx = hitDone ? tx : headX;
      const cy = hitDone ? (groundY - 38) : headY;
      const fade = hitDone ? (1 - clamp(boomAge / BOOM_DUR, 0, 1)) : 1.0;
      const loopRad = hitDone ? lerp(46, 104, easeOutCubic(clamp(boomAge / BOOM_DUR, 0, 1))) : 36;
      const loopSpecs = [
        { off: -2.4, span: 1.55, archMul: 1.48 },
        { off: 0.25, span: 1.30, archMul: 1.22 },
        { off: 2.15, span: 1.45, archMul: 1.35 },
      ];
      if (fade > 0.04) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        for (let k = 0; k < loopSpecs.length; k++) {
          const ls = loopSpecs[k];
          const baseA = ls.off + age * (1.8 + k * 0.45);
          const x0 = cx + Math.cos(baseA) * loopRad * 0.50;
          const y0 = cy + Math.sin(baseA) * loopRad * 0.42;
          const x1 = cx + Math.cos(baseA + ls.span) * loopRad * 0.50;
          const y1 = cy + Math.sin(baseA + ls.span) * loopRad * 0.42;
          const midA = baseA + ls.span * 0.52;
          const arch = loopRad * (ls.archMul + 0.18 * Math.sin(age * 8 + k * 2.3));
          const cpx = cx + Math.cos(midA) * arch;
          const cpy = cy + Math.sin(midA) * arch * 0.84 - 12;

          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cpx, cpy, x1, y1);
          ctx.strokeStyle = '#ff3a0a'; ctx.globalAlpha = fade * 0.46; ctx.lineWidth = 9; ctx.stroke();
          ctx.strokeStyle = '#ffbc28'; ctx.globalAlpha = fade * 0.80; ctx.lineWidth = 4.2; ctx.stroke();
          ctx.strokeStyle = '#fffce8'; ctx.globalAlpha = fade * 0.88; ctx.lineWidth = 1.6; ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Style 2 & 8: Smooth curved braided flame ribbons
    if (ribbons.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < ribbons.length; i++) {
        const rb = ribbons[i], pts = rb.pts;
        if (pts.length < 2) continue;
        for (let k = 0; k < pts.length - 1; k++) {
          const p0 = pts[k], p1 = pts[k + 1];
          if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 76) continue;
          const f = 1 - k / (pts.length - 1);
          const taper = Math.sin(f * Math.PI * 0.92);
          const wRib = Math.max(1.2, rb.width * taper);
          ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = rb.colOuter; ctx.globalAlpha = 0.42 * taper; ctx.lineWidth = wRib * 2.0; ctx.stroke();
          ctx.strokeStyle = rb.colMid; ctx.globalAlpha = 0.82 * taper; ctx.lineWidth = wRib * 1.05; ctx.stroke();
          ctx.strokeStyle = rb.colCore; ctx.globalAlpha = 0.86 * taper; ctx.lineWidth = wRib * 0.38; ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Style 3 (Jet Burner): Crisp high-speed jet wind streaks shooting backward
    if (styleId === 3 && !hitDone && flyAge >= 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      for (let k = 0; k < 6; k++) {
        const offY = (k - 2.5) * 9 + Math.sin(age * 28 + k * 2) * 3;
        const len = 65 + (k % 3) * 35;
        const x0 = headX - 6, y0 = headY + offY;
        const gr = ctx.createLinearGradient(x0, y0, x0 - len, y0);
        gr.addColorStop(0, 'rgba(255,250,220,0.88)');
        gr.addColorStop(0.45, 'rgba(255,140,28,0.65)');
        gr.addColorStop(1, 'rgba(255,48,12,0)');
        ctx.strokeStyle = gr;
        ctx.lineWidth = 2.6 + (k % 2) * 1.4;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 - len, y0 - 8); ctx.stroke();
      }
      ctx.restore();
    }

    // Glowing Embers & Dancing Ash Sparks (extra dense on Style 5!)
    if (embers.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      for (let i = 0; i < embers.length; i++) {
        const s = embers[i];
        const u = clamp(s.age / s.life, 0, 1);
        const fade = (1 - u) * (0.72 + 0.28 * Math.sin(s.age * 26 + s.ph));
        const sz = s.sz * (1 - u * 0.45);
        ctx.strokeStyle = s.col;
        ctx.globalAlpha = fade * 0.72;
        ctx.lineWidth = sz * 1.05;
        ctx.beginPath(); ctx.moveTo(s.px, s.py); ctx.lineTo(s.x, s.y); ctx.stroke();

        const gr = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, sz * 2.3);
        gr.addColorStop(0, '#fffce8');
        gr.addColorStop(0.45, s.col);
        gr.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = fade * 0.92;
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(s.x, s.y, sz * 2.3, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
  }

  return { cast, update, draw };
}
