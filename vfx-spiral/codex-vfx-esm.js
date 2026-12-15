/**
 * Archmage Codex v2.0.0 - 24-Spell Unified AAA VFX Engine (ES Module)
 * Covers ALL 24 official spells (6 Rarities x 4 Elements) across 4 awakening stages:
 *   tier 0 = Lv.1 (기본)
 *   tier 1 = Lv.3 (1차 각성)
 *   tier 2 = Lv.8 (2차 각성 / 범위 +30%)
 *   tier 3 = Lv.15 (3차 각성 / 완성형)
 *
 * Architecture:
 *   - Fire 6 Spells      -> ./fire-pack-esm.js       (Batch 1, 5-User Avg 9.26/10)
 *   - Ice 6 Spells       -> ./ice-pack-esm.js        (Batch 2, 5-User Avg 9.28/10)
 *   - Lightning 6 Spells -> ./lightning-pack-esm.js  (Batch 3, 5-User Avg 9.28/10)
 *   - Arcane 6 Spells    -> ./arcane-pack-esm.js     (Batch 4, ParticleFX + LoL + Genshin/Maple)
 *
 * Art & Quality Rules (AGENTS.md):
 *   1. ZERO pointy cross/star polygons, ZERO sea-urchin radial needle spikes, ZERO hard angular geometric spikes.
 *   2. Every flash uses smooth additive radial optical blooms; every mote uses round bokeh orbs or curved ribbons.
 *   3. Every spell has a distinct physical silhouette, element palette, and awakening evolution.
 *   4. Bright meadow readability via feathered dark contrast beds + vivid saturated mid-tones + incandescent cores.
 */

import { createFirePackEngine } from './fire-pack-esm.js';
import { createIcePackEngine } from './ice-pack-esm.js';
import { createLightningPackEngine } from './lightning-pack-esm.js';
import { createArcanePackEngine } from './arcane-pack-esm.js';
import { getVfxTextures, waitForVfxTextures } from './vfx-nextgen-core-esm.js';

export { waitForVfxTextures };

function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

// ===========================================================================
// CODEX 24-SPELL METADATA (Synced 1:1 with public/archmage-codex.html v2.0.0)
// ===========================================================================

export const CODEX_SPELLS = [
  // 일반 (4종)
  { id: 'fireball', name: '화염구', rarity: 'common', rarityLabel: '일반', elem: '화염', desc: '불덩이를 날려 주변 적을 불태웁니다.', perks: ['기본 1발 화염구 폭발', '2발 연속 발사 / 대상 +2마리', '범위 30% 확대 / 화염 회오리 해금', '3발 연속 발사 / 홍련 3D 화염 토네이도'] },
  { id: 'ice_shard', name: '빙결 파편', rarity: 'common', rarityLabel: '일반', elem: '빙결', desc: '차가운 얼음 파편으로 적을 둔화시킵니다.', perks: ['기본 3발 유리-빙정 탄막', '파편 5발 발사 / 대상 +2마리', '범위 30% 확대 / 서리 안개 착탄', '7발 빙결 폭풍 탄막 / 꽃잎 산개'] },
  { id: 'arcane_orb', name: '비전 구체', rarity: 'common', rarityLabel: '일반', elem: '마력', desc: '궤도 고리가 감긴 마력 구체가 적을 관통합니다.', perks: ['기본 1발 관통 비전 구체', '2발 구체 발사 / 대상 +2마리', '범위 30% 확대 / 이중 궤도 구체', '3발 비전 구체 편대 관통'] },
  { id: 'spark_jolt', name: '정전기 스파크', rarity: 'common', rarityLabel: '일반', elem: '번개', desc: '지팡이에서 고속 전기가 적 사이를 연쇄 타격합니다.', perks: ['기본 3연쇄 스파크 감전', '최대 5마리 연쇄 감전', '범위 30% 확대 / 고압 스파크', '7마리 고속 연쇄 감전'] },

  // 고급 (4종)
  { id: 'firebolt', name: '화염 연발', rarity: 'uncommon', rarityLabel: '고급', elem: '화염', desc: '빠른 속도로 화염탄을 연사해 적을 공격합니다.', perks: ['기본 1발 고속 화염탄', '2발 고속 연사 / 대상 +2마리', '범위 30% 확대 / 폭염 스파크 링', '3발 폭염 탄막 / 나선 교차 연사'] },
  { id: 'wind_arc', name: '마력 회오리', rarity: 'uncommon', rarityLabel: '고급', elem: '마력', desc: '강력한 마력 회오리로 주변 적을 휩씁니다.', perks: ['기본 1회 3D 비전 회오리', '회오리 2회 연속 폭발 / 대상 +2마리', '범위 30% 확대 / 이중 나선 와류', '초대형 삼중 나선 아케인 스톰'] },
  { id: 'mana_mine', name: '마력 지뢰', rarity: 'uncommon', rarityLabel: '고급', elem: '번개', desc: '적 발밑에 전격 마력 지뢰를 설치해 기폭합니다.', perks: ['기본 1회 마력 지뢰 기폭', '2연속 지뢰 폭발 / 대상 +2마리', '범위 30% 확대 / 플라즈마 분출', '3연쇄 지뢰밭 대폭발'] },
  { id: 'frost_thorn', name: '서리 가시', rarity: 'uncommon', rarityLabel: '고급', elem: '빙결', desc: '지면을 타고 뻗은 빙결 수정이 적을 속박합니다.', perks: ['기본 3줄기 서리 수정 속박', '얼음 줄기 5개 / 대상 +2마리', '범위 30% 확대 / 냉기 안개 속박', '7줄기 서리 수정 대속박'] },

  // 레어 (4종)
  { id: 'frost_ring', name: '서리 폭풍', rarity: 'rare', rarityLabel: '레어', elem: '빙결', desc: '광역 냉기 폭발로 주변 적을 얼려 공격합니다.', perks: ['기본 1회 빙화 연꽃 개화', '냉기 2회 연속 개화 / 대상 +2마리', '범위 30% 확대 / 3겹 빙화 왕관', '절대영도 폭풍 / 52수정 대개화'] },
  { id: 'stone_drop', name: '운석 낙하', rarity: 'rare', rarityLabel: '레어', elem: '화염', desc: '하늘에서 불타는 운석을 떨어뜨립니다.', perks: ['기본 1발 마그마 운석 낙하', '운석 2발 순차 낙하 / 대상 +2마리', '범위 30% 확대 / 대형 용암 파동', '운석 3발 연속 대폭격'] },
  { id: 'arcane_haste', name: '마력 가속', rarity: 'rare', rarityLabel: '레어', elem: '번개', desc: '마법사를 초가속하고 주변 적에게 전격을 방출합니다.', perks: ['가속 오라 + 5연쇄 전격', '가속 강화 + 7마리 전격', '범위 30% 확대 / 고속 궤도 링', '초가속 각성 / 전방위 전격'] },
  { id: 'mana_shield', name: '마력 방벽', rarity: 'rare', rarityLabel: '레어', elem: '마력', desc: '마력 방벽과 치유 빛을 두르고 충격파를 방출합니다.', perks: ['기본 방벽 + 1중 충격파', '회복 강화 + 2중 충격파', '범위 30% 확대 / 성역 방벽', '성역 방벽 대폭발'] },

  // 에픽 (4종)
  { id: 'chain_bolt', name: '연쇄 번개', rarity: 'epic', rarityLabel: '에픽', elem: '번개', desc: '적 사이를 타고 튀는 강력한 번개를 발사합니다.', perks: ['구전 구체 + 5연쇄 낙뢰', '최대 7마리 연쇄 감전', '범위 30% 확대 / 고압 천둥 기둥', '9마리 대형 청금 뇌신 강림'] },
  { id: 'arcane_ray', name: '아케인 빔', rarity: 'epic', rarityLabel: '에픽', elem: '마력', desc: '전방의 적을 관통하는 강력한 마력 빔을 발사합니다.', perks: ['기본 1줄 나선 관통 빔', '2중 교차 빔 / 대상 +2마리', '범위 30% 확대 / 고밀도 폭주', '3중 수렴 마력 빔 대폭발'] },
  { id: 'comet_rain', name: '혜성 폭우', rarity: 'epic', rarityLabel: '에픽', elem: '화염', desc: '연속 혜성 폭격으로 적 무리를 쓸어버립니다.', perks: ['기본 2발 오로라 혜성 낙하', '혜성 3발 폭격 / 대상 +2마리', '범위 30% 확대 / 물결 확장', '혜성 4발 폭우 연쇄 충격파'] },
  { id: 'frost_sanct', name: '빙결 성역진', rarity: 'epic', rarityLabel: '에픽', elem: '빙결', desc: '치유의 서리 성역을 펼쳐 아군을 회복하고 적을 얼립니다.', perks: ['기본 1중 빙결 성역진', '2중 성역 폭발 / 대상 +2마리', '범위 30% 확대 / 치유 빛 강화', '영구 동토 성역 대개방'] },

  // 전설 (4종)
  { id: 'dragon_br', name: '화룡의 숨결', rarity: 'legend', rarityLabel: '전설', elem: '화염', desc: '전설 화룡의 광역 화염 폭격으로 적을 불태웁니다.', perks: ['기본 2발 화룡 유성 + 용염 파도', '화룡 유성 3발 / 대상 +2마리', '범위 30% 확대 / 진홍 화염 회오리', '진홍 화룡 각성 / 이중 용염 폭풍'] },
  { id: 'solar_nova', name: '태양 폭발', rarity: 'legend', rarityLabel: '전설', elem: '번개', desc: '태양과 번개가 교차하는 초광역 폭발을 일으킵니다.', perks: ['기본 1회 태양 + 뇌전 폭발', '태양 2회 폭발 / 대상 +2마리', '범위 30% 확대 / 코로나+뇌전', '초신성 대폭발 / 다중 태양 링'] },
  { id: 'familiar_sw', name: '사역마 군단', rarity: 'legend', rarityLabel: '전설', elem: '마력', desc: '마력 정령 사역마들이 소환되어 유도 마법탄을 퍼붓습니다.', perks: ['기본 3기 사역마 연사', '사역마 증원 / 대상 +2마리', '범위 30% 확대 / 고속 유도탄', '대군단 총공격 / 이중 일제사격'] },
  { id: 'glacial_age', name: '절대영도 빙하', rarity: 'legend', rarityLabel: '전설', elem: '빙결', desc: '전장을 얼려버리는 거대한 눈보라 빙하 빔을 발사합니다.', perks: ['기본 1줄 빙하 눈보라 빔', '2중 빙하 빔 / 대상 +2마리', '범위 30% 확대 / 혹한 폭풍', '3중 절대영도 빙하 관통'] },

  // 신화 (4종)
  { id: 'star_judge', name: '은하 대심판', rarity: 'mythic', rarityLabel: '신화', elem: '마력', desc: '신화 대마법! 하늘의 별빛으로 전장 전체를 심판합니다.', perks: ['천공 은하 와류 + 별빛 6줄기', '별빛 8줄기 / 대상 +2마리', '범위 30% 확대 / 성운 파동', '태초 은하 대심판 / 10줄기 붕괴'] },
  { id: 'apoc_inferno', name: '종말의 홍염성', rarity: 'mythic', rarityLabel: '신화', elem: '화염', desc: '종말의 홍염 태양운석이 전장을 뒤덮어 초토화합니다.', perks: ['기본 3발 홍염 태양운석', '홍염성 4발 낙하 / 대상 +2마리', '범위 30% 확대 / 용암 대지진', '종말 대폭발 / 홍염 초신성'] },
  { id: 'zeus_wrath', name: '뇌신 천벌강림', rarity: 'mythic', rarityLabel: '신화', elem: '번개', desc: '천공의 뇌신 구체들에서 황금 천벌이 전장을 강타합니다.', perks: ['다중 뇌신 구체 + 10연쇄 천벌', '12마리 신화 천벌 연쇄', '범위 30% 확대 / 황금 뇌전진', '14마리 뇌신 강림 / 삼중 구체'] },
  { id: 'eternal_zero', name: '영원한 동토', rarity: 'mythic', rarityLabel: '신화', elem: '빙결', desc: '천공 오로라 와류에서 전장을 얼리는 동토 빛기둥이 내립니다.', perks: ['오로라 와류 + 동토 6줄기', '동토 8줄기 / 대상 +2마리', '범위 30% 확대 / 극광 눈보라', '영원 빙하기 각성 / 10줄기 동토'] },
];

// ===========================================================================
// UNIFIED 24-SPELL ENGINE FACTORY
// ===========================================================================

export function createCodexVfxEngine(opts = {}) {
  getVfxTextures();
  let baseUnit = typeof opts === 'number' ? opts : (opts.unit || 0.92);
  const firePack = createFirePackEngine(baseUnit);
  const icePack = createIcePackEngine(baseUnit);
  const lightningPack = createLightningPackEngine(baseUnit);
  const arcanePack = createArcanePackEngine(baseUnit);

  function setUnit(u) {
    baseUnit = Math.max(0.5, u || 1);
    firePack.setUnit(baseUnit);
    icePack.setUnit(baseUnit);
    lightningPack.setUnit(baseUnit);
    arcanePack.setUnit(baseUnit);
  }

  function clear() {
    firePack.clear();
    icePack.clear();
    lightningPack.clear();
    arcanePack.clear();
  }

  function spawn(spellId, tierIndex, heroPt, targetPt, seed, onBeat) {
    const tier = clamp(tierIndex | 0, 0, 3);
    const s = seed || ((Date.now() & 0xffff) + tier * 131);
    switch (spellId) {
      case 'fireball':
      case 'firebolt':
      case 'stone_drop':
      case 'comet_rain':
      case 'dragon_br':
      case 'apoc_inferno':
        return firePack.spawn(spellId, tier, heroPt, targetPt, s, onBeat);
      case 'ice_shard':
      case 'frost_thorn':
      case 'frost_ring':
      case 'frost_sanct':
      case 'glacial_age':
      case 'eternal_zero':
        return icePack.spawn(spellId, tier, heroPt, targetPt, s, onBeat);
      case 'spark_jolt':
      case 'mana_mine':
      case 'arcane_haste':
      case 'chain_bolt':
      case 'solar_nova':
      case 'zeus_wrath':
        return lightningPack.spawn(spellId, tier, heroPt, targetPt, s, onBeat);
      case 'arcane_orb':
      case 'wind_arc':
      case 'mana_shield':
      case 'arcane_ray':
      case 'familiar_sw':
      case 'star_judge':
        return arcanePack.spawn(spellId, tier, heroPt, targetPt, s, onBeat);
      default:
        return firePack.spawn('fireball', tier, heroPt, targetPt, s, onBeat);
    }
  }

  function update(dt) {
    firePack.update(dt);
    icePack.update(dt);
    lightningPack.update(dt);
    arcanePack.update(dt);
  }

  function drawBack(ctx) {
    firePack.drawBack(ctx);
    icePack.drawBack(ctx);
    lightningPack.drawBack(ctx);
    arcanePack.drawBack(ctx);
  }

  function drawFront(ctx) {
    firePack.drawFront(ctx);
    icePack.drawFront(ctx);
    lightningPack.drawFront(ctx);
    arcanePack.drawFront(ctx);
  }

  return {
    setUnit,
    clear,
    spawn,
    update,
    drawBack,
    drawFront,
    activeCount() {
      return (
        firePack.activeCount() +
        icePack.activeCount() +
        lightningPack.activeCount() +
        arcanePack.activeCount()
      );
    },
  };
}
