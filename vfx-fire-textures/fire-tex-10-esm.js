/**
 * 10 Completely Distinct Stylized Fireball Texture Shaders (WebGL GLSL)
 *
 * Each style implements a genuinely different real-world game VFX surface texture technique:
 *   0) cel_anime      - Sharp 4-Band Stepped Anime Cel (Genshin / Wind Waker)
 *   1) voronoi_cells  - Boiling Solar Cellular Voronoi Bubbles (LoL / Hades Plasma)
 *   2) sumi_ink       - Dry-Brush Sumi-e Ink & Vermilion Wash (Okami / Street Fighter 6)
 *   3) impasto_oil    - Directional Oil-Paint Impasto Brush Dabs (Arcane / Painterly)
 *   4) comic_halftone - Rotated Comic Ben-Day Halftone Dot Matrix (Spider-Verse / Hi-Fi Rush)
 *   5) watercolor     - Translucent Watercolor Pigment Pool + Wet Edge Ring (Gris / Watercolor)
 *   6) magma_crust    - Dark Volcanic Obsidian Crust + Molten Veins (Diablo / Magma)
 *   7) silk_wisps     - Fine Wind-Combed Anisotropic Silk Flame Filaments (Ori / Silk Wisp)
 *   8) pixel_bayer    - Crisp Chunky Pixel Grid + 4x4 Bayer Ordered Dither (Sea of Stars / Aseprite)
 *   9) volume_cloud   - 3D Top-Lit Volumetric Billowing Smoke-Fire + Subsurface Glow (Unreal / Volumetric)
 *
 * Strictly adheres to AGENTS.md: ZERO pointy stars/crosses, ZERO radial sea-urchin needles,
 * ZERO angular triangle/square/diamond spike geometry, ZERO opaque dark ground discs.
 */

const TAU = Math.PI * 2;
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;

export const FIRE_TEXTURE_STYLES = [
  {
    id: 0,
    key: 'cel_anime',
    name: '01. 칼단면 애니 셀 화염',
    ref: '원신 / 바람의 지휘봉',
    tag: '4단 평면 셀',
    desc: '중간 블러 없이 백열 -> 레몬 -> 주홍 -> 진홍 4단계 경계를 칼처럼 딱 끊어내는 정통 일본 애니/셀 셰이딩 질감.',
  },
  {
    id: 1,
    key: 'voronoi_cells',
    name: '02. 보로노이 끓는 세포 화염',
    ref: '롤 / 하데스 열기 세포',
    tag: '세포 보글거림',
    desc: '불꽃 내부에 둥근 열기 거품(Voronoi Cellular)이 보글보글 끓어오르며 갈라지는 태양 플라즈마 질감.',
  },
  {
    id: 2,
    key: 'sumi_ink',
    name: '03. 수묵 붓터치 / 먹번짐 화염',
    ref: '오오카미 / 스파6',
    tag: '동양화 먹선',
    desc: '거친 마른 붓결(Dry-Brush)과 가장자리에 스며드는 짙은 먹물 번짐이 주홍 화염과 강렬하게 대비되는 동양화 질감.',
  },
  {
    id: 3,
    key: 'impasto_oil',
    name: '04. 유화 임파스토 붓질 화염',
    ref: '아케인 / 페인터리',
    tag: '두꺼운 유화 붓결',
    desc: '방향성 있는 굵은 붓터치 덩어리와 캔버스 천 조직 미세 결이 살아있는 두툼한 손그림 유화 질감.',
  },
  {
    id: 4,
    key: 'comic_halftone',
    name: '05. 코믹스 하프톤 망점 화염',
    ref: '스파이더버스 / 하이파이 러시',
    tag: '만화 망점 인쇄',
    desc: '회전된 벤데이(Ben-Day) 원형 망점 도트 패턴으로 밝기 단계를 표현하는 팝아트/코믹스 인쇄 질감.',
  },
  {
    id: 5,
    key: 'watercolor',
    name: '06. 수채화 물번짐 / 안료 테두리',
    ref: 'GRIS / 수채 일러스트',
    tag: '반투명 물감 번짐',
    desc: '물감이 맑게 비치며 가장자리에 안료가 고여 진해지는 워터링(Pigment Edge)과 도화지 요철이 살아있는 수채화 질감.',
  },
  {
    id: 6,
    key: 'magma_crust',
    name: '07. 용암 지각 / 흑요석 균열',
    ref: '디아블로 / 마그마',
    tag: '어두운 지각 + 용암 틈',
    desc: '검붉게 식은 화산암 지각 덩어리 사이로 눈부신 황금 용암 빛줄기가 강렬하게 터져 나오는 중후한 마그마 질감.',
  },
  {
    id: 7,
    key: 'silk_wisps',
    name: '08. 바람결 실크 섬광 화염',
    ref: '오리(Ori) / 실크 기류',
    tag: '가느다란 실크 결',
    desc: '진행 방향으로 곱게 빗겨진 수십 가닥의 가느다란 비단 빛결(Anisotropic Filaments)이 우아하게 흩날리는 질감.',
  },
  {
    id: 8,
    key: 'pixel_bayer',
    name: '09. 도트 픽셀 + Bayer 디더링',
    ref: '씨 오브 스타즈 / Aseprite',
    tag: '레트로 도트 격자',
    desc: '선명한 4px 픽셀 격자와 체크무늬 Bayer 디더링 패턴으로 경계를 연결하는 클래식 하이엔드 도트 질감.',
  },
  {
    id: 9,
    key: 'volume_cloud',
    name: '10. 입체 볼류메트릭 연기 화염',
    ref: '언리얼 / 3D 구름 발광',
    tag: '3D 입체 명암 구름',
    desc: '뭉게구름 표면에 상단 조명 명암(3D 법선 라이팅)과 아래쪽 코어에서 배어 나오는 산란광(Subsurface)을 입힌 입체 질감.',
  },
];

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
uniform int u_texMode;
uniform vec4 u_trail[16];
uniform int u_count;
uniform vec2 u_boomPt;
uniform float u_boomProg; // <0 if none, 0..1 if exploding
uniform float u_alpha;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
  float n = hash21(p);
  return vec2(n, hash21(p + n + 19.19));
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
    p = m * p * 2.05 + vec2(11.7, 7.3);
    a *= 0.50;
  }
  return v;
}

float warpedFbm(vec2 p, float t) {
  vec2 q = vec2(fbm(p + vec2(t * 0.55, -t * 0.35)), fbm(p + vec2(-t * 0.42 + 4.1, t * 0.51 + 2.7)));
  return fbm(p + (q - 0.5) * 1.45);
}

// Smooth organic cellular Voronoi (returns vec2(F1, F2 - F1))
vec2 voronoi(vec2 x, float t) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  float md1 = 8.0, md2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.42 * sin(t * 2.4 + 6.2831 * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md1) { md2 = md1; md1 = d; }
      else if (d < md2) { md2 = d; }
    }
  }
  return vec2(sqrt(md1), sqrt(md2) - sqrt(md1));
}

// 4x4 Bayer threshold (0..1)
float bayer4(vec2 p) {
  int x = int(mod(floor(p.x), 4.0));
  int y = int(mod(floor(p.y), 4.0));
  int idx = y * 4 + x;
  float v = 0.0;
  if (idx == 0) v = 0.0; else if (idx == 1) v = 8.0; else if (idx == 2) v = 2.0; else if (idx == 3) v = 10.0;
  else if (idx == 4) v = 12.0; else if (idx == 5) v = 4.0; else if (idx == 6) v = 14.0; else if (idx == 7) v = 6.0;
  else if (idx == 8) v = 3.0; else if (idx == 9) v = 11.0; else if (idx == 10) v = 1.0; else if (idx == 11) v = 9.0;
  else if (idx == 12) v = 15.0; else if (idx == 13) v = 7.0; else if (idx == 14) v = 13.0; else v = 5.0;
  return (v + 0.5) / 16.0;
}

// Compute base Fireball + Explosion density field at pixel px
void evalFireField(vec2 px, float t, out float field, out float ageFactor, out float baseGradY) {
  field = 0.0;
  ageFactor = 1.0;
  baseGradY = 0.5;
  float maxFresh = 0.0;

  for (int i = 0; i < 16; i++) {
    if (i >= u_count) break;
    vec4 pt = u_trail[i];
    vec2 dp = px - pt.xy;
    float r = pt.w * (1.0 - pt.z * 0.28);
    float d = length(dp) / max(1.0, r);
    if (d < 2.2) {
      float fresh = 1.0 - pt.z;
      float blob = exp(-d * d * (1.65 + pt.z * 0.72)) * (0.46 + 0.72 * fresh);
      field += blob;
      maxFresh = max(maxFresh, fresh * smoothstep(2.0, 0.2, d));
      baseGradY = mix(baseGradY, clamp(0.5 - dp.y / max(1.0, r * 2.0), 0.0, 1.0), clamp(blob, 0.0, 1.0));
    }
  }
  ageFactor = maxFresh;

  if (u_boomProg >= 0.0 && u_boomProg < 1.0) {
    float expn = 1.0 - pow(1.0 - clamp(u_boomProg * 1.45, 0.0, 1.0), 3.0);
    float fade = 1.0 - smoothstep(0.45, 1.0, u_boomProg);
    float rad = mix(36.0, 118.0, expn);
    vec2 cDome = u_boomPt + vec2(0.0, -rad * (0.34 + u_boomProg * 0.24));
    vec2 dDome = (px - cDome) / vec2(rad * 0.88, rad * 1.04);
    vec2 dRing = (px - u_boomPt) / vec2(rad * 1.24, rad * 0.44);
    float rD = length(dDome);
    float rR = length(dRing);
    if (rD < 2.1 || rR < 2.0) {
      float dome = exp(-rD * rD * 1.72) * 1.15;
      float ring = exp(-pow((rR - (0.46 + expn * 0.56)) * 5.2, 2.0)) * 0.78;
      float bVal = max(dome, ring) * fade;
      if (bVal > field) {
        field = bVal;
        ageFactor = fade;
        baseGradY = clamp(0.5 - dDome.y * 0.5, 0.0, 1.0);
      }
    }
  }
}

void main() {
  vec2 pxRaw = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
  // 8FPS snappy keyframe timing for anime/cel/pixel/comic styles, smooth for silk/watercolor/cloud
  float t = (u_texMode == 0 || u_texMode == 2 || u_texMode == 4 || u_texMode == 8)
    ? floor(u_time * 8.0) / 8.0
    : u_time;

  // Mode 8 (Pixel Bayer) quantizes sample coordinates to a crisp 4px pixel grid!
  vec2 px = (u_texMode == 8) ? (floor(pxRaw / 4.0) * 4.0 + 2.0) : pxRaw;

  float field, ageFactor, baseGradY;
  evalFireField(px, t, field, ageFactor, baseGradY);
  if (field < 0.015) discard;

  vec3 cWhite  = vec3(1.00, 0.99, 0.94);
  vec3 cYellow = vec3(1.00, 0.86, 0.22);
  vec3 cOrange = vec3(1.00, 0.36, 0.08);
  vec3 cRed    = vec3(0.76, 0.08, 0.14);
  vec3 cInk    = vec3(0.11, 0.07, 0.13);

  vec2 wp = px * 0.030 + vec2(-t * 2.2, t * 3.8);
  float nMacro = warpedFbm(wp, t * 1.6);

  vec3 col = vec3(0.0);
  float alpha = 0.0;

  // === 0: SHARP 4-BAND ANIME CEL (Genshin / Wind Waker) ===
  if (u_texMode == 0) {
    float f = min(field, 1.15) * (0.58 + 0.80 * nMacro) - (1.0 - ageFactor) * 0.18;
    float edge = smoothstep(0.26, 0.285, f);
    if (edge < 0.01) discard;
    if (f > 0.78) col = cWhite;
    else if (f > 0.56) col = cYellow;
    else if (f > 0.37) col = cOrange;
    else col = cRed;
    // Clean crisp dark-crimson anime rim stroke
    float stroke = smoothstep(0.26, 0.28, f) * (1.0 - smoothstep(0.31, 0.33, f));
    col = mix(col, vec3(0.48, 0.04, 0.10), stroke * 0.85);
    alpha = edge * 0.98;
  }

  // === 1: BOILING SOLAR VORONOI CELLS (LoL / Hades Plasma) ===
  else if (u_texMode == 1) {
    vec2 vor1 = voronoi(px * 0.055 + vec2(-t * 2.6, t * 4.2), t * 1.4);
    vec2 vor2 = voronoi(px * 0.095 + vec2(-t * 3.4, t * 5.6) + 3.1, t * 1.9);
    float cells = smoothstep(0.08, 0.52, vor1.x) * 0.65 + smoothstep(0.06, 0.45, vor2.x) * 0.45;
    float cellWall = 1.0 - smoothstep(0.02, 0.20, vor1.y);
    float f = min(field, 1.15) * (0.52 + 0.88 * cells) - (1.0 - ageFactor) * 0.16;
    float body = smoothstep(0.26, 0.32, f);
    if (body < 0.01) discard;
    // Hot glowing walls around darker boiling orange-ruby plasma bubbles!
    col = mix(cRed, cOrange, smoothstep(0.28, 0.62, f));
    col = mix(col, cYellow, clamp(cellWall * 0.82 + smoothstep(0.65, 0.92, f), 0.0, 1.0));
    col = mix(col, cWhite, smoothstep(0.75, 0.98, f) * (0.45 + 0.55 * cellWall));
    alpha = body * 0.97;
  }

  // === 2: SUMI-E INK DRY-BRUSH WASH (Okami / Street Fighter 6) ===
  else if (u_texMode == 2) {
    // Stretched dry-brush bristles along flow vector
    float bristle = fbm(vec2(px.x * 0.022 - t * 2.4, px.y * 0.14 + fbm(wp) * 3.2));
    float f = min(field, 1.15) * (0.48 + 0.92 * nMacro) - (1.0 - ageFactor) * 0.18;
    float inkMask = smoothstep(0.20, 0.28, f + (bristle - 0.5) * 0.24);
    if (inkMask < 0.01) discard;
    float fireCore = smoothstep(0.36, 0.46, f + (bristle - 0.5) * 0.20);
    float goldCore = smoothstep(0.62, 0.72, f + (bristle - 0.5) * 0.18);
    // Crisp black-indigo sumi-e ink border + dry-brush vermilion/gold inside!
    col = cInk;
    col = mix(col, vec3(0.88, 0.16, 0.10), fireCore);
    col = mix(col, vec3(1.00, 0.78, 0.24), goldCore);
    col = mix(col, vec3(0.99, 0.96, 0.86), smoothstep(0.82, 0.92, f));
    // Dry-brush paper streak gaps inside ink edge
    float dryGap = smoothstep(0.32, 0.72, bristle);
    alpha = inkMask * mix(0.68, 0.98, max(fireCore, dryGap));
  }

  // === 3: PAINTERLY IMPASTO OIL BRUSH DABS (Arcane / Oil Canvas) ===
  else if (u_texMode == 3) {
    // Rotate coordinate into angled brush-stroke cells (~28 deg)
    mat2 rot = mat2(0.88, -0.47, 0.47, 0.88);
    vec2 bp = rot * px;
    vec2 cell = floor(bp / vec2(15.0, 7.0));
    vec2 cf = fract(bp / vec2(15.0, 7.0)) - 0.5;
    float dabRand = hash21(cell + floor(t * 6.0) * 0.13);
    // Sample density quantized at each brush dab center for chunky painterly strokes!
    vec2 dabWorld = (mat2(0.88, 0.47, -0.47, 0.88)) * ((cell + 0.5) * vec2(15.0, 7.0));
    float dField, dAge, dGy;
    evalFireField(dabWorld, t, dField, dAge, dGy);
    float dN = warpedFbm(dabWorld * 0.028 + vec2(-t * 1.8, t * 3.0), t * 1.2);
    float f = min(dField, 1.15) * (0.55 + 0.82 * dN);
    // Rounded oil brush dab shape + fine canvas linen weave
    float dabShape = smoothstep(0.54, 0.22, length(cf * vec2(1.0, 1.25)) + (vnoise(bp * 0.35) - 0.5) * 0.22);
    float mask = smoothstep(0.26, 0.36, f) * mix(0.65, 1.0, dabShape);
    if (mask < 0.02) discard;
    float canvasWeave = (sin(px.x * 1.4) * sin(px.y * 1.4)) * 0.06;
    float tint = f + (dabRand - 0.5) * 0.20;
    col = mix(vec3(0.62, 0.09, 0.16), vec3(0.96, 0.34, 0.10), smoothstep(0.28, 0.52, tint));
    col = mix(col, vec3(1.00, 0.78, 0.28), smoothstep(0.50, 0.76, tint));
    col = mix(col, vec3(1.00, 0.96, 0.82), smoothstep(0.76, 0.94, tint));
    // Thick paint ridge highlight on top edge of each dab
    col += vec3(0.16, 0.10, 0.04) * smoothstep(0.1, -0.35, cf.y) * dabShape + canvasWeave;
    alpha = clamp(mask * 0.96, 0.0, 1.0);
  }

  // === 4: COMIC BOOK HALFTONE BEN-DAY DOTS (Spider-Verse / Hi-Fi Rush) ===
  else if (u_texMode == 4) {
    float f = min(field, 1.15) * (0.58 + 0.78 * nMacro) - (1.0 - ageFactor) * 0.15;
    if (f < 0.18) discard;
    // 32-degree rotated halftone print screen (7px dot pitch)
    mat2 rot = mat2(0.848, -0.530, 0.530, 0.848);
    vec2 hp = rot * px / 7.0;
    float dotDist = length(fract(hp) - 0.5);
    float outerDots = step(dotDist, clamp((f - 0.16) * 1.35, 0.0, 0.48));
    float midSolid = step(0.46, f);
    float innerDots = step(dotDist, clamp((f - 0.44) * 1.45, 0.0, 0.46));
    float coreSolid = step(0.76, f);
    if (outerDots < 0.5 && midSolid < 0.5) discard;
    col = cRed;
    if (midSolid > 0.5) col = cOrange;
    if (innerDots > 0.5 && midSolid > 0.5) col = cYellow;
    if (coreSolid > 0.5) col = cWhite;
    // Graphic comic ink outline around mid-body
    float inkEdge = step(0.42, f) * (1.0 - step(0.46, f));
    col = mix(col, vec3(0.18, 0.04, 0.08), inkEdge * 0.85);
    alpha = 0.98;
  }

  // === 5: WATERCOLOR PIGMENT POOL + WET EDGE RING (Gris / Watercolor) ===
  else if (u_texMode == 5) {
    float paper = fbm(px * 0.22);
    float f = min(field, 1.15) * (0.54 + 0.84 * nMacro) - (1.0 - ageFactor) * 0.16;
    float wash = smoothstep(0.22, 0.34, f + (paper - 0.5) * 0.12);
    if (wash < 0.01) discard;
    // Classic watercolor "pigment pooling" dark saturated rim right at the wet boundary!
    float wetEdge = smoothstep(0.22, 0.32, f) * (1.0 - smoothstep(0.34, 0.50, f));
    vec3 rosePigment = vec3(0.86, 0.18, 0.28);
    vec3 peachWash   = vec3(1.00, 0.58, 0.28);
    vec3 lemonWash   = vec3(1.00, 0.92, 0.58);
    col = mix(peachWash, lemonWash, smoothstep(0.40, 0.78, f));
    col = mix(col, vec3(1.00, 0.98, 0.92), smoothstep(0.78, 0.96, f));
    // Darken wet boundary with concentrated crimson-rose pigment + subtle paper granulation
    col = mix(col, rosePigment * 0.86, wetEdge * 0.82);
    col *= (0.90 + 0.20 * paper);
    // Translucent airy watercolor opacity!
    alpha = wash * mix(0.56, 0.88, max(wetEdge, smoothstep(0.55, 0.90, f)));
  }

  // === 6: VOLCANIC OBSIDIAN CRUST + MOLTEN MAGMA VEINS (Diablo) ===
  else if (u_texMode == 6) {
    vec2 vor = voronoi(px * 0.052 + vec2(-t * 1.4, t * 2.2), t * 0.65);
    float crack = 1.0 - smoothstep(0.015, 0.14, vor.y);
    float fineCrack = 1.0 - smoothstep(0.01, 0.10, voronoi(px * 0.11 + vec2(-t * 1.8, t * 2.8), t * 0.8).y);
    float f = min(field, 1.15) * (0.58 + 0.76 * nMacro) - (1.0 - ageFactor) * 0.16;
    float body = smoothstep(0.26, 0.32, f);
    if (body < 0.01) discard;
    // Cooled dark charcoal-crimson volcanic crust plates floating over blazing molten gold cracks!
    vec3 crust = mix(vec3(0.18, 0.07, 0.08), vec3(0.36, 0.10, 0.08), vnoise(px * 0.12));
    float molten = clamp(crack * 1.15 + fineCrack * 0.55 + smoothstep(0.76, 1.02, f) * 0.85, 0.0, 1.0);
    col = mix(crust, cOrange, smoothstep(0.12, 0.45, molten));
    col = mix(col, cYellow, smoothstep(0.42, 0.78, molten));
    col = mix(col, cWhite, smoothstep(0.78, 0.98, molten));
    alpha = body * 0.98;
  }

  // === 7: WIND-COMBED SILK FLAME FILAMENTS (Ori / Silk Wisp) ===
  else if (u_texMode == 7) {
    // Strong anisotropic domain-stretched silky ribbons flowing backward & upward
    float curl = fbm(px * 0.025 + vec2(-t * 2.2, t * 2.6)) * 2.8;
    float strand1 = sin(px.y * 0.28 + px.x * 0.06 + curl * 4.5 - t * 9.0) * 0.5 + 0.5;
    float strand2 = sin(px.y * 0.52 - px.x * 0.09 + curl * 6.0 - t * 12.0) * 0.5 + 0.5;
    float silk = pow(strand1, 2.2) * 0.70 + pow(strand2, 2.6) * 0.50;
    float f = min(field, 1.15) * (0.45 + 0.95 * silk + 0.25 * nMacro);
    float body = smoothstep(0.24, 0.42, f);
    if (body < 0.01) discard;
    col = mix(vec3(0.86, 0.16, 0.34), vec3(1.00, 0.48, 0.14), smoothstep(0.25, 0.55, f));
    col = mix(col, vec3(1.00, 0.86, 0.36), smoothstep(0.52, 0.82, f));
    col = mix(col, cWhite, smoothstep(0.78, 1.05, f) * silk);
    alpha = body * (0.65 + 0.35 * silk);
  }

  // === 8: RETRO PIXEL ART + 4x4 BAYER DITHER (Sea of Stars / Aseprite) ===
  else if (u_texMode == 8) {
    float f = min(field, 1.15) * (0.58 + 0.76 * nMacro) - (1.0 - ageFactor) * 0.18;
    float b = bayer4(floor(pxRaw / 4.0));
    float lvl = f * 4.4 + (b - 0.5) * 0.72;
    if (lvl < 1.15) discard;
    if (lvl > 3.35) col = cWhite;
    else if (lvl > 2.55) col = cYellow;
    else if (lvl > 1.80) col = cOrange;
    else col = cRed;
    alpha = 1.0;
  }

  // === 9: 3D TOP-LIT VOLUMETRIC BILLOWING CLOUD-FIRE (Unreal Volumetric) ===
  else {
    // Compute pseudo-3D surface normal from billowing cloud heightfield!
    float e = 3.5;
    float h0 = warpedFbm(wp * 1.15, t * 1.3);
    float hx = warpedFbm((px + vec2(e, 0.0)) * 0.034 + vec2(-t * 2.2, t * 3.8), t * 1.3);
    float hy = warpedFbm((px + vec2(0.0, e)) * 0.034 + vec2(-t * 2.2, t * 3.8), t * 1.3);
    vec3 N = normalize(vec3((h0 - hx) * 4.5, (h0 - hy) * 4.5, 0.55));
    vec3 Lsun = normalize(vec3(-0.45, -0.75, 0.55)); // Warm top-left directional key light
    float topLit = clamp(dot(N, Lsun) * 0.5 + 0.5, 0.0, 1.0);

    float f = min(field, 1.15) * (0.54 + 0.84 * h0) - (1.0 - ageFactor) * 0.16;
    float body = smoothstep(0.24, 0.36, f);
    if (body < 0.01) discard;
    // Sculpted smoky billowing shell lit from above + hot subsurface glow shining from the core!
    vec3 smokeDark  = vec3(0.32, 0.13, 0.15);
    vec3 smokeLit   = vec3(0.86, 0.42, 0.24);
    vec3 cloudCol   = mix(smokeDark, smokeLit, smoothstep(0.25, 0.82, topLit));
    float subSurf   = smoothstep(0.42, 0.88, f) * (0.45 + 0.55 * (1.0 - topLit));
    col = mix(cloudCol, cOrange, smoothstep(0.36, 0.64, f));
    col = mix(col, cYellow, clamp(subSurf * 0.92 + smoothstep(0.66, 0.90, f), 0.0, 1.0));
    col = mix(col, cWhite, smoothstep(0.86, 1.06, f));
    alpha = body * 0.96;
  }

  alpha = clamp(alpha * u_alpha, 0.0, 1.0);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error('GLSL compile error: ' + gl.getShaderInfoLog(s));
  }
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

export function createFireTexInstance(texModeId) {
  const HERO = { x: 178, y: 244 };
  const DEFAULT_TARGET = { x: 486, y: 238 };
  const CHARGE_DUR = 0.14;
  const FLY_DUR = 0.38;
  const BOOM_DUR = 1.02;

  let age = 0;
  let sx = HERO.x + 26, sy = HERO.y - 16;
  let tx = DEFAULT_TARGET.x, ty = DEFAULT_TARGET.y - 6;
  let groundY = DEFAULT_TARGET.y + 18;
  let parcels = [];
  let sparks = [];
  let parcelAcc = 0;
  let hitDone = false;
  let boomAge = 0;
  let onBeatCb = null;

  function cast(customTarget = null, onBeat = null) {
    age = 0;
    tx = customTarget ? customTarget.x : DEFAULT_TARGET.x;
    ty = customTarget ? customTarget.y - 6 : DEFAULT_TARGET.y - 6;
    groundY = (customTarget ? customTarget.y : DEFAULT_TARGET.y) + 18;
    parcels = [];
    sparks = [];
    parcelAcc = 0;
    hitDone = false;
    boomAge = 0;
    onBeatCb = onBeat;
  }

  function update(dt) {
    age += dt;
    const flyAge = age - CHARGE_DUR;

    for (let i = parcels.length - 1; i >= 0; i--) {
      const p = parcels[i];
      p.age += dt;
      if (p.age >= p.life) { parcels.splice(i, 1); continue; }
      p.vx *= Math.exp(-3.0 * dt);
      p.vy = p.vy * Math.exp(-2.0 * dt) - 64 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.age += dt;
      if (s.age >= s.life) { sparks.splice(i, 1); continue; }
      s.vx *= Math.exp(-1.8 * dt);
      s.vy = s.vy * Math.exp(-1.5 * dt) + s.grav * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
    }

    if (flyAge >= 0 && !hitDone) {
      const fu = clamp(flyAge / FLY_DUR, 0, 1);
      const x = lerp(sx, tx, fu);
      const y = lerp(sy, ty, fu) - Math.sin(fu * Math.PI) * 34;

      parcelAcc += dt * 44;
      while (parcelAcc >= 1) {
        parcelAcc -= 1;
        parcels.unshift({
          x, y,
          vx: -26, vy: -12,
          age: 0, life: 0.62, rad: 34,
        });
        if (parcels.length > 15) parcels.pop();
      }
      if (fu >= 1) {
        hitDone = true;
        boomAge = 0;
        if (onBeatCb) onBeatCb({ shake: 9, flash: true });
        for (let k = 0; k < 26; k++) {
          const a = (k / 26) * TAU + (k % 3) * 0.2;
          const spd = 70 + (k % 7) * 28;
          sparks.push({
            x: tx, y: ty,
            vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.48 - 70 - (k % 5) * 22,
            grav: k > 15 ? -58 : 190,
            age: 0, life: 0.45 + (k % 5) * 0.14,
            sz: 2.4 + (k % 3) * 1.1,
          });
        }
      }
    } else if (hitDone) {
      boomAge += dt;
    }
  }

  function draw(ctx) {
    const g = getSharedGL(ctx.canvas.width, ctx.canvas.height);
    if (!g) return;
    const { gl, prog, buf, w, h, cv } = g;

    const flyAge = age - CHARGE_DUR;
    const trail = [];
    if (flyAge < 0) {
      const cf = clamp(age / CHARGE_DUR, 0, 1);
      trail.push({ x: sx, y: sy, ageNorm: 0, rad: lerp(14, 34, cf) });
    } else {
      if (!hitDone) {
        const fu = clamp(flyAge / FLY_DUR, 0, 1);
        const cx = lerp(sx, tx, fu);
        const cy = lerp(sy, ty, fu) - Math.sin(fu * Math.PI) * 34;
        trail.push({ x: cx, y: cy, ageNorm: 0, rad: 36 });
      }
      for (let i = 0; i < parcels.length && trail.length < 16; i++) {
        const p = parcels[i];
        trail.push({ x: p.x, y: p.y, ageNorm: clamp(p.age / p.life, 0.04, 1), rad: p.rad });
      }
    }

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
    gl.uniform1i(gl.getUniformLocation(prog, 'u_texMode'), texModeId);

    const flat = new Float32Array(16 * 4);
    for (let i = 0; i < trail.length; i++) {
      flat[i * 4] = trail[i].x;
      flat[i * 4 + 1] = trail[i].y;
      flat[i * 4 + 2] = trail[i].ageNorm;
      flat[i * 4 + 3] = trail[i].rad;
    }
    gl.uniform4fv(gl.getUniformLocation(prog, 'u_trail'), flat);
    gl.uniform1i(gl.getUniformLocation(prog, 'u_count'), trail.length);
    gl.uniform2f(gl.getUniformLocation(prog, 'u_boomPt'), tx, groundY);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_boomProg'), boomProg);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_alpha'), 1.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    ctx.drawImage(cv, 0, 0, w, h);

    // Subtle style-matched round embers (strictly soft orbs/dots, zero spikes!)
    if (sparks.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = texModeId === 2 || texModeId === 8 ? 'source-over' : 'lighter';
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        const u = clamp(s.age / s.life, 0, 1);
        const fade = 1 - u;
        if (texModeId === 8) {
          ctx.fillStyle = u < 0.45 ? '#ffe038' : '#ff4c12';
          ctx.globalAlpha = fade;
          const ps = 4;
          ctx.fillRect(Math.floor(s.x / ps) * ps, Math.floor(s.y / ps) * ps, ps, ps);
        } else if (texModeId === 2) {
          ctx.fillStyle = i % 2 === 0 ? '#1b1121' : '#e83818';
          ctx.globalAlpha = fade * 0.85;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.sz * (1 - u * 0.4), 0, TAU); ctx.fill();
        } else {
          const gr = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.sz * 2.4);
          gr.addColorStop(0, '#fffbe6');
          gr.addColorStop(0.45, '#ff9824');
          gr.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gr;
          ctx.globalAlpha = fade * 0.85;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.sz * 2.4, 0, TAU); ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  return { cast, update, draw, getTotalDur: () => CHARGE_DUR + FLY_DUR + BOOM_DUR };
}
