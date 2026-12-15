/**
 * Archmage Codex 12-Spell Shape Studio Engine V2 (100% NON-VECTOR PAINTERLY + WEBGL FLUID)
 *
 * ZERO Canvas 2D vector geometry:
 *   - NO ctx.stroke() circles, ellipses, rings, ribbons, or compass magic circles
 *   - NO pointy cross/star polygons, NO sea-urchin needle rays, NO angular spikes
 *
 * Purely composed from:
 *   - 14 Hand-Painted True-Alpha VFX Textures (vfx-nextgen-core-esm.js)
 *   - 5 Real-Time WebGL GLSL Fluid Shaders (webgl-fluid-vfx-esm.js)
 *   - Feathered Radial Optical Blooms, Soft Bokeh Orbs & Textured Particle Pool
 *
 * Includes:
 *   - 6 Locked & Polished Spells (Fireball S3->S1 combo, Ice Shard S5, Firebolt S1,
 *     Stone Drop S1 w/ long tail + punchy impact, Chain Bolt S1, Arcane Ray S5)
 *   - 6 Unselected Spells COMPLETELY REDESIGNED with 5 brand-new non-vector shapes each (N1..N5)
 */

import {
  PI, TAU, clamp, lerp, easeOutCubic, easeInOutQuad, mulberry32,
  getVfxTextures, waitForVfxTextures, getWebGLFluid,
  drawOpticalBloom, drawBokehOrb, drawSprite, createParticlePool,
} from './vfx-nextgen-core-esm.js';

export { waitForVfxTextures };

// ===========================================================================
// 12 CORE SPELLS METADATA (6 LOCKED + 6 COMPLETELY REDESIGNED x 5 SHAPES)
// ===========================================================================
export const CODEX_12_SHAPES = [
  {
    id: 'fireball', name: '화염구', elem: '화염', elemKey: 'fire', rarity: '일반', locked: true,
    lockedLabel: '확정 (S3 지면 비행 + S1 대형 화염 돔)',
    shapes: [
      { id: 0, name: '확정안. 지면 롤링 화구 -> 대형 화염 돔 폭발', desc: 'S3처럼 바닥을 스치듯 굴러가 몬스터에게 도달한 뒤, S1의 웅장한 화염 돔과 열기 구름으로 폭발' },
    ],
  },
  {
    id: 'ice_shard', name: '빙결 파편', elem: '빙결', elemKey: 'frost', rarity: '일반', locked: true,
    lockedLabel: '확정 (S5 회전 빙정 수축 -> 중앙 개화)',
    shapes: [
      { id: 0, name: '확정안. 타겟 포위 회전 빙정 수축 (논벡터)', desc: '벡터 선 없이 6개 손그림 빙정과 서리 안개가 회전 수축하며 중앙에서 빙화로 폭발' },
    ],
  },
  {
    id: 'firebolt', name: '화염 연발', elem: '화염', elemKey: 'fire', rarity: '고급', locked: true,
    lockedLabel: '확정 (S1 고속 직선 4연사 기관포)',
    shapes: [
      { id: 0, name: '확정안. 고속 직선 4연사 기관포 (논벡터)', desc: '벡터 리본을 제거하고 순수 손그림 화염 불꽃과 불씨 입자로 고속 4연사 타격' },
    ],
  },
  {
    id: 'wind_arc', name: '마력 회오리', elem: '마력', elemKey: 'void', rarity: '고급', locked: false,
    shapes: [
      { id: 0, name: 'N1. 쌍익 비전 상승 와류', desc: '지면에서 두 가닥 보라빛 마력 기류가 날개처럼 휘어지며 하늘로 솟구치는 유기적 와류' },
      { id: 1, name: 'N2. 전방 보라 성운 해일 파도', desc: '마법사 앞에서 밀려와 몬스터 무리를 통째로 덮치는 입체적인 마력 안개 해일 파도' },
      { id: 2, name: 'N3. 허공 시공간 균열 폭발', desc: '적 중심 허공이 가로로 찢어지며 성운 오로라와 마력 구름이 사방으로 분출' },
      { id: 3, name: 'N4. 5체 발밑 연쇄 비전 간헐천', desc: '5마리 몬스터 각각의 발밑에서 보라-분홍 마력 불기둥이 시간차로 솟구치는 연쇄 분출' },
      { id: 4, name: 'N5. 공중 중력 성운 응축 -> 산개', desc: '적 머리 위에서 짙은 성운 구름이 소용돌이치며 뭉쳤다가 화려한 비전 불꽃 구름으로 산개' },
    ],
  },
  {
    id: 'frost_ring', name: '서리 폭풍', elem: '빙결', elemKey: 'frost', rarity: '레어', locked: false,
    shapes: [
      { id: 0, name: 'N1. 대각선 혹한 눈보라 돌풍', desc: '하늘 왼쪽 위에서 오른쪽 아래로 전장을 휩쓸며 지나가는 거친 대각선 눈보라와 빙정 폭풍' },
      { id: 1, name: 'N2. 대지 쇄빙 빙산 솟구침', desc: '땅을 뚫고 거대한 빙하 수정 군집이 솟아올랐다 서리 안개로 산산이 부서지는 쇄빙 폭발' },
      { id: 2, name: 'N3. 상공 폭설 구름 + 냉기 폭포', desc: '머리 위에 짙은 빙결 구름과 오로라 커튼이 드리우고 얼음 파편과 눈보라가 폭포처럼 낙하' },
      { id: 3, name: 'N4. 전방 부채꼴 빙결 한파 브레스', desc: 'WebGL 유체 냉기 돌풍이 마법사 앞에서 전방 전체로 뿜어지며 적들을 서리 안개로 동결' },
      { id: 4, name: 'N5. 서리 안개 늪 -> 5체 동시 빙화 개화', desc: '바닥 전체에 자욱한 푸른 서리 안개가 먼저 깔린 뒤 5마리 위치에서 동시에 빙화가 만개' },
    ],
  },
  {
    id: 'stone_drop', name: '운석 낙하', elem: '화염', elemKey: 'fire', rarity: '레어', locked: true,
    lockedLabel: '확정 (S1 긴 꼬리 + 대폭발 강화)',
    shapes: [
      { id: 0, name: '확정안. 45도 초대형 운석 (긴 꼬리 + 대폭발)', desc: '하늘 끝까지 길게 이어지는 맹화 꼬리를 끌고 낙하해 강렬한 백열 섬광과 화염 분화구로 대폭발' },
    ],
  },
  {
    id: 'chain_bolt', name: '연쇄 번개', elem: '번개', elemKey: 'lightning', rarity: '에픽', locked: true,
    lockedLabel: '확정 (S1 지팡이 직선 -> 5체 연쇄)',
    shapes: [
      { id: 0, name: '확정안. 지팡이 직선 전격 -> 5체 연쇄', desc: '순수 WebGL 유체 플라즈마 번개가 지팡이에서 5마리 적을 빠르게 타고 튀는 정통 연쇄' },
    ],
  },
  {
    id: 'arcane_ray', name: '아케인 빔', elem: '마력', elemKey: 'void', rarity: '에픽', locked: true,
    lockedLabel: '확정 (S5 3연발 맥동 펄스 빔)',
    shapes: [
      { id: 0, name: '확정안. 3연발 맥동 펄스 빔 (3박자 포격)', desc: 'WebGL 고출력 유체 레이저가 3박자로 강렬하게 맥동하며 비전 안개 폭발을 중첩' },
    ],
  },
  {
    id: 'comet_rain', name: '혜성 폭우', elem: '화염', elemKey: 'fire', rarity: '에픽', locked: false,
    shapes: [
      { id: 0, name: 'N1. 긴 꼬리 사선 유성우 7연타', desc: '길고 선명한 화염 꼬리를 단 7발 유성이 사선으로 빗발치며 전장 전역을 융단 폭격' },
      { id: 1, name: 'N2. 상공 화염 성운 균열 -> 유성 폭포', desc: '하늘에 불타는 성운 균열이 열리고 그 틈에서 6발의 유성이 부채꼴로 쏟아져 내림' },
      { id: 2, name: 'N3. 거대 모성 공중 분열 -> 6발 동시 폭격', desc: '거대한 어미 혜성이 상공에서 밝게 터지며 6개의 자혜성으로 갈라져 전장을 동시 타격' },
      { id: 3, name: 'N4. 저공 수평 훑기 혜성 3연속 강타', desc: '지면에 낮게 깔려 날아오며 바닥을 길게 긁고 화염 연기 파도를 일으키는 저공 돌진 폭격' },
      { id: 4, name: 'N5. 소용돌이 화염 구름 나선 유성군', desc: '유성들이 직선이 아닌 거대한 화염 소용돌이 궤적을 그리며 하늘에서 감겨 내려꽂힘' },
    ],
  },
  {
    id: 'dragon_br', name: '화룡의 숨결', elem: '화염', elemKey: 'fire', rarity: '전설', locked: false,
    shapes: [
      { id: 0, name: 'N1. 초근접 화염 방사기 (맹화 + 열기 연기)', desc: 'WebGL 유체 용염 위에 거친 화염 혀와 짙은 열기 연기가 폭발적으로 쏟아지는 화염 방사' },
      { id: 1, name: 'N2. S자 유영 화룡 돌진 강타', desc: '불타는 화룡의 몸체처럼 굽이치는 거대 화염 띠가 하늘에서 내려와 적들을 꿰뚫고 재상승' },
      { id: 2, name: 'N3. 대지 용암 균열 전진 -> 화룡 대폭발', desc: '땅을 따라 화염 구름과 불길이 전진해 적 중심에서 초대형 화룡 화염 폭풍으로 분출' },
      { id: 3, name: 'N4. 상공 3갈래 사선 용염 동시 포격', desc: '하늘 높은 곳에서 3줄기 WebGL 용염 브레스가 비스듬히 동시에 쏟아져 전장을 불태움' },
      { id: 4, name: 'N5. 5체 포위 화염 화덕 말아들이기', desc: '적 무리 바깥에서 거대한 화염 구름 벽이 솟아 안쪽으로 휘감아 집어삼키는 화덕 폭발' },
    ],
  },
  {
    id: 'solar_nova', name: '태양 폭발', elem: '번개', elemKey: 'lightningEx', rarity: '전설', locked: false,
    shapes: [
      { id: 0, name: 'N1. 흑점 수축 -> 백열 초신성 구름 폭발', desc: '황금 열기 구름이 한 점으로 강하게 빨려 든 뒤 벡터 링 없이 웅장한 초신성 구름으로 대폭발' },
      { id: 1, name: 'N2. 상공 거대 태양 강림 + 플레어 낙뢰', desc: '허공에 거대한 태양이 떠올라 아래 5마리에게 화염 플레어와 황금 뇌전을 퍼부음' },
      { id: 2, name: 'N3. 황금 뇌전 선타 -> 5점 태양 연쇄 기폭', desc: 'WebGL 황금 번개가 먼저 전장을 가른 뒤 감전된 5곳에서 태양구가 연쇄 폭발' },
      { id: 3, name: 'N4. 전방 휩쓰는 황금 태양풍 파도', desc: '마법사 앞에서 시작된 눈부신 황금 태양풍과 코로나 불꽃이 화면 전체를 가로질러 쓸어냄' },
      { id: 4, name: 'N5. 쌍성(이중 태양) 정면 충돌 대폭발', desc: '좌우 양쪽에서 타오르는 두 태양이 빠르게 돌진해 중앙에서 충돌하며 백열 광폭 구름 분출' },
    ],
  },
  {
    id: 'star_judge', name: '은하 대심판', elem: '마력', elemKey: 'void', rarity: '신화', locked: false,
    shapes: [
      { id: 0, name: 'N1. 상공 회전 성운 + 6줄기 별빛 폭포', desc: '벡터 바닥 링 없이 하늘의 회전 은하 성운에서 6줄기 볼류메트릭 별빛과 성운 안개가 쏟아짐' },
      { id: 1, name: 'N2. 쌍둥이 은하 충돌 빅뱅 폭발', desc: '좌상단과 우상단에서 두 개의 회전 은하가 내려와 중앙에서 충돌하며 전장을 성운으로 뒤덮음' },
      { id: 2, name: 'N3. 전장 오로라 성운 폭풍 + 별빛 개화', desc: 'WebGL 오로라 커튼이 하늘과 전장을 휘감고 그 아래 황금-보라 별빛 구름이 연쇄 개화' },
      { id: 3, name: 'N4. 블랙홀 성운 응축 -> 7줄기 성좌 강타', desc: '타겟 위 짙은 보라 성운이 빛을 응축했다가 7갈래 볼류메트릭 별빛 기둥으로 동시 심판' },
      { id: 4, name: 'N5. 천공 성운 대붕괴 (초대형 은하 낙하)', desc: '하늘의 거대한 은하 성운구가 별빛 꼬리를 끌고 수직 낙하해 전장을 은하 안개로 뒤덮음' },
    ],
  },
];

function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Purely painterly organic wave made of overlapping painted sprites (ZERO vector strokes!)
function drawPainterlyRing(ctx, img, x, y, rad, squash, count, rotOff, sw, sh, alpha, additive = true) {
  if (!img || alpha <= 0.01 || rad < 4) return;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU + rotOff;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad * squash;
    drawSprite(ctx, img, px, py, sw, sh, a + PI * 0.5, alpha, additive);
  }
}

const MON_OFFSETS = [
  { dx: -34, dy: -26 },
  { dx: 36, dy: -22 },
  { dx: 0, dy: 0 },
  { dx: -40, dy: 26 },
  { dx: 40, dy: 28 },
];

export function createShapeVariantInstance(spellId, shapeIdx = 0) {
  const pool = createParticlePool(320);
  const HERO = { x: 185, y: 242 };
  const TARGET = { x: 486, y: 236 };
  const sx = HERO.x + 16, sy = HERO.y - 16;
  const tx = TARGET.x, ty = TARGET.y, gy = TARGET.y + 12;

  let age = 0;
  let rand = mulberry32(101);
  let onBeatCb = null;
  let beatFired = {};
  let emitAcc = 0;

  function fireBeat(key, payload) {
    if (beatFired[key]) return;
    beatFired[key] = true;
    if (onBeatCb) onBeatCb(payload);
  }

  function cast(seed = 1001, onBeat = null) {
    age = 0;
    pool.clear();
    rand = mulberry32(seed + shapeIdx * 317);
    onBeatCb = onBeat;
    beatFired = {};
    emitAcc = 0;
  }

  function emitBurst(x, y, tex, smokeTex, bokehCol, count = 14, spread = 145, sizeMul = 1.0) {
    for (let i = 0; i < count; i++) {
      const a = rand() * TAU;
      const spd = lerp(32, spread, rand());
      const isSmoke = i % 4 === 0;
      const isTex = i % 2 === 0;
      pool.emit({
        x: x + Math.cos(a) * 10, y: y + Math.sin(a) * 6,
        vx: Math.cos(a) * spd, vy: Math.sin(a) * spd * 0.54 - lerp(22, 108, rand()),
        drag: isSmoke ? 0.91 : 0.93,
        grav: isSmoke ? -42 : (i % 3 === 0 ? -52 : 85),
        curl: 20, curlPhase: rand() * TAU,
        tex: isSmoke ? smokeTex : (isTex ? tex : 'bokeh'),
        layer: isSmoke ? 'back' : (isTex ? 'mid' : 'front'),
        size0: (isTex ? lerp(22, 38, rand()) : lerp(3.2, 6.2, rand())) * sizeMul,
        size1: (isTex ? lerp(52, 86, rand()) : lerp(1.0, 2.4, rand())) * sizeMul,
        rot: rand() * TAU, vrot: (rand() - 0.5) * 4.5,
        life: lerp(0.38, 0.78, rand()),
        alpha: isSmoke ? 0.54 : 0.92,
        additive: !isSmoke, col: bokehCol,
      });
    }
  }

  function emitWisp(x, y, tex, bokehCol, sz = 30, vx = 0, vy = -35) {
    const isBokeh = rand() > 0.68;
    pool.emit({
      x: x + (rand() - 0.5) * 10, y: y + (rand() - 0.5) * 10,
      vx: vx + (rand() - 0.5) * 26, vy: vy + (rand() - 0.5) * 24,
      drag: 0.93, grav: -26, curl: 15, curlPhase: rand() * TAU,
      tex: isBokeh ? 'bokeh' : tex,
      layer: isBokeh ? 'front' : 'mid',
      size0: isBokeh ? lerp(2.8, 5.2, rand()) : sz * 0.72,
      size1: isBokeh ? 1.1 : sz * 1.48,
      rot: rand() * TAU, vrot: (rand() - 0.5) * 5,
      life: lerp(0.26, 0.48, rand()), alpha: 0.88, additive: true, col: bokehCol,
    });
  }

  function update(dt) {
    age += dt;
    pool.update(dt);
    emitAcc += dt * 42;
    const doEmit = emitAcc >= 1;
    if (doEmit) emitAcc -= Math.floor(emitAcc);

    // ================= 1. FIREBALL (LOCKED: S3 Ground Rolling -> S1 Huge Fire Dome) =================
    if (spellId === 'fireball') {
      if (age < 0.38 && doEmit) {
        const u = clamp(age / 0.38, 0, 1);
        const px = lerp(sx, tx, u);
        const py = gy - 12 - Math.abs(Math.sin(u * PI * 3.5)) * 7;
        emitWisp(px - 10, py, 'flameWisp', '#ffb84d', 36, -42, -26);
        if (rand() < 0.45) emitWisp(px - 16, py + 4, 'smokeFire', '#ff8c24', 32, -28, -32);
      }
      if (age >= 0.38 && !beatFired.m) {
        emitBurst(tx, ty - 8, 'fireBurst', 'smokeFire', '#ffd166', 24, 175, 1.15);
        fireBeat('m', { shake: 10, flash: true });
      }
    }

    // ================= 2. ICE SHARD (LOCKED: S5 Orbiting Frost Crystals Closing Inward) =================
    else if (spellId === 'ice_shard') {
      if (age < 0.46 && doEmit) {
        const u = clamp(age / 0.46, 0, 1);
        const rad = lerp(96, 12, easeInOutQuad(u));
        const a = age * 7.2 + rand() * TAU;
        emitWisp(tx + Math.cos(a) * rad, ty + Math.sin(a) * rad * 0.48, 'smokeFrost', '#9be8ff', 24, 0, -18);
      }
      if (age >= 0.46 && !beatFired.m) {
        emitBurst(tx, ty - 6, 'frostBurst', 'smokeFrost', '#bae6fd', 22, 160, 1.05);
        fireBeat('m', { shake: 7.5, flash: true });
      }
    }

    // ================= 3. FIREBOLT (LOCKED: S1 Rapid Straight 4-Shot Machine Gun) =================
    else if (spellId === 'firebolt') {
      for (let k = 0; k < 4; k++) {
        const d0 = k * 0.085, fd = 0.24;
        const u = (age - d0) / fd;
        const endX = tx + (k - 1.5) * 18, endY = ty + (k - 1.5) * 12;
        if (u >= 0 && u <= 1 && doEmit) {
          emitWisp(lerp(sx, endX, u), lerp(sy, endY, u), 'flameWisp', '#ffd166', 22, -52, -16);
        }
        if (u >= 1 && !beatFired['b' + k]) {
          emitBurst(endX, endY, 'fireBurst', 'smokeFire', '#ffd460', 9, 105, 0.85);
          fireBeat('b' + k, { shake: 4.5, flash: true });
        }
      }
    }

    // ================= 6. STONE DROP (LOCKED: S1 Long Fiery Tail + Massive Punchy Impact!) =================
    else if (spellId === 'stone_drop') {
      const hitT = 0.40;
      if (age < hitT && doEmit) {
        const u = clamp(age / hitT, 0, 1);
        const mx = lerp(tx - 210, tx, u), my = lerp(gy - 240, gy - 10, u);
        emitWisp(mx - 22, my - 26, 'flameWisp', '#ffd166', 44, -65, -75);
        emitWisp(mx - 42, my - 48, 'smokeFire', '#ff7b24', 48, -45, -55);
      }
      if (age >= hitT && !beatFired.m) {
        emitBurst(tx, gy - 16, 'fireBurst', 'smokeFire', '#ffe07d', 34, 235, 1.38);
        emitBurst(tx, gy - 8, 'flameWisp', 'smokeGold', '#fff6cc', 18, 195, 1.25);
        fireBeat('m', { shake: 15, flash: true });
      }
      if (age >= hitT + 0.14 && !beatFired.m2) {
        emitBurst(tx, gy - 12, 'flameWisp', 'smokeFire', '#ff9e38', 16, 165, 1.1);
        fireBeat('m2', { shake: 8, flash: true });
      }
    }

    // ================= 7. CHAIN BOLT (LOCKED: S1 Staff -> 5-Monster Web Chain) =================
    else if (spellId === 'chain_bolt') {
      if (age >= 0.16 && !beatFired.m) {
        for (const mo of MON_OFFSETS) emitBurst(tx + mo.dx, ty + mo.dy, 'plasmaOrb', 'smokeFrost', '#8be8ff', 5, 95, 0.85);
        fireBeat('m', { shake: 7.5, flash: true });
      }
      if (age >= 0.50 && !beatFired.m2) {
        emitBurst(tx, ty, 'plasmaOrb', 'smokeGold', '#fff09c', 12, 130, 0.9);
        fireBeat('m2', { shake: 6, flash: true });
      }
    }

    // ================= 8. ARCANE RAY (LOCKED: S5 3-Beat Pulsing Laser Bursts) =================
    else if (spellId === 'arcane_ray') {
      for (let k = 0; k < 3; k++) {
        if (age >= 0.18 + k * 0.24 && !beatFired['p' + k]) {
          emitBurst(tx, ty - 6, 'arcaneWisp', 'smokeArcane', '#f4c8ff', 13, 145, 1.0);
          fireBeat('p' + k, { shake: 6.5, flash: true });
        }
      }
    }

    // ================= 4. WIND ARC (REDESIGNED 5 NON-VECTOR SHAPES) =================
    else if (spellId === 'wind_arc') {
      if (age >= 0.24 && !beatFired.m) {
        emitBurst(tx, ty - 14, 'arcaneWisp', 'smokeArcane', '#e879f9', 18, 155, 1.05);
        fireBeat('m', { shake: 7, flash: true });
      }
      if (shapeIdx === 4 && age >= 0.58 && !beatFired.m2) {
        emitBurst(tx, ty - 28, 'arcaneWisp', 'smokeArcane', '#fef08a', 22, 185, 1.15);
        fireBeat('m2', { shake: 9, flash: true });
      }
    }

    // ================= 5. FROST RING (REDESIGNED 5 NON-VECTOR SHAPES) =================
    else if (spellId === 'frost_ring') {
      if (age >= 0.26 && !beatFired.m) {
        emitBurst(tx, ty - 8, 'frostBurst', 'smokeFrost', '#bae6fd', 22, 175, 1.1);
        fireBeat('m', { shake: 7.5, flash: true });
      }
      if (shapeIdx === 4 && age >= 0.52 && !beatFired.m2) {
        for (const mo of MON_OFFSETS) emitBurst(tx + mo.dx, ty + mo.dy, 'frostBurst', 'smokeFrost', '#ffffff', 6, 100, 0.9);
        fireBeat('m2', { shake: 8, flash: true });
      }
    }

    // ================= 9. COMET RAIN (REDESIGNED 5 NON-VECTOR SHAPES) =================
    else if (spellId === 'comet_rain') {
      const n = shapeIdx === 0 ? 7 : shapeIdx === 3 ? 3 : 6;
      for (let k = 0; k < n; k++) {
        const d0 = shapeIdx === 2 ? 0.28 + k * 0.025 : k * 0.085;
        const fd = shapeIdx === 3 ? 0.30 : 0.25;
        if (age >= d0 + fd && !beatFired['c' + k]) {
          const px = tx + ((k - (n - 1) * 0.5) * 28);
          const py = gy - 8 + ((k % 2) * 2 - 1) * 14;
          emitBurst(px, py, 'fireBurst', 'smokeFire', '#ffd86b', 10, 125, 0.95);
          fireBeat('c' + k, { shake: 6, flash: true });
        }
      }
    }

    // ================= 10. DRAGON BREATH (REDESIGNED 5 NON-VECTOR SHAPES) =================
    else if (spellId === 'dragon_br') {
      if (age >= 0.24 && !beatFired.m) {
        emitBurst(tx, ty - 6, 'fireBurst', 'smokeFire', '#ffd460', 22, 170, 1.15);
        fireBeat('m', { shake: 9, flash: true });
      }
      if (age >= 0.56 && !beatFired.m2) {
        emitBurst(tx + 12, ty - 14, 'flameWisp', 'smokeFire', '#ff8c24', 20, 185, 1.15);
        fireBeat('m2', { shake: 9, flash: true });
      }
    }

    // ================= 11. SOLAR NOVA (REDESIGNED 5 NON-VECTOR SHAPES) =================
    else if (spellId === 'solar_nova') {
      const peakT = (shapeIdx === 0 || shapeIdx === 4) ? 0.44 : 0.32;
      if (age >= peakT && !beatFired.m) {
        emitBurst(tx, ty - 14, 'solarBurst', 'smokeGold', '#fff099', 28, 200, 1.25);
        fireBeat('m', { shake: 11, flash: true });
      }
    }

    // ================= 12. STAR JUDGE (REDESIGNED 5 NON-VECTOR SHAPES) =================
    else if (spellId === 'star_judge') {
      const peakT = (shapeIdx === 1 || shapeIdx === 4) ? 0.46 : 0.32;
      if (age >= peakT && !beatFired.m) {
        emitBurst(tx, ty - 16, 'arcaneWisp', 'smokeArcane', '#f0b8ff', 28, 205, 1.25);
        fireBeat('m', { shake: 11, flash: true });
      }
    }
  }

  // ================= BACK LAYER (UNDER HERO & MONSTERS, 100% NON-VECTOR!) =================
  function drawBack(ctx) {
    const tex = getVfxTextures();
    const fade = 1 - smoothstep(1.12, 1.62, age);
    if (fade <= 0.01) return;

    // Soft feathered elemental ambient light pool under monsters (pure soft bloom, ZERO vector lines!)
    if (age > 0.18) {
      const f = clamp((age - 0.18) / 0.25, 0, 1) * fade;
      if (spellId === 'fireball' || spellId === 'stone_drop' || spellId === 'comet_rain' || spellId === 'dragon_br') {
        drawOpticalBloom(ctx, tx, gy, 108, 'rgba(255,220,130,0.45)', 'rgba(255,112,32,0.28)', 'rgba(180,28,12,0.08)', f * 0.72);
      } else if (spellId === 'ice_shard' || spellId === 'frost_ring') {
        drawOpticalBloom(ctx, tx, gy, 112, 'rgba(220,250,255,0.48)', 'rgba(56,189,248,0.28)', 'rgba(14,116,144,0.08)', f * 0.75);
      } else if (spellId === 'solar_nova' || spellId === 'chain_bolt') {
        drawOpticalBloom(ctx, tx, gy, 114, 'rgba(255,250,200,0.48)', 'rgba(250,204,21,0.25)', 'rgba(56,189,248,0.08)', f * 0.75);
      } else {
        drawOpticalBloom(ctx, tx, gy, 114, 'rgba(245,210,255,0.48)', 'rgba(168,85,247,0.28)', 'rgba(88,28,135,0.08)', f * 0.75);
      }
    }

    // Special ground smoke/mist clouds rendered cleanly under monsters' feet
    if (spellId === 'frost_ring' && shapeIdx === 4 && age > 0.06) {
      // N5: Lush frost mist swamp pooling under monsters BEFORE the 5-point frost lotus blooms!
      const e = easeOutCubic(clamp(age / 0.42, 0, 1));
      drawPainterlyRing(ctx, tex.smokeFrost, tx, gy, 62 * e, 0.42, 8, age * 0.6, 86 * e, 48 * e, fade * 0.72, false);
      drawPainterlyRing(ctx, tex.frostBurst, tx, gy, 54 * e, 0.40, 6, -age * 0.8, 72 * e, 42 * e, fade * 0.68, true);
    }

    if (spellId === 'stone_drop' && age >= 0.40) {
      // Upgraded S1 Meteor Crater billowing ground smoke & glowing magma clouds!
      const u = clamp((age - 0.40) / 0.96, 0, 1), e = easeOutCubic(u), f = 1 - u;
      drawPainterlyRing(ctx, tex.smokeFire, tx, gy, lerp(28, 128, e), 0.40, 10, u * 0.9, 96, 56, f * 0.72, false);
      drawPainterlyRing(ctx, tex.flameWisp, tx, gy, lerp(22, 122, e), 0.38, 10, -u * 1.4, 88, 52, f * 0.92, true);
    }

    if (spellId === 'fireball' && age >= 0.38) {
      // Locked Fireball S1 painterly fire wave on ground (no vector ring!)
      const u = clamp((age - 0.38) / 0.88, 0, 1), e = easeOutCubic(u), f = 1 - u;
      drawPainterlyRing(ctx, tex.flameWisp, tx, gy, lerp(18, 96, e), 0.38, 8, u * 1.1, 72, 42, f * 0.85, true);
    }

    if (spellId === 'star_judge' && age >= 0.24) {
      const e = easeOutCubic(clamp((age - 0.24) / 0.45, 0, 1));
      drawSprite(ctx, tex.galaxy, tx, gy, 240 * e, 96 * e, age * 1.2, fade * 0.76, true);
    }

    pool.drawLayer(ctx, 'back');
  }

  // ================= FRONT LAYER (OVER HERO & MONSTERS, 100% NON-VECTOR!) =================
  function drawFront(ctx) {
    const tex = getVfxTextures();
    const fluid = getWebGLFluid();
    const fade = 1 - smoothstep(1.14, 1.62, age);
    if (fade <= 0.01) return;

    pool.drawLayer(ctx, 'mid');

    // ---------------- 1. FIREBALL (LOCKED: S3 Ground Rolling -> S1 Massive Fire Dome) ----------------
    if (spellId === 'fireball') {
      if (age < 0.38) {
        const u = clamp(age / 0.38, 0, 1);
        const px = lerp(sx, tx, u);
        const py = gy - 14 - Math.abs(Math.sin(u * PI * 3.5)) * 7;
        // Rolling painterly ground-skimming comet tail (pure overlapping sprites!)
        for (let t = 4; t >= 1; t--) {
          const tu = clamp(u - t * 0.065, 0, 1);
          const rx = lerp(sx, tx, tu), ry = gy - 12 - t * 2;
          drawSprite(ctx, tex.flameWisp, rx, ry, 68 - t * 8, 44 - t * 5, u * 9 + t, (1 - t * 0.18) * 0.88, true);
        }
        drawOpticalBloom(ctx, px, py, 48, '#ffffff', '#ffb838', '#e63414', 0.94);
        drawSprite(ctx, tex.fireBurst, px, py, 64, 56, u * TAU * 2.2, 0.98, true);
      } else {
        // S1: Rich Lush Painterly Fire Dome Explosion
        const u = clamp((age - 0.38) / 0.88, 0, 1), e = easeOutCubic(u), f = 1 - u;
        drawOpticalBloom(ctx, tx, ty - 18, lerp(56, 138, e), '#ffffff', '#ffd052', '#e83412', f * 0.95);
        drawSprite(ctx, tex.fireBurst, tx, ty - 20, lerp(74, 182, e), lerp(74, 182, e), u * 1.9, f * 0.98, true);
        drawSprite(ctx, tex.flameWisp, tx, ty - 34, lerp(56, 148, e), lerp(68, 168, e), -u * 1.6, f * 0.92, true);
        if (u < 0.24) {
          drawOpticalBloom(ctx, tx, ty - 16, lerp(68, 124, u / 0.24), '#ffffff', '#fff6cc', '#ffaa28', (1 - u / 0.24) * 0.92);
        }
      }
    }

    // ---------------- 2. ICE SHARD (LOCKED: S5 Orbiting Frost Ring Closing Inward, Non-Vector) ----------------
    else if (spellId === 'ice_shard') {
      const closeU = clamp(age / 0.46, 0, 1);
      const rad = lerp(98, 10, easeInOutQuad(closeU));
      if (age < 0.46) {
        drawPainterlyRing(ctx, tex.smokeFrost, tx, ty, rad, 0.48, 6, age * 5.2, 48, 30, 0.56, false);
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * TAU + age * 6.8;
          const px = tx + Math.cos(a) * rad, py = ty + Math.sin(a) * rad * 0.48;
          drawSprite(ctx, tex.iceCrystal, px, py, 48, 28, a + PI, 0.98, true);
          drawOpticalBloom(ctx, px, py, 26, '#ffffff', '#7dd3fc', '#0284c7', 0.85);
        }
      } else {
        const u = clamp((age - 0.46) / 0.80, 0, 1), e = easeOutCubic(u), f = 1 - u;
        drawOpticalBloom(ctx, tx, ty - 8, lerp(48, 134, e), '#ffffff', '#7dd3fc', '#0284c7', f * 0.95);
        drawSprite(ctx, tex.frostBurst, tx, ty - 10, lerp(64, 168, e), lerp(64, 168, e), u * 2.2, f * 0.98, true);
        drawPainterlyRing(ctx, tex.iceCrystal, tx, gy - 4, lerp(18, 96, e), 0.40, 6, u * 1.4, 46, 26, f * 0.90, true);
      }
    }

    // ---------------- 3. FIREBOLT (LOCKED: S1 Rapid Straight 4-Shot Machine Gun, Non-Vector) ----------------
    else if (spellId === 'firebolt') {
      for (let k = 0; k < 4; k++) {
        const d0 = k * 0.085, fd = 0.24;
        const u = (age - d0) / fd;
        const endX = tx + (k - 1.5) * 18, endY = ty + (k - 1.5) * 12;
        if (u >= 0 && u <= 1) {
          const px = lerp(sx, endX, u), py = lerp(sy, endY, u);
          const ang = Math.atan2(endY - sy, endX - sx);
          for (let t = 4; t >= 1; t--) {
            const tu = clamp(u - t * 0.06, 0, 1);
            drawSprite(ctx, tex.flameWisp, lerp(sx, endX, tu), lerp(sy, endY, tu), 54 - t * 7, 24 - t * 3, ang, (1 - t * 0.2) * 0.88, true);
          }
          drawSprite(ctx, tex.flameWisp, px, py, 64, 32, ang, 0.98, true);
          drawOpticalBloom(ctx, px, py, 30, '#ffffff', '#ffbe38', '#e63010', 0.92);
        } else if (u > 1) {
          const bu = clamp((age - d0 - fd) / 0.46, 0, 1), bf = 1 - bu;
          if (bf > 0.01) {
            drawSprite(ctx, tex.fireBurst, endX, endY, lerp(36, 94, easeOutCubic(bu)), lerp(36, 94, easeOutCubic(bu)), k + bu, bf * 0.96, true);
            drawOpticalBloom(ctx, endX, endY, lerp(28, 64, easeOutCubic(bu)), '#ffffff', '#ffd052', '#e83412', bf * 0.82);
          }
        }
      }
    }

    // ---------------- 6. STONE DROP (LOCKED: S1 Much Longer Tail + Huge Dramatic Impact!) ----------------
    else if (spellId === 'stone_drop') {
      const hitT = 0.40;
      const mx0 = tx - 210, my0 = gy - 240;
      const mx1 = tx, my1 = gy - 10;
      const ang = Math.atan2(my1 - my0, mx1 - mx0);
      const dx = Math.cos(ang), dy = Math.sin(ang);

      if (age < hitT) {
        const u = Math.pow(clamp(age / hitT, 0, 1), 1.18);
        const px = lerp(mx0, mx1, u), py = lerp(my0, my1, u);
        // LONG atmospheric re-entry fiery tail (10 overlapping painted segments stretching 220px back!)
        for (let k = 10; k >= 1; k--) {
          const dist = k * 21;
          const txP = px - dx * dist, tyP = py - dy * dist;
          const f = 1 - k / 11;
          drawSprite(ctx, tex.smokeFire, txP, tyP, lerp(42, 92, f), lerp(32, 66, f), ang + k * 0.4, f * 0.58, false);
          drawSprite(ctx, tex.flameWisp, txP, tyP, lerp(58, 146, f), lerp(28, 86, f), ang + Math.sin(age * 14 + k) * 0.14, f * 0.94, true);
        }
        drawOpticalBloom(ctx, px, py, 92, '#ffffff', '#ffbe38', '#dc2626', 0.94);
        drawSprite(ctx, tex.meteorRock, px, py, 86, 86, age * 4.8, 0.99, false);
        drawSprite(ctx, tex.flameWisp, px + dx * 6, py + dy * 6, 108, 82, ang, 0.85, true);
      } else {
        // MASSIVE PUNCHY IMPACT: white-gold blinding flash + dual-layer fire dome + volcanic plume!
        const u = clamp((age - hitT) / 0.98, 0, 1), e = easeOutCubic(u), f = 1 - u;
        if (u < 0.22) {
          const fu = 1 - u / 0.22;
          drawOpticalBloom(ctx, tx, gy - 24, lerp(96, 198, 1 - fu), '#ffffff', '#fff6cc', '#ff9820', fu * 0.98);
          drawSprite(ctx, tex.solarBurst, tx, gy - 24, lerp(110, 240, 1 - fu), lerp(110, 240, 1 - fu), u * 3, fu * 0.96, true);
        }
        // Residual fading sky trail lingering briefly right after smash
        if (u < 0.38) {
          const tf = 1 - u / 0.38;
          for (let k = 1; k <= 6; k++) {
            drawSprite(ctx, tex.smokeFire, tx - dx * k * 28, gy - 14 - dy * k * 28, 72, 48, ang + k, tf * 0.45, false);
          }
        }
        drawOpticalBloom(ctx, tx, gy - 26, lerp(72, 174, e), '#ffffff', '#ffb830', '#dc2626', f * 0.95);
        drawSprite(ctx, tex.fireBurst, tx, gy - 28, lerp(86, 232, e), lerp(82, 212, e), u * 1.6, f * 0.98, true);
        // Rising volcanic mushroom/flame plume
        drawSprite(ctx, tex.flameWisp, tx, gy - 30 - e * 68, lerp(68, 158, e), lerp(76, 184, e), -u * 1.4, f * 0.92, true);
        drawPainterlyRing(ctx, tex.fireBurst, tx, gy - 10, lerp(24, 114, e), 0.36, 8, u * 1.2, 74, 56, f * 0.90, true);
      }
    }

    // ---------------- 7. CHAIN BOLT (LOCKED: S1 Staff -> 5-Monster Web Chain) ----------------
    else if (spellId === 'chain_bolt') {
      const mPts = MON_OFFSETS.map((o) => ({ x: tx + o.dx, y: ty + o.dy - 10 }));
      const lFade = (1 - smoothstep(0.84, 1.36, age)) * clamp(age / 0.10, 0, 1);
      const segs = [
        { x0: sx, y0: sy, x1: mPts[0].x, y1: mPts[0].y, w: 6.8, seed: 1.2 },
        { x0: mPts[0].x, y0: mPts[0].y, x1: mPts[1].x, y1: mPts[1].y, w: 5.5, seed: 2.5 },
        { x0: mPts[1].x, y0: mPts[1].y, x1: mPts[2].x, y1: mPts[2].y, w: 5.5, seed: 4.1 },
        { x0: mPts[2].x, y0: mPts[2].y, x1: mPts[3].x, y1: mPts[3].y, w: 5.2, seed: 5.8 },
        { x0: mPts[3].x, y0: mPts[3].y, x1: mPts[4].x, y1: mPts[4].y, w: 5.2, seed: 7.4 },
      ];
      if (fluid && lFade > 0.02) {
        const lCv = fluid.renderFluidLightning(segs, age * 2.3, lFade, 0.22);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(lCv, 0, 0); ctx.restore();
      }
      for (const mp of mPts) {
        drawSprite(ctx, tex.plasmaOrb, mp.x, mp.y, 44, 44, age * 7, lFade * 0.85, true);
        drawOpticalBloom(ctx, mp.x, mp.y, 32, '#ffffff', '#60d6ff', '#2563eb', lFade * 0.78);
      }
    }

    // ---------------- 8. ARCANE RAY (LOCKED: S5 3-Beat Pulsing Laser Bursts) ----------------
    else if (spellId === 'arcane_ray') {
      const bFade = (1 - smoothstep(0.92, 1.40, age)) * clamp(age / 0.12, 0, 1);
      const ext = easeOutCubic(clamp(age / 0.20, 0, 1));
      const pulse = Math.pow(Math.abs(Math.sin(age * 13.5)), 0.65);
      if (fluid && bFade > 0.02) {
        const cv = fluid.renderLuxLaser({ x: sx, y: sy }, { x: tx + 58, y: ty - 6 }, age * 1.9, 18 + pulse * 18, bFade * (0.45 + 0.55 * pulse), 1, 0);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(cv, 0, 0); ctx.restore();
      }
      drawSprite(ctx, tex.arcaneWisp, sx + 8, sy, 68 * (0.8 + pulse * 0.4), 68 * (0.8 + pulse * 0.4), age * 5, bFade * 0.88, true);
      drawSprite(ctx, tex.arcaneWisp, tx, ty - 6, 128 * ext * (0.85 + pulse * 0.3), 128 * ext * (0.85 + pulse * 0.3), -age * 4, bFade * 0.90, true);
      drawOpticalBloom(ctx, tx, ty - 6, 84 * ext, '#ffffff', '#e879f9', '#7c3aed', bFade * (0.65 + 0.35 * pulse));
    }

    // ---------------- 4. WIND ARC (REDESIGNED 5 NON-VECTOR SHAPES) ----------------
    else if (spellId === 'wind_arc') {
      const e = easeOutCubic(clamp(age / 0.38, 0, 1));
      if (shapeIdx === 0) {
        // N1: Twin Winged Ascending Arcane Vortex
        for (const side of [-1, 1]) {
          for (let k = 0; k < 10; k++) {
            const h = k / 9;
            const px = tx + side * (16 + Math.sin(h * PI) * 86) * e + Math.cos(age * 8 + h * 5) * 10;
            const py = gy - 8 - h * 152 * e;
            drawSprite(ctx, tex.smokeArcane, px, py, 64, 52, side * h * 1.2 + age * 2, fade * 0.55, false);
            drawSprite(ctx, tex.arcaneWisp, px, py, 66 + h * 26, 48 + h * 18, side * (-0.7 + h * 1.4), fade * 0.92, true);
          }
        }
        drawOpticalBloom(ctx, tx, ty - 38, 92 * e, '#ffffff', '#e879f9', '#7c3aed', fade * 0.85);
      } else if (shapeIdx === 1) {
        // N2: Rolling Violet Nebula Tidal Wave Sweeping Forward
        const wu = clamp(age / 0.82, 0, 1);
        const frontX = lerp(sx + 20, tx + 88, easeOutCubic(wu));
        for (let k = 0; k < 12; k++) {
          const f = k / 11;
          const wx = frontX - f * 155;
          const crestY = gy - 18 - Math.sin((1 - f) * PI * 0.85) * 76 * (1 - wu * 0.2);
          drawSprite(ctx, tex.smokeArcane, wx, crestY + 18, 92, 68, -f + age * 2, fade * 0.65, false);
          drawSprite(ctx, tex.arcaneWisp, wx, crestY, 84, 72, -0.4 + f * 0.8, fade * 0.94, true);
        }
        drawOpticalBloom(ctx, frontX - 24, gy - 44, 84, '#ffffff', '#d88aff', '#6d28d9', fade * 0.85);
      } else if (shapeIdx === 2) {
        // N3: Horizontal Space-Time Rift Tearing Open + Nebula Aurora Burst
        const cy = ty - 26;
        if (fluid && fade > 0.02) {
          const aCv = fluid.renderFluidAurora(tx, cy, 240 * e, 84 * e, age * 2.2, fade * 0.96);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(aCv, 0, 0); ctx.restore();
        }
        drawSprite(ctx, tex.galaxy, tx, cy, 224 * e, 76 * e, 0, fade * 0.95, true);
        for (let k = 0; k < 7; k++) {
          const rx = tx + (k - 3) * 32 * e;
          drawSprite(ctx, tex.arcaneWisp, rx, cy + Math.sin(age * 10 + k) * 12, 62, 46, k, fade * 0.90, true);
        }
        drawOpticalBloom(ctx, tx, cy, 88 * e, '#ffffff', '#f0abfc', '#7e22ce', fade * 0.88);
      } else if (shapeIdx === 3) {
        // N4: 5 Staggered Arcane Geysers Erupting Under Each Monster
        MON_OFFSETS.forEach((mo, idx) => {
          const u = clamp((age - idx * 0.08) / 0.85, 0, 1);
          if (u <= 0 || u >= 1) return;
          const ge = easeOutCubic(u), gf = 1 - u;
          const gx = tx + mo.dx, gY = gy + mo.dy * 0.7;
          for (let j = 0; j < 4; j++) {
            const hf = j / 3;
            drawSprite(ctx, tex.smokeArcane, gx, gY - 12 - hf * 104 * ge, 58, 48, age * 4 + j, gf * 0.55, false);
            drawSprite(ctx, tex.arcaneWisp, gx + Math.sin(age * 11 + j) * 7, gY - 14 - hf * 118 * ge, 54, 62, j, gf * 0.94, true);
          }
          drawOpticalBloom(ctx, gx, gY - 38 * ge, 46, '#ffffff', '#e879f9', '#7c3aed', gf * 0.85);
        });
      } else {
        // N5: Floating Gravity Nebula Condensing -> Scattering into Arcane Cloud Nova
        const cy = ty - 38;
        if (age < 0.56) {
          const u = clamp(age / 0.56, 0, 1);
          drawSprite(ctx, tex.smokeArcane, tx, cy, lerp(164, 56, u), lerp(144, 52, u), age * 5, 0.78, false);
          drawSprite(ctx, tex.galaxy, tx, cy, lerp(158, 48, u), lerp(158, 48, u), -age * 7, 0.96, true);
          drawOpticalBloom(ctx, tx, cy, lerp(36, 76, u), '#ffffff', '#e879f9', '#6d28d9', 0.94);
        } else {
          const u = clamp((age - 0.56) / 0.80, 0, 1), be = easeOutCubic(u), bf = 1 - u;
          drawPainterlyRing(ctx, tex.arcaneWisp, tx, cy, lerp(16, 118, be), 0.65, 10, age * 3, 76, 56, bf * 0.95, true);
          drawSprite(ctx, tex.galaxy, tx, cy, lerp(56, 224, be), lerp(56, 174, be), age * 4, bf * 0.92, true);
          drawOpticalBloom(ctx, tx, cy, lerp(64, 148, be), '#ffffff', '#f5d0fe', '#7c3aed', bf * 0.96);
        }
      }
    }

    // ---------------- 5. FROST RING (REDESIGNED 5 NON-VECTOR SHAPES) ----------------
    else if (spellId === 'frost_ring') {
      const e = easeOutCubic(clamp(age / 0.42, 0, 1));
      if (shapeIdx === 0) {
        // N1: Fierce Diagonal Blizzard Gust Sweeping Top-Left to Bottom-Right
        const gu = clamp(age / 0.92, 0, 1);
        for (let k = 0; k < 14; k++) {
          const kf = (gu * 1.4 + k / 14) % 1;
          const px = lerp(tx - 155, tx + 155, kf) + Math.sin(k * 2.1) * 28;
          const py = lerp(42, gy + 28, kf) + Math.cos(k * 1.7) * 24;
          const env = Math.sin(kf * PI) * fade;
          drawSprite(ctx, tex.smokeFrost, px, py, 104, 58, 0.55, env * 0.65, false);
          drawSprite(ctx, k % 2 === 0 ? tex.frostBurst : tex.iceCrystal, px, py, 74, 38, 0.55, env * 0.95, true);
        }
        drawOpticalBloom(ctx, tx, ty - 16, 108 * e, '#ffffff', '#7dd3fc', '#0284c7', fade * 0.78);
      } else if (shapeIdx === 1) {
        // N2: Ground Glacier Iceberg Cluster Erupting & Shattering into Frost Mist
        const rise = easeOutCubic(clamp(age / 0.32, 0, 1));
        const shat = smoothstep(0.45, 0.95, age);
        const xs = [-62, -26, 0, 28, 62];
        const hs = [74, 104, 132, 98, 70];
        xs.forEach((ox, i) => {
          const px = tx + ox * (1 + shat * 0.45);
          const py = gy - 12 - hs[i] * 0.42 * rise - shat * 28;
          drawSprite(ctx, tex.iceCrystal, px, py, 52 + (i === 2 ? 18 : 0), hs[i] * rise, -PI * 0.5 + ox * 0.004, fade * (1 - shat * 0.35), true);
          drawSprite(ctx, tex.frostBurst, px, gy - 12, 68 * rise, 52 * rise, i + age, fade * 0.85, true);
        });
        drawPainterlyRing(ctx, tex.smokeFrost, tx, gy - 8, lerp(28, 108, rise), 0.38, 8, age, 82, 48, fade * 0.68, false);
      } else if (shapeIdx === 2) {
        // N3: Overhead Blizzard Snow Cloud + Aurora Curtain + Falling Frost Waterfall
        if (fluid && fade > 0.02) {
          const aCv = fluid.renderFluidAurora(tx, 64, 240, 96, age * 1.7, fade * 0.92);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(aCv, 0, 0); ctx.restore();
        }
        for (let k = 0; k < 6; k++) {
          drawSprite(ctx, tex.smokeFrost, tx + (k - 2.5) * 38, 56 + Math.sin(age * 4 + k) * 8, 92, 54, k, fade * 0.72, false);
        }
        for (let k = 0; k < 10; k++) {
          const ku = (age * 1.9 + k / 10) % 1;
          const fx = tx - 86 + k * 19, fy = lerp(58, gy, ku);
          drawSprite(ctx, k % 2 === 0 ? tex.iceCrystal : tex.frostBurst, fx, fy, 36, 48, PI * 0.5, Math.sin(ku * PI) * fade * 0.96, true);
        }
        drawOpticalBloom(ctx, tx, gy - 12, 92 * e, '#ffffff', '#bae6fd', '#0284c7', fade * 0.78);
      } else if (shapeIdx === 3) {
        // N4: Forward Fanning WebGL Glacial Cold-Wave Breath
        const bFade = (1 - smoothstep(0.88, 1.42, age)) * clamp(age / 0.14, 0, 1);
        const ext = easeOutCubic(clamp(age / 0.28, 0, 1));
        if (fluid && bFade > 0.02) {
          const cv = fluid.renderFluidBeam({ x: sx, y: sy }, { x: tx + 62, y: ty - 4 }, age * 1.5, 36, bFade, ext, 2);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(cv, 0, 0); ctx.restore();
        }
        drawPainterlyRing(ctx, tex.frostBurst, tx + 10, ty - 6, 56 * ext, 0.55, 6, age * 3, 76, 58, bFade * 0.90, true);
        drawOpticalBloom(ctx, tx + 8, ty - 6, 98 * ext, '#ffffff', '#7dd3fc', '#0369a1', bFade * 0.85);
      } else {
        // N5: 2-Beat Frost Mist Swamp -> Simultaneous 5-Monster Frost Lotus Bloom
        if (age >= 0.42) {
          const u = clamp((age - 0.42) / 0.82, 0, 1), be = easeOutCubic(u), bf = 1 - u;
          MON_OFFSETS.forEach((mo, i) => {
            const mx = tx + mo.dx, my = ty + mo.dy - 8;
            drawSprite(ctx, tex.frostBurst, mx, my, lerp(36, 108, be), lerp(36, 108, be), i + u * 2, bf * 0.96, true);
            drawOpticalBloom(ctx, mx, my, lerp(28, 66, be), '#ffffff', '#bae6fd', '#0284c7', bf * 0.88);
          });
        }
      }
    }

    // ---------------- 9. COMET RAIN (REDESIGNED 5 NON-VECTOR SHAPES) ----------------
    else if (spellId === 'comet_rain') {
      const drawLongComet = (x0, y0, x1, y1, u, sz) => {
        const px = lerp(x0, x1, u), py = lerp(y0, y1, u);
        const ang = Math.atan2(y1 - y0, x1 - x0);
        const dx = Math.cos(ang), dy = Math.sin(ang);
        for (let t = 5; t >= 1; t--) {
          const f = 1 - t / 6;
          drawSprite(ctx, tex.flameWisp, px - dx * t * sz * 0.42, py - dy * t * sz * 0.42, sz * (1.2 + f), sz * (0.55 + f * 0.45), ang, f * 0.92, true);
        }
        drawSprite(ctx, tex.solarBurst, px, py, sz * 1.15, sz * 1.15, age * 7, 0.98, true);
        drawOpticalBloom(ctx, px, py, sz * 0.88, '#ffffff', '#ffd052', '#e83412', 0.92);
      };

      if (shapeIdx === 0) {
        // N1: 7 Long-Tailed Parallel Diagonal Comets Carpet Bombing
        for (let k = 0; k < 7; k++) {
          const d0 = k * 0.08, u = (age - d0) / 0.25;
          const gx = tx - 84 + k * 28, gY = gy - 6 + ((k % 2) * 2 - 1) * 16;
          if (u >= 0 && u < 1) drawLongComet(gx - 155, gY - 210, gx, gY, u, 42);
          else if (u >= 1) {
            const bu = clamp((age - d0 - 0.25) / 0.56, 0, 1), bf = 1 - bu;
            if (bf > 0.01) drawSprite(ctx, tex.fireBurst, gx, gY - 10, lerp(38, 108, easeOutCubic(bu)), lerp(38, 108, easeOutCubic(bu)), k, bf * 0.95, true);
          }
        }
      } else if (shapeIdx === 1) {
        // N2: Sky Fiery Nebula Rift -> 6 Comets Fanning Downward
        const rE = easeOutCubic(clamp(age / 0.25, 0, 1));
        drawSprite(ctx, tex.galaxy, tx - 30, 44, 210 * rE, 68 * rE, age * 2, fade * 0.92, true);
        drawSprite(ctx, tex.fireBurst, tx - 30, 44, 148 * rE, 58 * rE, -age * 3, fade * 0.85, true);
        for (let k = 0; k < 6; k++) {
          const d0 = 0.08 + k * 0.075, u = (age - d0) / 0.25;
          const gx = tx - 75 + k * 30, gY = gy - 8 + ((k % 2) * 2 - 1) * 14;
          if (u >= 0 && u < 1) drawLongComet(tx - 30, 44, gx, gY, u, 40);
          else if (u >= 1) {
            const bu = clamp((age - d0 - 0.25) / 0.55, 0, 1), bf = 1 - bu;
            if (bf > 0.01) drawSprite(ctx, tex.fireBurst, gx, gY - 10, lerp(36, 104, easeOutCubic(bu)), lerp(36, 104, easeOutCubic(bu)), k, bf * 0.94, true);
          }
        }
      } else if (shapeIdx === 2) {
        // N3: Giant Mother Comet Splits Mid-Air -> 6 Simultaneous Sub-Comets
        const splitX = tx - 42, splitY = 92;
        if (age < 0.28) {
          drawLongComet(tx - 190, 10, splitX, splitY, clamp(age / 0.28, 0, 1), 66);
        } else {
          const su = clamp((age - 0.28) / 0.24, 0, 1);
          if (age < 0.55) {
            const sf = 1 - clamp((age - 0.28) / 0.27, 0, 1);
            drawSprite(ctx, tex.solarBurst, splitX, splitY, lerp(52, 146, 1 - sf), lerp(52, 146, 1 - sf), age * 5, sf * 0.95, true);
          }
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * TAU;
            const gx = tx + Math.cos(a) * 66, gY = gy - 8 + Math.sin(a) * 24;
            if (su < 1) drawLongComet(splitX, splitY, gx, gY, su, 38);
            else {
              const bu = clamp((age - 0.52) / 0.62, 0, 1), bf = 1 - bu;
              if (bf > 0.01) drawSprite(ctx, tex.fireBurst, gx, gY - 8, lerp(38, 106, easeOutCubic(bu)), lerp(38, 106, easeOutCubic(bu)), k, bf * 0.96, true);
            }
          }
        }
      } else if (shapeIdx === 3) {
        // N4: 3 Low-Skimming Grazing Horizontal Comets Plowing Across Ground
        for (let k = 0; k < 3; k++) {
          const d0 = k * 0.14, u = (age - d0) / 0.34;
          const yRow = gy - 26 + k * 20;
          if (u >= 0 && u < 1) {
            drawLongComet(sx + 10, yRow - 52, tx + 88, yRow, u, 50);
          } else if (u >= 1) {
            const bu = clamp((age - d0 - 0.34) / 0.58, 0, 1), bf = 1 - bu;
            if (bf > 0.01) drawSprite(ctx, tex.fireBurst, tx + 44, yRow - 8, lerp(48, 134, easeOutCubic(bu)), lerp(42, 112, easeOutCubic(bu)), k, bf * 0.95, true);
          }
        }
      } else {
        // N5: Spiraling Vortex Cluster of Comets Descending in Whirlwind
        for (let k = 0; k < 6; k++) {
          const d0 = k * 0.075, u = clamp((age - d0) / 0.38, 0, 1);
          const a = (k / 6) * TAU + u * 4.5;
          const r = lerp(112, 18, u);
          const px = tx + Math.cos(a) * r, py = lerp(34, gy - 8, u) + Math.sin(a) * r * 0.34;
          if (age >= d0 && u < 1) {
            drawSprite(ctx, tex.flameWisp, px, py - 12, 68, 42, a, 0.95, true);
            drawSprite(ctx, tex.solarBurst, px, py, 44, 44, age * 8 + k, 0.96, true);
          } else if (u >= 1) {
            const bu = clamp((age - d0 - 0.38) / 0.58, 0, 1), bf = 1 - bu;
            if (bf > 0.01) drawSprite(ctx, tex.fireBurst, px, gy - 10, lerp(42, 112, easeOutCubic(bu)), lerp(42, 112, easeOutCubic(bu)), k, bf * 0.94, true);
          }
        }
      }
    }

    // ---------------- 10. DRAGON BREATH (REDESIGNED 5 NON-VECTOR SHAPES) ----------------
    else if (spellId === 'dragon_br') {
      const bFade = (1 - smoothstep(0.92, 1.48, age)) * clamp(age / 0.14, 0, 1);
      const ext = easeOutCubic(clamp(age / 0.28, 0, 1));
      if (shapeIdx === 0) {
        // N1: Heavy Close-Range Flamethrower (WebGL Dragon Beam + Dense Smoke & Flame Tongues)
        if (fluid && bFade > 0.02) {
          const cv = fluid.renderFluidBeam({ x: sx, y: sy }, { x: tx + 68, y: ty - 4 }, age * 1.6, 40, bFade, ext, 1);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(cv, 0, 0); ctx.restore();
        }
        for (let k = 0; k < 7; k++) {
          const f = (k / 6) * ext;
          const px = lerp(sx + 24, tx + 46, f), py = lerp(sy, ty - 6, f) + Math.sin(age * 13 + k * 1.4) * (10 + f * 18);
          drawSprite(ctx, tex.smokeFire, px, py + 12, 64 + f * 48, 48 + f * 32, k + age * 2, bFade * 0.56, false);
          drawSprite(ctx, tex.flameWisp, px, py, 72 + f * 58, 52 + f * 36, Math.sin(age * 10 + k) * 0.25, bFade * 0.94, true);
        }
      } else if (shapeIdx === 1) {
        // N2: Swooping Serpentine Fire Dragon Body Diving & Rising Back Up
        const du = clamp(age / 0.92, 0, 1);
        for (let k = 0; k < 16; k++) {
          const ku = clamp(du - k * 0.032, 0, 1);
          if (ku <= 0) continue;
          const px = lerp(sx - 20, tx + 110, ku);
          const py = lerp(70, gy - 14, Math.sin(ku * PI)) + Math.sin(ku * PI * 3.5) * 28;
          const sz = k === 0 ? 104 : lerp(92, 42, k / 16);
          drawSprite(ctx, tex.smokeFire, px, py + 10, sz * 0.95, sz * 0.72, age * 3 + k, bFade * 0.5, false);
          drawSprite(ctx, k < 2 ? tex.fireBurst : tex.flameWisp, px, py, sz * 1.2, sz * 0.85, ku * 4, bFade * 0.95, true);
        }
      } else if (shapeIdx === 2) {
        // N3: Ground Lava Fissure Advancing -> Colossal Dragon Fire Eruption
        const adv = clamp(age / 0.36, 0, 1);
        for (let k = 0; k < 6; k++) {
          const f = k / 5;
          if (adv < f) continue;
          const px = lerp(sx + 48, tx, f);
          drawSprite(ctx, tex.smokeFire, px, gy - 4, 68, 38, k, bFade * 0.55, false);
          drawSprite(ctx, tex.flameWisp, px, gy - 16, 62, 58, Math.sin(age * 11 + k) * 0.2, bFade * 0.92, true);
        }
        if (age >= 0.34) {
          const u = clamp((age - 0.34) / 0.88, 0, 1), be = easeOutCubic(u), bf = 1 - u;
          drawSprite(ctx, tex.fireBurst, tx, gy - 36, lerp(76, 224, be), lerp(76, 210, be), u * 2, bf * 0.98, true);
          drawSprite(ctx, tex.flameWisp, tx, gy - 68 * be, lerp(72, 168, be), lerp(88, 198, be), -u * 1.5, bf * 0.95, true);
        }
      } else if (shapeIdx === 3) {
        // N4: 3 High-Altitude Diagonal WebGL Dragon Streams Firing Simultaneously
        if (fluid && bFade > 0.02) {
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          [-56, 0, 56].forEach((ox, idx) => {
            const cv = fluid.renderFluidBeam({ x: sx + 32, y: 36 }, { x: tx + ox, y: gy - 6 }, age * 1.6 + idx, 24, bFade, ext, 1);
            ctx.drawImage(cv, 0, 0);
          });
          ctx.restore();
        }
        drawPainterlyRing(ctx, tex.fireBurst, tx, gy - 12, 66 * ext, 0.38, 6, age * 2, 86, 62, bFade * 0.92, true);
      } else {
        // N5: 5-Point Encirling Flame Furnace Wall Closing Inward
        const close = easeInOutQuad(clamp(age / 0.62, 0, 1));
        const rad = lerp(118, 22, close);
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * TAU + age * 2.8;
          const px = tx + Math.cos(a) * rad, py = gy - 10 + Math.sin(a) * rad * 0.42;
          drawSprite(ctx, tex.smokeFire, px, py - 24, 72, 88, a, bFade * 0.56, false);
          drawSprite(ctx, tex.flameWisp, px, py - 34, 74, 118, Math.sin(age * 9 + k) * 0.2, bFade * 0.95, true);
        }
        if (age >= 0.44) {
          const u = clamp((age - 0.44) / 0.78, 0, 1), be = easeOutCubic(u), bf = 1 - u;
          drawSprite(ctx, tex.solarBurst, tx, ty - 24, lerp(62, 198, be), lerp(62, 198, be), u * 2.5, bf * 0.96, true);
        }
      }
    }

    // ---------------- 11. SOLAR NOVA (REDESIGNED 5 NON-VECTOR SHAPES) ----------------
    else if (spellId === 'solar_nova') {
      if (shapeIdx === 0) {
        // N1: Sunspot Contraction -> Brilliant Supernova Cloud Explosion (ZERO vector rings!)
        const cy = ty - 22;
        if (age < 0.44) {
          const u = clamp(age / 0.44, 0, 1);
          drawPainterlyRing(ctx, tex.smokeGold, tx, cy, lerp(112, 14, easeInOutQuad(u)), 0.72, 8, age * 4, 68, 52, 0.85, true);
          drawSprite(ctx, tex.solarBurst, tx, cy, lerp(128, 42, u), lerp(128, 42, u), age * 6, 0.95, true);
          drawOpticalBloom(ctx, tx, cy, lerp(72, 34, u), '#ffffff', '#fde047', '#f97316', 0.92);
        } else {
          const u = clamp((age - 0.44) / 0.90, 0, 1), e = easeOutCubic(u), f = 1 - u;
          drawOpticalBloom(ctx, tx, cy, lerp(72, 192, e), '#ffffff', '#fef08a', '#ea580c', f * 0.98);
          drawSprite(ctx, tex.solarBurst, tx, cy, lerp(82, 246, e), lerp(82, 246, e), -age * 2.4, f * 0.98, true);
          drawPainterlyRing(ctx, tex.flameWisp, tx, gy - 8, lerp(22, 134, e), 0.38, 10, age * 1.8, 86, 52, f * 0.92, true);
        }
      } else if (shapeIdx === 1) {
        // N2: Colossal Sun Floating Overhead + Flare Beams & Golden Lightning
        const e = easeOutCubic(clamp(age / 0.32, 0, 1));
        drawOpticalBloom(ctx, tx, 56, 104 * e, '#ffffff', '#fde047', '#ea580c', fade * 0.95);
        drawSprite(ctx, tex.solarBurst, tx, 56, 168 * e, 168 * e, age * 2.2, fade * 0.98, true);
        if (fluid && age > 0.14 && fade > 0.02) {
          const segs = MON_OFFSETS.map((o, i) => ({ x0: tx + o.dx * 0.35, y0: 66, x1: tx + o.dx, y1: ty + o.dy, w: 6.2, seed: 1.8 + i * 1.7 }));
          const lCv = fluid.renderFluidLightning(segs, age * 2.4, fade, 0.95);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(lCv, 0, 0); ctx.restore();
        }
        drawPainterlyRing(ctx, tex.fireBurst, tx, gy - 10, 68 * e, 0.40, 6, age * 2, 74, 54, fade * 0.88, true);
      } else if (shapeIdx === 2) {
        // N3: Golden Lightning First -> 5-Point Solar Burst Chain Detonation
        const mPts = MON_OFFSETS.map((o) => ({ x: tx + o.dx, y: ty + o.dy - 10 }));
        if (fluid && age < 0.72) {
          const lf = (1 - smoothstep(0.42, 0.72, age)) * clamp(age / 0.08, 0, 1);
          const segs = [
            { x0: sx, y0: sy, x1: mPts[2].x, y1: mPts[2].y, w: 7.5, seed: 1.2 },
            { x0: mPts[2].x, y0: mPts[2].y, x1: mPts[0].x, y1: mPts[0].y, w: 5.5, seed: 2.3 },
            { x0: mPts[2].x, y0: mPts[2].y, x1: mPts[1].x, y1: mPts[1].y, w: 5.5, seed: 3.4 },
            { x0: mPts[2].x, y0: mPts[2].y, x1: mPts[3].x, y1: mPts[3].y, w: 5.5, seed: 4.5 },
            { x0: mPts[2].x, y0: mPts[2].y, x1: mPts[4].x, y1: mPts[4].y, w: 5.5, seed: 5.6 },
          ];
          const lCv = fluid.renderFluidLightning(segs, age * 2.5, lf, 0.96);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(lCv, 0, 0); ctx.restore();
        }
        mPts.forEach((mp, idx) => {
          const u = clamp((age - 0.24 - idx * 0.055) / 0.68, 0, 1);
          if (u <= 0 || u >= 1) return;
          const be = easeOutCubic(u), bf = 1 - u;
          drawSprite(ctx, tex.solarBurst, mp.x, mp.y, lerp(44, 134, be), lerp(44, 134, be), idx + u * 2, bf * 0.96, true);
          drawOpticalBloom(ctx, mp.x, mp.y, lerp(36, 86, be), '#ffffff', '#fde047', '#f97316', bf * 0.9);
        });
      } else if (shapeIdx === 3) {
        // N4: Massive Golden Solar Wind Corona Wave Sweeping Entire Battlefield
        const wu = clamp(age / 0.86, 0, 1);
        const frontX = lerp(sx + 10, tx + 115, easeOutCubic(wu));
        for (let k = 0; k < 10; k++) {
          const f = k / 9;
          const wx = frontX - f * 175;
          const wy = ty - 14 + Math.sin(f * PI * 2 + age * 8) * 34;
          drawSprite(ctx, tex.smokeGold, wx, wy, 108, 86, k + age * 2, fade * 0.68, false);
          drawSprite(ctx, k % 2 === 0 ? tex.solarBurst : tex.flameWisp, wx, wy, 118, 92, age * 3 + k, fade * 0.95, true);
        }
        drawOpticalBloom(ctx, frontX - 24, ty - 14, 118, '#ffffff', '#fef08a', '#f97316', fade * 0.9);
      } else {
        // N5: Binary Twin Suns Colliding Head-On -> Blinding Supernova Cloud
        const cy = ty - 22;
        if (age < 0.44) {
          const u = easeInOutQuad(clamp(age / 0.44, 0, 1));
          const sep = lerp(136, 0, u);
          for (const side of [-1, 1]) {
            const sxP = tx + side * sep;
            drawSprite(ctx, tex.flameWisp, sxP + side * 26, cy, 86, 48, side < 0 ? 0 : PI, 0.92, true);
            drawSprite(ctx, tex.solarBurst, sxP, cy, 88, 88, age * 7 * side, 0.98, true);
            drawOpticalBloom(ctx, sxP, cy, 58, '#ffffff', '#fde047', '#ea580c', 0.94);
          }
        } else {
          const u = clamp((age - 0.44) / 0.92, 0, 1), e = easeOutCubic(u), f = 1 - u;
          drawOpticalBloom(ctx, tx, cy, lerp(78, 206, e), '#ffffff', '#fef08a', '#ea580c', f * 0.98);
          drawSprite(ctx, tex.solarBurst, tx, cy, lerp(88, 256, e), lerp(88, 256, e), age * 2.5, f * 0.98, true);
          drawSprite(ctx, tex.fireBurst, tx, cy, lerp(82, 224, e), lerp(68, 178, e), -age * 2, f * 0.94, true);
        }
      }
    }

    // ---------------- 12. STAR JUDGE (REDESIGNED 5 NON-VECTOR SHAPES) ----------------
    else if (spellId === 'star_judge') {
      const e = easeOutCubic(clamp(age / 0.34, 0, 1));
      if (shapeIdx === 0) {
        // N1: Rotating Sky Galaxy + 6 Volumetric Star Shafts + Painterly Nebula Mist (ZERO vector ring!)
        drawSprite(ctx, tex.galaxy, tx, 48, 240 * e, 84 * e, age * 2.2, fade * 0.98, true);
        if (fluid && age > 0.16 && fade > 0.02) {
          const pillars = [];
          for (let k = 0; k < 6; k++) {
            const ox = (k - 2.5) * 32;
            pillars.push({ x0: tx + ox * 0.85, y0: 52, x1: tx + ox, y1: gy + (k % 2 === 0 ? -8 : 12), w: 18, gold: k % 2 === 0 });
          }
          const cv = fluid.renderVolumetricShafts(pillars, age * 1.6, fade, 0);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(cv, 0, 0); ctx.restore();
        }
        drawPainterlyRing(ctx, tex.arcaneWisp, tx, gy - 6, 84 * e, 0.38, 8, age * 2.4, 72, 46, fade * 0.88, true);
      } else if (shapeIdx === 1) {
        // N2: Twin Galaxies Colliding from Top-Left & Top-Right -> Big Bang Nebula
        const cy = ty - 20;
        if (age < 0.46) {
          const u = easeInOutQuad(clamp(age / 0.46, 0, 1));
          for (const side of [-1, 1]) {
            const gx = lerp(tx + side * 145, tx, u), gyP = lerp(42, cy, u);
            drawSprite(ctx, tex.galaxy, gx, gyP, 134, 118, age * 4 * side, 0.96, true);
            drawOpticalBloom(ctx, gx, gyP, 68, '#ffffff', '#e879f9', '#6d28d9', 0.92);
          }
        } else {
          const u = clamp((age - 0.46) / 0.92, 0, 1), be = easeOutCubic(u), bf = 1 - u;
          drawSprite(ctx, tex.galaxy, tx, cy, lerp(96, 286, be), lerp(84, 210, be), age * 2.5, bf * 0.98, true);
          drawSprite(ctx, tex.solarBurst, tx, cy, lerp(68, 210, be), lerp(68, 210, be), -age * 2, bf * 0.92, true);
          drawOpticalBloom(ctx, tx, cy, lerp(78, 188, be), '#ffffff', '#f5d0fe', '#7c3aed', bf * 0.96);
        }
      } else if (shapeIdx === 2) {
        // N3: Dual-Layer WebGL Aurora Storm + Cascading Gold/Violet Star Blossoms
        if (fluid && fade > 0.02) {
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          ctx.drawImage(fluid.renderFluidAurora(tx, 78, 285, 136, age * 1.7, fade * 0.96), 0, 0);
          ctx.drawImage(fluid.renderFluidAurora(tx, gy - 34, 250, 96, age * 1.9 + 2, fade * 0.84), 0, 0);
          ctx.restore();
        }
        MON_OFFSETS.forEach((mo, idx) => {
          const u = clamp((age - 0.16 - idx * 0.06) / 0.78, 0, 1);
          if (u <= 0 || u >= 1) return;
          const be = easeOutCubic(u), bf = 1 - u;
          drawSprite(ctx, idx % 2 === 0 ? tex.solarBurst : tex.arcaneWisp, tx + mo.dx, ty + mo.dy - 12, lerp(44, 128, be), lerp(44, 128, be), age * 3 + idx, bf * 0.95, true);
        });
      } else if (shapeIdx === 3) {
        // N4: Overhead Blackhole Nebula Pull -> 7 Converging Volumetric Star Pillars
        const cy = 62;
        drawSprite(ctx, tex.smokeArcane, tx, cy, 178 * e, 84 * e, age * 3, fade * 0.78, false);
        drawSprite(ctx, tex.galaxy, tx, cy, 198 * e, 92 * e, -age * 4, fade * 0.98, true);
        if (fluid && age >= 0.30 && fade > 0.02) {
          const pillars = [];
          for (let k = 0; k < 7; k++) {
            const ox = (k - 3) * 32;
            pillars.push({ x0: tx + ox * 0.25, y0: cy, x1: tx + ox, y1: gy + 12, w: 17, gold: k % 2 === 1 });
          }
          const cv = fluid.renderVolumetricShafts(pillars, age * 1.9, fade, 0);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(cv, 0, 0); ctx.restore();
        }
        drawOpticalBloom(ctx, tx, cy, 78 * e, '#ffffff', '#e879f9', '#581c87', fade * 0.92);
      } else {
        // N5: Colossal Sky Nebula Collapse (Giant Descending Galaxy Sphere + Star Tail)
        if (age < 0.46) {
          const u = easeInOutQuad(clamp(age / 0.46, 0, 1));
          const py = lerp(24, gy - 26, u);
          for (let t = 4; t >= 1; t--) {
            drawSprite(ctx, tex.arcaneWisp, tx, py - t * 32, 134 - t * 14, 72, age * 4 + t, (1 - t * 0.18) * 0.9, true);
          }
          drawSprite(ctx, tex.galaxy, tx, py, 168, 152, age * 4.5, 0.98, true);
          drawOpticalBloom(ctx, tx, py, 98, '#ffffff', '#e879f9', '#6d28d9', 0.95);
        } else {
          const u = clamp((age - 0.46) / 0.92, 0, 1), be = easeOutCubic(u), bf = 1 - u;
          drawSprite(ctx, tex.galaxy, tx, gy - 22, lerp(124, 294, be), lerp(96, 194, be), -age * 2.6, bf * 0.98, true);
          drawPainterlyRing(ctx, tex.arcaneWisp, tx, gy - 12, lerp(28, 146, be), 0.38, 10, age * 2, 92, 56, bf * 0.94, true);
          drawOpticalBloom(ctx, tx, gy - 20, lerp(78, 188, be), '#ffffff', '#fef08a', '#7c3aed', bf * 0.96);
        }
      }
    }

    pool.drawLayer(ctx, 'front');
  }

  return { cast, update, drawBack, drawFront };
}
