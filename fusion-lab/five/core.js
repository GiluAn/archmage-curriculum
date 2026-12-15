(() => {
  "use strict";
  const rarities = [
    { name: "레어", color: "#9bc8ff", shade: "#315f8a" },
    { name: "유니크", color: "#eab67c", shade: "#8b5b30" },
    { name: "에픽", color: "#caa5ff", shade: "#624383" },
    { name: "전설", color: "#ffdc78", shade: "#8d6427" },
  ];
  const costs = [[3, 5, 8, 12, 18], [2, 4, 6, 9, 14], [1, 2, 3, 5, 8], [1, 1, 2, 3, 5]];
  const roleMilestones = {
    single: ["각성 3회: 한 번 시전할 때 타격 1회 추가", "각성 5회: 타격 1회 추가, 시전 주기 단축"],
    area: ["각성 3회: 최대 대상 2마리 추가", "각성 5회: 타격 1회 추가"],
    control: ["각성 3회: 제어 지속시간 1.5초 증가", "각성 5회: 최대 대상 2마리 추가"],
    sustain: ["각성 3회: 지속시간과 보호, 회복 효과 강화", "각성 5회: 시전 주기 20% 단축"],
    support: ["각성 3회: 지원 효과 5%p 증가", "각성 5회: 지원 지속시간 2초 증가"],
    mobility: ["각성 3회: 최대 대상 2마리 추가", "각성 5회: 이동 타격 1회 추가"],
  };
  function spell(id, name, rarity, role, art, preview, color, basePower, cooldown, baseTargets, baseHits, baseDuration, description, extra = {}) {
    return { id, name, rarity, role, art, preview, color, basePower, cooldown, baseTargets, baseHits, baseDuration, description,
      milestone3: roleMilestones[role][0], milestone5: roleMilestones[role][1], ...extra };
  }
  const spells = [
    spell("orb", "마력탄", 0, "single", "../img/spell-orb.webp", "orb", "#ce99ff", 150, 2, 1, 1, 0, "가까운 적에게 빠른 마력탄을 날립니다. 타격이 늘어나는 단일 공격입니다."),
    spell("frost", "서리고리", 0, "control", "../img/spell-frost.webp", "frost", "#a6efff", 80, 4, 4, 1, 1.5, "주변 적을 느리게 하는 얼음 고리를 펼칩니다. 광역 마법이 적을 정리할 시간을 만듭니다."),
    spell("blast", "폭발", 0, "area", "../img/spell-blast.webp", "blast", "#ffb06b", 120, 3, 4, 1, 0, "밀집한 적을 즉시 폭발로 타격합니다. 성장하면 더 많은 적을 맞힙니다."),
    spell("shield", "수호막", 1, "sustain", "../img/spell-shield.webp", "shield", "#ffdd81", 0, 8, 1, 1, 3, "몸 주위에 보호막을 만들어 받는 피해를 흡수합니다.", { baseShield: 24 }),
    spell("haste", "가속", 1, "support", "../compare/haste.webp", "haste", "#9af1c6", 0, 10, 1, 1, 4, "일정 시간 장착 마법의 시전 간격을 줄입니다.", { baseBuff: 15 }),
    spell("curse", "약화의 낙인", 1, "support", "../img/spell-star.webp", "curse", "#e0a7ff", 0, 8, 1, 1, 5, "체력이 높은 적이 받는 피해를 늘립니다. 보스에게 다른 공격을 집중할 때 유리합니다.", { baseBuff: 10 }),
    spell("lightning", "연쇄번개", 2, "area", "../img/spell-lightning.webp", "chain", "#c9e9ff", 110, 3.5, 4, 1, 0, "떨어져 있는 적 사이로 번개가 이어집니다. 성장하면 연쇄 대상과 타격이 늘어납니다."),
    spell("whirl", "회오리", 2, "area", "../img/spell-whirl.webp", "whirl", "#a7efdf", 60, 6, 4, 4, 2.5, "지속되는 회오리가 적을 여러 번 타격합니다."),
    spell("blizzard", "빙하폭풍", 2, "control", "../img/spell-frost.webp", "blizzard", "#b7f0ff", 140, 7, 5, 3, 2, "얼음 파편을 쏟아 적을 얼립니다. 피해와 제어를 함께 제공합니다."),
    spell("blackhole", "블랙홀", 3, "control", "../img/spell-whirl.webp", "blackhole", "#d0a0ff", 300, 9, 6, 1, 3, "흩어진 적을 중심으로 끌어당긴 뒤 폭발시킵니다. 광역 공격을 돕습니다."),
    spell("meteor", "운석", 3, "area", "../img/spell-fireball.webp", "meteor", "#ffbc7e", 650, 10, 6, 1, 0, "거대한 운석을 떨어뜨려 넓은 지역을 폭발시킵니다."),
    spell("lance", "별의 창", 3, "single", "../img/spell-star.webp", "lance", "#ffe8a6", 900, 12, 1, 1, 0, "체력이 가장 높은 적에게 응축한 별빛을 꽂습니다."),
    spell("firebolt", "화염탄", 0, "single", "../compare/firebolt.webp", "firebolt", "#ff9c65", 170, 3, 2, 1, 0, "앞에 있는 적을 관통하는 화염탄을 발사합니다."),
    spell("ice_shard", "얼음창", 0, "single", "../compare/ice-shard.webp", "ice_shard", "#94ecff", 190, 4, 2, 1, 0, "날카로운 얼음 결정으로 앞에 늘어선 적을 타격합니다."),
    spell("stone", "대지 가시", 0, "area", "../compare/stone.webp", "stone", "#ddbd90", 130, 4, 3, 2, 0.7, "땅에서 바위 가시를 연속으로 솟아오르게 합니다."),
    spell("heal", "치유의 빛", 1, "sustain", "../compare/heal.webp", "heal", "#a4ffd2", 0, 10, 1, 1, 2, "치유 문양으로 최대 체력에 비례해 생명력을 회복합니다.", { baseHeal: 12 }),
    spell("thorns", "가시 장벽", 1, "sustain", "../compare/thorns.webp", "thorns", "#c7f58d", 100, 9, 3, 2, 3, "접근한 적을 가시로 반격하며 짧은 보호막을 만듭니다.", { baseShield: 10 }),
    spell("familiar", "마력 정령", 1, "single", "../compare/familiar.webp", "familiar", "#bcabff", 90, 8, 1, 4, 4, "곁을 따르는 정령이 적에게 마력탄을 반복해서 발사합니다."),
    spell("beam", "섬광 광선", 2, "single", "../compare/beam.webp", "beam", "#b4eaff", 210, 7, 3, 3, 1.2, "긴 광선으로 앞에 늘어선 적을 여러 번 관통합니다."),
    spell("mine", "폭발 룬", 2, "area", "../compare/mine.webp", "mine", "#ffb98b", 240, 7, 5, 1, 0.7, "적의 발밑에 룬을 설치해 잠시 뒤 폭발시킵니다."),
    spell("thunderstorm", "낙뢰 폭풍", 2, "area", "../compare/thunderstorm.webp", "thunderstorm", "#d3d4ff", 160, 8, 5, 3, 2, "넓게 퍼진 적에게 여러 줄기 번개를 내립니다."),
    spell("dragon", "용의 숨결", 3, "area", "../compare/dragon.webp", "dragon", "#ffad73", 700, 11, 6, 2, 1.5, "용의 형상을 띤 화염을 전방 부채꼴로 뿜습니다."),
    spell("solar", "태양의 심판", 3, "area", "../compare/solar.webp", "solar", "#ffe7a3", 750, 12, 6, 1, 0.8, "태양 문양 아래 넓은 빛기둥을 떨어뜨립니다."),
    spell("comet", "혜성우", 3, "area", "../compare/comet.webp", "comet", "#a6ddff", 450, 12, 5, 3, 2, "여러 얼음 혜성을 차례로 떨어뜨립니다."),
    spell("windstep", "바람걸음", 1, "mobility", "../compare/haste.webp", "haste", "#aaf1de", 90, 5, 3, 1, 0.7, "자동으로 짧게 이동하며 바람 칼날을 남깁니다. 직접 조작할 필요가 없습니다."),
    spell("mana_barrier", "마력장벽", 1, "sustain", "../img/spell-shield.webp", "shield", "#aacfff", 0, 11, 1, 1, 5, "길게 유지되는 마력 장벽으로 생존을 돕습니다.", { baseShield: 30 }),
    spell("ice_spikes", "빙결 가시", 2, "control", "../compare/ice-shard.webp", "stone", "#a1e8ff", 180, 6, 4, 2, 1.5, "얼음 가시로 적의 발을 묶습니다. 지속시간이 늘면 접근을 더 오래 막습니다."),
    spell("blood_orb", "흡혈 구체", 2, "sustain", "../img/spell-orb.webp", "orb", "#f5a8c5", 180, 8, 2, 2, 2, "생명을 흡수하는 구체로 피해를 주며 체력을 회복합니다.", { baseHeal: 8 }),
    spell("comet_shards", "혜성 파편", 2, "single", "../compare/comet.webp", "ice_shard", "#b5d4ff", 260, 6, 1, 3, 0.8, "작은 혜성 파편을 한 적에게 집중시킵니다."),
    spell("poison", "독안개", 2, "area", "../img/spell-whirl.webp", "whirl", "#c2ed8e", 65, 7, 4, 5, 4, "적이 머무르는 지역에 독안개를 깔아 반복 피해를 줍니다."),
    spell("phoenix", "불사조", 3, "mobility", "../compare/dragon.webp", "dragon", "#ff946e", 430, 9, 5, 2, 1.2, "불사조를 따라 자동으로 움직이며 넓은 화염 궤적을 남깁니다."),
    spell("absolute_zero", "절대영도", 3, "control", "../img/spell-frost.webp", "blizzard", "#baf8ff", 320, 12, 6, 2, 3, "넓은 영역을 얼려 몬스터의 접근을 차단합니다."),
    spell("judgment", "천뢰심판", 3, "single", "../compare/thunderstorm.webp", "thunderstorm", "#fff2b2", 480, 10, 1, 3, 1.2, "가장 강한 적에게 번개를 집중해서 떨어뜨립니다."),
    spell("voidstorm", "공허폭풍", 3, "area", "../img/spell-whirl.webp", "blackhole", "#d4a0ff", 220, 11, 6, 4, 3, "공허의 소용돌이가 넓은 지역을 반복 타격합니다."),
    spell("timewarp", "시간왜곡", 3, "support", "../compare/haste.webp", "haste", "#b7b2ff", 0, 13, 1, 1, 5, "시간의 흐름을 가속해 장착 마법의 시전을 돕습니다.", { baseBuff: 25 }),
    spell("moonlight", "월광강림", 3, "sustain", "../compare/solar.webp", "solar", "#e5ddff", 260, 12, 4, 2, 4, "달빛으로 적을 타격하면서 생명력을 회복하고 보호합니다.", { baseHeal: 10, baseShield: 12 }),
  ];
  const byId = Object.fromEntries(spells.map(value => [value.id, value]));
  const packs = [
    ["orb", "frost", "lightning", "orb", "curse", "blast", "shield", "lightning", "ice_shard", "orb"],
    ["haste", "whirl", "heal", "blast", "windstep", "shield", "stone", "frost", "familiar", "orb"],
    ["meteor", "blizzard", "poison", "orb", "meteor", "blast", "mana_barrier", "shield", "ice_spikes", "beam"],
    ["lance", "blackhole", "blood_orb", "comet_shards", "haste", "mine", "dragon", "thorns", "firebolt", "comet"],
    ["phoenix", "solar", "thunderstorm", "absolute_zero", "moonlight", "timewarp", "judgment", "voidstorm", "meteor", "lance"],
    ["orb", "shield", "lightning", "meteor", "orb", "haste", "frost", "blast", "lightning", "meteor"],
  ];
  const fail = reason => ({ ok: false, reason });
  const entry = (state, id) => byId[id] && state.inventory && state.inventory[id];
  const round = value => Math.round(value * 10) / 10;
  function createState() {
    const inventory = Object.fromEntries(spells.map(value => [value.id, { owned: false, level: 0, awaken: 0, copies: 0 }]));
    for (const [id, level, copies] of [["orb", 3, 3], ["frost", 2, 1], ["blast", 2, 6], ["shield", 1, 2], ["haste", 1, 0], ["firebolt", 1, 0]])
      inventory[id] = { owned: true, level, awaken: 0, copies };
    return { version: 1, revision: 0, gold: 2400, essence: 500, gems: 3000, tickets: 20, inventory,
      equipped: ["orb", "frost", "shield"], draws: 0, idleClaimed: false };
  }
  function levelCost(state, id) {
    const item = entry(state, id), data = byId[id];
    if (!item) return { gold: 0, essence: 0 };
    const level = Math.max(1, item.level);
    return { gold: 80 + level * 60 + data.rarity * 70, essence: 12 + level * 5 + data.rarity * 4 };
  }
  function awakeningCost(state, id) {
    const item = entry(state, id);
    return !item || item.awaken >= 5 ? null : costs[byId[id].rarity][item.awaken];
  }
  function canLevel(state, id) {
    const item = entry(state, id), cost = levelCost(state, id);
    return Boolean(item && item.owned && item.level < 20 + item.awaken * 5 && state.gold >= cost.gold && state.essence >= cost.essence);
  }
  function canAwaken(state, id) {
    const item = entry(state, id), cost = awakeningCost(state, id);
    return Boolean(item && item.owned && cost !== null && item.copies >= cost);
  }
  function stats(state, id, overrideAwaken) {
    const data = byId[id], item = entry(state, id);
    if (!data || !item) return null;
    const a = overrideAwaken === undefined ? item.awaken : Math.max(0, Math.min(5, Math.floor(overrideAwaken)));
    const level = Math.max(1, item.level), levelFactor = 1 + (level - 1) * 0.07, awakenFactor = 1 + a * (0.12 + data.rarity * 0.02);
    const result = { damage: round(data.basePower * levelFactor * awakenFactor), targets: data.baseTargets, hits: data.baseHits,
      duration: data.baseDuration, cooldown: data.cooldown, shield: round((data.baseShield || 0) * levelFactor * awakenFactor),
      heal: round((data.baseHeal || 0) * levelFactor * awakenFactor), buff: round((data.baseBuff || 0) * (1 + (level - 1) * 0.015 + a * 0.04)), summary: "", nextMilestone: "" };
    if (data.role === "single") {
      if (a >= 3) result.hits++;
      if (a >= 5) { result.hits++; result.cooldown *= 0.85; }
    } else if (data.role === "area") {
      if (a >= 3) result.targets += 2;
      if (a >= 5) result.hits++;
    } else if (data.role === "control") {
      if (a >= 3) result.duration += 1.5;
      if (a >= 5) result.targets += 2;
    } else if (data.role === "sustain") {
      if (a >= 3) { result.duration += 1.5; result.shield *= 1.3; result.heal *= 1.2; }
      if (a >= 5) result.cooldown *= 0.8;
    } else if (data.role === "support") {
      if (a >= 3) result.buff += 5;
      if (a >= 5) result.duration += 2;
    } else if (data.role === "mobility") {
      if (a >= 3) result.targets += 2;
      if (a >= 5) result.hits++;
    }
    for (const key of ["damage", "duration", "cooldown", "shield", "heal", "buff"]) result[key] = round(result[key]);
    const parts = [];
    if (result.damage) parts.push(`1타 ${result.damage}%`, `${result.targets}대상`, `${result.hits}타`);
    if (result.shield) parts.push(`보호막 ${result.shield}%`);
    if (result.heal) parts.push(`회복 ${result.heal}%`);
    if (result.buff) parts.push(`${data.preview === "curse" ? "받는 피해" : "시전 가속"} ${result.buff}%`);
    if (result.duration) parts.push(`${result.duration}초 지속`);
    parts.push(`주기 ${result.cooldown}초`);
    result.summary = parts.join(" / ");
    result.nextMilestone = a < 3 ? data.milestone3 : a < 5 ? data.milestone5 : "최대 각성, 모든 각성 효과 적용";
    return result;
  }
  function levelUp(state, id) {
    const item = entry(state, id);
    if (!item || !item.owned) return fail("먼저 이 마법을 획득해 주세요.");
    if (item.level >= 20 + item.awaken * 5)
      return fail(item.awaken >= 5 ? "최대 레벨에 도달했습니다." : "현재 최대 레벨입니다. 각성하면 레벨 상한이 늘어납니다.");
    if (!canLevel(state, id)) return fail("강화에 필요한 골드 또는 마력 정수가 부족합니다.");
    const cost = levelCost(state, id), before = item.level;
    state.gold -= cost.gold; state.essence -= cost.essence; item.level++; state.revision++;
    return { ok: true, reason: "마법 레벨이 올랐습니다.", id, before, after: item.level, cost };
  }
  function awaken(state, id) {
    const item = entry(state, id), cost = awakeningCost(state, id);
    if (!item || !item.owned) return fail("먼저 이 마법을 획득해 주세요.");
    if (cost === null) return fail("최대 각성에 도달했습니다. 초과 중복은 보관됩니다.");
    if (!canAwaken(state, id)) return fail(`같은 마법 중복이 ${cost - item.copies}권 더 필요합니다.`);
    const before = item.awaken;
    item.copies -= cost; item.awaken++; state.revision++;
    return { ok: true, reason: "각성이 완료됐습니다.", id, before, after: item.awaken, cost };
  }
  function batchPlan(state, ids) {
    const unique = Array.from(new Set(Array.isArray(ids) ? ids : []));
    const items = unique.filter(id => canAwaken(state, id)).map(id => ({ id, cost: awakeningCost(state, id), before: state.inventory[id].awaken, after: state.inventory[id].awaken + 1 }));
    return { revision: state.revision, items, totalCopies: items.reduce((sum, item) => sum + item.cost, 0) };
  }
  function applyBatch(state, plan) {
    if (!plan || plan.revision !== state.revision) return fail("상태가 바뀌었습니다. 각성할 마법을 다시 확인해 주세요.");
    if (!Array.isArray(plan.items) || !plan.items.length) return fail("지금 각성 가능한 마법이 없습니다.");
    if (!plan.items.every(item => item && typeof item.id === "string")) return fail("각성 대상을 다시 확인해 주세요.");
    const expected = batchPlan(state, plan.items.map(item => item.id));
    if (expected.items.length !== plan.items.length || expected.totalCopies !== plan.totalCopies ||
      !expected.items.every((item, i) => ["id", "cost", "before", "after"].every(key => item[key] === plan.items[i][key])))
      return fail("중복 수량이 바뀌었습니다. 각성할 마법을 다시 확인해 주세요.");
    for (const item of expected.items) { state.inventory[item.id].copies -= item.cost; state.inventory[item.id].awaken = item.after; }
    state.revision++;
    return { ok: true, reason: `${expected.items.length}종을 한 번씩 각성했습니다.`, items: expected.items, totalCopies: expected.totalCopies };
  }
  function draw(state) {
    const payment = state.tickets >= 10 ? { currency: "tickets", amount: 10 } : state.gems >= 1000 ? { currency: "gems", amount: 1000 } : null;
    if (!payment) return fail("소환권 10장 또는 보석 1,000개가 필요합니다.");
    const pack = packs[Math.floor(state.draws / 10) % packs.length];
    state[payment.currency] -= payment.amount;
    const cards = pack.map(id => {
      const item = state.inventory[id], isNew = !item.owned;
      if (isNew) { item.owned = true; item.level = 1; } else item.copies++;
      return { id, isNew, copiesAdded: isNew ? 0 : 1 };
    });
    state.draws += 10; state.revision++;
    return { ok: true, reason: "10회 소환이 완료됐습니다.", cards, payment };
  }
  function equip(state, id, slot) {
    const item = entry(state, id);
    if (!item || !item.owned) return fail("획득한 마법만 장착할 수 있습니다.");
    if (!Number.isInteger(slot) || slot < 0 || slot >= state.equipped.length) return fail("교체할 장착 칸을 선택해 주세요.");
    if (state.equipped[slot] === id) return { ok: true, reason: "이미 이 칸에 장착한 마법입니다.", unchanged: true };
    if (state.equipped.includes(id)) return fail("같은 마법은 두 칸에 장착할 수 없습니다.");
    const before = state.equipped[slot]; state.equipped[slot] = id; state.revision++;
    return { ok: true, reason: "자동 시전 마법을 교체했습니다.", before, after: id, slot };
  }
  function claimIdle(state) {
    if (state.idleClaimed) return fail("준비된 방치 보상을 이미 받았습니다.");
    const rewards = { gold: 3500, essence: 300, gems: 500, tickets: 10 };
    for (const [key, amount] of Object.entries(rewards)) state[key] += amount;
    state.idleClaimed = true; state.revision++;
    return { ok: true, reason: "방치 보상을 받았습니다.", rewards };
  }
  globalThis.FiveCore = { spells, byId, rarities, costs, createState, levelCost, awakeningCost, stats, levelUp, awaken,
    draw, equip, claimIdle, batchPlan, applyBatch, canLevel, canAwaken };
})();
