/**
 * Hybrid V2 WebGL GLSL Fluid Shader Engine (Clean Bright Cohesive Version)
 *
 * Confirmed Spec Architecture:
 *  - LoL High-Contrast Alpha Erosion (erosion=0.96, rim=1.0, glow=1.0, scale=1.55)
 *  - 8FPS Stepped Anime Keyframe Time Quantization (u_fps=8)
 *  - World-Space Domain-Warped FBM Combustion (noiseScale=2.4, warp=2.2, flow=2.4)
 *  - Harmonious Analogous Chromatic Ramp (Core -> Mid1 -> Mid2 -> Rim + Subtle Accent)
 *  - Strictly Organic Curves & Soft Blooms (ZERO pointy stars/crosses/spikes/dark ground discs)
 */

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const COMMON_GLSL = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform float u_fps;
uniform float u_noiseScale;
uniform float u_warp;
uniform float u_flow;
uniform float u_erosion;
uniform float u_rim;
uniform float u_glow;
uniform float u_ground;
uniform float u_scale;
uniform vec3 u_cCore;
uniform vec3 u_cMid1;
uniform vec3 u_cMid2;
uniform vec3 u_cRim;
uniform vec3 u_cAccent;

float stepTime(float t) {
  return u_fps > 0.5 ? floor(t * u_fps) / u_fps : t;
}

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
    p = m * p * 2.04 + vec2(11.7, 7.3);
    a *= 0.50;
  }
  return v;
}

float warpedFbm(vec2 p, float t, float wAmt) {
  vec2 q = vec2(
    fbm(p + vec2(t * 0.52, -t * 0.34)),
    fbm(p + vec2(-t * 0.41 + 4.1, t * 0.49 + 2.7))
  );
  return fbm(p + (q - 0.5) * (1.25 * wAmt));
}

vec4 shadeHybrid(float field, float noiseVal, float hueBand, float ageFade) {
  float cut = mix(0.16, 0.42, clamp(u_erosion, 0.0, 1.0)) + (1.0 - ageFade) * 0.24;
  float soft = mix(0.14, 0.045, clamp(u_erosion, 0.0, 1.0));
  float body = smoothstep(cut, cut + soft, field);
  float halo = smoothstep(cut - 0.22, cut + 0.04, field) * 0.42;

  float t1 = smoothstep(cut + 0.01, cut + 0.20, field);
  float t2 = smoothstep(cut + 0.16, cut + 0.42, field);
  float t3 = smoothstep(cut + 0.38, cut + 0.66, field);

  vec3 col = mix(u_cRim, u_cMid2, t1);
  float accMask = smoothstep(0.48, 0.80, hueBand) * (1.0 - t3 * 0.85) * t1;
  col = mix(col, u_cAccent, accMask * 0.30);
  col = mix(col, u_cMid1, t2);
  col = mix(col, u_cCore, t3);

  float rimBand = smoothstep(cut - 0.03, cut + 0.04, field) * (1.0 - smoothstep(cut + 0.05, cut + 0.15, field));
  col = mix(col, mix(u_cRim, u_cMid2, 0.35) * 1.12, rimBand * 0.58 * u_rim);

  vec3 haloCol = mix(u_cRim, u_cMid2, smoothstep(0.35, 0.78, hueBand)) * 1.08;
  vec3 finalCol = mix(haloCol, col, body) * u_glow;
  float alpha = clamp(max(body * 0.96, halo) * ageFade, 0.0, 1.0);
  return vec4(finalCol * alpha, alpha);
}
`;

const FIRE_PROJ_FRAG = COMMON_GLSL + `
uniform vec4 u_trail[16];
uniform int u_count;
uniform float u_alpha;

void main() {
  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
  float t = stepTime(u_time) * u_flow;
  float ns = 0.022 * u_noiseScale;
  float wAmt = clamp(u_warp * 0.75, 0.2, 1.9);

  float field = 0.0;
  float maxFresh = 0.0;
  for (int i = 0; i < 16; i++) {
    if (i >= u_count) break;
    vec4 pt = u_trail[i];
    vec2 dp = px - pt.xy;
    float r = pt.w * u_scale * (1.0 - pt.z * 0.34);
    float d = length(dp) / max(1.0, r);
    if (d < 2.2) {
      float fresh = 1.0 - pt.z;
      float blob = exp(-d * d * (1.65 + pt.z * 0.75)) * (0.45 + 0.72 * fresh);
      field += blob;
      maxFresh = max(maxFresh, fresh * smoothstep(2.0, 0.2, d));
    }
  }
  if (field < 0.02) discard;

  vec2 wp = px * ns + vec2(-t * 1.15, t * 2.15);
  float n = warpedFbm(wp, t, wAmt);
  float hue = fbm(px * ns * 1.35 + vec2(t * 0.8, -t * 1.6) + 5.2);

  float eroded = field * (0.64 + 0.74 * n) - (1.0 - maxFresh) * 0.22 * u_erosion;
  vec4 outC = shadeHybrid(eroded, n, hue, u_alpha);
  if (u_count > 0) {
    vec4 head = u_trail[0];
    float hd = length(px - head.xy) / max(1.0, head.w * u_scale * 0.65);
    float coreGlow = exp(-hd * hd * 2.8) * u_alpha;
    outC.rgb += u_cCore * coreGlow * 0.65;
    outC.a = clamp(outC.a + coreGlow * 0.35, 0.0, 1.0);
  }
  if (outC.a < 0.01) discard;
  gl_FragColor = outC;
}
`;

const FIRE_IMPACT_FRAG = COMMON_GLSL + `
uniform vec2 u_center;
uniform float u_prog;
uniform float u_alpha;

void main() {
  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
  float t = stepTime(u_time) * u_flow;
  float ns = 0.020 * u_noiseScale;
  float wAmt = clamp(u_warp * 0.75, 0.2, 1.9);

  float expand = 1.0 - pow(1.0 - clamp(u_prog * 1.45, 0.0, 1.0), 3.0);
  float fade = 1.0 - smoothstep(0.42, 1.0, u_prog);
  float rad = mix(34.0, 108.0, expand) * u_scale;

  vec2 dDome = (px - (u_center + vec2(0.0, -rad * (0.34 + u_prog * 0.26)))) / vec2(rad * 0.84, rad * 1.05);
  vec2 dBase = (px - u_center) / vec2(rad * 1.24, rad * 0.48);
  float rDome = length(dDome);
  float rBase = length(dBase);
  if (rDome > 2.2 && rBase > 2.1) discard;

  float ang = atan(dBase.y, dBase.x);
  vec2 wp = px * ns + vec2(0.0, t * 2.35);
  float n = warpedFbm(wp, t, wAmt);
  float hue = fbm(px * ns * 1.2 + vec2(cos(ang), sin(ang)) * 1.4 - vec2(0.0, t * 1.5));

  float domeField = exp(-rDome * rDome * 1.75) * (0.62 + 0.85 * n);
  float waveRing = exp(-pow((rBase - (0.45 + expand * 0.58)) * 5.2, 2.0)) * (0.55 + 0.75 * n) * u_ground;
  float field = max(domeField, waveRing * 0.92) - u_prog * 0.34 * u_erosion;

  vec4 outC = shadeHybrid(field, n, hue, fade * u_alpha);
  if (outC.a < 0.01) discard;
  gl_FragColor = outC;
}
`;

const FROST_FRAG = COMMON_GLSL + `
uniform vec2 u_center;
uniform float u_radius;
uniform float u_prog;
uniform float u_alpha;

void main() {
  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
  float t = stepTime(u_time) * u_flow;
  float wAmt = clamp(u_warp * 0.72, 0.2, 1.9);
  float rad = u_radius * u_scale;

  vec2 rel = px - u_center;
  vec2 dG = rel / vec2(rad, rad * 0.42);
  float rG = length(dG);
  float hNorm = clamp(-rel.y / (rad * 1.48), -0.2, 1.25);
  float funnelR = rad * mix(0.56, 1.04, clamp(hNorm, 0.0, 1.0));
  float dCol = abs(rel.x) / max(1.0, funnelR);
  if (rG > 1.9 && (dCol > 1.7 || hNorm < -0.18 || hNorm > 1.18)) discard;

  float angG = atan(dG.y, dG.x);
  float swirlG = fbm(vec2(angG * 2.2 - t * 2.8 + rG * 3.8, rG * 2.6 * (u_noiseScale * 0.55) - t * 1.4));
  float groundRing = smoothstep(1.26, 0.55, rG) * smoothstep(0.18, 0.52, rG) * (0.55 + 0.85 * swirlG) * u_ground;

  float vEnv = smoothstep(-0.08, 0.16, hNorm) * (1.0 - smoothstep(0.68, 1.12, hNorm));
  float xEnv = exp(-dCol * dCol * 2.1);
  vec2 colUv = vec2(rel.x / max(1.0, funnelR) * 2.6 + sin(hNorm * 7.5 - t * 3.8) * 0.9, hNorm * 3.2 * (u_noiseScale * 0.55) + t * 2.2);
  float nCol = warpedFbm(colUv, t * 0.9, wAmt);
  float colField = vEnv * xEnv * (0.52 + 0.92 * nCol);

  float hue = fbm(px * (0.015 * u_noiseScale) + vec2(t * 1.1, -t * 1.4));
  float fade = smoothstep(0.0, 0.12, u_prog) * (1.0 - smoothstep(0.72, 1.0, u_prog));
  float field = max(colField, groundRing * 0.92);

  vec4 outC = shadeHybrid(field, nCol, hue, fade * u_alpha);
  if (outC.a < 0.01) discard;
  gl_FragColor = outC;
}
`;

const LIGHTNING_FRAG = COMMON_GLSL + `
uniform vec4 u_segs[8];
uniform vec2 u_segM[8];
uniform int u_segCount;
uniform vec4 u_hits[6];
uniform int u_hitCount;
uniform float u_alpha;

float distToSeg(vec2 p, vec2 a, vec2 b, out float proj) {
  vec2 pa = p - a, ba = b - a;
  proj = clamp(dot(pa, ba) / max(1.0, dot(ba, ba)), 0.0, 1.0);
  return length(pa - ba * proj);
}

void main() {
  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
  float t = stepTime(u_time) * u_flow;
  float field = 0.0;
  float hue = 0.5;

  for (int i = 0; i < 8; i++) {
    if (i >= u_segCount) break;
    vec2 a = u_segs[i].xy;
    vec2 b = u_segs[i].zw;
    float w = u_segM[i].x * u_scale;
    float sd = u_segM[i].y;
    float proj = 0.0;
    vec2 dir = normalize(b - a + vec2(0.001));
    vec2 perp = vec2(-dir.y, dir.x);
    float dRaw = distToSeg(px, a, b, proj);
    if (dRaw < 58.0 * u_scale) {
      float env = sin(proj * 3.1415926);
      float disp = (fbm(vec2(proj * 6.5 * (u_noiseScale * 0.5) + sd, t * 5.2 + sd)) - 0.5) * 34.0 * clamp(u_warp * 0.65, 0.3, 1.6) * env;
      vec2 displaced = mix(a, b, proj) + perp * disp;
      float d = length(px - displaced);
      float bolt = exp(-pow(d / max(2.2, w * 1.45), 1.65));
      float glowHalo = exp(-pow(d / max(6.0, w * 4.2), 1.4)) * 0.48;
      field = max(field, max(bolt * 1.18, glowHalo));
      hue = mix(hue, fract(proj * 1.6 + sd * 0.37 + t * 0.3), bolt);
    }
  }

  for (int i = 0; i < 6; i++) {
    if (i >= u_hitCount) break;
    vec4 h = u_hits[i];
    float d = length(px - h.xy) / (36.0 * u_scale);
    if (d < 2.2) {
      float lf = 1.0 - h.z;
      float n = fbm(px * (0.03 * u_noiseScale) + vec2(t * 2.5, h.w));
      float pulse = exp(-d * d * 2.4) * (0.65 + 0.65 * n) * lf;
      float ring = exp(-pow((d - (0.35 + h.z * 0.95)) * 5.0, 2.0)) * lf * 0.85;
      field = max(field, max(pulse, ring));
    }
  }

  if (field < 0.02) discard;
  vec4 outC = shadeHybrid(field, field, hue, u_alpha);
  if (outC.a < 0.01) discard;
  gl_FragColor = outC;
}
`;

const BEAM_FRAG = COMMON_GLSL + `
uniform vec2 u_start;
uniform vec2 u_end;
uniform float u_width;
uniform float u_ext;
uniform float u_mode;
uniform float u_alpha;

void main() {
  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
  float t = stepTime(u_time) * u_flow;
  vec2 ab = u_end - u_start;
  float len = max(1.0, length(ab));
  vec2 dir = ab / len;
  vec2 perp = vec2(-dir.y, dir.x);
  vec2 rel = px - u_start;
  float along = dot(rel, dir);
  float across = dot(rel, perp);
  float alongN = along / len;
  if (along < -28.0 || alongN > u_ext + 0.06 || abs(across) > u_width * u_scale * 3.0) discard;

  float w = u_width * u_scale;
  float tipFade = smoothstep(-20.0, 14.0, along) * (1.0 - smoothstep(u_ext - 0.04, u_ext + 0.04, alongN));
  float n = warpedFbm(vec2(along * 0.012 * u_noiseScale - t * 3.4, across * 0.025 * u_noiseScale), t, clamp(u_warp * 0.65, 0.2, 1.8));
  float hue = 0.5 + 0.5 * sin(alongN * 9.0 - t * 5.2 + across * 0.045);

  float field = 0.0;
  if (u_mode < 0.5) {
    float d = abs(across) / max(2.0, w * 0.26);
    field = exp(-d * d * 1.8) * (0.55 + 0.55 * n) * tipFade * 0.82;
  } else {
    float waveOff = sin(along * 0.032 - t * 7.5) * w * 0.22 * clamp(u_warp * 0.5, 0.2, 1.3);
    float dCore = abs(across - waveOff * 0.35) / max(3.0, w * 0.62);
    float dOuter = abs(across + waveOff * 0.65) / max(5.0, w * 1.25);
    float core = exp(-dCore * dCore * 1.9) * (0.76 + 0.45 * n);
    float outer = exp(-dOuter * dOuter * 1.6) * (0.48 + 0.85 * n);
    float muzz = exp(-dot(rel, rel) / max(100.0, w * w * 1.5)) * 1.15;
    field = max(max(core, outer * 0.92), muzz) * tipFade;
  }
  if (field < 0.02) discard;
  vec4 outC = shadeHybrid(field, n, hue, u_alpha);
  if (outC.a < 0.01) discard;
  gl_FragColor = outC;
}
`;

const COSMIC_FRAG = COMMON_GLSL + `
uniform vec2 u_groundPt;
uniform vec2 u_skyPt;
uniform float u_prog;
uniform float u_impactLife;
uniform float u_starProg;
uniform float u_alpha;

void main() {
  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
  float t = stepTime(u_time) * u_flow;
  float ns = 0.017 * u_noiseScale;
  float wAmt = clamp(u_warp * 0.72, 0.2, 1.9);

  float field = 0.0;
  float hue = fbm(px * ns * 1.25 + vec2(t * 0.9, -t * 1.1));

  vec2 dSky = (px - u_skyPt) / (vec2(106.0, 30.0) * u_scale);
  float rSky = length(dSky);
  if (rSky < 1.95) {
    float aSky = atan(dSky.y, dSky.x);
    float sw = fbm(vec2(aSky * 2.5 - t * 2.4 + rSky * 3.5, rSky * 2.4 - t));
    float skyFade = smoothstep(0.0, 0.14, u_prog) * (1.0 - smoothstep(0.76, 1.0, u_prog));
    field = max(field, exp(-rSky * rSky * 1.75) * (0.55 + 0.88 * sw) * skyFade);
  }

  if (u_starProg > 0.0 && u_starProg < 1.0) {
    vec2 orbPos = mix(u_skyPt + vec2(0.0, 6.0), u_groundPt + vec2(0.0, -14.0), pow(u_starProg, 1.48));
    vec2 dOrb = (px - orbPos) / (vec2(34.0, 44.0) * u_scale);
    float rOrb = length(dOrb);
    if (rOrb < 2.3) {
      float nOrb = warpedFbm(px * ns * 1.4 + vec2(0.0, t * 3.2), t, wAmt);
      field = max(field, exp(-rOrb * rOrb * 2.0) * (0.70 + 0.65 * nOrb) * 1.18);
    }
    vec2 dWake = (px - (orbPos + vec2(0.0, -52.0 * u_scale))) / (vec2(26.0, 74.0) * u_scale);
    float rWake = length(dWake);
    if (rWake < 1.8) {
      float nW = warpedFbm(px * ns * 1.3 + vec2(0.0, t * 3.6), t, wAmt);
      field = max(field, exp(-rWake * rWake * 2.2) * (0.45 + 0.80 * nW) * 0.82);
    }
  }

  if (u_impactLife > 0.0 && u_impactLife < 1.0) {
    float expn = 1.0 - pow(1.0 - clamp(u_impactLife * 1.4, 0.0, 1.0), 3.0);
    float fade = 1.0 - smoothstep(0.42, 1.0, u_impactLife);
    float rad = mix(36.0, 128.0, expn) * u_scale;
    vec2 dNova = (px - (u_groundPt + vec2(0.0, -rad * 0.28))) / vec2(rad * 0.92, rad * 0.88);
    vec2 dRing = (px - u_groundPt) / vec2(rad * 1.28, rad * 0.46);
    float rN = length(dNova);
    float rR = length(dRing);
    if (rN < 2.1 || rR < 2.0) {
      float n = warpedFbm(px * ns + vec2(0.0, t * 2.0), t, wAmt);
      float nova = exp(-rN * rN * 1.95) * (0.62 + 0.85 * n);
      float ring = exp(-pow((rR - (0.48 + expn * 0.58)) * 5.0, 2.0)) * (0.60 + 0.72 * n) * u_ground;
      float novaField = max(nova, ring * 0.96) - u_impactLife * 0.34 * u_erosion;
      field = max(field, novaField * fade);
    }
  }

  if (field < 0.02) discard;
  vec4 outC = shadeHybrid(field, field, hue, u_alpha);
  if (outC.a < 0.01) discard;
  gl_FragColor = outC;
}
`;

function hex3(hex) {
  const h = (hex || '#ffffff').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('GLSL compile error: ' + gl.getShaderInfoLog(s));
  return s;
}

function link(gl, fragSrc) {
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VERT_SRC));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fragSrc));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('GLSL link error: ' + gl.getProgramInfoLog(p));
  return p;
}

let _cachedGL = null;

export function getHybridV2GL(width = 720, height = 405) {
  if (_cachedGL && _cachedGL.width === width && _cachedGL.height === height) return _cachedGL;
  const cv = document.createElement('canvas');
  cv.width = width; cv.height = height;
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
  if (!gl) return null;

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const progs = {
    fireProj: link(gl, FIRE_PROJ_FRAG),
    fireImpact: link(gl, FIRE_IMPACT_FRAG),
    frost: link(gl, FROST_FRAG),
    lightning: link(gl, LIGHTNING_FRAG),
    beam: link(gl, BEAM_FRAG),
    cosmic: link(gl, COSMIC_FRAG),
  };

  function begin(p, time, spec, pal) {
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(p);
    const loc = gl.getAttribLocation(p, 'a_pos');
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(gl.getUniformLocation(p, 'u_res'), width, height);
    gl.uniform1f(gl.getUniformLocation(p, 'u_time'), time);
    gl.uniform1f(gl.getUniformLocation(p, 'u_fps'), spec.fps);
    gl.uniform1f(gl.getUniformLocation(p, 'u_noiseScale'), spec.noiseScale);
    gl.uniform1f(gl.getUniformLocation(p, 'u_warp'), spec.warp);
    gl.uniform1f(gl.getUniformLocation(p, 'u_flow'), spec.flow);
    gl.uniform1f(gl.getUniformLocation(p, 'u_erosion'), spec.erosion);
    gl.uniform1f(gl.getUniformLocation(p, 'u_rim'), spec.rim);
    gl.uniform1f(gl.getUniformLocation(p, 'u_glow'), spec.glow);
    gl.uniform1f(gl.getUniformLocation(p, 'u_ground'), spec.layerGround ? spec.groundStrength : 0.0);
    gl.uniform1f(gl.getUniformLocation(p, 'u_scale'), spec.scale);

    const c0 = hex3(pal.cCore), c1 = hex3(pal.cMid1), c2 = hex3(pal.cMid2), c3 = hex3(pal.cRim), c4 = hex3(pal.cAccent);
    gl.uniform3f(gl.getUniformLocation(p, 'u_cCore'), c0[0], c0[1], c0[2]);
    gl.uniform3f(gl.getUniformLocation(p, 'u_cMid1'), c1[0], c1[1], c1[2]);
    gl.uniform3f(gl.getUniformLocation(p, 'u_cMid2'), c2[0], c2[1], c2[2]);
    gl.uniform3f(gl.getUniformLocation(p, 'u_cRim'), c3[0], c3[1], c3[2]);
    gl.uniform3f(gl.getUniformLocation(p, 'u_cAccent'), c4[0], c4[1], c4[2]);
  }

  _cachedGL = {
    width, height, canvas: cv,
    renderFireProj(trail, time, alpha, spec, pal) {
      const p = progs.fireProj;
      begin(p, time, spec, pal);
      const flat = new Float32Array(16 * 4);
      const cnt = Math.min(16, trail.length);
      for (let i = 0; i < cnt; i++) {
        flat[i * 4] = trail[i].x; flat[i * 4 + 1] = trail[i].y;
        flat[i * 4 + 2] = trail[i].ageNorm; flat[i * 4 + 3] = trail[i].rad;
      }
      gl.uniform4fv(gl.getUniformLocation(p, 'u_trail'), flat);
      gl.uniform1i(gl.getUniformLocation(p, 'u_count'), cnt);
      gl.uniform1f(gl.getUniformLocation(p, 'u_alpha'), alpha);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return cv;
    },
    renderFireImpact(cx, cy, time, prog, alpha, spec, pal) {
      const p = progs.fireImpact;
      begin(p, time, spec, pal);
      gl.uniform2f(gl.getUniformLocation(p, 'u_center'), cx, cy);
      gl.uniform1f(gl.getUniformLocation(p, 'u_prog'), prog);
      gl.uniform1f(gl.getUniformLocation(p, 'u_alpha'), alpha);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return cv;
    },
    renderFrost(cx, cy, radius, time, prog, alpha, spec, pal) {
      const p = progs.frost;
      begin(p, time, spec, pal);
      gl.uniform2f(gl.getUniformLocation(p, 'u_center'), cx, cy);
      gl.uniform1f(gl.getUniformLocation(p, 'u_radius'), radius);
      gl.uniform1f(gl.getUniformLocation(p, 'u_prog'), prog);
      gl.uniform1f(gl.getUniformLocation(p, 'u_alpha'), alpha);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return cv;
    },
    renderLightning(segs, hits, time, alpha, spec, pal) {
      const p = progs.lightning;
      begin(p, time, spec, pal);
      const sFlat = new Float32Array(8 * 4), mFlat = new Float32Array(8 * 2);
      const sCnt = Math.min(8, segs.length);
      for (let i = 0; i < sCnt; i++) {
        sFlat[i * 4] = segs[i].x0; sFlat[i * 4 + 1] = segs[i].y0;
        sFlat[i * 4 + 2] = segs[i].x1; sFlat[i * 4 + 3] = segs[i].y1;
        mFlat[i * 2] = segs[i].w; mFlat[i * 2 + 1] = segs[i].seed;
      }
      const hFlat = new Float32Array(6 * 4);
      const hCnt = Math.min(6, hits.length);
      for (let i = 0; i < hCnt; i++) {
        hFlat[i * 4] = hits[i].x; hFlat[i * 4 + 1] = hits[i].y;
        hFlat[i * 4 + 2] = hits[i].life; hFlat[i * 4 + 3] = hits[i].seed;
      }
      gl.uniform4fv(gl.getUniformLocation(p, 'u_segs'), sFlat);
      gl.uniform2fv(gl.getUniformLocation(p, 'u_segM'), mFlat);
      gl.uniform1i(gl.getUniformLocation(p, 'u_segCount'), sCnt);
      gl.uniform4fv(gl.getUniformLocation(p, 'u_hits'), hFlat);
      gl.uniform1i(gl.getUniformLocation(p, 'u_hitCount'), hCnt);
      gl.uniform1f(gl.getUniformLocation(p, 'u_alpha'), alpha);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return cv;
    },
    renderBeam(startPt, endPt, time, widthPx, alpha, ext, mode, spec, pal) {
      const p = progs.beam;
      begin(p, time, spec, pal);
      gl.uniform2f(gl.getUniformLocation(p, 'u_start'), startPt.x, startPt.y);
      gl.uniform2f(gl.getUniformLocation(p, 'u_end'), endPt.x, endPt.y);
      gl.uniform1f(gl.getUniformLocation(p, 'u_width'), widthPx);
      gl.uniform1f(gl.getUniformLocation(p, 'u_ext'), ext);
      gl.uniform1f(gl.getUniformLocation(p, 'u_mode'), mode);
      gl.uniform1f(gl.getUniformLocation(p, 'u_alpha'), alpha);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return cv;
    },
    renderCosmic(groundPt, skyPt, time, prog, impactLife, starProg, alpha, spec, pal) {
      const p = progs.cosmic;
      begin(p, time, spec, pal);
      gl.uniform2f(gl.getUniformLocation(p, 'u_groundPt'), groundPt.x, groundPt.y);
      gl.uniform2f(gl.getUniformLocation(p, 'u_skyPt'), skyPt.x, skyPt.y);
      gl.uniform1f(gl.getUniformLocation(p, 'u_prog'), prog);
      gl.uniform1f(gl.getUniformLocation(p, 'u_impactLife'), impactLife);
      gl.uniform1f(gl.getUniformLocation(p, 'u_starProg'), starProg);
      gl.uniform1f(gl.getUniformLocation(p, 'u_alpha'), alpha);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return cv;
    },
  };
  return _cachedGL;
}
