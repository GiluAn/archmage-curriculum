/**
 * Original procedural fire craft shared by the lab and live game (v6).
 * Study references: MapleStory KMS 389 fire skills (Blazing Extinction, Orbital Flame, Meteor)
 * + patch-gg/pixelfx (MIT) color/light buffer & acting timing discipline.
 * No external effect code or sprite assets are copied.
 */
export const FIREBALL_FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform float u_seed;
  uniform float u_alpha;
  uniform int u_mode;

  vec2 hash22(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float gnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = dot(hash22(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
    float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
    float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
    float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 0.5 + 0.5;
  }

  float fbm(vec2 p) {
    float v = 0.0, amp = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += amp * gnoise(p);
      p = rot * p * 2.08 + vec2(3.1, 7.4);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = v_uv * 2.0 - 1.0;
    float t = u_time;

    // MODE 7: High-Contrast Volcanic Scorch + Sharp Branching Molten Magma Veins (S / SS / EX)
    if (u_mode == 7) {
      float r = length(p);
      if (r > 1.0) discard;
      float n1 = fbm(p * 3.6 + u_seed);
      float n2 = fbm(p * 6.8 + vec2(n1 * 1.6, -n1 * 1.4) + u_seed);
      float n3 = fbm(p * 13.0 - vec2(t * 0.45, t * 0.35) + u_seed);

      // Sharp jagged ridges instead of wide washed-out yellow blob
      float ridge1 = 1.0 - abs(n2 * 2.0 - 1.0);
      float crack = smoothstep(0.64, 0.90, pow(ridge1, 2.6));
      float ridge2 = 1.0 - abs(n3 * 2.0 - 1.0);
      float fineCrack = smoothstep(0.76, 0.94, pow(ridge2, 2.8)) * 0.85;

      float ang = atan(p.y, p.x);
      float radSpoke = pow(max(0.0, cos(ang * 5.0 + n1 * 4.2 + u_seed)), 7.0) * (1.0 - smoothstep(0.14, 0.84, r));

      float scorch = 1.0 - smoothstep(0.46, 0.92, r + (n1 - 0.5) * 0.28);
      float coreEmber = (1.0 - smoothstep(0.0, 0.30, r)) * (0.52 + 0.48 * n1);
      float pulse = 0.88 + 0.12 * sin(t * 7.5 + n1 * 6.5);
      float lava = clamp((crack * 1.15 + fineCrack * 0.72 + radSpoke * 0.95 + coreEmber * 0.82) * pulse, 0.0, 1.0);

      vec3 crustCol = vec3(0.11, 0.02, 0.02);
      vec3 rimCol   = vec3(0.42, 0.06, 0.02);
      vec3 midCol   = vec3(0.98, 0.28, 0.03);
      vec3 hotCol   = vec3(1.00, 0.95, 0.52);

      vec3 col = mix(crustCol, rimCol, smoothstep(0.06, 0.24, lava));
      col = mix(col, midCol, smoothstep(0.24, 0.62, lava));
      col = mix(col, hotCol, smoothstep(0.68, 0.94, lava));
      float alpha = clamp((scorch * 0.68 + lava * scorch * 0.64) * u_alpha, 0.0, 0.96);
      alpha *= 1.0 - smoothstep(0.84, 0.99, r);
      gl_FragColor = vec4(col * alpha, alpha);
      return;
    }

    // MODE 1 (B: COMET SPEARHEAD) & MODE 6 (SS / EX ROARING SKY-FALL METEOR!)
    if (u_mode == 1 || u_mode == 6) {
      bool isMeteor = (u_mode == 6);
      vec2 q = p - vec2(isMeteor ? 0.22 : 0.34, 0.0);
      float r = length(q * vec2(isMeteor ? 1.04 : 0.96, isMeteor ? 1.10 : 1.46));
      float orbR = isMeteor ? 0.45 : 0.40;
      float inside = 1.0 - smoothstep(orbR - 0.04, orbR + 0.03, r);
      float plasma = fbm(q * (isMeteor ? 7.2 : 8.2) + vec2(t * 6.0, -t * 2.6) + u_seed);
      float rim = exp(-pow((r - (orbR - 0.02)) * 22.0, 2.0)) * (0.88 + 0.34 * plasma);

      // Mach shock-cone chevron on B spearhead; blazing atmospheric bow shock on Sky Meteors
      float cone = 0.0;
      if (!isMeteor) {
        float cx = clamp(0.46 - q.x, 0.0, 1.4);
        cone = exp(-pow((abs(q.y) - cx * 0.52) * 26.0, 2.0)) * smoothstep(0.0, 0.08, cx) * (1.0 - smoothstep(0.42, 0.96, cx)) * 0.94;
      } else {
        float bow = exp(-pow((r - orbR * 1.12) * 18.0, 2.0)) * smoothstep(-0.08, 0.34, q.x);
        float cx = clamp(0.54 - q.x, 0.0, 1.4);
        float wing = exp(-pow((abs(q.y) - cx * 0.72) * 16.0, 2.0)) * smoothstep(0.06, 0.18, cx) * (1.0 - smoothstep(0.52, 0.98, cx)) * 0.55;
        cone = clamp(bow * 0.95 + wing, 0.0, 1.0);
      }

      float tx = clamp((-q.x) / 1.24, 0.0, 1.0);
      float wave = sin(tx * (isMeteor ? 7.0 : 9.5) - t * 22.0 + u_seed) * (isMeteor ? 0.045 : 0.075) * tx;
      float tailW = isMeteor ? mix(0.64, 0.18, pow(tx, 0.62)) : mix(0.32, 0.03, pow(tx, 0.76));
      float tailN = fbm(q * vec2(isMeteor ? 4.2 : 4.6, isMeteor ? 6.2 : 7.0) + vec2(t * 16.0, 0.0) + u_seed);
      float tongues = isMeteor ? (0.14 * sin(q.y * 14.0 + tx * 6.0 - t * 14.0)) : 0.0;
      float tailMask = (1.0 - smoothstep(0.12, 1.05, abs(q.y - wave) / max(0.025, tailW + tongues))) * smoothstep(-0.14, 0.10, -q.x) * (1.0 - smoothstep(0.68, 1.0, tx));
      float tailField = tailMask * (isMeteor ? 1.38 : 1.28) - (1.0 - tailN) * (0.36 + tx * 0.48);
      float tailA = smoothstep(0.14, 0.32, tailField);

      float hot = (1.0 - smoothstep(0.0, orbR, r)) * 0.48 + plasma * 0.70;
      vec3 headCol = mix(vec3(0.84, 0.10, 0.02), vec3(1.00, 0.68, 0.10), smoothstep(0.18, 0.54, hot));
      headCol = mix(headCol, vec3(1.00, 1.00, 0.95), smoothstep(0.56, 0.84, hot));
      vec3 tailCol = mix(vec3(0.68, 0.06, 0.02), vec3(1.00, 0.48, 0.06), smoothstep(0.14, 0.50, tailField));
      tailCol = mix(tailCol, vec3(1.00, 0.94, 0.48), smoothstep(0.58, 0.88, tailField));

      vec3 col = mix(vec3(0.96, 0.28, 0.04), tailCol, tailA);
      col = mix(col, headCol, inside);
      col = mix(col, vec3(1.00, 0.98, 0.82), clamp(rim * 0.95 + cone * 0.88, 0.0, 1.0));
      float aura = exp(-max(0.0, r - orbR) * 4.5) * (isMeteor ? 0.62 : 0.48);
      float alpha = clamp(max(max(inside * 0.99, max(rim * 0.96, cone)), max(tailA * 0.95, aura)) * u_alpha, 0.0, 1.0);
      alpha *= 1.0 - smoothstep(0.84, 0.99, max(abs(p.x), abs(p.y)));
      gl_FragColor = vec4(col * alpha, alpha);
      return;
    }

    // MODES 0 (C), 2 (A), 3 (S SOLAR), 4 (SS IMPERIAL CRIMSON-GOLD), 5 (EX SUPERNOVA SUN)
    float r = length(p);
    float ang = atan(p.y, p.x);

    vec2 sphereUV = p * 6.4 + vec2(cos(t * 1.6), sin(t * 1.3)) * 0.9 + u_seed;
    float gran1 = fbm(sphereUV + vec2(t * 2.4, -t * 1.6));
    float gran2 = fbm(sphereUV * 2.2 - vec2(t * 3.0, t * 2.0));
    float plasma = gran1 * 0.60 + gran2 * 0.40;

    float swirlSpd = (u_mode == 5) ? 7.2 : ((u_mode >= 3) ? 6.2 : 5.2);
    vec2 edgeUV = vec2(ang * 4.0 + t * swirlSpd, r * 7.8 - t * 5.8 + u_seed);
    float edgeNoise = fbm(edgeUV);
    float droplets = smoothstep(0.62, 0.76, fbm(p * 12.0 - vec2(t * 5.2, 0.0) + u_seed)) * smoothstep(0.92, 0.48, r) * smoothstep(0.42, 0.58, r);

    float orbR = (u_mode == 0) ? 0.48 : ((u_mode >= 4) ? 0.51 : 0.49);
    float inside = 1.0 - smoothstep(orbR - 0.04, orbR + 0.03, r);
    float rim = exp(-pow((r - (orbR - 0.02)) * 22.0, 2.0)) * (0.86 + 0.34 * edgeNoise);

    float coronaWave = 0.0;
    if (u_mode == 3) coronaWave = sin(ang * 6.0 - t * 9.5) * 0.13 + sin(ang * 3.0 + t * 5.0) * 0.05;
    else if (u_mode == 4) coronaWave = sin(ang * 5.0 + t * 10.5) * 0.11;
    else if (u_mode == 5) coronaWave = sin(ang * 8.0 - t * 12.0 + r * 4.0) * 0.14;
    else if (u_mode == 2) coronaWave = sin(ang * 2.0 - t * 10.0) * 0.09;

    float fringeReach = (u_mode >= 3) ? 0.34 : 0.25;
    float fringeField = (1.0 - smoothstep(orbR - 0.04, orbR + fringeReach + coronaWave, r)) * 1.30 - (1.0 - edgeNoise) * 0.62;
    float fringe = smoothstep(0.15, 0.39, fringeField);
    float aura = exp(-max(0.0, r - orbR) * 4.8) * ((u_mode >= 3) ? 0.54 : 0.46);

    float centerHot = (1.0 - smoothstep(0.0, orbR, r)) * 0.45 + plasma * 0.70;
    vec3 colCore, colFringe, colRim, colAura, colDrop;

    if (u_mode == 0) {
      colCore = mix(vec3(1.00, 0.46, 0.04), vec3(1.00, 0.90, 0.28), smoothstep(0.28, 0.64, centerHot));
      colCore = mix(colCore, vec3(1.00, 1.00, 0.92), smoothstep(0.70, 0.92, centerHot));
      colFringe = mix(vec3(0.94, 0.20, 0.04), vec3(1.00, 0.64, 0.08), edgeNoise);
      colRim = vec3(1.00, 0.96, 0.58);
      colAura = vec3(1.00, 0.44, 0.08);
      colDrop = vec3(1.00, 0.80, 0.24);
    } else if (u_mode == 2) {
      colCore = mix(vec3(0.92, 0.16, 0.04), vec3(1.00, 0.80, 0.22), smoothstep(0.24, 0.58, centerHot));
      colCore = mix(colCore, vec3(1.00, 1.00, 0.90), smoothstep(0.68, 0.90, centerHot));
      colFringe = mix(vec3(0.72, 0.05, 0.05), vec3(1.00, 0.38, 0.06), edgeNoise);
      colRim = vec3(1.00, 0.92, 0.52);
      colAura = vec3(0.92, 0.16, 0.05);
      colDrop = vec3(1.00, 0.70, 0.18);
    } else if (u_mode == 3) {
      colCore = mix(vec3(1.00, 0.68, 0.12), vec3(1.00, 0.96, 0.58), smoothstep(0.16, 0.48, centerHot));
      colCore = mix(colCore, vec3(1.00, 1.00, 1.00), smoothstep(0.50, 0.78, centerHot));
      colFringe = mix(vec3(0.96, 0.26, 0.04), vec3(1.00, 0.84, 0.22), edgeNoise);
      colRim = vec3(1.00, 1.00, 0.94);
      colAura = vec3(1.00, 0.66, 0.14);
      colDrop = vec3(1.00, 0.98, 0.66);
    } else if (u_mode == 4) {
      colCore = mix(vec3(0.84, 0.09, 0.02), vec3(1.00, 0.64, 0.10), smoothstep(0.18, 0.52, centerHot));
      colCore = mix(colCore, vec3(1.00, 0.98, 0.84), smoothstep(0.58, 0.84, centerHot));
      colFringe = mix(vec3(0.56, 0.03, 0.02), vec3(1.00, 0.34, 0.04), edgeNoise);
      colRim = vec3(1.00, 0.94, 0.62);
      colAura = vec3(0.92, 0.20, 0.03);
      colDrop = vec3(1.00, 0.86, 0.34);
    } else {
      colCore = mix(vec3(1.00, 0.58, 0.06), vec3(1.00, 0.96, 0.56), smoothstep(0.14, 0.44, centerHot));
      colCore = mix(colCore, vec3(1.00, 1.00, 1.00), smoothstep(0.46, 0.74, centerHot));
      colFringe = mix(vec3(0.84, 0.08, 0.03), vec3(1.00, 0.82, 0.18), edgeNoise);
      colRim = vec3(1.00, 1.00, 0.96);
      colAura = vec3(1.00, 0.74, 0.16);
      colDrop = vec3(1.00, 0.98, 0.76);
    }

    vec3 col = mix(colAura, colFringe, fringe);
    col = mix(col, colCore, inside);
    col = mix(col, colRim, clamp(rim * 0.95, 0.0, 1.0));
    col = mix(col, colDrop, droplets);

    float colorBuffer = max(max(inside * 0.99, rim * 0.97), max(fringe * 0.92, droplets * 0.92));
    float lightBuffer = aura * 0.88;
    float alpha = clamp(max(colorBuffer, lightBuffer) * u_alpha, 0.0, 1.0);
    alpha *= 1.0 - smoothstep(0.84, 0.99, r);
    gl_FragColor = vec4(col * alpha, alpha);
  }
`;

export const FIREBALL_GRADES = [
  { code: 'C',  orbSize: 54, arc: 10, rotateBall: false, tailOff: 0,   shaderMode: 0, satCount: 0, skyMeteorSize: 0,   windup: .11, flight: .34, stop: .028, shake: 2.8 },
  { code: 'B',  orbSize: 78, arc: 4,  rotateBall: true,  tailOff: .18, shaderMode: 1, satCount: 0, skyMeteorSize: 0,   windup: .10, flight: .28, stop: .034, shake: 3.4 },
  { code: 'A',  orbSize: 58, arc: 13, rotateBall: false, tailOff: 0,   shaderMode: 2, satCount: 2, skyMeteorSize: 0,   windup: .12, flight: .35, stop: .040, shake: 4.0 },
  { code: 'S',  orbSize: 64, arc: 14, rotateBall: false, tailOff: 0,   shaderMode: 3, satCount: 2, skyMeteorSize: 0,   windup: .13, flight: .36, stop: .046, shake: 4.8 },
  { code: 'SS', orbSize: 66, arc: 12, rotateBall: false, tailOff: 0,   shaderMode: 4, satCount: 3, skyMeteorSize: 88,  windup: .13, flight: .34, stop: .054, shake: 5.6 },
  { code: 'EX', orbSize: 70, arc: 13, rotateBall: false, tailOff: 0,   shaderMode: 5, satCount: 4, skyMeteorSize: 128, windup: .15, flight: .35, stop: .064, shake: 7.2 },
];

const TAU = Math.PI * 2;
const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const hash = x => { const f = Math.sin(x * 127.1 + 311.7) * 43758.5453; return f - Math.floor(f); };
const out = t => 1 - Math.pow(1 - clamp(t), 3);
const envelope = t => t < .12 ? t / .12 : Math.pow(clamp((1 - t) / .88), 1.35);
const ramp = ['#520a08', '#a51608', '#e63c0b', '#ff8219', '#ffd14a', '#fff3a6', '#ffffff'];

export function star4(ctx, x, y, r, rot = 0) {
  if (r < .2 || !Number.isFinite(r)) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  for (let k = 0; k < 8; k++) {
    const a = k * TAU / 8, s = k % 2 ? r * .20 : r;
    if (k) ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s);
    else ctx.moveTo(s, 0);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

function line(ctx, x0, y0, x1, y1, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
}

function shard(ctx, r, a, sweep, w, color, alpha) {
  if (alpha <= .01 || w <= .25 || r <= .5) return;
  ctx.save(); ctx.globalAlpha *= clamp(alpha); ctx.fillStyle = color; ctx.beginPath();
  for (let k = 0; k <= 12; k++) {
    const u = k / 12, th = a + sweep * u, d = r + Math.sin(u * Math.PI) * w * .62;
    if (k) ctx.lineTo(Math.cos(th) * d, Math.sin(th) * d);
    else ctx.moveTo(Math.cos(th) * d, Math.sin(th) * d);
  }
  for (let k = 12; k >= 0; k--) {
    const u = k / 12, th = a + sweep * u, d = Math.max(.6, r - Math.sin(u * Math.PI) * w * .38);
    ctx.lineTo(Math.cos(th) * d, Math.sin(th) * d);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

function mist(ctx, x, y, r, alpha, hot = false) {
  if (alpha <= .005 || r < .8) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, hot ? 'rgba(218,54,10,.64)' : 'rgba(42,8,6,.78)');
  g.addColorStop(.52, hot ? 'rgba(160,26,6,.26)' : 'rgba(84,16,8,.30)');
  g.addColorStop(1, 'rgba(42,8,6,0)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}

function spikeBlade(ctx, a, r0, len, w, outerCol, innerCol, alpha) {
  if (alpha <= .01 || len <= 2) return;
  ctx.save(); ctx.globalAlpha *= clamp(alpha);
  ctx.fillStyle = outerCol;
  ctx.beginPath();
  ctx.moveTo(Math.cos(a - w) * r0, Math.sin(a - w) * r0);
  ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
  ctx.lineTo(Math.cos(a + w) * r0, Math.sin(a + w) * r0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = innerCol;
  ctx.beginPath();
  ctx.moveTo(Math.cos(a - w * .46) * (r0 * .92), Math.sin(a - w * .46) * (r0 * .92));
  ctx.lineTo(Math.cos(a) * (len * .76), Math.sin(a) * (len * .76));
  ctx.lineTo(Math.cos(a + w * .46) * (r0 * .92), Math.sin(a + w * .46) * (r0 * .92));
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

// Crisp C-craft atmospheric particle wake escalating cleanly across C -> EX
export function paintFlightWake(ctx, x, y, angle, size, grade, age, seed, reduced = false) {
  if (reduced || age <= 0) return;
  const u = size / FIREBALL_GRADES[grade].orbSize;
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(u, u);
  const count = 20 + grade * 7;
  const span = grade === 1 ? 112 : 68 + grade * 12;
  for (let i = 0; i < count; i++) {
    const h = hash(seed + i * 3.17), life = .18 + h * .18;
    const t = (age / life + h) % 1;
    if (t * life > age) continue;
    const back = 10 + t * span;
    const spread = (hash(i * 9 + seed) - .5) * (8 + t * (16 + grade * 4));
    const px = -back, py = spread - t * t * (7 + h * 11);
    const alpha = Math.pow(1 - t, 1.45);
    if (i % 3 === 0) {
      mist(ctx, px, py, 5 + t * (8 + grade * 1.4), alpha * (grade >= 4 ? .44 : .34), i % 2 === 0 && grade < 4);
    } else {
      ctx.save(); ctx.globalAlpha *= alpha;
      const color = ramp[t < .28 ? 6 : t < .62 ? 5 : t < .82 ? 4 : 2];
      if (i % 3 === 1 && grade !== 1) {
        const sr = (2.1 + h * 2.2 + grade * .25) * (1 - t * .35);
        ctx.fillStyle = '#951808'; star4(ctx, px, py, sr * 1.55, h + age * 2.4);
        ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = color;
        star4(ctx, px, py, sr, h + age * 2.4);
      } else {
        const len = (grade === 1 ? 15 + h * 14 : 6 + h * (8 + grade * 2)) * (1 - t * .6);
        line(ctx, px, py, px - len, py + .9, '#9a1b08', 1.6);
        line(ctx, px, py, px - len * .88, py + .7, color, .95);
      }
      ctx.restore();
    }
  }
  ctx.restore();
}

// Organic roaring comet plume + tapered crimson-gold flame tongues + star embers behind plunging SS / EX Meteors!
export function paintSkyMeteorTrail(ctx, sx, sy, x, y, angle, size, grand, clock, seed, reduced = false) {
  if (reduced) return;
  const dist = Math.hypot(x - sx, y - sy);
  if (dist < 4) return;
  const dx = Math.cos(angle), dy = Math.sin(angle);
  const nx = -dy, ny = dx;
  const streakLen = Math.min(dist, grand ? 170 : 115);

  ctx.save();
  // 1) Billowing dark charcoal-crimson re-entry smoke & fiery mist plume tapering back
  const puffs = grand ? 14 : 9;
  for (let i = 0; i < puffs; i++) {
    const f = (i + .25) / puffs;
    const h = hash(seed + i * 5.3);
    const sway = Math.sin(clock * 14 + i * 1.4 + seed) * size * .07 * f;
    const spread = (h - .5) * size * (.26 + f * .32) + sway;
    const px = x - dx * (f * streakLen) + nx * spread;
    const py = y - dy * (f * streakLen) + ny * spread;
    mist(ctx, px, py, size * (.20 + f * .18) * (1 - f * .35), (1 - f) * .56, i % 3 !== 0);
  }

  // 2) Organic tapered flame tongues peeling off the meteor shoulders (NO rigid parallel straight sticks!)
  const tongues = grand ? 7 : 5;
  for (let i = 0; i < tongues; i++) {
    const h = hash(seed + i * 9.1);
    const side = (i / Math.max(1, tongues - 1) - .5) * 2;
    const shoulder = side * size * (.22 + h * .08);
    const tailSpread = side * size * (.04 + h * .10) + Math.sin(clock * 18 + i * 2.1) * size * .05;
    const len = streakLen * (.34 + (1 - Math.abs(side) * .45) * .52 + h * .14);
    const headBack = Math.abs(side) * size * .14;
    const x0 = x - dx * headBack + nx * shoulder;
    const y0 = y - dy * headBack + ny * shoulder;
    const x1 = x - dx * (headBack + len) + nx * tailSpread;
    const y1 = y - dy * (headBack + len) + ny * tailSpread;
    const w = (grand ? 7.5 : 5.2) * (1 - Math.abs(side) * .35);
    const mx = (x0 + x1) * .5 + nx * Math.sin(clock * 16 + i) * 5;
    const my = (y0 + y1) * .5 + ny * Math.sin(clock * 16 + i) * 5;

    ctx.save();
    ctx.globalAlpha = .72 * (1 - Math.abs(side) * .28);
    ctx.fillStyle = i % 2 === 0 ? '#a81404' : '#e63c08';
    ctx.beginPath();
    ctx.moveTo(x0 + nx * w, y0 + ny * w);
    ctx.quadraticCurveTo(mx + nx * w * .38, my + ny * w * .38, x1, y1);
    ctx.quadraticCurveTo(mx - nx * w * .38, my - ny * w * .38, x0 - nx * w, y0 - ny * w);
    ctx.closePath(); ctx.fill();

    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = .82 * (1 - Math.abs(side) * .32);
    ctx.fillStyle = i % 2 === 0 ? '#ffea78' : '#ffb838';
    ctx.beginPath();
    ctx.moveTo(x0 + nx * w * .45, y0 + ny * w * .45);
    ctx.quadraticCurveTo(mx, my, x0 + (x1 - x0) * .72, y0 + (y1 - y0) * .72);
    ctx.quadraticCurveTo(mx, my, x0 - nx * w * .45, y0 - ny * w * .45);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 3) Scattered razor-short ember needles & 4-point twinkling star glints peeling into the wake
  const sparks = grand ? 18 : 11;
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < sparks; i++) {
    const h = hash(seed + i * 7.9);
    const f = ((i + .15) / sparks + (clock * 1.4 + h) % 1 * .18) % 1;
    const lat = (hash(seed + i * 13.7) - .5) * size * (.58 + f * .35);
    const px = x - dx * (f * streakLen * 1.05) + nx * lat;
    const py = y - dy * (f * streakLen * 1.05) + ny * lat;
    ctx.globalAlpha = (1 - f) * .94;
    if (i % 2 === 0) {
      ctx.fillStyle = i % 4 === 0 ? '#ffffff' : '#ffe672';
      star4(ctx, px, py, (grand ? 5.6 : 3.8) * (1 - f * .45), clock * 5 + i);
    } else {
      const nl = (grand ? 18 : 12) * (1 - f * .5);
      line(ctx, px, py, px - dx * nl + nx * (lat * .08), py - dy * nl + ny * (lat * .08), '#ffea80', grand ? 1.5 : 1.15);
    }
  }
  ctx.restore();
}

export function paintFlightGlints(ctx, x, y, size, grade, clock, seed) {
  if (grade < 3) return;
  ctx.save(); ctx.translate(x, y);
  ctx.globalCompositeOperation = 'lighter';
  const count = grade === 5 ? 2 : 1;
  const r = size * .38;
  for (let i = 0; i < count; i++) {
    const a = clock * 6.4 + i * Math.PI + seed;
    ctx.globalAlpha = .88;
    ctx.fillStyle = '#ffffff';
    star4(ctx, Math.cos(a) * r, Math.sin(a) * r, grade === 5 ? size * .095 : size * .07, clock * 5 + i);
  }
  ctx.restore();
}

export function paintCastGate(ctx, x, y, angle, grade, age, life, clock, unit = 1, reduced = false) {
  if (age < 0 || age >= life) return;
  const t = age / life, env = envelope(t);
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(unit, unit); ctx.globalAlpha *= env;

  // B Grade: Forward supersonic flame jet bursting out of launch ring
  if (grade === 1 && t < .45) {
    const jt = t / .45;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= (1 - jt) * .88;
    ctx.fillStyle = '#ffe878';
    ctx.beginPath(); ctx.moveTo(50 * (.5 + jt * .6), 0); ctx.lineTo(-4, -9 * (1 - jt * .6)); ctx.lineTo(-4, 9 * (1 - jt * .6)); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  const n = grade <= 1 ? 2 : grade === 5 ? 4 : 3;
  for (let j = 0; j < n; j++) {
    const r = (28 + grade * 2.2 - j * 6) * (.72 + t * .38);
    ctx.save(); ctx.translate(j * 10 - (grade > 1 ? 6 : 0), 0); ctx.scale(.42, 1);
    ctx.rotate(reduced ? 0 : clock * (j % 2 ? -4.5 : 4.0));
    ctx.strokeStyle = grade >= 4 ? '#7c0a04' : '#9e1408'; ctx.lineWidth = (4.2 + grade * .3) * (1 - t * .45);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
    ctx.strokeStyle = j === n - 1 ? '#fff49c' : (j === 0 && grade >= 4 ? '#ff5810' : '#ff9820'); ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, r * .94, 0, TAU); ctx.stroke();
    if (grade >= 2 && j === 0) {
      const ticks = grade >= 3 ? 12 : 8;
      for (let k = 0; k < ticks; k++) {
        const a = k * TAU / ticks;
        line(ctx, Math.cos(a) * r * .90, Math.sin(a) * r * .90, Math.cos(a) * r * 1.18, Math.sin(a) * r * 1.18, '#fff3a6', 1.3);
      }
    }
    if (grade >= 4 && j === 0) {
      const sides = grade === 5 ? 4 : 3;
      ctx.strokeStyle = grade === 5 ? '#ffffff' : '#ffda68'; ctx.lineWidth = 1.4;
      for (let s = 0; s < 2; s++) {
        ctx.beginPath();
        for (let k = 0; k < sides; k++) {
          const a = k * TAU / sides + s * (Math.PI / sides);
          if (k === 0) ctx.moveTo(Math.cos(a) * r * .86, Math.sin(a) * r * .86);
          else ctx.lineTo(Math.cos(a) * r * .86, Math.sin(a) * r * .86);
        }
        ctx.closePath(); ctx.stroke();
      }
    }
    ctx.restore();
  }
  if (!reduced && t < .40) {
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= 1 - t / .40;
    for (let i = 0; i < 8 + grade * 2; i++) {
      const a = i * TAU / (8 + grade * 2), r = (36 + grade * 3) * (1 - out(t / .40));
      line(ctx, Math.cos(a) * (r + 11), Math.sin(a) * (r + 11), Math.cos(a) * r, Math.sin(a) * r, '#fff5a8', 1.0);
    }
  }
  if (!reduced && t > .42) {
    for (let i = 0; i < 7 + grade; i++) shard(ctx, 21 + t * 22, i * TAU / (7 + grade) + clock * .8, .20, 1.8, '#a51b08', (1 - t) * .78);
  }
  ctx.restore();
}

function slash(ctx, angle, length, width, alpha, outerCol = '#c81c06') {
  ctx.save(); ctx.rotate(angle); ctx.globalAlpha *= clamp(alpha);
  for (const [s, w, col] of [[1.15, 1.55, outerCol], [1, .60, '#ffffff']]) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-length * s, 0);
    ctx.lineTo(0, -width * w); ctx.lineTo(length * s, 0); ctx.lineTo(0, width * w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

export function paintImpact(ctx, x, y, grade, age, life, angle, seed, unit = 1, grand = false, reduced = false, isSky = false) {
  if (age < 0 || age >= life) return;
  const settle = FIREBALL_GRADES[grade].stop;
  const motionAge = age <= .065 ? age : .065 + Math.max(0, age - .065 - settle * .55);
  const t = clamp(motionAge / life), e = out(t);
  const power = grand ? 1.55 : isSky ? 1.30 : (grade === 5 && !isSky ? 1.05 : 1 + grade * .09);
  ctx.save(); ctx.translate(x, y); ctx.scale(unit * power, unit * power);

  // EX Beat 1 (Brand Lock): Clean 65ms pure-white star flash + inward vacuum-pull golden ring before the Giant Sky Meteor!
  if (grade === 5 && !grand && !isSky) {
    if (age < .09) {
      const f = age / .09;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1 - f * .45;
      ctx.fillStyle = '#ffe878'; star4(ctx, 0, 0, 48 * (1 - f * .25), 0);
      ctx.fillStyle = '#ffffff'; star4(ctx, 0, 0, 32 * (1 - f * .30), Math.PI * .25);
      ctx.restore();
    }
    // Inward pulling resonance rings signaling the incoming Giant Solar Meteor!
    const pull = clamp(age / .28);
    if (pull < 1) {
      ctx.save(); ctx.globalAlpha = Math.sin(pull * Math.PI) * .92;
      ctx.strokeStyle = '#ffdf52'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, 56 * (1 - pull * .72), 0, TAU); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(0, 0, 38 * (1 - pull * .65), 0, TAU); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  // 1) Dark charcoal-crimson contrast smoke puffs behind razor flash
  if (!reduced) {
    const smCount = grand ? 11 : isSky ? 9 : 7 + Math.floor(grade / 2);
    for (let i = 0; i < smCount; i++) {
      const h = hash(seed + i * 4.1), a = i * TAU / smCount + h;
      const d = 14 + e * ((grand ? 38 : 22) + h * 18);
      mist(ctx, Math.cos(a) * d, Math.sin(a) * d - age * 18, (grand ? 12 : 9) + t * (12 + h * 7), (1 - t) * .48, i % 3 === 0);
    }
  }

  // 2) Primary 65ms High-Contrast Flash (Distinct per grade!)
  if (age < .075) {
    const f = age / .075;
    if (grade === 1) {
      // B: Piercing Horizontal Thrust-Slash
      slash(ctx, angle, 64 + f * 30, 8.5 * (1 - f * .62), 1 - f * .45, '#d62406');
    } else if (grand) {
      // EX BEAT 3 CLIMAX: Massive 8-way Supernova Cross+X + Blinding Pure-White Starburst!
      for (const ang of [Math.PI / 4, -Math.PI / 4, 0, Math.PI / 2]) {
        slash(ctx, ang, 74 + f * 26, 9.8 * (1 - f * .58), 1 - f * .42, '#cc2004');
      }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1 - f * .45;
      ctx.fillStyle = '#fff59c'; star4(ctx, 0, 0, 62 * (1 - f * .22), f * .2);
      ctx.fillStyle = '#ffffff'; star4(ctx, 0, 0, 44 * (1 - f * .28), Math.PI / 4);
      ctx.restore();
    } else {
      const isEight = grade === 3 || (grade === 4 && isSky);
      slash(ctx, Math.PI / 4, 50 + f * 24, 8.2 * (1 - f * .62), 1 - f * .48, '#d42206');
      slash(ctx, -Math.PI / 4, 50 + f * 24, 8.2 * (1 - f * .62), 1 - f * .48, '#d42206');
      if (isEight) {
        slash(ctx, 0, 56 + f * 20, 5.6 * (1 - f * .62), 1 - f * .52, '#e63608');
        slash(ctx, Math.PI / 2, 46 + f * 20, 5.6 * (1 - f * .62), 1 - f * .52, '#e63608');
      }
    }
  }

  // 3) Grade-Specific Second Beats & Heavy Climax Details (NEVER flimsy!)
  if (grade === 1) {
    // B: Bold forward sweeping crescent shockwave
    ctx.save(); ctx.rotate(angle);
    shard(ctx, 20 + e * 54, -1.05, 2.10, (1 - t) * 5.8, '#b81a06', (1 - t) * .92);
    shard(ctx, 18 + e * 54, -.90, 1.80, (1 - t) * 2.6, '#fff278', (1 - t) * .96);
    ctx.restore();
  }

  // A Grade 2nd Beat (+0.15s): Inward Contraction -> BOLD 8-Petal Crimson-Gold Lotus Burst!
  if (grade === 2) {
    if (age > .05 && age < .17) {
      const it = (age - .05) / .12;
      ctx.save(); ctx.globalAlpha = Math.sin(it * Math.PI) * .92;
      ctx.strokeStyle = '#ffdf70'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, 56 * (1 - it * .78), 0, TAU); ctx.stroke();
      ctx.restore();
    } else if (age >= .15 && age < .62) {
      const lt = (age - .15) / .47;
      const le = out(lt);
      if (lt < .22) {
        const bf = lt / .22;
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1 - bf;
        ctx.fillStyle = '#ffe878'; star4(ctx, 0, 0, 58 * (1 - bf * .2), 0);
        ctx.fillStyle = '#ffffff'; star4(ctx, 0, 0, 42 * (1 - bf * .25), Math.PI / 4);
        ctx.restore();
      }
      // Crisp Crimson-Gold Outer Lotus Shockwave Ring
      ctx.save(); ctx.globalAlpha = (1 - lt) * .92;
      ctx.strokeStyle = '#b81406'; ctx.lineWidth = Math.max(1.2, 4.4 * (1 - lt * .6));
      ctx.beginPath(); ctx.arc(0, 0, 26 + le * 54, 0, TAU); ctx.stroke();
      ctx.strokeStyle = '#ffe97a'; ctx.lineWidth = Math.max(.9, 2.0 * (1 - lt * .55));
      ctx.beginPath(); ctx.arc(0, 0, 24 + le * 54, 0, TAU); ctx.stroke();
      ctx.restore();
      for (let k = 0; k < 8; k++) {
        const a = k * TAU / 8 + lt * .18;
        spikeBlade(ctx, a, 16 + le * 22, 40 + le * 58, .20 * (1 - lt * .42), '#9e1004', '#ffe868', (1 - lt) * .98);
      }
    }
  }

  // SS Sky Meteor 2nd Beat & EX Grand Climax: Bold MapleStory Jagged Meteor Flame Spikes around Hollowed Center!
  if ((grade === 4 && isSky) || grand) {
    const spDur = grand ? .42 : .34;
    if (age < spDur) {
      const st = age / spDur, se = out(st);
      const nSp = grand ? 12 : 9;
      for (let k = 0; k < nSp; k++) {
        const h = hash(seed + k * 6.3);
        const a = k * TAU / nSp + (h - .5) * .20;
        const r0 = 14 + se * (grand ? 20 : 14);
        const len = (grand ? 34 : 26) + se * ((grand ? 58 : 42) + h * 18);
        spikeBlade(ctx, a, r0, len, (.11 + h * .05) * (1 - st * .45), '#a81204', '#ffdc58', (1 - st) * .95);
      }
    }
  }

  // S / SS / EX Crisp Expanding 1.8px Precision Shockwave Ring
  if (grade >= 3 && age > .05 && age < .44) {
    const wt = (age - .05) / .39;
    ctx.save(); ctx.globalAlpha = (1 - wt) * .90;
    ctx.strokeStyle = grand ? '#fff596' : '#ffc442';
    ctx.lineWidth = Math.max(.9, (grand ? 2.6 : 1.9) * (1 - wt * .55));
    ctx.beginPath(); ctx.arc(0, 0, 22 + out(wt) * (grand ? 70 : 54), 0, TAU); ctx.stroke();
    ctx.restore();
  }

  // EX GRAND CLIMAX (After 60ms): 6 BOLD LAYERED CALLIGRAPHIC GOLDEN-CRIMSON SWIRLING VORTEX ARCS!
  if (grand && age > .05) {
    const vt = clamp((age - .05) / (life - .05));
    const ve = out(vt), va = Math.pow(1 - vt, 1.10);
    for (let k = 0; k < 6; k++) {
      const dir = k % 2 === 0 ? 1 : -1;
      const a = k * TAU / 6 + vt * 4.8 * dir + seed * .1;
      const r = 24 + (k % 3) * 8 + ve * 52;
      const sweep = (1.05 + (k % 2) * .35) * (1 - vt * .40);
      const thick = (5.8 - (k % 2) * 1.2) * (1 - vt * .55);
      shard(ctx, r, a, sweep, thick, '#b81c04', va * .94);
      shard(ctx, r - 1.2, a + .06, sweep * .84, thick * .52, '#fff496', va * .98);
    }
  }

  // 4) Paper-Thin Shattering Crimson & Gold Shell Shards + Piercing 1.5-2px Needle Rays
  const count = reduced ? 5 : (grand ? 18 : isSky ? 14 : 10 + grade * 2);
  for (let i = 0; i < count; i++) {
    const h = hash(seed + i * 5.7), a = i * TAU / count + (h - .5) * .38;
    const d = 18 + e * ((grand ? 46 : 30) + h * 36), spin = a + t * (h - .5) * 1.9;
    const th = (1 - t) * ((grand ? 3.8 : 2.6) + h * 2.2);
    shard(ctx, d, spin, .24 + h * .24, th, '#961406', Math.pow(1 - t, 1.15) * .94);
    if (t < .65) shard(ctx, d - 1.2, spin + .03, .18 + h * .18, th * .48, '#ffda54', Math.pow(1 - t * 1.5, 1.4) * .95);
    if (!reduced) {
      const nr = 20 + e * ((grand ? 48 : 34) + h * 46), len = ((grand ? 14 : 8) + h * 18) * (1 - t * .75);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.pow(1 - t, 1.45);
      line(ctx, Math.cos(a) * nr, Math.sin(a) * nr, Math.cos(a) * (nr + len), Math.sin(a) * (nr + len), '#c82806', 2.0);
      line(ctx, Math.cos(a) * nr, Math.sin(a) * nr, Math.cos(a) * (nr + len), Math.sin(a) * (nr + len), age < .16 ? '#ffffff' : '#ffdf68', 1.1);
      if (i % 3 === 0) { ctx.fillStyle = '#fff5a8'; star4(ctx, Math.cos(a) * nr, Math.sin(a) * nr, (1 - t) * (grand ? 4.8 : 3.4), a + age * 3); }
      ctx.restore();
    }
  }
  ctx.restore();
}

export function paintMythicSeal(ctx, x, y, age, life, clock, unit = 1) {
  if (age < 0 || age >= life) return;
  const t = age / life, env = Math.min(1, age / .14) * clamp((1 - t) / .24);
  const R = 108 * (.62 + .38 * out(age / .22));
  ctx.save(); ctx.translate(x, y); ctx.scale(unit, unit * .44); ctx.globalAlpha *= env;

  // Airy 22% translucent warm crimson halo so bright gold rings pop cleanly on green meadow
  const bg = ctx.createRadialGradient(0, 0, R * .35, 0, 0, Math.max(10, R * 1.08));
  bg.addColorStop(0, 'rgba(130, 22, 6, 0.08)');
  bg.addColorStop(.76, 'rgba(120, 18, 6, 0.24)');
  bg.addColorStop(1, 'rgba(120, 18, 6, 0)');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, R * 1.08, 0, TAU); ctx.fill();

  for (let j = 0; j < 2; j++) {
    ctx.save(); ctx.translate(0, j ? -12 : 0); ctx.rotate(clock * (j ? -.55 : .42));
    for (let k = 0; k < 12; k++) {
      const a = k * TAU / 12;
      shard(ctx, R * (j ? .86 : 1), a, .40, 2.8, '#8a1006', .86);
      shard(ctx, R * (j ? .86 : 1), a, .40, 1.25, '#ffe478', .96);
      const r0 = R * .88, r1 = R * .97, ca = Math.cos(a + .20), sa = Math.sin(a + .20);
      line(ctx, ca * r0, sa * r0, ca * r1, sa * r1, '#fff5b0', 1.3);
    }
    ctx.restore();
  }
  ctx.save(); ctx.rotate(-clock * .75);
  for (let k = 0; k < 8; k++) {
    const a = k * TAU / 8;
    line(ctx, Math.cos(a) * R * .44, Math.sin(a) * R * .44, Math.cos(a + .30) * R * .84, Math.sin(a + .30) * R * .84, '#ffd858', 1.2);
    shard(ctx, R * .44, a, .44, 1.1, '#fff5a8', .88);
  }
  ctx.restore(); ctx.restore();
}

export function paintHeroAura(ctx, x, y, grade, age, life, clock, unit = 1) {
  if (age < 0 || age >= life) return;
  const t = age / life;
  ctx.save(); ctx.translate(x, y); ctx.scale(unit, unit); ctx.globalAlpha *= envelope(t);
  ctx.save(); ctx.scale(1, .40);
  for (let k = 0; k < 3; k++) {
    shard(ctx, 30 + t * 14, k * TAU / 3 + clock * 1.6, 1.15, 2.4, '#a71808', .82);
    shard(ctx, 30 + t * 14, k * TAU / 3 + clock * 1.6, 1.15, 1.0, '#ffe478', .94);
  }
  ctx.restore();
  for (let k = 0; k < (grade === 5 ? 12 : 8); k++) {
    const ph = (t * 2 + k / 12) % 1, a = k * 2.4 + clock * .6;
    const px = Math.cos(a) * (24 + ph * 5), py = -ph * 58;
    ctx.globalAlpha = envelope(t) * Math.sin(ph * Math.PI);
    ctx.fillStyle = '#ffe068'; star4(ctx, px, py, 1.8 + (k % 3), a);
  }
  ctx.restore();
}

export function paintMythicTitle(ctx, x, y, age, life, unit = 1) {
  if (age < 0 || age >= life) return;
  const t = age / life;
  ctx.save(); ctx.translate(x, y); ctx.scale(unit, unit);
  ctx.globalAlpha *= Math.min(1, t / .12) * clamp((1 - t) / .25);
  const g = ctx.createLinearGradient(-136, 0, 136, 0);
  g.addColorStop(0, 'rgba(46,7,5,0)'); g.addColorStop(.22, 'rgba(54,8,6,.86)');
  g.addColorStop(.78, 'rgba(54,8,6,.86)'); g.addColorStop(1, 'rgba(46,7,5,0)');
  ctx.fillStyle = g; ctx.fillRect(-136, -13, 272, 26);
  line(ctx, -114, -13, 114, -13, '#ffe478', 1.0);
  line(ctx, -114, 13, 114, 13, '#ffe478', 1.0);
  ctx.font = '900 12.5px "Apple SD Gothic Neo", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff3a6';
  ctx.fillText('EX 금주 해방 : 태양멸각', 0, .5);
  ctx.restore();
}
