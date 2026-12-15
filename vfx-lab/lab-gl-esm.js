/**
 * Parameterized 100% Real-Time WebGL GLSL VFX Lab Shader Engine
 *
 * Every visual dimension (render style: Cel / Translucent Silk / Riot Erosion,
 * FPS stepping, world-space noise scale, domain warp, flow speed, alpha erosion,
 * rim strength, glow gain, ground radiance, scale, and 4-stop RGB color ramp)
 * is controlled live via GPU uniforms with zero shader recompilation.
 */

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const COMMON_GLSL = `
precision highp float;
varying vec2 v_uv;

uniform vec2  u_res;
uniform float u_time;
uniform float u_fade;
uniform float u_renderMode; // 0=Cel, 1=Silk, 2=Riot Erosion
uniform float u_fps;        // 0=smooth 60fps, >0=stepped FPS
uniform float u_noiseScale; // 0.5..2.5
uniform float u_warp;       // 0.0..2.5
uniform float u_flow;       // 0.3..2.5
uniform float u_erosion;    // 0.0..1.0
uniform float u_rim;        // 0.0..1.5
uniform float u_glow;       // 0.3..1.5
uniform float u_ground;     // 0.0..1.2
uniform float u_scale;      // 0.5..1.6
uniform vec3  u_cCore;
uniform vec3  u_cMid1;
uniform vec3  u_cMid2;
uniform vec3  u_cRim;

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
    mix(hash12(i + vec2(0.0, 0.0)), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = m * p * 2.04;
    a *= 0.5;
  }
  return v;
}

float fbm3(vec2 p) {
  float v = 0.0, a = 0.52;
  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * vnoise(p);
    p = m * p * 2.05;
    a *= 0.48;
  }
  return v;
}

float celStep(float edge, float val, float aa) {
  return smoothstep(edge - aa, edge + aa, val);
}

float steppedTime(float t) {
  return (u_fps > 1.0) ? (floor(t * u_fps) / u_fps) : t;
}

// Unified 3-Style Shade Mapper: maps (field, heat, core, noise, lifeErode) -> premultiplied RGBA!
vec4 shadeEnergy(float field, float heat, float core, float nVal, float lifeErode) {
  float erodeCut = mix(0.14, 0.72, clamp(lifeErode * (0.45 + 0.85 * u_erosion), 0.0, 1.0));

  if (u_renderMode < 0.5) {
    // --- CEL-SHADED (MapleStory 2D Sakuga) ---
    float v = field * (0.72 + 0.52 * nVal) + core * 0.55 - erodeCut * 0.72;
    float inkM  = celStep(0.20, v, 0.026);
    float rimM  = celStep(0.20 + 0.11 * u_rim, v, 0.028);
    float mid2M = celStep(0.46, v, 0.028);
    float mid1M = celStep(0.70, v, 0.030);
    float coreM = celStep(0.58, core + heat * 0.34, 0.032);
    float halo  = smoothstep(0.05, 0.28, v) * (1.0 - inkM) * 0.42 * u_glow;

    vec3 cInk = u_cRim * 0.62;
    vec3 col = mix(cInk, u_cMid2, rimM);
    col = mix(col, u_cMid1, mid2M);
    col = mix(col, mix(u_cMid1, u_cCore, 0.65), mid1M);
    col = mix(col, u_cCore, coreM);
    col = col * inkM * (0.85 + 0.25 * u_glow) + u_cMid1 * halo;
    float a = clamp((inkM * 0.96 + halo * 0.52) * u_fade, 0.0, 1.0);
    return vec4(col * a, a);
  }

  if (u_renderMode < 1.5) {
    // --- TRANSLUCENT SILK (Genshin Impact Ethereal Anime) ---
    float fC = clamp(field * 0.68 - erodeCut * 0.48, 0.0, 1.15);
    float silkRim = smoothstep(0.08, 0.42, fC) * (1.0 - smoothstep(0.45, 0.95, fC) * 0.58);
    float wisp = smoothstep(0.12, 0.66, fC * (0.55 + 0.85 * nVal));
    float aura = smoothstep(0.02, 0.42, fC) * 0.46;
    vec3 col = u_cRim * (aura * 0.72 + wisp * 0.38)
             + mix(u_cMid2, u_cMid1, nVal) * (silkRim * (0.85 + 0.45 * u_rim) + wisp * 0.62)
             + u_cCore * (core * 1.15 + silkRim * wisp * 0.28);
    col *= (0.75 + 0.42 * u_glow);
    float a = clamp((aura * 0.34 + silkRim * 0.62 + wisp * 0.54 + core * 0.86) * u_fade, 0.0, 0.86);
    return vec4(col * a, a);
  }

  // --- RIOT HIGH-CONTRAST ALPHA EROSION (League of Legends MOBA) ---
  float raw = field * (0.58 + 0.85 * nVal) + core * 0.72;
  float mask = smoothstep(erodeCut, erodeCut + 0.16, raw);
  float rim  = smoothstep(erodeCut - 0.11 * max(0.3, u_rim), erodeCut + 0.04, raw) * (1.0 - mask);
  float h = clamp(heat * 0.95 + core * 0.62 + (nVal - 0.5) * 0.36, 0.0, 1.28);
  vec3 col = mix(u_cRim, u_cMid2, smoothstep(0.14, 0.46, h));
  col = mix(col, u_cMid1, smoothstep(0.46, 0.84, h));
  col = mix(col, u_cCore, smoothstep(0.86, 1.16, h));
  col = (col * mask * 1.08 + u_cRim * rim * (0.85 + 0.45 * u_rim)) * (0.78 + 0.38 * u_glow);
  float a = clamp((mask * 0.95 + rim * 0.74) * u_fade, 0.0, 0.98);
  return vec4(col * a, a);
}
`;

// =========================================================================
// 1A) WORLD-SPACE FLUID COMBUSTION PROJECTILE SHADER
// =========================================================================
const FIRE_PROJ_FRAG = COMMON_GLSL + `
uniform int u_count;
uniform vec4 u_trail[16]; // xy = world pos, z = ageNorm (0..1), w = rad

void main() {
  vec2 px = v_uv * u_res;
  if (u_count <= 0) { gl_FragColor = vec4(0.0); return; }
  float t = steppedTime(u_time) * u_flow;
  float ns = 0.028 * u_noiseScale;

  float wn1 = fbm(px * ns + vec2(-t * 1.2, t * 5.6));
  float wn2 = fbm(px * ns * 2.0 + vec2(wn1 * 2.5 - t * 2.4, t * 8.4 + wn1 * 1.8));
  vec2 curlDisp = vec2((wn1 - 0.5) * 28.0, (wn2 - 0.58) * 32.0) * u_warp;

  float density = 0.0;
  float heat = 0.0;
  float coreF = 0.0;

  for (int i = 0; i < 16; i++) {
    if (i >= u_count) break;
    vec2 p = u_trail[i].xy;
    float ageN = u_trail[i].z;
    float rad  = u_trail[i].w * u_scale;
    if (ageN >= 1.0 || rad <= 0.5) continue;

    vec2 samplePos = px + curlDisp * (0.16 + 0.95 * ageN);
    vec2 d = samplePos - p;
    d.y *= mix(1.0, 0.78, ageN);
    float rEff = rad * mix(0.95, 1.38, ageN);
    float blob = exp(-dot(d, d) / max(4.0, rEff * rEff * 0.65));
    float lifeFade = 1.0 - smoothstep(0.15, 1.0, ageN);
    float lick = mix(1.0, 0.35 + 1.25 * wn2, smoothstep(0.05, 0.55, ageN));
    density += blob * lifeFade * lick;
    heat = max(heat, blob * (1.0 - ageN * 0.80) * (0.75 + 0.50 * wn2));
    if (i == 0) {
      float rc = length(px - p) / max(2.0, rad * 0.72);
      coreF = exp(-rc * rc * 3.6);
    }
  }

  if (density < 0.025 && coreF < 0.025) { gl_FragColor = vec4(0.0); return; }
  gl_FragColor = shadeEnergy(clamp(density * 0.72, 0.0, 1.8), heat, coreF, wn2, 0.08);
}
`;

// =========================================================================
// 1B) FIRE IMPACT / ERUPTION SHADER (World-Space Turbulent Plume + Ground Glow)
// =========================================================================
const FIRE_IMPACT_FRAG = COMMON_GLSL + `
uniform vec2 u_center;
uniform float u_life; // 0..1

void main() {
  vec2 px = v_uv * u_res;
  vec2 rel = (px - u_center) / max(0.3, u_scale);
  if (abs(rel.x) > 230.0 || rel.y > 115.0 || rel.y < -270.0) { gl_FragColor = vec4(0.0); return; }

  float t = steppedTime(u_time) * u_flow;
  float ns = 0.024 * u_noiseScale;
  float wn1 = fbm(px * ns + vec2(0.0, t * 5.6));
  float wn2 = fbm(px * ns * 2.1 + vec2(wn1 * 2.4, t * 8.2));

  float burstGrow = smoothstep(0.0, 0.16, u_life);
  float curH = mix(0.28, 1.06, burstGrow);
  vec2 wRel = rel + vec2((wn1 - 0.5) * 48.0 * u_warp, (wn2 - 0.58) * 38.0 * u_warp);
  float hNorm = clamp(-wRel.y / 210.0, -0.15, 1.18);
  float vMask = smoothstep(-0.12, 0.07, hNorm) * (1.0 - smoothstep(curH * 0.68, curH * 1.08, hNorm));

  float wProf = mix(76.0, 48.0, smoothstep(0.0, 0.45, hNorm)) + smoothstep(0.42, 0.92, hNorm) * 42.0;
  wProf *= (0.72 + 0.36 * burstGrow) * (0.78 + 0.48 * wn2);
  float dX = abs(wRel.x) / max(8.0, wProf);
  float plume = exp(-dX * dX * 1.65) * vMask * (0.65 + 0.80 * wn2);
  float core = exp(-dX * dX * 5.5) * vMask * (0.50 + 0.62 * wn1) * (1.0 - smoothstep(0.20, 0.72, u_life));

  // Optional soft ground shockwave & grass radiance (controlled live by u_ground!)
  vec2 gRel = vec2(rel.x, rel.y / 0.48);
  float gDist = length(gRel);
  float gAng = atan(gRel.y, gRel.x);
  float swR = mix(24.0, 148.0, pow(clamp(u_life * 1.2, 0.0, 1.0), 0.45));
  float swN = fbm(vec2(gAng * 4.5 + t * 2.4, gDist * 0.036 * u_noiseScale));
  float dSw = abs(gDist - (swR + (swN - 0.5) * 24.0 * u_warp));
  float shockRing = exp(-(dSw * dSw) / 145.0) * (1.0 - smoothstep(0.20, 0.85, u_life)) * (0.45 + 0.85 * swN) * u_ground;
  float grassMist = exp(-(gDist * gDist) / 9600.0) * (0.45 + 0.65 * swN) * (1.0 - smoothstep(0.45, 1.0, u_life)) * u_ground;

  vec4 mainSh = shadeEnergy(plume, plume * 0.92 + core * 0.55 - hNorm * 0.30, core, wn2, smoothstep(0.28, 1.0, u_life));
  vec3 gCol = (mix(u_cRim, u_cMid2, swN) * grassMist * 0.55 + mix(u_cMid2, u_cMid1, swN) * shockRing * 0.95) * (0.75 + 0.35 * u_glow);
  float gA = clamp((grassMist * 0.36 + shockRing * 0.68) * u_fade, 0.0, 0.85);
  vec3 col = mainSh.rgb + gCol * gA;
  float a = clamp(mainSh.a + gA * (1.0 - mainSh.a * 0.5), 0.0, 0.98);
  gl_FragColor = vec4(col, a);
}
`;

// =========================================================================
// 2) FROST STORM SHADER (Diagonal Blizzard / Silk Vortex / Glacial Tornado)
// =========================================================================
const FROST_FRAG = COMMON_GLSL + `
uniform vec2 u_center;
uniform float u_radius;
uniform float u_life;

void main() {
  vec2 px = v_uv * u_res;
  vec2 rel = (px - u_center) / max(0.3, u_scale);
  vec2 gRel = vec2(rel.x, rel.y / 0.48);
  float r = length(gRel);
  if (r > u_radius * 2.1 && rel.y > 70.0) { gl_FragColor = vec4(0.0); return; }

  float t = steppedTime(u_time) * u_flow;
  float open = smoothstep(0.0, 0.16, u_life);
  float erodeL = smoothstep(0.58, 1.0, u_life);
  float ang = atan(gRel.y, gRel.x);
  float field = 0.0;
  float wn = 0.5;

  if (u_renderMode < 0.5) {
    // Diagonal sweeping blizzard waves
    vec2 wRel = mat2(0.92, -0.38, 0.38, 0.92) * (rel - vec2(0.0, -34.0));
    float env = exp(-pow(wRel.x / (u_radius * 1.35), 2.0) - pow(wRel.y / (u_radius * 0.78), 2.0));
    float n1 = fbm3(vec2(wRel.x * 0.020 * u_noiseScale - t * 9.0, wRel.y * 0.032 * u_noiseScale));
    wn = fbm3(vec2(wRel.x * 0.042 * u_noiseScale - t * 13.5, wRel.y * 0.052 * u_noiseScale + n1 * 1.8 * u_warp));
    float c1 = exp(-pow(sin(wRel.y * 0.055 + n1 * 2.8 * u_warp - t * 7.0), 2.0) * 5.0);
    float c2 = exp(-pow(sin(wRel.y * 0.085 - wn * 2.4 * u_warp + t * 8.5), 2.0) * 5.8);
    field = (c1 * 0.88 + c2 * 0.68) * env * (0.72 + 0.55 * wn) * open;
  } else {
    // Swirling 3D vertical frost ribbons / glacial tornado
    float openR = u_radius * open;
    float hNorm = clamp(-rel.y / 152.0, -0.14, 1.18);
    float hMask = smoothstep(-0.12, 0.12, hNorm) * (1.0 - smoothstep(0.60, 1.12, hNorm));
    float cylR = abs(rel.x) / max(1.0, openR * (0.98 + 0.24 * hNorm));
    float cylMask = (1.0 - smoothstep(0.60, 1.14, cylR)) * hMask;
    vec2 sUv = vec2(rel.x * 0.018 * u_noiseScale - t * 4.8 + hNorm * 2.2, hNorm * 3.2 * u_noiseScale - t * 2.2);
    float s1 = fbm(sUv);
    wn = fbm(sUv * 2.1 + vec2(-t * 3.2, s1 * 2.4 * u_warp));
    float r1 = exp(-pow(abs(sin(hNorm * 5.6 - rel.x * 0.026 + t * 5.2 + s1 * 2.5 * u_warp)), 1.35) * 3.6);
    float r2 = exp(-pow(abs(sin(hNorm * 4.2 + rel.x * 0.022 - t * 4.2 + wn * 2.3 * u_warp)), 1.35) * 3.4);
    field = (r1 * 0.92 + r2 * 0.76) * cylMask * (0.58 + 0.80 * wn);
  }

  vec4 mainSh = shadeEnergy(field, field * 0.92, smoothstep(0.65, 1.15, field), wn, erodeL);

  // Softly blended frost breeze & grass reflection (ZERO dark vinyl oval!)
  float openR = u_radius * open;
  float swA = ang - t * 1.8 + (1.0 - clamp(r / max(1.0, openR), 0.0, 1.0)) * 2.4;
  float gN = fbm(vec2(cos(swA) * r * 0.024 * u_noiseScale, sin(swA) * r * 0.024 * u_noiseScale));
  float mist = exp(-(r * r) / max(100.0, openR * openR * 0.85)) * (0.40 + 0.70 * gN) * (1.0 - erodeL) * u_ground;
  float dRing = abs(r - (openR * 0.94 + (gN - 0.5) * 18.0 * u_warp));
  float breeze = exp(-(dRing * dRing) / 145.0) * (0.48 + 0.78 * gN) * (1.0 - erodeL) * u_ground;
  vec3 gCol = (mix(u_cRim, u_cMid2, gN) * mist * 0.55 + mix(u_cMid2, u_cMid1, gN) * breeze * 0.88) * (0.75 + 0.35 * u_glow);
  float gA = clamp((mist * 0.34 + breeze * 0.62) * u_fade, 0.0, 0.82);

  gl_FragColor = vec4(mainSh.rgb + gCol * gA, clamp(mainSh.a + gA * (1.0 - mainSh.a * 0.5), 0.0, 0.96));
}
`;

// =========================================================================
// 3) CHAIN LIGHTNING + ASYMMETRIC SHOCK SHADER
// =========================================================================
const LIGHTNING_FRAG = COMMON_GLSL + `
uniform int u_segCount;
uniform vec4 u_segs[8];
uniform vec2 u_smeta[8];
uniform int u_hitCount;
uniform vec4 u_hits[6];

void main() {
  vec2 px = v_uv * u_res;
  vec3 totalCol = vec3(0.0);
  float totalA = 0.0;
  float t = steppedTime(u_time) * u_flow;
  float qTime = floor(t * 16.0) * 0.41 + t * 1.8;

  for (int i = 0; i < 8; i++) {
    if (i >= u_segCount) break;
    vec2 p0 = u_segs[i].xy;
    vec2 p1 = u_segs[i].zw;
    float w = u_smeta[i].x * u_scale;
    float sd = u_smeta[i].y;
    vec2 d = p1 - p0;
    float dist = max(1.0, length(d));
    vec2 dir = d / dist;
    vec2 nrm = vec2(-dir.y, dir.x);
    vec2 rel = px - p0;
    float f = dot(rel, dir) / dist;
    if (f < -0.14 || f > 1.14) continue;
    float perp = dot(rel, nrm);
    float endMask = smoothstep(-0.04, 0.06, f) * (1.0 - smoothstep(0.94, 1.04, f));
    float ampMask = sin(clamp(f, 0.0, 1.0) * 3.14159);

    float nMain = fbm3(vec2(f * 5.2 * u_noiseScale + sd, qTime + sd * 0.7)) - 0.5;
    float nFine = fbm3(vec2(f * 13.5 * u_noiseScale - sd * 1.2, qTime * 1.7)) - 0.5;
    float disp1 = (nMain * 34.0 + nFine * 11.0) * ampMask * (w / 4.0) * u_warp;
    float disp2 = (fbm3(vec2(f * 7.8 * u_noiseScale + sd + 4.3, qTime * 1.3)) - 0.5) * 42.0 * ampMask * (w / 4.0) * u_warp;

    float d1 = abs(perp - disp1) / max(1.1, w);
    float d2 = abs(perp - disp2) / max(1.0, w * 0.55);
    float field = max(exp(-d1 * d1 * 2.4), exp(-d2 * d2 * 3.8) * 0.78) * endMask;
    float core = exp(-d1 * d1 * (u_renderMode > 1.5 ? 7.0 : 4.2)) * endMask;
    vec4 sh = shadeEnergy(field * 1.15, field + core * 0.6, core, 0.65, 0.04);
    totalCol += sh.rgb;
    totalA = clamp(totalA + sh.a * 0.85, 0.0, 1.0);
  }

  for (int i = 0; i < 6; i++) {
    if (i >= u_hitCount) break;
    vec2 hp = u_hits[i].xy;
    float lf = u_hits[i].z;
    float sd = u_hits[i].w;
    if (lf <= 0.0 || lf >= 1.0) continue;
    vec2 rel = (px - hp) / max(0.3, u_scale);
    float r = length(rel);
    if (r > 72.0) continue;
    float ang = atan(rel.y, rel.x);
    float n = fbm3(vec2(ang * 4.2 * u_noiseScale + t * 8.0 + sd, r * 0.07));
    float rad = mix(10.0, 34.0, pow(lf, 0.48));
    float dR = abs(r - (rad + (n - 0.5) * 18.0 * u_warp));
    float arc = exp(-(dR * dR) / 14.0) * smoothstep(0.42, 0.82, n) * (1.0 - smoothstep(0.45, 1.0, lf));
    float fl  = exp(-(r * r) / 360.0) * (1.0 - smoothstep(0.0, 0.42, lf));
    vec4 sh = shadeEnergy(arc * 1.15 + fl * 0.85, arc + fl, fl, n, lf * 0.6);
    totalCol += sh.rgb;
    totalA = clamp(totalA + sh.a * 0.85, 0.0, 1.0);
  }

  gl_FragColor = vec4(totalCol, clamp(totalA, 0.0, 1.0));
}
`;

// =========================================================================
// 4) ARCANE BEAM SHADER (Cel / Silk Helix / Lux R Prismatic Spark)
// =========================================================================
const BEAM_FRAG = COMMON_GLSL + `
uniform vec2 u_p0;
uniform vec2 u_p1;
uniform float u_width;
uniform float u_extend;
uniform float u_phase; // 0=telegraph, 1=beam

void main() {
  vec2 px = v_uv * u_res;
  vec2 d = u_p1 - u_p0;
  float len = max(1.0, length(d));
  vec2 dir = d / len;
  vec2 nrm = vec2(-dir.y, dir.x);
  vec2 rel = px - u_p0;
  float along = dot(rel, dir);
  float perp  = dot(rel, nrm);
  float f = along / len;
  if (f < -0.18 || f > u_extend + 0.14) { gl_FragColor = vec4(0.0); return; }

  float endMask = smoothstep(-0.02, 0.04, f) * (1.0 - smoothstep(u_extend - 0.03, u_extend + 0.06, f));
  float t = steppedTime(u_time) * u_flow;
  float bw = u_width * u_scale;

  if (u_phase < 0.5) {
    float conv = clamp(u_extend, 0.0, 1.0);
    float sep = mix(28.0, 2.0, conv * conv) * u_scale;
    float rail = exp(-pow(abs(abs(perp) - sep) / 2.4, 2.0));
    float center = exp(-pow(perp / 1.5, 2.0)) * 0.72;
    float charge = exp(-dot(rel, rel) / 520.0) * (0.6 + 0.6 * conv);
    vec3 col = u_cMid1 * (rail * 1.15 + charge) + u_cCore * (center + charge * 0.85);
    float a = clamp((rail * 0.92 + center * 0.75 + charge * 0.88) * endMask * u_fade, 0.0, 1.0);
    gl_FragColor = vec4(col * a, a);
    return;
  }

  vec2 uv1 = vec2(along * 0.016 * u_noiseScale - t * 8.5, perp * 0.030 * u_noiseScale);
  float n1 = fbm(uv1);
  float n2 = fbm(uv1 * 2.2 + vec2(-t * 5.0, n1 * 2.2 * u_warp));
  float distN = abs(perp + (n1 - 0.5) * bw * 0.42 * u_warp) / max(2.0, bw * 0.62 * (0.85 + 0.36 * n2));
  float stream = exp(-distN * distN * 1.4) * (0.62 + 0.70 * n2) * endMask;
  float core   = exp(-pow(perp / max(2.0, bw * (u_renderMode > 1.5 ? 0.24 : 0.32)), 2.0)) * endMask;

  // Helical wrapping silk ribbons in Silk mode!
  float helix = 0.0;
  if (u_renderMode > 0.5 && u_renderMode < 1.5) {
    float h1 = sin(along * 0.030 - t * 10.5 + n1 * 2.0 * u_warp) * bw * 0.58;
    float h2 = sin(along * 0.026 - t * 9.2 + 3.0 + n2 * 2.0 * u_warp) * bw * 0.54;
    helix = (exp(-pow((perp - h1) / (bw * 0.16), 2.0)) + exp(-pow((perp - h2) / (bw * 0.16), 2.0))) * 0.75 * endMask;
  }
  float muzzle = exp(-dot(rel, rel) / (bw * bw * 2.2)) * (0.72 + 0.45 * n2);
  float field = max(stream + helix * 0.65, muzzle * 0.95);
  gl_FragColor = shadeEnergy(field, field * 0.9 + core * 0.7, max(core, muzzle * 0.65), n2, (1.0 - u_fade) * 0.75);
}
`;

// =========================================================================
// 5) GALAXY GRAND JUDGMENT SHADER (Sky Tear + World-Space Comet + Cosmic Nova)
// =========================================================================
const COSMIC_FRAG = COMMON_GLSL + `
uniform vec2 u_target;
uniform vec2 u_skyPos;
uniform float u_age;
uniform float u_impact;
uniform float u_starProg;

void main() {
  vec2 px = v_uv * u_res;
  vec3 totalCol = vec3(0.0);
  float totalA = 0.0;
  float t = steppedTime(u_time) * u_flow;
  float skyOpen = smoothstep(0.0, 0.14, u_age) * (1.0 - smoothstep(0.76, 1.0, u_age));

  // A) SKY COSMIC TEAR
  vec2 sRel = (px - u_skyPos) / (vec2(158.0, 52.0) * u_scale);
  if (skyOpen > 0.01 && abs(sRel.x) < 1.38 && abs(sRel.y) < 1.48) {
    vec2 sFlow = vec2(sRel.x * 2.4 * u_noiseScale - t * 0.45, sRel.y * 3.2 * u_noiseScale + t * 0.25);
    float sn1 = fbm(sFlow);
    float sn2 = fbm(sFlow * 2.1 + vec2(sn1 * 2.0 * u_warp, -t * 0.55));
    float dSky = length(vec2(sRel.x / max(0.1, skyOpen), (sRel.y + (sn1 - 0.5) * 0.65 * u_warp) * 1.2));
    float skyRaw = (1.0 - smoothstep(0.18, 1.12, dSky)) * (0.55 + 0.78 * sn2);
    vec2 sg = px * 0.11;
    vec2 srnd = hash22(floor(sg));
    float sd = length(fract(sg) - 0.5 - (srnd - 0.5) * 0.55);
    float microStar = step(0.84, srnd.x) * exp(-(sd * sd) / 0.012) * (0.55 + 0.45 * sin(u_time * 7.0 + srnd.y * 22.0));
    vec4 sh = shadeEnergy(skyRaw * 0.92, skyRaw * 0.65, microStar * skyRaw, sn2, (1.0 - skyOpen) * 0.8);
    totalCol += sh.rgb + u_cCore * microStar * smoothstep(0.15, 0.5, skyRaw) * skyOpen * 1.1;
    totalA = clamp(totalA + sh.a * skyOpen, 0.0, 0.94);
  }

  // B) FALLING COMET / STAR (World-Space Turbulent Combustion Wake!)
  if (u_starProg > 0.001 && u_starProg < 1.0) {
    float cwN1 = fbm(px * 0.032 * u_noiseScale + vec2(0.0, t * 5.2));
    float cwN2 = fbm(px * 0.064 * u_noiseScale + vec2(cwN1 * 2.2 * u_warp, t * 8.4));
    float eased = pow(u_starProg, 1.55);
    vec2 pos = mix(u_skyPos + vec2(0.0, 8.0), u_target + vec2(0.0, -12.0), eased);
    vec2 wRel = (px + vec2((cwN1 - 0.5) * 26.0 * u_warp, (cwN2 - 0.5) * 24.0 * u_warp)) - pos;
    float rad = mix(24.0, 42.0, u_starProg) * u_scale;
    float r = length(px - pos) / max(2.0, rad);
    float plasma = exp(-r * r * 1.7) * (0.58 + 0.82 * cwN1);
    float core = exp(-r * r * 8.5);
    float upT = clamp(-wRel.y / (rad * 4.4), 0.0, 1.0);
    float upMask = smoothstep(rad * 0.3, -rad * 0.15, wRel.y) * (1.0 - smoothstep(0.32, 1.0, upT));
    float wake = exp(-pow(wRel.x / max(3.0, rad * mix(0.95, 0.24, upT)), 2.0) * 1.5) * upMask * (0.45 + 1.05 * cwN2);
    vec4 sh = shadeEnergy(max(plasma, wake), max(plasma, wake * 0.85), core, cwN2, upT * 0.45);
    totalCol += sh.rgb;
    totalA = clamp(totalA + sh.a, 0.0, 1.0);
  }

  // C) COSMIC IMPACT NOVA & SHOCKWAVE
  if (u_impact > 0.001 && u_impact < 1.0) {
    vec2 rel = (px - u_target) / max(0.3, u_scale);
    vec2 gRel = vec2(rel.x, rel.y / 0.48);
    float r = length(gRel);
    float ang = atan(gRel.y, gRel.x);
    float wt = clamp(u_impact / 0.88, 0.0, 1.0);
    float waveR = mix(28.0, 290.0, pow(wt, 0.46));
    float wN1 = fbm(vec2(ang * 5.0 * u_noiseScale - t * 3.0, r * 0.028 * u_noiseScale - t * 2.5));
    float wN2 = fbm(vec2(ang * 9.5 * u_noiseScale + t * 4.0, r * 0.052 * u_noiseScale));
    float dr = r - (waveR + (wN1 - 0.5) * 32.0 * u_warp);
    float crest = exp(-(dr * dr) / (dr > 0.0 ? 220.0 : 880.0)) * (0.42 + 0.92 * wN1) * (0.58 + 0.65 * wN2) * max(0.25, u_ground);
    float sH = clamp(-rel.y / 172.0, -0.1, 1.15);
    float sN = fbm(vec2(rel.x * 0.030 * u_noiseScale, sH * 3.0 * u_noiseScale - t * 6.5));
    float surge = exp(-pow((rel.x + (sN - 0.5) * 30.0 * u_warp) / mix(50.0, 20.0, sH), 2.0) * 2.0)
                * smoothstep(-0.08, 0.10, sH) * (1.0 - smoothstep(0.55, 1.05, sH))
                * (0.55 + 0.78 * sN) * (1.0 - smoothstep(0.10, 0.60, u_impact));
    float softSpace = exp(-(r * r) / 11500.0) * (0.45 + 0.68 * wN2) * (1.0 - smoothstep(0.55, 1.0, u_impact)) * u_ground;
    vec4 sh = shadeEnergy(max(crest, surge) + softSpace * 0.55, max(crest, surge), surge * 0.65 + exp(-(dr * dr) / 60.0) * (1.0 - wt) * 0.5, wN1, pow(wt, 1.2));
    totalCol += sh.rgb;
    totalA = clamp(totalA + sh.a, 0.0, 0.98);
  }

  gl_FragColor = vec4(totalCol, clamp(totalA, 0.0, 1.0));
}
`;

export function hexToRgb01(hex) {
  const s = (hex || '#ffffff').replace('#', '');
  const n = parseInt(s.length === 3 ? s.split('').map((c) => c + c).join('') : s, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

let _inst = null;
export function getLabGL(width = 720, height = 405) {
  if (_inst && _inst.width === width && _inst.height === height) return _inst;
  const cv = document.createElement('canvas');
  cv.width = width;
  cv.height = height;
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Lab GLSL error:', gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  function makeProg(fragSrc) {
    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error('Lab link error:', gl.getProgramInfoLog(p));
      return null;
    }
    return p;
  }

  const progs = {
    fireProj:   makeProg(FIRE_PROJ_FRAG),
    fireImpact: makeProg(FIRE_IMPACT_FRAG),
    frost:      makeProg(FROST_FRAG),
    lightning:  makeProg(LIGHTNING_FRAG),
    beam:       makeProg(BEAM_FRAG),
    cosmic:     makeProg(COSMIC_FRAG),
  };

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

  function bindCommon(prog, time, fade, cfg) {
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(gl.getUniformLocation(prog, 'u_res'), cv.width, cv.height);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_time'), time);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_fade'), fade);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_renderMode'), cfg.renderMode);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_fps'), cfg.fps);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_noiseScale'), cfg.noiseScale);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_warp'), cfg.warp);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_flow'), cfg.flow);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_erosion'), cfg.erosion);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_rim'), cfg.rim);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_glow'), cfg.glow);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_ground'), cfg.layerGround ? cfg.groundStrength : 0.0);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_scale'), cfg.scale);
    gl.uniform3fv(gl.getUniformLocation(prog, 'u_cCore'), hexToRgb01(cfg.cCore));
    gl.uniform3fv(gl.getUniformLocation(prog, 'u_cMid1'), hexToRgb01(cfg.cMid1));
    gl.uniform3fv(gl.getUniformLocation(prog, 'u_cMid2'), hexToRgb01(cfg.cMid2));
    gl.uniform3fv(gl.getUniformLocation(prog, 'u_cRim'),  hexToRgb01(cfg.cRim));
  }

  function renderFireProj(trail, time, fade, cfg) {
    const p = progs.fireProj;
    bindCommon(p, time, fade, cfg);
    if (!trail || !trail.length) return cv;
    const cnt = Math.min(16, trail.length);
    gl.uniform1i(gl.getUniformLocation(p, 'u_count'), cnt);
    const arr = new Float32Array(16 * 4);
    for (let i = 0; i < cnt; i++) {
      arr[i * 4 + 0] = trail[i].x;
      arr[i * 4 + 1] = trail[i].y;
      arr[i * 4 + 2] = trail[i].ageNorm;
      arr[i * 4 + 3] = trail[i].rad;
    }
    gl.uniform4fv(gl.getUniformLocation(p, 'u_trail'), arr);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return cv;
  }

  function renderFireImpact(cx, cy, time, life, fade, cfg) {
    const p = progs.fireImpact;
    bindCommon(p, time, fade, cfg);
    gl.uniform2f(gl.getUniformLocation(p, 'u_center'), cx, cy);
    gl.uniform1f(gl.getUniformLocation(p, 'u_life'), life);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return cv;
  }

  function renderFrost(cx, cy, radius, time, life, fade, cfg) {
    const p = progs.frost;
    bindCommon(p, time, fade, cfg);
    gl.uniform2f(gl.getUniformLocation(p, 'u_center'), cx, cy);
    gl.uniform1f(gl.getUniformLocation(p, 'u_radius'), radius);
    gl.uniform1f(gl.getUniformLocation(p, 'u_life'), life);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return cv;
  }

  function renderLightning(segs, hits, time, fade, cfg) {
    const p = progs.lightning;
    bindCommon(p, time, fade, cfg);
    const sc = Math.min(8, segs.length);
    gl.uniform1i(gl.getUniformLocation(p, 'u_segCount'), sc);
    const sArr = new Float32Array(8 * 4), mArr = new Float32Array(8 * 2);
    for (let i = 0; i < sc; i++) {
      sArr[i * 4] = segs[i].x0; sArr[i * 4 + 1] = segs[i].y0;
      sArr[i * 4 + 2] = segs[i].x1; sArr[i * 4 + 3] = segs[i].y1;
      mArr[i * 2] = segs[i].w; mArr[i * 2 + 1] = segs[i].seed;
    }
    gl.uniform4fv(gl.getUniformLocation(p, 'u_segs'), sArr);
    gl.uniform2fv(gl.getUniformLocation(p, 'u_smeta'), mArr);
    const hc = Math.min(6, hits.length);
    gl.uniform1i(gl.getUniformLocation(p, 'u_hitCount'), hc);
    const hArr = new Float32Array(6 * 4);
    for (let i = 0; i < hc; i++) {
      hArr[i * 4] = hits[i].x; hArr[i * 4 + 1] = hits[i].y;
      hArr[i * 4 + 2] = hits[i].life; hArr[i * 4 + 3] = hits[i].seed;
    }
    gl.uniform4fv(gl.getUniformLocation(p, 'u_hits'), hArr);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return cv;
  }

  function renderBeam(p0, p1, time, widthPx, fade, extend, phase, cfg) {
    const p = progs.beam;
    bindCommon(p, time, fade, cfg);
    gl.uniform2f(gl.getUniformLocation(p, 'u_p0'), p0.x, p0.y);
    gl.uniform2f(gl.getUniformLocation(p, 'u_p1'), p1.x, p1.y);
    gl.uniform1f(gl.getUniformLocation(p, 'u_width'), widthPx);
    gl.uniform1f(gl.getUniformLocation(p, 'u_extend'), extend);
    gl.uniform1f(gl.getUniformLocation(p, 'u_phase'), phase);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return cv;
  }

  function renderCosmic(target, skyPos, time, age, impact, starProg, fade, cfg) {
    const p = progs.cosmic;
    bindCommon(p, time, fade, cfg);
    gl.uniform2f(gl.getUniformLocation(p, 'u_target'), target.x, target.y);
    gl.uniform2f(gl.getUniformLocation(p, 'u_skyPos'), skyPos.x, skyPos.y);
    gl.uniform1f(gl.getUniformLocation(p, 'u_age'), age);
    gl.uniform1f(gl.getUniformLocation(p, 'u_impact'), impact);
    gl.uniform1f(gl.getUniformLocation(p, 'u_starProg'), starProg);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return cv;
  }

  _inst = {
    canvas: cv, width: cv.width, height: cv.height,
    renderFireProj, renderFireImpact, renderFrost, renderLightning, renderBeam, renderCosmic,
  };
  return _inst;
}
