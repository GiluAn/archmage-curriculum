(() => {
  "use strict";
  const rarities = [
    { name: "레어", color: "#9bc8ff", shade: "#315f8a" },
    { name: "유니크", color: "#eab67c", shade: "#8b5b30" },
    { name: "에픽", color: "#caa5ff", shade: "#624383" },
    { name: "전설", color: "#ffdc78", shade: "#8d6427" },
  ];
  const spells = {
    orb: {
      name: "마력탄",
      rarity: 0,
      art: "../img/spell-orb.webp",
      role: "단일 공격",
      description:
        "가까운 적에게 마력탄을 빠르게 날립니다. 초반부터 중복을 모아 키울 수 있는 주력 마법입니다.",
      preview: "orb",
      color: "#ce99ff",
      value: 150,
      unit: "%",
      stat: "1회 피해",
      cooldown: 2,
    },
    frost: {
      name: "서리고리",
      rarity: 0,
      art: "../img/spell-frost.webp",
      role: "광역 제어",
      description:
        "적 주변으로 얼음 고리를 펼쳐 피해를 주고 이동을 느리게 합니다.",
      preview: "frost",
      color: "#a6efff",
      value: 80,
      unit: "%",
      stat: "범위 피해",
      cooldown: 4,
    },
    blast: {
      name: "폭발",
      rarity: 0,
      art: "../img/spell-blast.webp",
      role: "광역 공격",
      description:
        "밀집한 적 한가운데 마력을 폭발시킵니다. 가까이 모인 적에게 효과적입니다.",
      preview: "blast",
      color: "#ffb06b",
      value: 120,
      unit: "%",
      stat: "폭발 피해",
      cooldown: 3,
    },
    shield: {
      name: "수호막",
      rarity: 1,
      art: "../img/spell-shield.webp",
      role: "생존 지원",
      description:
        "몸 주위에 보호막을 만들고 가까운 적을 밀어냅니다. 적에게 포위됐을 때 생존을 돕습니다.",
      preview: "shield",
      color: "#ffdd81",
      value: 3,
      unit: "초",
      stat: "보호막 지속",
      cooldown: 8,
      support: true,
    },
    haste: {
      name: "가속",
      rarity: 1,
      art: "haste.webp",
      role: "시전 지원",
      description:
        "일정 시간 모든 장착 마법의 시전 간격을 줄입니다. 강력한 공격 마법과 함께 사용합니다.",
      preview: "haste",
      color: "#9af1c6",
      value: 15,
      unit: "%",
      stat: "시전 간격 감소",
      cooldown: 10,
      support: true,
    },
    curse: {
      name: "약화의 낙인",
      rarity: 1,
      art: "../img/spell-star.webp",
      tint: "hue-rotate(85deg)",
      role: "보스 지원",
      description:
        "체력이 가장 높은 적에게 낙인을 남겨 받는 피해를 늘립니다. 보스전의 화력을 지원합니다.",
      preview: "curse",
      color: "#e0a7ff",
      value: 10,
      unit: "%",
      stat: "받는 피해 증가",
      cooldown: 8,
      support: true,
    },
    lightning: {
      name: "연쇄번개",
      rarity: 2,
      art: "../img/spell-lightning.webp",
      role: "연쇄 공격",
      description:
        "번개가 적 네 마리 사이를 연쇄해서 타격합니다. 서로 떨어진 적을 빠르게 정리합니다.",
      preview: "chain",
      color: "#c9e9ff",
      value: 110,
      unit: "%",
      stat: "대상별 피해",
      cooldown: 3.5,
    },
    whirl: {
      name: "회오리",
      rarity: 2,
      art: "../img/spell-whirl.webp",
      role: "지속 광역",
      description:
        "회오리를 만들어 적을 여러 번 타격합니다. 몬스터가 몰려오는 사냥터에 효과적입니다.",
      preview: "whirl",
      color: "#a7efdf",
      value: 60,
      unit: "%",
      stat: "지속 타격 피해",
      cooldown: 6,
    },
    blizzard: {
      name: "빙하폭풍",
      rarity: 2,
      art: "../img/spell-frost.webp",
      tint: "brightness(1.45)",
      role: "빙결 광역",
      description:
        "넓은 지역에 얼음 파편을 쏟아붓고 적을 잠시 얼립니다. 공격과 생존을 함께 돕습니다.",
      preview: "blizzard",
      color: "#b7f0ff",
      value: 140,
      unit: "%",
      stat: "범위 피해",
      cooldown: 7,
    },
    blackhole: {
      name: "블랙홀",
      rarity: 3,
      art: "../img/spell-whirl.webp",
      tint: "hue-rotate(235deg)",
      role: "적 모으기",
      description:
        "흩어진 적을 중심으로 끌어당긴 뒤 폭발합니다. 범위 공격 마법과 함께 장착하면 효과적입니다.",
      preview: "blackhole",
      color: "#d0a0ff",
      value: 300,
      unit: "%",
      stat: "마지막 폭발",
      cooldown: 9,
    },
    meteor: {
      name: "운석",
      rarity: 3,
      art: "../img/spell-fireball.webp",
      role: "대형 광역",
      description:
        "거대한 운석을 떨어뜨려 넓은 지역을 폭발시킵니다. 모여 있는 적을 강하게 타격합니다.",
      preview: "meteor",
      color: "#ffbc7e",
      value: 650,
      unit: "%",
      stat: "충돌 피해",
      cooldown: 10,
    },
    lance: {
      name: "별의 창",
      rarity: 3,
      art: "../img/spell-star.webp",
      role: "보스 집중",
      description:
        "빛을 응축한 창으로 체력이 가장 높은 적을 관통합니다. 보스 한 마리를 상대할 때 효과적입니다.",
      preview: "lance",
      color: "#ffe8a6",
      value: 900,
      unit: "%",
      stat: "단일 피해",
      cooldown: 12,
    },
    firebolt: {
      name: "화염탄",
      rarity: 0,
      art: "firebolt.webp",
      role: "관통 화염",
      description: "불꽃의 꼬리를 남기는 화염탄으로 앞에 있는 적을 관통합니다.",
      preview: "firebolt",
      color: "#ff9c65",
      value: 170,
      unit: "%",
      stat: "관통 피해",
      cooldown: 3,
    },
    ice_shard: {
      name: "얼음창",
      rarity: 0,
      art: "ice-shard.webp",
      role: "직선 공격",
      description:
        "날카로운 얼음 결정을 앞으로 발사합니다. 직선에 서 있는 적을 타격합니다.",
      preview: "ice_shard",
      color: "#94ecff",
      value: 190,
      unit: "%",
      stat: "결정 피해",
      cooldown: 4,
    },
    stone: {
      name: "대지 가시",
      rarity: 0,
      art: "stone.webp",
      role: "지면 공격",
      description:
        "적의 발밑에서 바위 가시를 솟아오르게 합니다. 지면을 따라 연속으로 타격합니다.",
      preview: "stone",
      color: "#ddbd90",
      value: 130,
      unit: "%",
      stat: "가시 피해",
      cooldown: 4,
    },
    heal: {
      name: "치유의 빛",
      rarity: 1,
      art: "heal.webp",
      role: "회복 지원",
      description:
        "몸 주위에 치유의 문양을 띄워 생명력을 회복합니다. 긴 자동사냥의 생존을 돕습니다.",
      preview: "heal",
      color: "#a4ffd2",
      value: 12,
      unit: "%",
      stat: "최대 체력 대비 회복",
      cooldown: 10,
      support: true,
    },
    thorns: {
      name: "가시 장벽",
      rarity: 1,
      art: "thorns.webp",
      role: "근접 방어",
      description:
        "주변에 가시 문양을 펼쳐 접근한 적에게 반격합니다. 몬스터에 둘러싸인 상황에 효과적입니다.",
      preview: "thorns",
      color: "#c7f58d",
      value: 100,
      unit: "%",
      stat: "반격 피해",
      cooldown: 9,
    },
    familiar: {
      name: "마력 정령",
      rarity: 1,
      art: "familiar.webp",
      role: "소환 공격",
      description:
        "곁을 따라다니는 작은 정령을 소환합니다. 정령이 적에게 마력을 자동으로 발사합니다.",
      preview: "familiar",
      color: "#bcabff",
      value: 90,
      unit: "%",
      stat: "정령 타격",
      cooldown: 8,
    },
    beam: {
      name: "섬광 광선",
      rarity: 2,
      art: "beam.webp",
      role: "지속 관통",
      description:
        "마력을 가늘고 긴 광선으로 응축해 전방의 적을 관통합니다. 선명한 빛의 궤적이 남습니다.",
      preview: "beam",
      color: "#b4eaff",
      value: 210,
      unit: "%",
      stat: "광선 피해",
      cooldown: 7,
    },
    mine: {
      name: "폭발 룬",
      rarity: 2,
      art: "mine.webp",
      role: "설치 폭발",
      description:
        "적의 발밑에 룬을 새기고 잠시 뒤 폭발시킵니다. 한곳에 모인 적에게 효과적입니다.",
      preview: "mine",
      color: "#ffb98b",
      value: 240,
      unit: "%",
      stat: "룬 폭발 피해",
      cooldown: 7,
    },
    thunderstorm: {
      name: "낙뢰 폭풍",
      rarity: 2,
      art: "thunderstorm.webp",
      role: "연속 낙뢰",
      description:
        "먹구름 아래로 여러 줄기의 번개를 떨어뜨립니다. 넓게 퍼진 몬스터를 연속으로 타격합니다.",
      preview: "thunderstorm",
      color: "#d3d4ff",
      value: 160,
      unit: "%",
      stat: "낙뢰 피해",
      cooldown: 8,
    },
    dragon: {
      name: "용의 숨결",
      rarity: 3,
      art: "dragon.webp",
      role: "전방 화염",
      description:
        "용의 형상을 띤 불꽃을 전방으로 내뿜습니다. 부채꼴로 퍼지는 화염이 다수의 적을 휩씁니다.",
      preview: "dragon",
      color: "#ffad73",
      value: 700,
      unit: "%",
      stat: "화염 피해",
      cooldown: 11,
    },
    solar: {
      name: "태양의 심판",
      rarity: 3,
      art: "solar.webp",
      role: "광역 빛기둥",
      description:
        "거대한 태양 문양 아래 빛기둥을 내려 적을 타격합니다. 넓은 지역에 빛의 잔상이 남습니다.",
      preview: "solar",
      color: "#ffe7a3",
      value: 750,
      unit: "%",
      stat: "빛기둥 피해",
      cooldown: 12,
    },
    comet: {
      name: "혜성우",
      rarity: 3,
      art: "comet.webp",
      role: "연속 낙하",
      description:
        "여러 개의 얼음 혜성을 떨어뜨립니다. 이어지는 낙하와 결정 파편으로 넓은 지역을 타격합니다.",
      preview: "comet",
      color: "#a6ddff",
      value: 450,
      unit: "%",
      stat: "혜성 피해",
      cooldown: 12,
    },
  };
  const keys = Object.keys(spells).sort(
    (a, b) => spells[a].rarity - spells[b].rarity,
  );
  const costs = [3, 6, 10, 15, 21];
  const hands = [
    [
      "orb",
      "frost",
      "shield",
      "haste",
      "orb",
      "lightning",
      "blast",
      "curse",
      "frost",
      "orb",
    ],
    [
      "firebolt",
      "ice_shard",
      "stone",
      "heal",
      "thorns",
      "familiar",
      "blackhole",
      "whirl",
      "blackhole",
      "blizzard",
    ],
    [
      "beam",
      "mine",
      "thunderstorm",
      "dragon",
      "solar",
      "comet",
      "meteor",
      "lance",
      "meteor",
      "orb",
    ],
    [
      "meteor",
      "meteor",
      "blackhole",
      "orb",
      "shield",
      "blast",
      "frost",
      "haste",
      "curse",
      "lightning",
    ],
  ];
  const get = (id) => document.getElementById(id);
  let inventory,
    equipped,
    selected,
    rarityFilter,
    compareStage,
    fresh,
    tab,
    filter,
    round,
    modalView,
    result,
    pending;
  let previousFocus = null;
  let notice = "미획득 마법을 눌러 효과를 먼저 살펴보세요.";
  const mobile = () => matchMedia("(max-width: 560px)").matches;
  const owned = (key) => inventory[key].owned;
  const ready = (key) =>
    owned(key) &&
    inventory[key].stars < costs.length &&
    inventory[key].copies >= costs[inventory[key].stars];
  const readyKeys = () => keys.filter(ready);
  const format = (n) => Number(n.toFixed(1)).toString();
  const effect = (key, stars = inventory[key].stars) =>
    format(spells[key].value * (1 + stars * 0.2)) + spells[key].unit;
  const statValue = (key, stars = inventory[key].stars) =>
    spells[key].unit === "%" && !spells[key].support
      ? "마력의 " + effect(key, stars)
      : effect(key, stars);

  function palette(key) {
    const r = rarities[spells[key].rarity];
    return (
      "--rarity:" +
      r.color +
      ";--shade:" +
      r.shade +
      ";--tint:" +
      (spells[key].tint || "none")
    );
  }
  function icon(key, stars = inventory[key].stars) {
    return (
      '<span class="spell-icon' +
      (stars ? " awakened" : "") +
      (stars >= 3 ? " advanced" : "") +
      '" style="' +
      palette(key) +
      '"><img alt="" src="' +
      spells[key].art +
      '"></span>'
    );
  }
  function rarity(key) {
    return (
      '<span class="rarity-label" style="' +
      palette(key) +
      '">' +
      rarities[spells[key].rarity].name +
      "</span>"
    );
  }
  function starText(stars) {
    return (
      '<span class="stars" aria-hidden="true">' +
      "★".repeat(stars) +
      "☆".repeat(5 - stars) +
      "</span><small>각성 " +
      stars +
      "회</small>"
    );
  }
  function reference() {
    let ref = {
      art: "rabbit.webp",
      title: "달토끼 키우기 / 스킬 각성",
      text: "마법을 선택한 자리에서 등급, 중복 수량, 다음 각성 효과를 함께 읽습니다. 별은 완료한 각성 횟수입니다.",
      url: "https://lsoljk.tistory.com/1015",
    };
    if (modalView === "batch")
      ref = {
        art: "../img/maple-bulk.webp",
        title: "메이플 키우기 / 일괄 각성",
        text: "각성할 대상과 전후 단계를 한 번에 확인하고 확정합니다. 취소하면 같은 가방으로 돌아옵니다.",
        url: "https://www.youtube.com/watch?v=J1tfhuOEJF0&t=487s",
      };
    if (modalView === "result")
      ref = {
        art: "draw.webp",
        title: "소울 스트라이크 / 10회 소환",
        text: "받은 마법을 한 장씩 보여줍니다. 우리 체험에서는 처음 얻은 마법과 중복을 구별하고 다음 행동으로 연결합니다.",
        url: "https://www.youtube.com/watch?v=rJpQVDI-kFk&t=1084s",
      };
    get("ref-title").textContent = ref.title;
    get("ref-text").textContent = ref.text;
    get("ref-image").src = ref.art;
    get("ref-image").alt = ref.title;
    get("ref-link").href = ref.url;
  }
  function updatePreview() {
    const spell = spells[selected];
    window.SpellPreview.select(
      { ...spell, power: spell.value },
      inventory[selected].stars,
    );
    get("preview-name").textContent =
      rarities[spell.rarity].name +
      " " +
      spell.name +
      (owned(selected)
        ? " / 각성 " + inventory[selected].stars + "회"
        : " / 미획득");
  }
  function detail(key) {
    const spell = spells[key],
      entry = inventory[key];
    let html =
      '<div class="selected-name">' +
      icon(key) +
      "<div>" +
      rarity(key) +
      "<h3>" +
      spell.name +
      "</h3></div></div>" +
      '<div class="effect-facts"><span>' +
      spell.role +
      "</span><span>재사용 " +
      spell.cooldown +
      '초</span></div><p class="effect-copy">' +
      spell.description +
      '</p><button class="effect-compare-btn" data-action="compare">각성 전후 이펙트 비교</button>';
    if (!entry.owned) {
      return (
        html +
        '<div class="growth-block"><div class="effect-change"><span>첫 획득 효과</span><b>' +
        spell.stat +
        " " +
        statValue(key, 0) +
        '</b></div><p class="small-note">한 권을 처음 얻으면 해금되어 장착할 수 있습니다.</p></div><div class="detail-action"><button class="gold" data-action="summon">마법서 소환으로</button></div>'
      );
    }
    html +=
      '<div class="star-line">' +
      starText(entry.stars) +
      '</div><div class="growth-block">';
    if (entry.stars < costs.length) {
      const cost = costs[entry.stars];
      html +=
        '<div class="growth-title"><span>' +
        spell.name +
        " 중복</span><strong>" +
        entry.copies +
        " / " +
        cost +
        '권</strong></div><div class="meter"><i style="width:' +
        Math.min(100, (entry.copies / cost) * 100) +
        '%"></i></div>' +
        '<div class="effect-change"><span>각성 ' +
        entry.stars +
        "회 → " +
        (entry.stars + 1) +
        "회</span><b>" +
        spell.stat +
        " " +
        effect(key) +
        " → " +
        effect(key, entry.stars + 1) +
        '</b></div><p class="small-note">' +
        (ready(key)
          ? "같은 마법 " + cost + "권을 사용합니다."
          : "같은 마법 " +
            (cost - entry.copies) +
            "권을 더 모으면 각성할 수 있습니다.") +
        "</p>";
    } else
      html +=
        '<div class="effect-change"><b>최대 각성 달성</b><span>' +
        spell.stat +
        " " +
        statValue(key) +
        '</span></div><p class="small-note">남은 중복 ' +
        entry.copies +
        "권</p>";
    html +=
      '</div><div class="detail-action"><button class="gold" data-action="awaken"' +
      (ready(key) ? "" : " disabled") +
      ">" +
      (entry.stars === 5
        ? "최대 각성"
        : "각성" + (ready(key) ? " / " + costs[entry.stars] + "권 사용" : "")) +
      "</button>";
    const equippedSlot = equipped.indexOf(key);
    html +=
      '<button class="blue" data-action="equip"' +
      (equippedSlot >= 0 ? " disabled" : "") +
      ">" +
      (equippedSlot >= 0
        ? "장착 " + (equippedSlot + 1) + "번 칸"
        : "장착할 자리 선택") +
      "</button>";
    if (!ready(key) && entry.stars < 5)
      html +=
        '<button class="link-btn" data-action="summon">중복을 얻으러 소환하기</button>';
    return html + "</div>";
  }
  function renderLoadout() {
    get("loadout").innerHTML = equipped
      .map(
        (key, i) =>
          '<button class="equipped-slot" data-spell="' +
          key +
          '" aria-label="장착 ' +
          (i + 1) +
          "번 " +
          spells[key].name +
          ' 자세히 보기">' +
          icon(key) +
          "<span><strong>" +
          spells[key].name +
          "</strong><small>" +
          rarities[spells[key].rarity].name +
          " / 각성 " +
          inventory[key].stars +
          "회</small></span></button>",
      )
      .join("");
  }
  function renderCards() {
    const list = keys.filter(
      (key) =>
        (rarityFilter === "all" ||
          spells[key].rarity === Number(rarityFilter)) &&
        (filter === "all" || (filter === "owned" ? owned(key) : ready(key))),
    );
    get("spell-grid").innerHTML = list.length
      ? list
          .map((key) => {
            const entry = inventory[key],
              mark = ready(key)
                ? '<i class="dot" aria-hidden="true"></i>'
                : fresh.has(key)
                  ? '<span class="new-label">NEW</span>'
                  : "";
            const count = entry.owned
              ? entry.stars === 5
                ? "최대 각성"
                : "중복 " + entry.copies + "/" + costs[entry.stars] + "권"
              : "미획득";
            return (
              '<button class="spell-card' +
              (entry.owned ? "" : " unowned") +
              '" data-spell="' +
              key +
              '" aria-pressed="' +
              (selected === key) +
              '" aria-label="' +
              spells[key].name +
              ", " +
              rarities[spells[key].rarity].name +
              ", " +
              count +
              '" style="' +
              palette(key) +
              '">' +
              mark +
              icon(key) +
              "<strong>" +
              spells[key].name +
              "</strong>" +
              rarity(key) +
              (entry.owned
                ? '<span class="card-awakening">각성 ' +
                  entry.stars +
                  "회</span>"
                : "") +
              '<span class="count">' +
              count +
              "</span></button>"
            );
          })
          .join("")
      : filter === "ready"
        ? '<p class="empty">각성할 재료가 아직 모이지 않았습니다.<br>마법서 소환에서 같은 마법의 중복을 모아보세요.</p>'
        : '<p class="empty">선택한 등급의 보유 마법이 아직 없습니다.<br>전체 목록에서 미획득 마법을 살펴보세요.</p>';
    const n = readyKeys().length;
    get("batch").textContent = "일괄 각성" + (n ? " (" + n + "종)" : "");
    get("batch").disabled = !n;
    get("next-hint").textContent = n
      ? "빨간 점이 있는 마법을 각성할 수 있습니다."
      : "각 마법의 중복이 다음 각성 재료로 쌓입니다.";
    for (const b of document.querySelectorAll("[data-filter]"))
      b.setAttribute("aria-pressed", String(b.dataset.filter === filter));
    document
      .querySelectorAll("[data-rarity]")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.rarity === rarityFilter),
        ),
      );
    get("bag-count").textContent =
      keys.filter(owned).length + "/" + keys.length + "종";
  }
  function renderFeature() {
    const key = selected,
      spell = spells[key];
    get("summon-feature").innerHTML =
      '<div class="feature"><div class="feature-head"><b>' +
      "소환할 수 있는 마법 미리보기" +
      '</b><button class="link-btn" data-action="browse">가방에서 바꾸기</button></div><div class="feature-main">' +
      icon(key) +
      "<div>" +
      rarity(key) +
      "<h3>" +
      spell.name +
      '</h3><p class="feature-role">' +
      spell.role +
      " / " +
      (owned(key) ? "다음 각성 중복 모으기" : "첫 획득으로 해금") +
      '</p></div></div><p class="featured-description">' +
      spell.description +
      '</p><div class="summon-choices" aria-label="미리 볼 희귀 마법">' +
      keys
        .filter((k) => spells[k].rarity >= 2)
        .map(
          (k) =>
            '<button data-feature="' +
            k +
            '" aria-pressed="' +
            (key === k) +
            '">' +
            icon(k) +
            "<span>" +
            spells[k].name +
            "</span></button>",
        )
        .join("") +
      '</div><div class="detail-action"><button class="secondary" data-action="compare">각성 전후 이펙트 비교</button></div></div>';
    get("draw").textContent =
      round === hands.length
        ? "체험 소환 완료 / 처음부터 다시"
        : "마법서 10회 소환";
    get("draw").disabled = round === hands.length;
    get("draw-count").textContent = "누적 " + round * 10 + "회 / 체험 40회";
  }
  function render() {
    get("bag-view").hidden = tab !== "bag";
    get("summon-view").hidden = tab !== "summon";
    for (const b of document.querySelectorAll("[data-tab]"))
      b.setAttribute("aria-pressed", String(b.dataset.tab === tab));
    get("collection-count").textContent =
      "보유 " + keys.filter(owned).length + "/" + keys.length;
    get("ready-dot").hidden = !readyKeys().length;
    renderLoadout();
    renderCards();
    get("detail").innerHTML = detail(selected);
    renderFeature();
    get("notice").textContent = notice;
    reference();
    updatePreview();
  }
  function openModal(view, content) {
    if (!get("modal").open) previousFocus = document.activeElement;
    modalView = view;
    get("modal-content").innerHTML = content;
    if (!get("modal").open) get("modal").showModal();
    reference();
  }
  function head(title, sub = "") {
    return (
      '<div class="modal-head"><div>' +
      (sub ? "<small>" + sub + "</small>" : "") +
      '<h2 id="modal-title">' +
      title +
      '</h2></div><button class="quiet" data-close aria-label="닫기">닫기</button></div>'
    );
  }
  function closeModal() {
    get("modal").close();
  }
  function showSpell(key) {
    selected = key;
    fresh.delete(key);
    render();
    if (mobile()) openDetail();
    else
      document
        .querySelector('#spell-grid [data-spell="' + key + '"]')
        ?.focus({ preventScroll: true });
  }
  function openDetail() {
    openModal(
      "detail",
      head(spells[selected].name + " 살펴보기") +
        '<canvas class="spell-preview" width="640" height="180" aria-label="선택한 마법 자동 시전 미리보기"></canvas><section class="selected-detail" style="display:block">' +
        detail(selected) +
        "</section>",
    );
  }
  function selectTab(next) {
    tab = next;
    if (get("modal").open) closeModal();
    render();
  }
  function draw() {
    if (round >= hands.length || get("modal").open) return;
    const hand = hands[round++];
    const items = hand.map((key) => {
      const isNew = !owned(key);
      if (isNew) {
        inventory[key].owned = true;
        fresh.add(key);
      } else inventory[key].copies++;
      return { key, isNew };
    });
    const newKeys = [
      ...new Set(items.filter((i) => i.isNew).map((i) => i.key)),
    ];
    const focusKey =
      newKeys.slice().sort((a, b) => spells[b].rarity - spells[a].rarity)[0] ||
      readyKeys()[0] ||
      items[0].key;
    result = { items, newKeys, focusKey };
    notice =
      "처음 획득 " +
      newKeys.length +
      "종, 중복 " +
      (10 - newKeys.length) +
      "권을 받았습니다.";
    render();
    let summary = notice;
    const progress = readyKeys()
      .map((k) => spells[k].name)
      .join(", ");
    openModal(
      "result",
      head("마법서 소환 결과", "체험 " + round + "번째 / 고정 결과") +
        '<div class="draw-grid">' +
        items
          .map(
            ({ key, isNew }) =>
              '<button class="draw-item' +
              (isNew ? " is-new" : "") +
              '" data-result-spell="' +
              key +
              '" style="' +
              palette(key) +
              '">' +
              icon(key) +
              "<b>" +
              spells[key].name +
              "</b>" +
              rarity(key) +
              '<span class="' +
              (isNew ? "new-badge" : "") +
              '">' +
              (isNew ? "처음 획득" : "중복 +1권") +
              "</span></button>",
          )
          .join("") +
        '</div><p class="draw-summary">' +
        summary +
        "</p>" +
        (progress
          ? '<p class="result-progress">각성 준비　' + progress + "</p>"
          : "") +
        '<div class="modal-actions"><button class="secondary" data-action="return-bag">가방으로</button><button class="gold" data-action="result-detail">' +
        spells[focusKey].name +
        " 살펴보기</button></div>",
    );
  }
  function awaken() {
    if (!ready(selected)) return;
    const entry = inventory[selected],
      used = costs[entry.stars];
    entry.copies -= used;
    entry.stars++;
    notice =
      spells[selected].name +
      " 각성 " +
      entry.stars +
      "회 완료. 같은 마법 " +
      used +
      "권 사용, 중복 " +
      entry.copies +
      "권이 남았습니다.";
    const inSheet = get("modal").open && modalView === "detail";
    render();
    if (inSheet) openDetail();
    else {
      const action = document.querySelector('#detail [data-action="awaken"]');
      const card = document.querySelector(
        '#spell-grid [data-spell="' + selected + '"]',
      );
      (action.disabled ? card : action)?.focus({ preventScroll: true });
    }
    document
      .querySelectorAll('[data-spell="' + selected + '"] .spell-icon')
      .forEach((el) => el.classList.add("fresh"));
  }
  function batchPlan() {
    return keys.flatMap((key) => {
      const entry = inventory[key];
      let stars = entry.stars,
        copies = entry.copies;
      if (!entry.owned) return [];
      while (stars < 5 && copies >= costs[stars]) {
        copies -= costs[stars];
        stars++;
      }
      return stars === entry.stars
        ? []
        : [
            {
              key,
              before: entry.stars,
              after: stars,
              used: entry.copies - copies,
              remaining: copies,
            },
          ];
    });
  }
  function showBatch() {
    pending = batchPlan();
    if (!pending.length) return;
    openModal(
      "batch",
      head("일괄 각성 확인", "동일 마법의 중복만 사용") +
        pending
          .map(
            (change) =>
              '<div class="batch-row">' +
              icon(change.key, change.after) +
              "<div><b>" +
              spells[change.key].name +
              "</b><small>각성 " +
              change.before +
              "회 → " +
              change.after +
              "회</small><small>" +
              effect(change.key, change.before) +
              " → " +
              effect(change.key, change.after) +
              "</small></div><strong>" +
              change.used +
              "권 사용</strong></div>",
          )
          .join("") +
        '<div class="modal-actions"><button class="secondary" data-close>취소</button><button class="gold" data-action="commit-batch">각성 확정</button></div>',
    );
  }
  function commitBatch() {
    if (modalView !== "batch" || !pending) return;
    const changed = pending.map((c) => spells[c.key].name);
    for (const c of pending) {
      inventory[c.key].copies = c.remaining;
      inventory[c.key].stars = c.after;
    }
    pending = null;
    notice =
      changed.join(", ") + " 각성 완료. 다음 각성 재료와 효과가 갱신됐습니다.";
    closeModal();
    render();
  }
  function showSlots() {
    if (!owned(selected) || equipped.includes(selected)) return;
    openModal(
      "slots",
      head("장착할 자리 선택", spells[selected].name + " 자동 시전") +
        '<p class="effect-copy">교체할 마법을 선택하세요.</p>' +
        equipped
          .map(
            (key, i) =>
              '<button class="slot-choice" data-slot="' +
              i +
              '"><span>' +
              (i + 1) +
              "번</span>" +
              icon(key) +
              "<div><strong>" +
              spells[key].name +
              " → " +
              spells[selected].name +
              "</strong><small>" +
              spells[key].role +
              " → " +
              spells[selected].role +
              "</small></div><span>교체</span></button>",
          )
          .join("") +
        '<div class="modal-actions"><button class="secondary" data-back-detail>마법 상세로</button></div>',
    );
  }
  function equip(slot) {
    if (
      modalView !== "slots" ||
      !Number.isInteger(slot) ||
      slot < 0 ||
      slot >= equipped.length ||
      !owned(selected) ||
      equipped.includes(selected)
    )
      return;
    const prior = equipped[slot];
    equipped[slot] = selected;
    notice =
      slot +
      1 +
      "번 칸을 " +
      spells[prior].name +
      "에서 " +
      spells[selected].name +
      "으로 바꿨습니다. 장착 마법은 자동 시전됩니다.";
    closeModal();
    render();
  }
  function showHelp() {
    openModal(
      "help",
      head("등급과 각성 읽기") +
        '<div class="info"><p><strong>태생 등급</strong>은 마법의 희귀도입니다. 레어, 유니크, 에픽, 전설이 있으며 각성 뒤에도 유지됩니다.</p><p><strong>★★ 각성 2회</strong>는 같은 마법을 모아 두 번 성장시켰다는 뜻입니다. 각성하면 그 마법의 효과가 강해집니다.</p><p><strong>중복 2/3권</strong>은 현재 여분 2권이 있고 다음 각성에 3권이 든다는 뜻입니다. 첫 한 권은 마법 해금에 쓰입니다.</p><p><strong>각성 전후 이펙트 비교</strong>에서 기본과 각성 1회, 3회, 5회의 연출을 함께 볼 수 있습니다. 재료를 사용하지 않고 확인합니다.</p><p>이 체험의 상태는 새로고침하거나 처음부터를 누르면 초기화됩니다.</p></div>',
    );
  }
  function showPool() {
    openModal(
      "pool",
      head("체험 소환 구성") +
        '<div class="info"><p>네 등급에서 각 여섯 종류, 총 24종의 마법을 살펴봅니다. 10회씩 네 묶음의 결과를 고정했습니다.</p><table><thead><tr><th>등급</th><th>마법</th></tr></thead><tbody>' +
        rarities
          .map(
            (r, i) =>
              "<tr><td>" +
              r.name +
              "</td><td>" +
              keys
                .filter((k) => spells[k].rarity === i)
                .map((k) => spells[k].name)
                .join(", ") +
              "</td></tr>",
          )
          .join("") +
        "</tbody></table><p>출시 확률과 보장 횟수는 추후 보석 수급, 무료 소환량, 마법별 획득 시간을 함께 검토해 정합니다.</p></div>",
    );
  }
  function showResultDetail(key) {
    selected = key;
    fresh.delete(key);
    tab = "bag";
    render();
    if (mobile()) openDetail();
    else closeModal();
  }
  function showEffectCompare() {
    compareStage = 1;
    renderEffectCompare();
  }
  function renderEffectCompare() {
    const spell = spells[selected];
    openModal(
      "effects",
      head(spell.name + " 이펙트 비교", "각성 단계별 연출 미리보기") +
        '<div class="compare-stages" role="group" aria-label="비교할 각성 단계">' +
        [1, 3, 5]
          .map(
            (stage) =>
              '<button data-compare-stage="' +
              stage +
              '" aria-pressed="' +
              (compareStage === stage) +
              '">각성 ' +
              stage +
              "회</button>",
          )
          .join("") +
        '</div><div class="effect-pair"><figure><figcaption>각성 전 / 0회</figcaption><canvas class="spell-preview" data-preview-stars="0" width="640" height="180" aria-label="각성 전 이펙트"></canvas></figure>' +
        "<figure><figcaption>각성 후 / " +
        compareStage +
        '회</figcaption><canvas class="spell-preview" data-preview-stars="' +
        compareStage +
        '" width="640" height="180" aria-label="각성 후 이펙트"></canvas></figure></div>' +
        '<p class="visual-note">' +
        window.SpellPreview.note(spell.preview, compareStage) +
        '</p><p class="small-note">전후 비교는 연출 미리보기입니다. 현재 각성은 ' +
        inventory[selected].stars +
        "회입니다.</p>" +
        '<div class="modal-actions"><button class="secondary" data-back-from-effects>' +
        (mobile() && tab === "bag" ? "마법 상세로" : "돌아가기") +
        "</button></div>",
    );
  }
  function reset() {
    inventory = Object.fromEntries(
      keys.map((key) => [
        key,
        {
          owned: ["orb", "frost", "blast", "shield"].includes(key),
          copies: key === "orb" ? 2 : key === "frost" ? 1 : 0,
          stars: 0,
        },
      ]),
    );
    equipped = ["orb", "frost", "shield"];
    selected = "meteor";
    rarityFilter = "all";
    compareStage = 1;
    fresh = new Set();
    tab = "bag";
    filter = "all";
    round = 0;
    modalView = null;
    result = null;
    pending = null;
    notice = "미획득 마법을 눌러 효과를 먼저 살펴보세요.";
    if (get("modal").open) closeModal();
    render();
  }
  document.addEventListener("click", (event) => {
    const b = event.target.closest("button");
    if (!b || b.disabled) return;
    if (b.hasAttribute("data-close")) return closeModal();
    if (b.dataset.spell) return showSpell(b.dataset.spell);
    if (b.dataset.tab) return selectTab(b.dataset.tab);
    if (b.dataset.filter) {
      filter = b.dataset.filter;
      renderCards();
      return;
    }
    if (b.dataset.feature) {
      selected = b.dataset.feature;
      renderFeature();
      updatePreview();
      return;
    }
    if (b.dataset.slot !== undefined) return equip(Number(b.dataset.slot));
    if (b.hasAttribute("data-back-detail")) return openDetail();
    if (b.hasAttribute("data-back-from-effects")) {
      if (mobile() && tab === "bag") openDetail();
      else closeModal();
      return;
    }
    if (b.dataset.rarity !== undefined) {
      rarityFilter = b.dataset.rarity;
      renderCards();
      return;
    }
    if (b.dataset.compareStage) {
      compareStage = Number(b.dataset.compareStage);
      renderEffectCompare();
      return;
    }
    if (b.dataset.resultSpell) {
      showResultDetail(b.dataset.resultSpell);
      return;
    }
    const action = b.dataset.action;
    if (action === "compare") return showEffectCompare();
    if (action === "summon") return selectTab("summon");
    if (action === "browse") {
      filter = "all";
      selectTab("bag");
      return;
    }
    if (action === "awaken") return awaken();
    if (action === "equip") return showSlots();
    if (action === "commit-batch") return commitBatch();
    if (action === "return-bag") {
      closeModal();
      tab = "bag";
      render();
      return;
    }
    if (action === "result-detail") showResultDetail(result.focusKey);
  });
  get("modal").addEventListener("close", () => {
    modalView = null;
    pending = null;
    reference();
    const card = document.querySelector(
      '#spell-grid [data-spell="' + selected + '"]',
    );
    const restore =
      previousFocus?.isConnected &&
      previousFocus.getClientRects().length &&
      !previousFocus.disabled
        ? previousFocus
        : card;
    restore?.focus({ preventScroll: true });
    previousFocus = null;
  });
  get("batch").onclick = showBatch;
  get("draw").onclick = draw;
  get("help").onclick = showHelp;
  get("pool").onclick = showPool;
  get("show-all").onclick = () => {
    filter = "all";
    rarityFilter = "all";
    renderCards();
  };
  get("pause-preview").onclick = () => {
    const paused = window.SpellPreview.toggle();
    get("pause-preview").textContent = paused ? "재생" : "일시정지";
    get("pause-preview").setAttribute(
      "aria-label",
      "마법 미리보기 " + (paused ? "재생" : "일시정지"),
    );
  };
  get("reset").onclick = reset;
  get("zoom").onclick = () => {
    get("photo-image").src = get("ref-image").src;
    get("photo-image").alt = get("ref-image").alt;
    get("photo").showModal();
  };
  get("close-photo").onclick = () => get("photo").close();
  get("reference-details").open = innerWidth >= 820;
  if (window.SpellPreview.paused()) {
    get("pause-preview").textContent = "재생";
    get("pause-preview").setAttribute("aria-label", "마법 미리보기 재생");
  }
  reset();
})();
