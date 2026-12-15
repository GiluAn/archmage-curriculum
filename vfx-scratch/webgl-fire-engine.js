/**
 * Restrained, Textbook-Accurate WebGL2 Fireball VFX Engine (C -> EX)
 * Redesigned from research principles:
 * - Seamless Teardrop-Comet Flame Silhouette (CLIP STUDIO #4514, Ivan Boyko Stylized Fire, Saint11):
 *   Continuous connected head-to-tail flame body tapering into an undulating S-curve whip with subtle edge licks
 *   and small break-off embers ONLY at the trailing tip (zero detached blotchy noise gaps!).
 * - Riot Clarity in League (Visual Budget Discipline):
 *   Fireball is a foundational low-tier spell -> clean, crisp, readable, and restrained across all grades.
 *   No screen dimming, no black holes, no sky meteor portals, no giant pillars or blinding whiteouts!
 */

export const SCRATCH_GRADES = [
  {
    index: 0, code: 'C', rank: '초급', color: '#8fd16a', mult: 1.00,
    title: '기초 화염탄', subtitle: '깔끔한 유선형 물방울 꼬리 / 간결한 화염 폭발',
    flightSec: 0.36, windupSec: 0.08, cycleSec: 1.55, arc: 14, shake: 1.8, hitstop: 0.02,
    desc: '<strong>C 초급 / 기초 화염탄 (x1.00)</strong> - 군더더기 없는 저등급 기본 마법. 헤드와 매끄럽게 이어지는 S곡선 불꽃 꼬리와 깔끔한 단발 폭발',
  },
  {
    index: 1, code: 'B', rank: '중급', color: '#4fb4ff', mult: 1.35,
    title: '강화 화염탄', subtitle: '선명해진 화염 꼬리 / 착탄 충격파 링 (+15%)',
    flightSec: 0.36, windupSec: 0.09, cycleSec: 1.65, arc: 18, shake: 2.6, hitstop: 0.025,
    desc: '<strong>B 중급 / 강화 화염탄 (x1.35)</strong> - 불꽃 꼬리 길이와 불티 밀도가 살짝 보강되고, 착탄 시 지면에 깔끔한 충격파 링이 퍼짐',
  },
  {
    index: 2, code: 'A', rank: '상급', color: '#c98bff', mult: 1.85,
    title: '열화 화염구', subtitle: '소형 시전 링 / 고채도 화염 폭발 + 화상 불티',
    flightSec: 0.37, windupSec: 0.10, cycleSec: 1.75, arc: 20, shake: 3.4, hitstop: 0.03,
    desc: '<strong>A 상급 / 열화 화염구 (x1.85)</strong> - 지팡이 앞 소형 술식 링 전개, 더 선명한 황금 코어와 착탄 후 잔류 화상 불티 추가',
  },
  {
    index: 3, code: 'S', rank: '특급', color: '#ffad42', mult: 2.55,
    title: '고열 화염구', subtitle: '백열 레몬-골드 코어 / 짧은 열기 그을음 장판',
    flightSec: 0.37, windupSec: 0.11, cycleSec: 1.85, arc: 22, shake: 4.4, hitstop: 0.035,
    desc: '<strong>S 특급 / 고열 화염구 (x2.55)</strong> - 코어가 더 뜨거운 백열 골드로 상승하고, 착탄 지점에 은은히 식어가는 열기 그을음 자국이 남음',
  },
  {
    index: 4, code: 'SS', rank: '초월', color: '#ff5c7a', mult: 3.60,
    title: '쌍열 화염구', subtitle: '밀착 나선 불꽃 리본 / 2중 침식 폭발 링',
    flightSec: 0.38, windupSec: 0.12, cycleSec: 1.95, arc: 20, shake: 5.6, hitstop: 0.04,
    desc: '<strong>SS 초월 / 쌍열 화염구 (x3.60)</strong> - 과한 화면 연출 대신 파이어볼 본체에 밀착된 화염 리본과 진홍-골드 2중 폭발로 밀도만 정교하게 강화',
  },
  {
    index: 5, code: 'EX', rank: '신화', color: '#ffe97a', mult: 5.20,
    title: '진: 화염구', subtitle: '백금 태양열 코어 / 정제된 황금 화염 폭발 & 균열',
    flightSec: 0.38, windupSec: 0.13, cycleSec: 2.10, arc: 18, shake: 7.0, hitstop: 0.05,
    desc: '<strong>EX 신화 / 진: 화염구 (x5.20)</strong> - 저등급 마법의 품격을 지킨 완성형 파이어볼. 정제된 소형 황금 룬, 밀도 높은 태양열 꼬리, 깔끔한 2중 충격파',
  },
];

// ============================================================================
// GLSL ES 3.00 SHADERS
// ============================================================================
const QUAD_VS = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

// Pass 1: Clean, Connected Teardrop Fireball + Restrained Impact & Erosion Shader
const MAIN_FS = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;
uniform vec2 uRes;
uniform float uTime;
uniform float uDistortOn;

// Up to 4 comets (normally 1 clean fireball!)
// cometA: (x, y, angle, scale)
// cometB: (grade, age, tailLenFactor, unused)
uniform int uCometCount;
uniform vec4 uCometA[4];
uniform vec4 uCometB[4];

// Up to 4 clean fireball explosions
// blastA: (x, y, radius, progress 0..1)
// blastB: (grade, seed, intensity, unused)
uniform int uBlastCount;
uniform vec4 uBlastA[4];
uniform vec4 uBlastB[4];

// Up to 4 subtle ground shockwaves
// waveA: (x, y, radius, progress 0..1)
// waveB: (grade, flatY, strength, unused)
uniform int uWaveCount;
uniform vec4 uWaveA[4];
uniform vec4 uWaveB[4];

// Up to 4 modest ground scorch marks
// zoneA: (x, y, radius, alpha)
// zoneB: (grade, heat 0..1, seed, unused)
uniform int uZoneCount;
uniform vec4 uZoneA[4];
uniform vec4 uZoneB[4];

// Up to 2 small clean wand/cast rings (A+ only)
// circA: (x, y, radius, alpha)
// circB: (grade, flatY, tilt, unused)
uniform int uCircleCount;
uniform vec4 uCircleA[2];
uniform vec4 uCircleB[2];

const float PI = 3.14159265359;
const float TAU = 6.28318530718;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float s = 0.0, a = 0.54;
  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    s += a * vnoise(p);
    p = m * p * 2.05 + vec2(13.7, 29.1);
    a *= 0.48;
  }
  return s;
}

float voronoiEdge(vec2 x) {
  vec2 n = floor(x), f = fract(x);
  vec2 mg, mr;
  float md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = 0.15 + 0.70 * hash22(n + g);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) { md = d; mr = r; mg = g; }
    }
  }
  md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 o = 0.15 + 0.70 * hash22(n + g);
      vec2 r = g + o - f;
      if (dot(mr - r, mr - r) > 0.0001) {
        md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
      }
    }
  }
  return md;
}

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float sdPoly(vec2 p, float r, float n) {
  float a = atan(p.y, p.x) + PI;
  float seg = TAU / n;
  return cos(floor(0.5 + a / seg) * seg - a) * length(p) - r;
}

// Natural, Rich Fire Palette (Zero overly-flashy neon shifts — pure cohesive fire!)
// C~A: classic deep crimson -> vivid orange -> warm gold -> bright cream-yellow core
// S: slightly hotter lemon-gold core
// SS: deeper ruby-crimson outer rim -> scorching orange-gold
// EX: refined radiant sun-gold core -> rich vermilion outer flame
vec3 fireRamp(float t, float grade) {
  t = clamp(t, 0.0, 1.25);
  vec3 cEdge = vec3(0.58, 0.07, 0.05);
  vec3 cMid  = vec3(0.98, 0.30, 0.05);
  vec3 cHot  = vec3(1.18, 0.74, 0.12);
  vec3 cCore = vec3(1.48, 1.38, 0.96);

  if (grade >= 3.5 && grade < 4.5) {
    // SS: richer ruby-crimson outer flame
    cEdge = vec3(0.68, 0.05, 0.16);
    cMid  = vec3(1.04, 0.26, 0.10);
    cHot  = vec3(1.24, 0.80, 0.18);
  } else if (grade >= 4.5) {
    // EX: refined golden sunfire core
    cEdge = vec3(0.72, 0.11, 0.04);
    cMid  = vec3(1.08, 0.44, 0.06);
    cHot  = vec3(1.36, 1.02, 0.24);
    cCore = vec3(1.62, 1.54, 1.18);
  } else if (grade >= 2.5) {
    // S: slightly hotter bright gold core
    cHot  = vec3(1.28, 0.92, 0.22);
    cCore = vec3(1.56, 1.50, 1.18);
  }

  if (t < 0.30) return mix(cEdge, cMid, t / 0.30);
  if (t < 0.65) return mix(cMid, cHot, (t - 0.30) / 0.35);
  return mix(cHot, cCore, clamp((t - 0.65) / 0.45, 0.0, 1.0));
}

vec3 ringAccent(float grade) {
  if (grade >= 4.5) return vec3(1.32, 1.05, 0.36);
  if (grade >= 3.5) return vec3(1.22, 0.42, 0.48);
  if (grade >= 2.5) return vec3(1.25, 0.84, 0.28);
  return vec3(1.18, 0.56, 0.18);
}

void main() {
  vec2 pos = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);

  // ---- 1) Subtle Heat Shimmer (Restrained — never warps characters awkwardly) ----
  vec2 distort = vec2(0.0);
  if (uDistortOn > 0.5) {
    for (int i = 0; i < 4; i++) {
      if (i >= uWaveCount) break;
      vec4 wA = uWaveA[i], wB = uWaveB[i];
      vec2 d = pos - wA.xy;
      d.y /= max(0.25, wB.y);
      float dist = length(d);
      float band = exp(-pow(dist - wA.z, 2.0) / max(14.0, wA.z * 1.8));
      vec2 dir = dist > 0.5 ? d / dist : vec2(0.0);
      distort += dir * band * (1.0 - wA.w) * wB.z * 3.8;
    }
  }

  vec2 sampleUv = clamp(vUv + vec2(distort.x / uRes.x, -distort.y / uRes.y), vec2(0.001), vec2(0.999));
  vec3 col = texture(uSceneTex, sampleUv).rgb;

  // ---- 2) Subtle Ground Illumination under fireball & blast ----
  vec3 light = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    if (i >= uCometCount) break;
    float dist = length(pos - uCometA[i].xy);
    light += vec3(1.0, 0.52, 0.15) * exp(-dist / (44.0 * uCometA[i].w)) * 0.20;
  }
  for (int i = 0; i < 4; i++) {
    if (i >= uBlastCount) break;
    float dist = length(pos - uBlastA[i].xy);
    light += vec3(1.0, 0.54, 0.16) * exp(-dist / (uBlastA[i].z * 1.2)) * (1.0 - uBlastA[i].w) * 0.28;
  }
  col += col * light * 0.7 + light * 0.04;

  // ---- 3) Modest Ground Scorch Mark (and subtle glowing cracks for S+) ----
  for (int i = 0; i < 4; i++) {
    if (i >= uZoneCount) break;
    vec4 zA = uZoneA[i], zB = uZoneB[i];
    vec2 d = pos - zA.xy;
    d.y /= 0.46;
    float r = length(d) / max(1.0, zA.z);
    if (r < 1.25) {
      float n = fbm(d * 0.08 + zB.z);
      float charMask = smoothstep(1.08, 0.36, r + (n - 0.5) * 0.30) * zA.w;
      col = mix(col, col * vec3(0.28, 0.18, 0.20), charMask * 0.68);
      if (zB.x >= 2.5) {
        float edge = voronoiEdge(d * 0.10 + zB.z);
        float crack = (1.0 - smoothstep(0.0, 0.10, edge)) * smoothstep(0.92, 0.15, r) * zB.y * zA.w;
        col += fireRamp(0.35 + crack * 0.8, zB.x) * crack * 0.95;
      }
    }
  }

  // ---- 4) Small Clean Wand / Cast Ring (A+ only — restrained & crisp!) ----
  for (int i = 0; i < 2; i++) {
    if (i >= uCircleCount) break;
    vec4 cA = uCircleA[i], cB = uCircleB[i];
    vec2 d = pos - cA.xy;
    if (abs(cB.z) > 0.001) d = rot2(-cB.z) * d;
    d.y /= max(0.30, cB.y);
    float rad = max(4.0, cA.z);
    float r = length(d) / rad;
    if (r < 1.35) {
      float px = 1.5 / rad;
      float rot = uTime * 1.8;
      float line = smoothstep(px * 1.8, 0.0, abs(r - 0.96)) * 1.1;
      line += exp(-pow((r - 0.96) / 0.08, 2.0)) * 0.28;
      if (cB.x >= 3.0) {
        line += smoothstep(px * 1.3, 0.0, abs(r - 0.74)) * 0.75;
        float poly = abs(sdPoly(rot2(rot) * (d / rad), 0.72, cB.x >= 5.0 ? 6.0 : 4.0));
        line += smoothstep(px * 1.4, 0.0, poly) * 0.75;
      }
      col += ringAccent(cB.x) * line * cA.w;
    }
  }

  // ==========================================================================
  // 5) TEXTBOOK CONNECTED TEARDROP FIREBALL (THE STAR OF THE SHOW!)
  // ==========================================================================
  // Local space: +X is forward nose, -X is continuous smoothly-tapered flame tail!
  // Zero gap between head and tail! Crisp flame boundary with gentle S-curve whip & edge licks!
  for (int i = 0; i < 4; i++) {
    if (i >= uCometCount) break;
    vec4 cA = uCometA[i], cB = uCometB[i];
    float sc = max(0.3, cA.w);
    float grade = cB.x;
    float tailLen = cB.z; // ~2.8 (C) to ~3.7 (EX) in head radii

    // Unit size = 14px * scale (compact, crisp fireball proportion relative to hero!)
    vec2 lp = rot2(-cA.z) * (pos - cA.xy) / (14.0 * sc);

    if (lp.x > -tailLen - 1.2 && lp.x < 1.8 && abs(lp.y) < 2.2) {
      float flow = uTime * 15.0 + cB.y * 5.0;

      // Normalized coordinate along tail: 0 at head center (lx=0), 1 at sharp flame tip (lx=-tailLen)
      float uTail = clamp(-lp.x / tailLen, 0.0, 1.0);

      // Smooth S-curve whipping spine (gentle at head, natural wave toward tail — Ivan Boyko!)
      float whipAmp = uTail * uTail * 0.34;
      float spineY = sin(uTail * 5.2 - flow * 0.68) * whipAmp;

      // Continuous Teardrop Half-Width Profile (no skinny wire at tail tip!)
      float noseR = lp.x > 0.0 ? sqrt(max(0.0, 1.0 - (lp.x * 0.94) * (lp.x * 0.94))) : 1.0;
      float taperR = pow(max(0.0, 1.0 - uTail), 0.72);
      float baseHalfW = lp.x > 0.0 ? noseR : taperR;

      // Asymmetric organic flame licks along upper & lower shoulders (CLIP STUDIO #4514 / Ivan Boyko)
      float sideSign = lp.y >= spineY ? 1.0 : -1.0;
      float nEdge = fbm(vec2(lp.x * 2.1 + flow * 0.58 + sideSign * 2.3, (lp.y - spineY) * 1.9));
      float nFine = fbm(vec2(lp.x * 3.6 + flow * 0.85, (lp.y - spineY) * 2.8));

      // Travelling flame crest waves peeling along top & bottom edges (asymmetric phase per side!)
      float crest = pow(0.5 + 0.5 * sin(uTail * 9.5 - flow * 0.88 + sideSign * 1.7), 1.8);
      float lickEnv = smoothstep(0.06, 0.32, uTail) * smoothstep(0.98, 0.45, uTail);
      float effHalfW = baseHalfW + ((nEdge - 0.44) * 0.36 + crest * 0.28) * lickEnv;

      // Signed distance inside the continuous teardrop flame body (clean rounded/pointed tip, ZERO 1px wire!)
      float dy = abs(lp.y - spineY);
      float bodyDist;
      if (lp.x > 0.0) {
        bodyDist = length(vec2(lp.x * 0.94, lp.y));
      } else {
        // Combine radial side taper + smooth elliptical tail cap so the tip closes cleanly!
        float dSide = dy / max(0.14, effHalfW);
        float tipClose = smoothstep(0.68, 1.0, uTail + (0.46 - nEdge) * 0.16);
        bodyDist = sqrt(dSide * dSide + tipClose * tipClose);
      }

      // Subtle warm shadow rim right outside the flame body for meadow readability
      float shadowRim = smoothstep(1.32, 0.92, bodyDist) * smoothstep(0.76, 1.04, bodyDist) * (1.0 - uTail * 0.6);
      col = mix(col, vec3(0.15, 0.04, 0.05), shadowRim * 0.36);

      // Continuous flame temperature field
      float radialHeat = clamp(1.0 - bodyDist, 0.0, 1.0);
      float tailCool = mix(1.0, 0.28, pow(uTail, 0.90));
      float internalSwirl = (nFine - 0.48) * 0.32 * smoothstep(0.10, 0.82, uTail);
      float coreSpot = exp(-dot(vec2((lp.x - 0.10) * 1.15, lp.y * 1.18), vec2((lp.x - 0.10) * 1.15, lp.y * 1.18)) * 2.6) * 0.56;

      float temp = clamp(radialHeat * tailCool + internalSwirl + coreSpot, 0.0, 1.25);

      // Clean stylized silhouette edge (soft enough to avoid harsh pixels, crisp enough to read as real fire!)
      float flameAlpha = smoothstep(1.02, 0.76, bodyDist);
      // Graceful outer licking flame-tip fade (never leaves a jagged pixel wire)
      flameAlpha *= smoothstep(1.02, 0.72, uTail + (0.48 - nEdge) * 0.22);

      vec3 fCol = fireRamp(temp, grade);
      col = mix(col, fCol, clamp(flameAlpha * 0.97, 0.0, 1.0));

      // Gentle tight glow right around the hot core
      float tightGlow = exp(-dot(vec2(lp.x * 0.74, lp.y * 0.94), vec2(lp.x * 0.74, lp.y * 0.94)) * 1.75);
      col += fireRamp(0.74, grade) * tightGlow * 0.20;

      // SS / EX: Subtle warm inner plasma ribbon weaving softly inside the flame tail
      if (grade >= 4.0) {
        float ribY = sin(uTail * 7.5 - flow * 0.90) * (0.44 + uTail * 0.24) * (1.0 - uTail * 0.72);
        float ribD = abs(lp.y - ribY);
        float rib = smoothstep(0.11, 0.0, ribD) * smoothstep(0.08, 0.24, uTail) * smoothstep(0.86, 0.48, uTail);
        col += fireRamp(0.95, grade) * rib * 0.62;
      }
    }
  }

  // ==========================================================================
  // 6) CLEAN, PUNCHY FIREBALL EXPLOSION + SOFT SMOKE + EROSION DISSOLVE
  // ==========================================================================
  for (int i = 0; i < 4; i++) {
    if (i >= uBlastCount) break;
    vec4 bA = uBlastA[i], bB = uBlastB[i];
    float t = clamp(bA.w, 0.0, 1.0);
    float rad = max(8.0, bA.z);
    float grade = bB.x;
    vec2 d = pos - bA.xy;
    float r = length(d) / rad;

    if (r < 1.50) {
      float ang = atan(d.y, d.x);
      float expand = 0.28 + 0.72 * (1.0 - pow(1.0 - min(1.0, t * 2.4), 2.5));
      float rn = r / max(0.18, expand);

      float n = fbm(vec2(cos(ang) * rn * 2.2 + bB.y, sin(ang) * rn * 2.2 - t * 2.1));
      float n2 = fbm(vec2(d.x * 0.055 + bB.y, d.y * 0.055 + t * 2.4));

      // Soft dark smoke puff rising gently behind fire (Riot contrast without muddiness)
      float smR = length((d + vec2(0.0, t * rad * 0.30)) / (rad * 1.12 * expand));
      float smEnv = smoothstep(1.22, 0.25, smR) * smoothstep(0.28, 0.72, n2);
      float smFade = (1.0 - smoothstep(0.48, 1.0, t));
      float smHole = smoothstep(0.12 + t * 0.88, 0.55 + t * 0.88, smR + (n2 - 0.5) * 0.42);
      col = mix(col, vec3(0.11, 0.06, 0.13), smEnv * smFade * smHole * 0.64);

      // Billowing asymmetric fire puff + clean center-out erosion dissolve
      float erode = max(0.0, (t - 0.22) / 0.78);
      float petals = 0.14 * sin(ang * 5.0 + bB.y) + 0.08 * cos(ang * 3.0 - bB.y);
      float puffEnv = smoothstep(1.08 + petals, 0.12, rn + (0.48 - n) * 0.42);

      // Brief snappy contact core flash (0..0.16s, never blinding!)
      float flash = (1.0 - smoothstep(0.0, 0.18, t)) * pow(max(0.0, 1.0 - rn * 1.35), 2.0) * 0.75;

      // Center-out erosion with clean glowing rim
      float cut = rn + (n - 0.46) * 0.62;
      float thresh = 0.08 + erode * 1.08;
      float keep = smoothstep(thresh - 0.08, thresh + 0.16, cut);
      float rim = exp(-pow((cut - thresh) / 0.11, 2.0)) * smoothstep(1.15, 0.35, rn) * (1.0 - erode * 0.65) * step(0.01, erode);

      float temp = clamp(puffEnv * (0.45 + n * 0.65) * keep * (1.0 - erode * 0.48) + flash + rim * 0.58, 0.0, 1.2);
      float alpha = smoothstep(0.16, 0.42, temp) * (1.0 - smoothstep(0.82, 1.0, t));
      vec3 fCol = fireRamp(temp, grade) * bB.z;
      col = mix(col, fCol, clamp(alpha, 0.0, 0.96));
    }
  }

  // ---- 7) Crisp Restrained Shockwave Rings (B+) ----
  for (int i = 0; i < 4; i++) {
    if (i >= uWaveCount) break;
    vec4 wA = uWaveA[i], wB = uWaveB[i];
    vec2 d = pos - wA.xy;
    d.y /= max(0.25, wB.y);
    float dist = length(d);
    float ringD = abs(dist - wA.z);
    float fade = pow(1.0 - wA.w, 1.5);
    float thick = mix(4.2, 1.4, wA.w);
    float ring = smoothstep(thick, 0.0, ringD);
    col += (ringAccent(wB.x) * ring * 0.85 + vec3(0.45) * smoothstep(thick * 0.4, 0.0, ringD)) * fade * wB.z;
  }

  fragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;

// Pass 2: Selective HDR Bright-Pass (subtle, tasteful bloom ONLY on the hottest fire cores!)
const BRIGHT_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTex;
void main() {
  vec3 c = texture(uTex, vUv).rgb;
  float lum = max(max(c.r, c.g), c.b);
  float contrib = smoothstep(0.96, 1.45, lum);
  fragColor = vec4(c * contrib, 1.0);
}
`;

const BLUR_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTex;
uniform vec2 uDir;
void main() {
  const float W[5] = float[5](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 sum = texture(uTex, vUv).rgb * W[0];
  for (int i = 1; i < 5; i++) {
    vec2 off = uDir * float(i) * 1.45;
    sum += texture(uTex, vUv + off).rgb * W[i];
    sum += texture(uTex, vUv - off).rgb * W[i];
  }
  fragColor = vec4(sum, 1.0);
}
`;

const COMPOSITE_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uMainTex;
uniform sampler2D uBloomTex;
uniform float uBloomStrength;

vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec3 mainCol = texture(uMainTex, vUv).rgb;
  vec3 bloom = texture(uBloomTex, vUv).rgb * uBloomStrength;
  vec3 hdr = mainCol + bloom;
  float hdrFactor = smoothstep(0.84, 1.38, max(max(hdr.r, hdr.g), hdr.b));
  vec3 outCol = mix(hdr, aces(hdr * 0.96), hdrFactor);
  fragColor = vec4(clamp(outCol, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// WebGL2 Helpers
// ============================================================================
function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(s);
    gl.deleteShader(s);
    throw new Error('Shader compile failed: ' + info);
  }
  return s;
}

function createProgram(gl, vsSrc, fsSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  const p = gl.createProgram();
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error('Program link failed: ' + gl.getProgramInfoLog(p));
  }
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return p;
}

function createFbo(gl, w, h, useFloat) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  if (useFloat) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
  else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fbo, tex, w, h };
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

// ============================================================================
// Restrained WebGL2 Fireball Engine Controller
// ============================================================================
export function createWebGLFireEngine(glCanvas, overlayCanvas, logicalW = 540, logicalH = 360) {
  const gl = glCanvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true });
  if (!gl) throw new Error('WebGL2 is required');

  const hasHalf = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
  const progMain = createProgram(gl, QUAD_VS, MAIN_FS);
  const progBright = createProgram(gl, QUAD_VS, BRIGHT_FS);
  const progBlur = createProgram(gl, QUAD_VS, BLUR_FS);
  const progComp = createProgram(gl, QUAD_VS, COMPOSITE_FS);

  const vao = gl.createVertexArray();
  const sceneTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, sceneTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  let fboMain = null, fboBright = null, fboBlurA = null, fboBlurB = null;
  let fbW = 0, fbH = 0;

  function ensureFbos(w, h) {
    if (w < 4 || h < 4) return;
    if (fbW === w && fbH === h && fboMain) return;
    for (const f of [fboMain, fboBright, fboBlurA, fboBlurB]) {
      if (f) { gl.deleteFramebuffer(f.fbo); gl.deleteTexture(f.tex); }
    }
    fbW = w; fbH = h;
    const bw = Math.max(4, w >> 1), bh = Math.max(4, h >> 1);
    fboMain = createFbo(gl, w, h, hasHalf);
    fboBright = createFbo(gl, bw, bh, hasHalf);
    fboBlurA = createFbo(gl, bw, bh, hasHalf);
    fboBlurB = createFbo(gl, bw, bh, hasHalf);
  }

  const uMain = {
    scene: gl.getUniformLocation(progMain, 'uSceneTex'),
    res: gl.getUniformLocation(progMain, 'uRes'),
    time: gl.getUniformLocation(progMain, 'uTime'),
    distortOn: gl.getUniformLocation(progMain, 'uDistortOn'),
    cometCount: gl.getUniformLocation(progMain, 'uCometCount'),
    cometA: gl.getUniformLocation(progMain, 'uCometA'),
    cometB: gl.getUniformLocation(progMain, 'uCometB'),
    blastCount: gl.getUniformLocation(progMain, 'uBlastCount'),
    blastA: gl.getUniformLocation(progMain, 'uBlastA'),
    blastB: gl.getUniformLocation(progMain, 'uBlastB'),
    waveCount: gl.getUniformLocation(progMain, 'uWaveCount'),
    waveA: gl.getUniformLocation(progMain, 'uWaveA'),
    waveB: gl.getUniformLocation(progMain, 'uWaveB'),
    zoneCount: gl.getUniformLocation(progMain, 'uZoneCount'),
    zoneA: gl.getUniformLocation(progMain, 'uZoneA'),
    zoneB: gl.getUniformLocation(progMain, 'uZoneB'),
    circleCount: gl.getUniformLocation(progMain, 'uCircleCount'),
    circleA: gl.getUniformLocation(progMain, 'uCircleA'),
    circleB: gl.getUniformLocation(progMain, 'uCircleB'),
  };

  let clock = 0;
  let rngState = 1337;
  const rand = () => {
    rngState = (Math.imul(rngState, 1664525) + 1013904223) >>> 0;
    return rngState / 4294967296;
  };

  const comets = [];
  const blasts = [];
  const waves = [];
  const zones = [];
  const circles = [];
  const scheduled = [];
  const particles = [];
  let bloomEnabled = true;
  let distortEnabled = true;

  function clear(seed = 1337) {
    clock = 0;
    rngState = seed >>> 0;
    comets.length = 0;
    blasts.length = 0;
    waves.length = 0;
    zones.length = 0;
    circles.length = 0;
    scheduled.length = 0;
    particles.length = 0;
  }

  function spawnSpark(x, y, vx, vy, len, wid, life, col, grav = 85) {
    if (particles.length > 160) particles.shift();
    particles.push({ kind: 'spark', x, y, vx, vy, len, wid, age: 0, life, col, grav });
  }

  function spawnEmber(x, y, vx, vy, r, life, col) {
    if (particles.length > 160) particles.shift();
    particles.push({ kind: 'ember', x, y, vx, vy, r, age: 0, life, col });
  }

  function castFireball(grade, _heroFoot, staffTip, target, onImpact) {
    const g = clamp(Math.round(grade), 0, 5);
    const spec = SCRATCH_GRADES[g];
    const aim = Math.atan2(target.y - staffTip.y, target.x - staffTip.x);

    // Restrained wand spark gather (small & crisp)
    const gatherN = 4 + g * 2;
    for (let i = 0; i < gatherN; i++) {
      const a = rand() * Math.PI * 2;
      const r0 = 12 + rand() * 14;
      particles.push({
        kind: 'pull', tx: staffTip.x, ty: staffTip.y, rStart: r0, ang: a,
        age: 0, life: spec.windupSec, col: g >= 5 ? '#fff098' : '#ffd26a',
      });
    }

    // Small clean wand casting ring ONLY for A+ (restrained low-tier magic feel!)
    if (g >= 2) {
      circles.push({
        x: staffTip.x + Math.cos(aim) * 8,
        y: staffTip.y + Math.sin(aim) * 5,
        r0: 6, r1: 14 + (g - 2) * 3.5,
        age: 0, life: spec.windupSec + 0.22,
        grade: g, flatY: 0.90, tilt: aim,
      });
    }

    scheduled.push({
      delay: spec.windupSec,
      fn: () => {
        // Subtle launch pop ring for B+
        if (g >= 1) {
          waves.push({
            x: staffTip.x, y: staffTip.y,
            r0: 3, r1: 14 + g * 2.5, age: 0, life: 0.14,
            grade: g, flatY: 0.92, strength: 0.42,
          });
        }

        // Single clean connected teardrop fireball (scales modestly & tastefully C -> EX)
        comets.push({
          sx: staffTip.x, sy: staffTip.y, tx: target.x, ty: target.y,
          x: staffTip.x, y: staffTip.y, angle: aim,
          arc: spec.arc, age: 0, dur: spec.flightSec,
          scale: 0.92 + g * 0.08,
          grade: g,
          tailLen: 2.9 + g * 0.22,
          onArrive: () => triggerImpact(g, target.x, target.y, onImpact),
        });
      },
    });
  }

  function triggerImpact(g, tx, ty, onImpact) {
    const spec = SCRATCH_GRADES[g];
    if (onImpact) onImpact({ x: tx, y: ty, dmgMul: 1.0, shake: spec.shake, stop: spec.hitstop, grand: g >= 5 });

    const blastR = 38 + g * 7.5;
    const blastLife = 0.42 + g * 0.04;
    blasts.push({
      x: tx, y: ty - 4, radius: blastR, age: 0, life: blastLife,
      grade: g, seed: rand() * 40, intensity: 0.95 + g * 0.05,
    });

    // Clean expanding ground shockwave (B+)
    if (g >= 1) {
      waves.push({
        x: tx, y: ty + 8, r0: 8, r1: blastR * 1.42,
        age: 0, life: 0.28 + g * 0.02, grade: g, flatY: 0.46, strength: 0.65 + g * 0.08,
      });
    }
    // Second refined inner ring for SS / EX (clean layered punch without clutter!)
    if (g >= 4) {
      scheduled.push({
        delay: 0.07,
        fn: () => {
          blasts.push({
            x: tx, y: ty - 6, radius: blastR * 0.85, age: 0, life: 0.36,
            grade: g, seed: rand() * 40, intensity: 1.05,
          });
          waves.push({
            x: tx, y: ty + 8, r0: 6, r1: blastR * 1.12,
            age: 0, life: 0.24, grade: g, flatY: 0.46, strength: 0.72,
          });
        },
      });
    }

    // Modest ground scorch (and subtle glowing heat cracks S+)
    zones.push({
      x: tx, y: ty + 10, radius: 26 + g * 6.5,
      age: 0, life: 0.75 + g * 0.25, grade: g, seed: rand() * 30,
    });

    // Crisp outward ember sparks
    const sparkCnt = 8 + g * 3;
    for (let i = 0; i < sparkCnt; i++) {
      const a = rand() * Math.PI * 2;
      const spd = 70 + rand() * (110 + g * 18);
      spawnSpark(
        tx, ty - 2,
        Math.cos(a) * spd, Math.sin(a) * spd - 30,
        6 + rand() * 7, 1.3 + rand() * 0.9,
        0.20 + rand() * 0.20,
        i % 3 === 0 ? '#fff6c8' : (g >= 5 ? '#ffe36e' : '#ffaa38'), 130,
      );
    }

    // Lingering small rising burn embers (A+)
    if (g >= 2) {
      const moteCnt = 5 + g * 2;
      for (let i = 0; i < moteCnt; i++) {
        const a = rand() * Math.PI * 2;
        const d = 8 + rand() * (blastR * 0.48);
        spawnEmber(
          tx + Math.cos(a) * d, ty + Math.sin(a) * d * 0.5,
          (rand() - 0.5) * 28, -(32 + rand() * 48),
          1.4 + rand() * 1.6, 0.45 + rand() * 0.40,
          i % 2 === 0 ? '#ffd86b' : '#ff7b24',
        );
      }
    }
  }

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

    for (let i = comets.length - 1; i >= 0; i--) {
      const c = comets[i];
      const prevX = c.x, prevY = c.y;
      c.age += dt;
      const u = clamp(c.age / c.dur, 0, 1);
      const es = Math.pow(u, 0.88);
      c.x = c.sx + (c.tx - c.sx) * es;
      c.y = c.sy + (c.ty - c.sy) * es - Math.sin(es * Math.PI) * c.arc;
      if (Math.hypot(c.x - prevX, c.y - prevY) > 0.15) c.angle = Math.atan2(c.y - prevY, c.x - prevX);

      // Small ember droplets pinching off ONLY near the trailing flame tip!
      if (rand() < 0.48 + c.grade * 0.08) {
        const tipDist = (14 * c.scale) * c.tailLen * (0.65 + rand() * 0.30);
        const bx = c.x - Math.cos(c.angle) * tipDist;
        const by = c.y - Math.sin(c.angle) * tipDist;
        spawnEmber(
          bx + (rand() - 0.5) * 6, by + (rand() - 0.5) * 6,
          -Math.cos(c.angle) * (18 + rand() * 26),
          -Math.sin(c.angle) * (18 + rand() * 26) - (12 + rand() * 18),
          1.2 + rand() * 1.3, 0.18 + rand() * 0.18,
          rand() < 0.45 ? '#ffe378' : '#ff7a22',
        );
      }

      if (u >= 1) {
        comets.splice(i, 1);
        if (c.onArrive) c.onArrive();
      }
    }

    for (const list of [blasts, waves, zones, circles]) {
      for (let i = list.length - 1; i >= 0; i--) {
        list[i].age += dt;
        if (list[i].age >= list[i].life) list.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.life) { particles.splice(i, 1); continue; }
      if (p.kind === 'spark') {
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vy += p.grav * dt;
        p.vx *= Math.pow(0.24, dt);
      } else if (p.kind === 'ember') {
        p.x += p.vx * dt + Math.sin(clock * 10 + i) * 10 * dt;
        p.y += p.vy * dt;
      }
    }
  }

  function render(sceneCanvas) {
    const w = glCanvas.width, h = glCanvas.height;
    if (w < 4 || h < 4) return;
    ensureFbos(w, h);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, sceneTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sceneCanvas);

    const cA = new Float32Array(16), cB = new Float32Array(16);
    const nComets = Math.min(4, comets.length);
    for (let i = 0; i < nComets; i++) {
      const c = comets[i];
      cA[i * 4] = c.x; cA[i * 4 + 1] = c.y; cA[i * 4 + 2] = c.angle; cA[i * 4 + 3] = c.scale;
      cB[i * 4] = c.grade; cB[i * 4 + 1] = c.age; cB[i * 4 + 2] = c.tailLen; cB[i * 4 + 3] = 0;
    }

    const bA = new Float32Array(16), bB = new Float32Array(16);
    const nBlasts = Math.min(4, blasts.length);
    for (let i = 0; i < nBlasts; i++) {
      const b = blasts[i];
      bA[i * 4] = b.x; bA[i * 4 + 1] = b.y; bA[i * 4 + 2] = b.radius; bA[i * 4 + 3] = b.age / b.life;
      bB[i * 4] = b.grade; bB[i * 4 + 1] = b.seed; bB[i * 4 + 2] = b.intensity; bB[i * 4 + 3] = 0;
    }

    const wA = new Float32Array(16), wB = new Float32Array(16);
    const nWaves = Math.min(4, waves.length);
    for (let i = 0; i < nWaves; i++) {
      const wv = waves[i];
      const u = clamp(wv.age / wv.life, 0, 1);
      const ease = 1 - Math.pow(1 - u, 2.2);
      wA[i * 4] = wv.x; wA[i * 4 + 1] = wv.y; wA[i * 4 + 2] = wv.r0 + (wv.r1 - wv.r0) * ease; wA[i * 4 + 3] = u;
      wB[i * 4] = wv.grade; wB[i * 4 + 1] = wv.flatY; wB[i * 4 + 2] = wv.strength; wB[i * 4 + 3] = 0;
    }

    const zA = new Float32Array(16), zB = new Float32Array(16);
    const nZones = Math.min(4, zones.length);
    for (let i = 0; i < nZones; i++) {
      const z = zones[i];
      const u = clamp(z.age / z.life, 0, 1);
      const alpha = u < 0.08 ? u / 0.08 : u > 0.60 ? (1 - u) / 0.40 : 1.0;
      const heat = clamp(1.0 - u * 1.1, 0, 1);
      zA[i * 4] = z.x; zA[i * 4 + 1] = z.y; zA[i * 4 + 2] = z.radius; zA[i * 4 + 3] = alpha;
      zB[i * 4] = z.grade; zB[i * 4 + 1] = heat; zB[i * 4 + 2] = z.seed; zB[i * 4 + 3] = 0;
    }

    const ciA = new Float32Array(8), ciB = new Float32Array(8);
    const nCirc = Math.min(2, circles.length);
    for (let i = 0; i < nCirc; i++) {
      const c = circles[i];
      const u = clamp(c.age / c.life, 0, 1);
      const pop = u < 0.18 ? u / 0.18 : 1.0;
      const alpha = u < 0.14 ? u / 0.14 : Math.pow(1 - (u - 0.14) / 0.86, 1.4);
      ciA[i * 4] = c.x; ciA[i * 4 + 1] = c.y; ciA[i * 4 + 2] = c.r0 + (c.r1 - c.r0) * pop; ciA[i * 4 + 3] = alpha;
      ciB[i * 4] = c.grade; ciB[i * 4 + 1] = c.flatY; ciB[i * 4 + 2] = c.tilt; ciB[i * 4 + 3] = 0;
    }

    gl.bindVertexArray(vao);

    // PASS 1: Main Shader
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboMain.fbo);
    gl.viewport(0, 0, w, h);
    gl.useProgram(progMain);
    gl.uniform1i(uMain.scene, 0);
    gl.uniform2f(uMain.res, logicalW, logicalH);
    gl.uniform1f(uMain.time, clock);
    gl.uniform1f(uMain.distortOn, distortEnabled ? 1.0 : 0.0);
    gl.uniform1i(uMain.cometCount, nComets);
    gl.uniform4fv(uMain.cometA, cA);
    gl.uniform4fv(uMain.cometB, cB);
    gl.uniform1i(uMain.blastCount, nBlasts);
    gl.uniform4fv(uMain.blastA, bA);
    gl.uniform4fv(uMain.blastB, bB);
    gl.uniform1i(uMain.waveCount, nWaves);
    gl.uniform4fv(uMain.waveA, wA);
    gl.uniform4fv(uMain.waveB, wB);
    gl.uniform1i(uMain.zoneCount, nZones);
    gl.uniform4fv(uMain.zoneA, zA);
    gl.uniform4fv(uMain.zoneB, zB);
    gl.uniform1i(uMain.circleCount, nCirc);
    gl.uniform4fv(uMain.circleA, ciA);
    gl.uniform4fv(uMain.circleB, ciB);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // PASS 2: Bright-Pass
    const bw = fboBright.w, bh = fboBright.h;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboBright.fbo);
    gl.viewport(0, 0, bw, bh);
    gl.useProgram(progBright);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fboMain.tex);
    gl.uniform1i(gl.getUniformLocation(progBright, 'uTex'), 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // PASS 3: Subtle Single-Pass Separable Blur
    gl.useProgram(progBlur);
    gl.uniform1i(gl.getUniformLocation(progBlur, 'uTex'), 0);
    const uBlurDir = gl.getUniformLocation(progBlur, 'uDir');
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboBlurA.fbo);
    gl.bindTexture(gl.TEXTURE_2D, fboBright.tex);
    gl.uniform2f(uBlurDir, 1.0 / bw, 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboBlurB.fbo);
    gl.bindTexture(gl.TEXTURE_2D, fboBlurA.tex);
    gl.uniform2f(uBlurDir, 0.0, 1.0 / bh);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // PASS 4: Clean Composite (subtle bloom = 0.42 so fire stays razor-sharp & saturated!)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(progComp);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fboMain.tex);
    gl.uniform1i(gl.getUniformLocation(progComp, 'uMainTex'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fboBlurB.tex);
    gl.uniform1i(gl.getUniformLocation(progComp, 'uBloomTex'), 1);
    gl.uniform1f(gl.getUniformLocation(progComp, 'uBloomStrength'), bloomEnabled ? 0.42 : 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // 2D Overlay: Small crisp embers & launch sparks
    if (overlayCanvas) {
      const octx = overlayCanvas.getContext('2d');
      const sx = overlayCanvas.width / logicalW;
      const sy = overlayCanvas.height / logicalH;
      octx.setTransform(1, 0, 0, 1, 0, 0);
      octx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
      octx.setTransform(sx, 0, 0, sy, 0, 0);
      octx.globalCompositeOperation = 'lighter';

      for (const p of particles) {
        const u = clamp(p.age / p.life, 0, 1);
        octx.globalAlpha = Math.pow(1 - u, 1.25);
        if (p.kind === 'pull') {
          const r = p.rStart * (1 - u * u);
          const x = p.tx + Math.cos(p.ang) * r;
          const y = p.ty + Math.sin(p.ang) * r;
          const len = 7 * (1 - u * 0.5);
          octx.strokeStyle = p.col;
          octx.lineWidth = 1.4;
          octx.beginPath();
          octx.moveTo(x, y);
          octx.lineTo(x + Math.cos(p.ang) * len, y + Math.sin(p.ang) * len);
          octx.stroke();
        } else if (p.kind === 'spark') {
          const ang = Math.atan2(p.vy, p.vx);
          const l = p.len * (1 - u * 0.45);
          const wid = p.wid * (1 - u * 0.5);
          octx.save();
          octx.translate(p.x, p.y);
          octx.rotate(ang);
          octx.fillStyle = p.col;
          octx.beginPath();
          octx.moveTo(l, 0); octx.lineTo(0, wid); octx.lineTo(-l * 0.75, 0); octx.lineTo(0, -wid);
          octx.closePath();
          octx.fill();
          octx.restore();
        } else if (p.kind === 'ember') {
          const r = Math.max(0.6, p.r * (1 - u * 0.5));
          const g = octx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 2.1);
          g.addColorStop(0, '#fffce0');
          g.addColorStop(0.45, p.col);
          g.addColorStop(1, 'rgba(255,110,20,0)');
          octx.fillStyle = g;
          octx.beginPath();
          octx.arc(p.x, p.y, r * 2.1, 0, Math.PI * 2);
          octx.fill();
        }
      }
    }
  }

  function setLogicalSize(w, h) {
    logicalW = w;
    logicalH = h;
  }

  return {
    clear,
    castFireball,
    update,
    render,
    setLogicalSize,
    setBloom(v) { bloomEnabled = !!v; },
    setDistort(v) { distortEnabled = !!v; },
    stats() {
      return { comets: comets.length, blasts: blasts.length, waves: waves.length, zones: zones.length, particles: particles.length };
    },
  };
}
