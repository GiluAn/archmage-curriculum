/**
 * High-Craft Procedural Arcane Magic Circle Renderer (Shared by Fire / Frost / Lightning / Void)
 * Built on AAA ARPG multi-layer magic-circle anatomy (Genshin / Lost Ark / Unreal Niagara):
 *   Layer 0: Feathered elemental ground contrast bed (bright-meadow readability without cartoon black outlines)
 *   Layer 1: Counter-rotating Outer Celestial Compass & Handcrafted Procedural Arcane Rune Band (cached 384x384)
 *   Layer 2: Counter-rotating Element-Specific Sacred Geometry Mandala (cached 384x384)
 *   Layer 3: Live additive ('lighter') luminescence pass + focal core pulse + drifting perimeter mana sparks
 */

const PI = Math.PI;
const TAU = Math.PI * 2;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function easeOutCubic(t) {
  const u = 1 - clamp(t, 0, 1);
  return 1 - u * u * u;
}

export const CIRCLE_PALETTES = {
  fire: {
    pool0: 'rgba(42, 14, 6, 0.72)',
    pool1: 'rgba(128, 36, 10, 0.42)',
    pool2: 'rgba(255, 118, 28, 0.16)',
    glow: 'rgba(255, 168, 56, 0.65)',
    ink: '#ff8a2a',
    hi: '#ffe07d',
    core: '#fffbe6',
    darkRim: 'rgba(92, 20, 6, 0.62)',
  },
  frost: {
    pool0: 'rgba(10, 24, 58, 0.74)',
    pool1: 'rgba(38, 86, 168, 0.44)',
    pool2: 'rgba(136, 212, 255, 0.22)',
    glow: 'rgba(162, 228, 255, 0.70)',
    ink: '#7ecbff',
    hi: '#d6f4ff',
    core: '#ffffff',
    darkRim: 'rgba(18, 48, 108, 0.56)',
  },
  lightning: {
    pool0: 'rgba(10, 20, 52, 0.78)',
    pool1: 'rgba(32, 74, 178, 0.46)',
    pool2: 'rgba(84, 184, 255, 0.22)',
    glow: 'rgba(116, 218, 255, 0.74)',
    ink: '#48b6ff',
    hi: '#b8f2ff',
    core: '#ffffff',
    darkRim: 'rgba(14, 34, 96, 0.64)',
  },
  lightningEx: {
    pool0: 'rgba(14, 18, 48, 0.80)',
    pool1: 'rgba(44, 78, 176, 0.48)',
    pool2: 'rgba(255, 212, 92, 0.22)',
    glow: 'rgba(255, 228, 128, 0.74)',
    ink: '#54b8ff',
    hi: '#fff09c',
    core: '#ffffff',
    darkRim: 'rgba(24, 34, 88, 0.64)',
  },
  void: {
    pool0: 'rgba(14, 4, 28, 0.82)',
    pool1: 'rgba(72, 20, 138, 0.48)',
    pool2: 'rgba(188, 76, 255, 0.22)',
    glow: 'rgba(216, 114, 255, 0.72)',
    ink: '#b854ff',
    hi: '#f2b8ff',
    core: '#fff4ff',
    darkRim: 'rgba(42, 10, 82, 0.68)',
  },
};

// Draw a handcrafted geometric arcane rune glyph centered at (0,0) in local box [-s, s]
function drawArcaneGlyph(ctx, idx, s) {
  const k = ((idx % 12) + 12) % 12;
  ctx.beginPath();
  switch (k) {
    case 0: // Vertical spear + upper diamond
      ctx.moveTo(0, -s); ctx.lineTo(0, s);
      ctx.moveTo(0, -s * 0.85); ctx.lineTo(s * 0.52, -s * 0.25); ctx.lineTo(0, s * 0.25); ctx.lineTo(-s * 0.52, -s * 0.25); ctx.closePath();
      break;
    case 1: // Twin chevron rune
      ctx.moveTo(-s * 0.55, s * 0.4); ctx.lineTo(0, -s * 0.8); ctx.lineTo(s * 0.55, s * 0.4);
      ctx.moveTo(-s * 0.42, s * 0.9); ctx.lineTo(0, -s * 0.15); ctx.lineTo(s * 0.42, s * 0.9);
      break;
    case 2: // Forked trident glyph
      ctx.moveTo(0, -s * 0.9); ctx.lineTo(0, s * 0.9);
      ctx.moveTo(-s * 0.55, -s * 0.55); ctx.lineTo(0, 0); ctx.lineTo(s * 0.55, -s * 0.55);
      ctx.moveTo(-s * 0.35, s * 0.55); ctx.lineTo(s * 0.35, s * 0.55);
      break;
    case 3: // Hourglass arcane seal
      ctx.moveTo(-s * 0.55, -s * 0.75); ctx.lineTo(s * 0.55, -s * 0.75);
      ctx.lineTo(-s * 0.55, s * 0.75); ctx.lineTo(s * 0.55, s * 0.75); ctx.closePath();
      break;
    case 4: // Crescent & axis
      ctx.moveTo(0, -s * 0.95); ctx.lineTo(0, s * 0.95);
      ctx.moveTo(-s * 0.5, -s * 0.3); ctx.quadraticCurveTo(0, s * 0.55, s * 0.5, -s * 0.3);
      break;
    case 5: // Lightning Z-sigil
      ctx.moveTo(-s * 0.48, -s * 0.8); ctx.lineTo(s * 0.48, -s * 0.35);
      ctx.lineTo(-s * 0.48, s * 0.35); ctx.lineTo(s * 0.48, s * 0.8);
      break;
    case 6: // Double-bar staff
      ctx.moveTo(-s * 0.28, -s * 0.88); ctx.lineTo(-s * 0.28, s * 0.88);
      ctx.moveTo(s * 0.28, -s * 0.6); ctx.lineTo(s * 0.28, s * 0.88);
      ctx.moveTo(-s * 0.52, -s * 0.25); ctx.lineTo(s * 0.52, s * 0.25);
      break;
    case 7: // Inverted crown rune
      ctx.moveTo(-s * 0.58, -s * 0.65); ctx.lineTo(0, s * 0.85); ctx.lineTo(s * 0.58, -s * 0.65);
      ctx.moveTo(-s * 0.45, -s * 0.15); ctx.lineTo(s * 0.45, -s * 0.15);
      break;
    case 8: // Solar dot & vertical gate
      ctx.moveTo(-s * 0.52, -s * 0.75); ctx.lineTo(-s * 0.52, s * 0.75);
      ctx.moveTo(s * 0.52, -s * 0.75); ctx.lineTo(s * 0.52, s * 0.75);
      ctx.moveTo(0, -s * 0.38); ctx.lineTo(s * 0.32, 0); ctx.lineTo(0, s * 0.38); ctx.lineTo(-s * 0.32, 0); ctx.closePath();
      break;
    case 9: // Hooked elder stave
      ctx.moveTo(-s * 0.32, s * 0.88); ctx.lineTo(-s * 0.32, -s * 0.85);
      ctx.lineTo(s * 0.48, -s * 0.28); ctx.lineTo(-s * 0.32, s * 0.24);
      break;
    case 10: // Star cross glyph
      ctx.moveTo(0, -s * 0.88); ctx.lineTo(0, s * 0.88);
      ctx.moveTo(-s * 0.55, 0); ctx.lineTo(s * 0.55, 0);
      ctx.moveTo(-s * 0.35, -s * 0.52); ctx.lineTo(s * 0.35, s * 0.52);
      break;
    default: // Diamond eye rune
      ctx.moveTo(0, -s * 0.85); ctx.lineTo(s * 0.55, 0); ctx.lineTo(0, s * 0.85); ctx.lineTo(-s * 0.55, 0); ctx.closePath();
      ctx.moveTo(-s * 0.55, 0); ctx.lineTo(s * 0.55, 0);
      break;
  }
  ctx.stroke();
}

// Helper: stroke current path with a soft dark contrast halo, tinted ink, and incandescent core highlight
function strokeLuminous(ctx, pal, baseW, drawPathFn) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft dark-tinted contrast base (keeps bright runes razor legible on sunny green grass!)
  ctx.strokeStyle = pal.darkRim;
  ctx.lineWidth = baseW * 2.35;
  drawPathFn();
  ctx.stroke();

  // Vivid elemental ink pass
  ctx.strokeStyle = pal.ink;
  ctx.lineWidth = baseW * 1.45;
  drawPathFn();
  ctx.stroke();

  // Hot inner luminous core line
  ctx.strokeStyle = pal.hi;
  ctx.lineWidth = Math.max(0.9, baseW * 0.72);
  drawPathFn();
  ctx.stroke();
  ctx.restore();
}

function createOffscreen(size) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return c;
}

// Build Outer Celestial Compass & Procedural Arcane Rune Band Texture (cached per element & tier!)
function buildOuterRingCanvas(elementKey, tier) {
  const S = 384;
  const cx = S * 0.5;
  const cy = S * 0.5;
  const R = S * 0.44;
  const pal = CIRCLE_PALETTES[elementKey] || CIRCLE_PALETTES.frost;
  const c = createOffscreen(S);
  const ctx = c.getContext('2d');
  ctx.translate(cx, cy);

  // 1) Primary double outer bezel rings
  strokeLuminous(ctx, pal, 2.2, () => {
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, TAU);
  });
  strokeLuminous(ctx, pal, 1.35, () => {
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.94, 0, TAU);
  });

  // 2) Inner track ring framing the Rune Band
  const runeOuterR = R * 0.93;
  const runeInnerR = R * (tier === 0 ? 0.79 : 0.75);
  strokeLuminous(ctx, pal, 1.5, () => {
    ctx.beginPath();
    ctx.arc(0, 0, runeInnerR, 0, TAU);
  });
  if (tier >= 1) {
    strokeLuminous(ctx, pal, 0.95, () => {
      ctx.beginPath();
      ctx.arc(0, 0, runeInnerR * 0.95, 0, TAU);
    });
  }

  // 3) Celestial compass degree ticks between outer bezel and rune track
  const tickCount = tier === 0 ? 24 : 48;
  ctx.save();
  ctx.strokeStyle = pal.hi;
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * TAU;
    const major = i % (tier === 0 ? 4 : 6) === 0;
    const r0 = major ? R * 0.92 : R * 0.95;
    const r1 = major ? R * 1.03 : R * 1.00;
    ctx.lineWidth = major ? 2.2 : 1.0;
    ctx.globalAlpha = major ? 0.95 : 0.65;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.restore();

  // 4) Procedural Arcane Rune Band (12 / 18 / 24 glyphs marching cleanly along the circular track!)
  const glyphCount = tier === 0 ? 12 : tier === 1 ? 18 : 24;
  const runeMidR = (runeOuterR + runeInnerR) * 0.5;
  const glyphSz = (runeOuterR - runeInnerR) * 0.34;
  ctx.save();
  for (let i = 0; i < glyphCount; i++) {
    const a = (i / glyphCount) * TAU;
    ctx.save();
    ctx.rotate(a);
    ctx.translate(0, -runeMidR);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Contrast shadow under rune
    ctx.strokeStyle = pal.darkRim;
    ctx.lineWidth = 3.2;
    drawArcaneGlyph(ctx, i + (elementKey.length * 3), glyphSz);
    // Vivid elemental rune ink
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.0;
    drawArcaneGlyph(ctx, i + (elementKey.length * 3), glyphSz);
    // Crisp white-hot center highlight
    ctx.strokeStyle = pal.core;
    ctx.lineWidth = 1.0;
    drawArcaneGlyph(ctx, i + (elementKey.length * 3), glyphSz);
    ctx.restore();
  }
  ctx.restore();

  // 5) Smooth Glowing Mana Pearls & Flowing Filigree Arches (NO pointy diamond spikes!)
  const cardinals = (elementKey === 'frost' || elementKey === 'fire') ? 6 : 8;
  for (let i = 0; i < cardinals; i++) {
    const a = (i / cardinals) * TAU;
    ctx.save();
    ctx.rotate(a);
    const pearlR = R * 0.99;
    const dotSz = R * (tier >= 2 ? 0.036 : 0.028);

    // Soft halo behind pearl
    const pg = ctx.createRadialGradient(pearlR, 0, 0.5, pearlR, 0, dotSz * 2.6);
    pg.addColorStop(0, pal.glow);
    pg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(pearlR, 0, dotSz * 2.6, 0, TAU);
    ctx.fill();

    // Smooth circular mana pearl clasp
    ctx.fillStyle = pal.hi;
    ctx.strokeStyle = pal.darkRim;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(pearlR, 0, dotSz, 0, TAU);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = pal.core;
    ctx.beginPath();
    ctx.arc(pearlR, 0, dotSz * 0.54, 0, TAU);
    ctx.fill();

    // Tier 2 (SS/EX): Delicate smooth circular filigree arches linking pearls!
    if (tier >= 2) {
      const span = TAU / cardinals;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.045, 0.09, span - 0.09);
      ctx.stroke();
      ctx.strokeStyle = pal.core;
      ctx.lineWidth = 0.75;
      ctx.stroke();
    }
    ctx.restore();
  }

  return c;
}

// Build Inner Element-Specific Sacred Geometry Mandala Texture (rotates counter-clockwise!)
function buildInnerSigilCanvas(elementKey, tier) {
  const S = 384;
  const cx = S * 0.5;
  const cy = S * 0.5;
  const R = S * 0.325;
  const pal = CIRCLE_PALETTES[elementKey] || CIRCLE_PALETTES.frost;
  const c = createOffscreen(S);
  const ctx = c.getContext('2d');
  ctx.translate(cx, cy);

  if (elementKey === 'frost') {
    // FROST: Organic Curved 6/8-Fold Snow-Flower Blossom Mandala (100% smooth curves, NO hard polygons or thorny branches!)
    const n = tier >= 2 ? 8 : 6;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      ctx.save();
      ctx.rotate(a);
      // Soft rounded frosted lotus petal fill
      ctx.fillStyle = 'rgba(186, 236, 255, 0.22)';
      ctx.beginPath();
      ctx.moveTo(R * 0.16, 0);
      ctx.bezierCurveTo(R * 0.36, -R * 0.34, R * 0.82, -R * 0.26, R * 0.94, 0);
      ctx.bezierCurveTo(R * 0.82, R * 0.26, R * 0.36, R * 0.34, R * 0.16, 0);
      ctx.closePath();
      ctx.fill();

      strokeLuminous(ctx, pal, 1.4, () => {
        ctx.beginPath();
        ctx.moveTo(R * 0.16, 0);
        ctx.bezierCurveTo(R * 0.36, -R * 0.34, R * 0.82, -R * 0.26, R * 0.94, 0);
        ctx.bezierCurveTo(R * 0.82, R * 0.26, R * 0.36, R * 0.34, R * 0.16, 0);
      });

      // Soft round frost dewdrop near petal crest
      ctx.fillStyle = pal.core;
      ctx.beginPath();
      ctx.arc(R * 0.68, 0, 3.2, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    // Smooth circular lace ring tying the petals together
    strokeLuminous(ctx, pal, 1.15, () => {
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.72, 0, TAU);
    });
  } else if (elementKey === 'lightning' || elementKey === 'lightningEx') {
    // LIGHTNING: Smooth Flowing Orbital Plasma Loops & Glowing Energy Nodes (NO sharp squares or spiky chevrons!)
    const loops = tier >= 1 ? 4 : 3;
    for (let s = 0; s < loops; s++) {
      ctx.save();
      ctx.rotate((s * PI) / loops);
      strokeLuminous(ctx, pal, 1.5, () => {
        ctx.beginPath();
        ctx.ellipse(0, 0, R * 0.92, R * 0.44, 0, 0, TAU);
      });
      ctx.restore();
    }
    // Concentric smooth energy track + 8 soft round glowing plasma nodes
    strokeLuminous(ctx, pal, 1.2, () => {
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.66, 0, TAU);
    });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      const nx = Math.cos(a) * R * 0.90;
      const ny = Math.sin(a) * R * 0.90;
      ctx.fillStyle = pal.hi;
      ctx.beginPath(); ctx.arc(nx, ny, 4.6, 0, TAU); ctx.fill();
      ctx.fillStyle = pal.core;
      ctx.beginPath(); ctx.arc(nx, ny, 2.4, 0, TAU); ctx.fill();
    }
  } else if (elementKey === 'fire') {
    // FIRE: Flowing S-Curved Solar Flame Swirls & Concentric Sun Rings (NO sharp triangular hexagram!)
    strokeLuminous(ctx, pal, 1.5, () => {
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.88, 0, TAU);
    });
    strokeLuminous(ctx, pal, 1.15, () => {
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.58, 0, TAU);
    });
    const petals = 6;
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * TAU;
      ctx.save();
      ctx.rotate(a);
      strokeLuminous(ctx, pal, 1.45, () => {
        ctx.beginPath();
        ctx.moveTo(R * 0.28, 0);
        ctx.bezierCurveTo(R * 0.48, -R * 0.30, R * 0.78, -R * 0.14, R * 0.92, 0);
        ctx.bezierCurveTo(R * 0.72, R * 0.12, R * 0.48, R * 0.04, R * 0.28, 0);
      });
      ctx.restore();
    }
  } else {
    // VOID: Pure Smooth Orbital Crescents (NO rotated squares!)
    for (let s = 0; s < 3; s++) {
      ctx.save();
      ctx.rotate((s * TAU) / 3);
      strokeLuminous(ctx, pal, 1.5, () => {
        ctx.beginPath();
        ctx.arc(R * 0.22, 0, R * 0.56, -PI * 0.62, PI * 0.62);
      });
      ctx.restore();
    }
  }

  // Smooth Concentric Circular Focal Core (NO spiky 8-point star polygon!)
  strokeLuminous(ctx, pal, 1.45, () => {
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.30, 0, TAU);
  });
  strokeLuminous(ctx, pal, 0.95, () => {
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.17, 0, TAU);
  });
  const cg = ctx.createRadialGradient(0, 0, 1, 0, 0, R * 0.24);
  cg.addColorStop(0, pal.core);
  cg.addColorStop(0.5, pal.glow);
  cg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.24, 0, TAU);
  ctx.fill();

  return c;
}

const CACHE = new Map();

function getCircleSprites(elementKey, tier) {
  const key = `${elementKey}_${tier}`;
  let entry = CACHE.get(key);
  if (!entry) {
    entry = {
      outer: buildOuterRingCanvas(elementKey, tier),
      inner: buildInnerSigilCanvas(elementKey, tier),
    };
    CACHE.set(key, entry);
  }
  return entry;
}

/**
 * Draw a high-craft, perspective-squashed, counter-rotating procedural Arcane Magic Circle!
 * @param {CanvasRenderingContext2D} ctx
 * @param {object} opts { x, y, radius, squash=0.40, element='frost', grade=0, open=1, fade=1, time=0, unit=1, pulse=0 }
 */
export function drawArcaneMagicCircle(ctx, opts) {
  const {
    x, y, radius,
    squash = 0.40,
    element = 'frost',
    grade = 0,
    open = 1,
    fade = 1,
    time = 0,
    unit = 1,
    pulse = 0,
    noPool = false,
  } = opts;
  if (!Number.isFinite(radius) || !Number.isFinite(fade) || !Number.isFinite(open) || fade <= 0.01 || open <= 0.01 || radius < 6) return;

  const tier = grade >= 4 ? 2 : grade >= 2 ? 1 : 0;
  const pal = CIRCLE_PALETTES[element] || CIRCLE_PALETTES.frost;
  const sprites = getCircleSprites(element, tier);
  const openE = easeOutCubic(clamp(open, 0, 1));
  const rCur = radius * (0.58 + 0.42 * openE) * (1 + pulse * 0.07);
  const drawSize = rCur * 2.34;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, squash);
  ctx.globalAlpha = clamp(fade * openE, 0, 1);

  // Layer 0: Feathered elemental ground contrast bed (skipped when floating in sky via noPool=true!)
  if (!noPool) {
    const poolR = rCur * 1.44;
    const bg = ctx.createRadialGradient(0, 0, 1, 0, 0, poolR);
    bg.addColorStop(0, pal.pool0);
    bg.addColorStop(0.54, pal.pool1);
    bg.addColorStop(0.84, pal.pool2);
    bg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(0, 0, poolR, 0, TAU);
    ctx.fill();
  }

  // Layer 1: Outer Celestial Compass & Procedural Arcane Rune Band (rotating clockwise)
  ctx.save();
  ctx.rotate(time * 0.42);
  ctx.drawImage(sprites.outer, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
  // Additive luminescence bloom pass
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(fade * openE * (0.48 + pulse * 0.32), 0, 1);
  ctx.drawImage(sprites.outer, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
  ctx.restore();

  // Layer 2: Inner Element-Specific Sacred Geometry Mandala (rotating counter-clockwise)
  const innerSize = drawSize * (0.94 + pulse * 0.05);
  ctx.save();
  ctx.rotate(-time * 0.65);
  ctx.drawImage(sprites.inner, -innerSize * 0.5, -innerSize * 0.5, innerSize, innerSize);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(fade * openE * (0.52 + pulse * 0.36), 0, 1);
  ctx.drawImage(sprites.inner, -innerSize * 0.5, -innerSize * 0.5, innerSize, innerSize);
  ctx.restore();

  // Layer 3: Soft radial core glow pulse
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = clamp(fade * openE * (0.36 + pulse * 0.42), 0, 1);
  const cg = ctx.createRadialGradient(0, 0, 1, 0, 0, rCur * 0.85);
  cg.addColorStop(0, pal.core);
  cg.addColorStop(0.35, pal.glow);
  cg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(0, 0, rCur * 0.85, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.restore();

  // Layer 4: Subtle ascending mana sparkles lifting off the rune perimeter (un-squashed screen space!)
  const sparkN = tier === 0 ? 4 : tier === 1 ? 7 : 10;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < sparkN; i++) {
    const cyc = (time * 1.1 + i / sparkN) % 1;
    const ang = (i / sparkN) * TAU + time * 0.45;
    const px = x + Math.cos(ang) * rCur * 0.92;
    const py = y + Math.sin(ang) * rCur * squash * 0.92 - cyc * (18 + tier * 6) * unit;
    const sa = Math.sin(cyc * PI) * fade * openE * 0.85;
    if (sa <= 0.02) continue;
    const sr = (1.3 + (i % 2) * 0.8) * unit;
    ctx.globalAlpha = clamp(sa, 0, 1);
    ctx.fillStyle = i % 2 === 0 ? pal.core : pal.hi;
    ctx.beginPath();
    ctx.arc(px, py, sr, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}
