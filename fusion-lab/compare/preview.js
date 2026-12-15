(() => {
  "use strict";
  const assets = {};
  for (const [key, src] of Object.entries({
    ground: "grove.webp",
    mage: "battlemage.webp",
    monsters: "monsters.webp",
  })) {
    const image = new Image();
    image.src = src;
    assets[key] = image;
  }
  let selected = {
    preview: "orb",
    color: "#c997ff",
    name: "마력탄",
    power: 150,
    value: 150,
    unit: "%",
    stars: 0,
  };
  let start = performance.now();
  let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tau = Math.PI * 2;
  const clamp = (value) => Math.max(0, Math.min(1, value));

  function glow(ctx, x, y, r, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = clamp(alpha);
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, "#fff6db");
    gradient.addColorStop(0.23, color);
    gradient.addColorStop(1, color + "00");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
    ctx.restore();
  }
  function ring(ctx, x, y, r, color, alpha = 1, rotation = 0) {
    ctx.save();
    ctx.globalAlpha = clamp(alpha);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.43, rotation, 0, tau);
    ctx.stroke();
    ctx.restore();
  }
  function sigil(ctx, x, y, r, color, time, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, 0.47);
    ctx.rotate(time);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = clamp(alpha);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, tau);
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i <= 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.lineTo(Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84);
    }
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95);
      ctx.lineTo(Math.cos(a) * r * 1.12, Math.sin(a) * r * 1.12);
      ctx.stroke();
    }
    ctx.restore();
  }
  function sparks(ctx, x, y, count, color, spread, progress, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = clamp(alpha);
    ctx.fillStyle = color;
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996;
      const distance = (0.3 + ((i * 7) % 11) / 11) * spread * progress;
      const px = x + Math.cos(a) * distance,
        py = y + Math.sin(a) * distance * 0.65;
      ctx.fillRect(px, py, 2 + (i % 2), 2 + (i % 2));
    }
    ctx.restore();
  }
  function impact(ctx, x, y, color, age, stars) {
    const alpha = clamp((1 - age) * 1.6);
    glow(ctx, x, y - 10, (27 + stars * 7) * (0.6 + age), color, alpha * 0.8);
    for (let i = 0; i < 1 + Math.ceil(stars / 2); i++)
      ring(
        ctx,
        x,
        y,
        (13 + age * 60 + i * 9) * (1 + stars * 0.06),
        color,
        alpha / (1 + i * 0.4),
      );
    sparks(ctx, x, y - 8, 5 + stars * 4, color, 35 + stars * 12, age, alpha);
    if (stars >= 3) sigil(ctx, x, y, 33 + stars * 5, color, age, alpha * 0.7);
  }
  function diamond(ctx, x, y, length, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + length, y);
    ctx.lineTo(x - 5, y - 6);
    ctx.lineTo(x - length * 0.65, y);
    ctx.lineTo(x - 5, y + 6);
    ctx.closePath();
    ctx.fill();
  }
  function projectile(ctx, spell, age, stars, time) {
    const { preview: type, color } = spell;
    const progress = clamp(age / 0.44),
      x = 145 + progress * 280;
    const count = 1 + Math.floor(stars / 2);
    for (let i = 0; i < count; i++) {
      const offset = (i - (count - 1) / 2) * 11;
      const px = x - i * 16,
        py = 104 + offset;
      ctx.strokeStyle = color + "99";
      ctx.lineWidth = (type === "lance" ? 8 : 3) + stars;
      ctx.beginPath();
      ctx.moveTo(Math.max(145, px - 35 - stars * 12), py);
      ctx.lineTo(px, py);
      ctx.stroke();
      if (type === "ice_shard") diamond(ctx, px, py, 15 + stars * 2, "#dcfaff");
      else if (type === "lance") {
        diamond(ctx, px, py, 30 + stars * 4, "#fff2c4");
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px - 78, py);
        ctx.lineTo(px + 20, py);
        ctx.stroke();
      } else {
        glow(ctx, px, py, 14 + stars * 3, color, 1 - age * 0.4);
        if (type === "firebolt")
          sparks(
            ctx,
            px - 10,
            py,
            8 + stars * 3,
            color,
            28 + stars * 6,
            0.7,
            1 - age * 0.4,
          );
      }
      if (stars > 0)
        ring(ctx, px, py, 13 + stars * 3, "#fff2c4", 0.7, Math.PI / 2);
    }
    if (age > 0.43) impact(ctx, 425, 126, color, (age - 0.43) / 0.57, stars);
  }
  function frost(ctx, spell, age, stars, time) {
    const { color, preview: type } = spell;
    const radius = 38 + stars * 7;
    for (let i = 0; i < 1 + Math.ceil(stars / 2); i++)
      ring(ctx, 432, 125, radius + i * 9 + age * 18, color, 1 - age * 0.7);
    for (let j = 0; j < 6 + stars * 2; j++) {
      const a = (j * tau) / (6 + stars * 2) + time * 0.25;
      diamond(
        ctx,
        432 + Math.cos(a) * radius,
        113 + Math.sin(a) * radius * 0.4,
        7 + stars,
        color,
      );
    }
    if (type === "blizzard") {
      for (let j = 0; j < 9 + stars * 3; j++) {
        const x = 345 + ((j * 37) % 200),
          y = 55 + ((time * 130 + j * 17) % 72);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - 7, y - 20);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }
    if (stars)
      sigil(ctx, 432, 128, radius + 15, color, -time * 0.3, 1 - age * 0.7);
  }
  function explosion(ctx, spell, age, stars, time) {
    const mine = spell.preview === "mine";
    if (mine && age < 0.42) {
      sigil(ctx, 435, 128, 25 + age * 40, spell.color, time, 1);
      return;
    }
    const progress = mine ? (age - 0.42) / 0.58 : age;
    glow(
      ctx,
      435,
      112,
      (mine ? 60 : 48) + stars * 9,
      spell.color,
      1 - progress * 0.8,
    );
    impact(ctx, 435, 129, spell.color, progress, stars);
    if (stars >= 1) {
      ctx.strokeStyle = "#fff0ca";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(435, 110, 24 + stars * 4, 0, tau);
      ctx.stroke();
    }
  }
  function aura(ctx, spell, age, stars, time) {
    const { color, preview: type } = spell;
    const radius = 30 + stars * 3;
    ctx.save();
    ctx.globalAlpha = 1 - age * 0.6;
    if (type === "heal") {
      sigil(ctx, 143, 140, 36 + stars * 5, color, time * 0.4);
      for (let i = 0; i < 3 + stars; i++) {
        const x = 116 + ((i * 19) % 56),
          y = 137 - ((time * 25 + i * 13) % 57);
        ctx.fillStyle = color;
        ctx.fillRect(x - 4, y, 9, 2);
        ctx.fillRect(x, y - 4, 2, 9);
      }
    } else if (type === "thorns") {
      ring(ctx, 143, 138, radius + 12, color);
      for (let j = 0; j < 8 + stars * 2; j++) {
        const a = (j * tau) / (8 + stars * 2),
          x = 143 + Math.cos(a) * (radius + 10),
          y = 124 + Math.sin(a) * 19;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x - 4, y);
        ctx.lineTo(x, y - 13 - stars * 2);
        ctx.lineTo(x + 4, y);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      for (let i = 0; i < 1 + Math.ceil(stars / 2); i++) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2 + i;
        ctx.beginPath();
        ctx.ellipse(143, 111, radius + i * 5, 38 + i * 5, 0, 0, tau);
        ctx.stroke();
      }
      if (type === "haste") {
        for (let j = 0; j < 3 + stars; j++) {
          const y = 92 + j * 7;
          ctx.strokeStyle = color;
          ctx.beginPath();
          ctx.moveTo(105 - stars * 5, y);
          ctx.lineTo(135, y - 4);
          ctx.stroke();
        }
      }
    }
    if (stars) sigil(ctx, 143, 140, 37 + stars * 5, color, -time * 0.4);
    sparks(ctx, 143, 112, 4 + stars * 3, color, radius + 18, age);
    ctx.restore();
  }
  function curse(ctx, spell, age, stars, time) {
    sigil(
      ctx,
      390,
      129,
      29 + stars * 6,
      spell.color,
      time * 0.3,
      1 - age * 0.6,
    );
    ctx.strokeStyle = spell.color;
    ctx.lineWidth = 2 + stars * 0.5;
    ctx.beginPath();
    ctx.moveTo(390, 68 - stars * 2);
    ctx.lineTo(406 + stars * 2, 94);
    ctx.lineTo(390, 110 + stars * 2);
    ctx.lineTo(374 - stars * 2, 94);
    ctx.closePath();
    ctx.stroke();
    for (let i = 0; i < stars; i++)
      ring(ctx, 390, 113, 18 + i * 6, spell.color, 0.6);
    sparks(
      ctx,
      390,
      100,
      5 + stars * 3,
      spell.color,
      35 + stars * 8,
      age,
      1 - age * 0.5,
    );
  }
  function lightningPath(ctx, from, to, color, time, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(...from);
    for (let i = 1; i <= 9; i++)
      ctx.lineTo(
        from[0] + ((to[0] - from[0]) * i) / 9,
        from[1] +
          ((to[1] - from[1]) * i) / 9 +
          Math.sin(i * 2.7 + time * 23) * 7,
      );
    ctx.stroke();
  }
  function lightning(ctx, spell, age, stars, time) {
    const { color, preview: type } = spell;
    const nodes = [
      [350, 105],
      [458, 99],
      [535, 116],
    ];
    if (type === "chain") {
      let last = [146, 100];
      for (const node of nodes) {
        lightningPath(ctx, last, node, color + "77", time, 6 + stars * 2);
        lightningPath(ctx, last, node, "#f0fbff", time, 1.5 + stars * 0.25);
        last = node;
      }
    } else {
      for (let i = 0; i < 3 + Math.floor(stars / 2); i++) {
        const x = 345 + ((i * 67) % 200);
        lightningPath(ctx, [x - 15, -2], [x, 119], color, time + i, 3 + stars);
        glow(ctx, x, 119, 12 + stars * 3, color, 0.8);
      }
    }
    for (const [x, y] of nodes) {
      for (let j = 0; j < stars; j++)
        lightningPath(
          ctx,
          [x, y],
          [x + Math.cos(j * 2 + time) * 24, y - 15 - j * 2],
          color,
          time,
          1.5,
        );
      if (stars) ring(ctx, x, y + 20, 13 + stars * 4, color, 1 - age * 0.5);
    }
  }
  function vortex(ctx, spell, age, stars, time) {
    const { color, preview: type } = spell;
    const radius = (type === "blackhole" ? 42 : 28) + stars * 6;
    ctx.save();
    ctx.translate(435, 117);
    ctx.scale(1, 0.62);
    ctx.globalAlpha = 1 - age * 0.5;
    if (type === "blackhole") {
      ctx.fillStyle = "#100d24";
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.76, 0, tau);
      ctx.fill();
    }
    for (let i = 0; i < 3 + stars; i++) {
      ctx.save();
      ctx.rotate(time * 2 + i * 0.8);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2 + stars * 0.3;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius + i * 3, radius * 0.45, 0, 0, Math.PI * 1.65);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    if (stars)
      sigil(ctx, 435, 131, radius + 20, color, -time * 0.4, 1 - age * 0.6);
    sparks(ctx, 435, 112, 5 + stars * 4, color, radius + 35, 1 - age, 0.8);
  }
  function falling(ctx, spell, age, stars, time) {
    const comet = spell.preview === "comet";
    const count = (comet ? 3 : 1) + Math.floor(stars / 2);
    for (let i = 0; i < count; i++) {
      const fall = clamp((age - i * 0.07) / 0.42);
      const land = 390 + i * 37;
      const x = land + 100 * (1 - fall),
        y = -30 + 150 * fall;
      if (fall < 1) {
        ctx.strokeStyle = spell.color;
        ctx.lineWidth = (comet ? 5 : 11) + stars * 2;
        ctx.beginPath();
        ctx.moveTo(x + 70 + stars * 5, y - 80);
        ctx.lineTo(x, y);
        ctx.stroke();
        if (comet) diamond(ctx, x, y, 16 + stars * 3, "#e0f7ff");
        else glow(ctx, x, y, 23 + stars * 4, spell.color);
        sparks(ctx, x + 12, y - 15, 5 + stars * 2, spell.color, 20, age, 0.8);
      } else
        impact(
          ctx,
          land,
          130,
          spell.color,
          (age - 0.42 - i * 0.07) / 0.58,
          stars,
        );
    }
  }
  function stone(ctx, spell, age, stars, time) {
    const count = 3 + Math.floor(stars / 2);
    for (let i = 0; i < count; i++) {
      const growth = clamp((age - i * 0.06) / 0.25),
        x = 355 + i * 37,
        h = (29 + stars * 5) * growth;
      ctx.fillStyle = spell.color;
      ctx.beginPath();
      ctx.moveTo(x - 13, 136);
      ctx.lineTo(x - 5, 136 - h * 0.6);
      ctx.lineTo(x + 3, 136 - h);
      ctx.lineTo(x + 12, 136);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fff3cb";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 3, 136 - h);
      ctx.lineTo(x + 2, 132);
      ctx.stroke();
      sparks(
        ctx,
        x,
        135,
        4 + stars * 2,
        spell.color,
        25 + stars * 4,
        growth,
        1 - age * 0.7,
      );
    }
    if (stars) ring(ctx, 430, 137, 45 + stars * 10, spell.color, 1 - age * 0.6);
  }
  function familiar(ctx, spell, age, stars, time) {
    const count = 1 + Math.floor(stars / 2);
    for (let i = 0; i < count; i++) {
      const x = 177 + i * 20,
        y = 81 + Math.sin(time * 3 + i) * 7;
      glow(ctx, x, y, 12 + stars, spell.color);
      ctx.strokeStyle = spell.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 19, y - 8);
      ctx.lineTo(x - 9, y);
      ctx.moveTo(x + 19, y - 8);
      ctx.lineTo(x + 9, y);
      ctx.stroke();
      const bolt = x + clamp(age / 0.52) * (410 - x);
      glow(ctx, bolt, y + age * 30, 5 + stars, spell.color, 1 - age * 0.5);
    }
    if (stars)
      sigil(ctx, 168, 138, 24 + stars * 5, spell.color, time * 0.3, 0.8);
  }
  function beam(ctx, spell, age, stars, time) {
    const y = 106,
      w = 5 + stars * 3;
    ctx.strokeStyle = spell.color + "66";
    ctx.lineWidth = w * 3;
    ctx.beginPath();
    ctx.moveTo(151, y);
    ctx.lineTo(560, y);
    ctx.stroke();
    ctx.strokeStyle = spell.color;
    ctx.lineWidth = w;
    ctx.stroke();
    ctx.strokeStyle = "#f9feff";
    ctx.lineWidth = 2 + stars;
    ctx.stroke();
    for (let i = 0; i < 1 + stars; i++)
      ring(ctx, 180 + i * 55, y, 14 + stars * 3, spell.color, 0.8, Math.PI / 2);
    sparks(ctx, 515, y, 7 + stars * 3, spell.color, 50, age, 0.9);
  }
  function dragon(ctx, spell, age, stars, time) {
    const spread = 27 + stars * 5;
    ctx.save();
    ctx.globalAlpha = 1 - age * 0.4;
    const gradient = ctx.createLinearGradient(151, 100, 540, 100);
    gradient.addColorStop(0, "#fff0b0");
    gradient.addColorStop(0.5, spell.color);
    gradient.addColorStop(1, "#ff824000");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(151, 103);
    ctx.quadraticCurveTo(340, 70 - spread, 558, 100 - spread);
    ctx.lineTo(568, 115 + spread);
    ctx.quadraticCurveTo(335, 135 + spread, 151, 111);
    ctx.fill();
    for (let i = 0; i < 3 + stars; i++) {
      const x = 210 + ((time * 140 + i * 43) % 330),
        y = 104 + Math.sin(time * 8 + i) * spread * 0.55;
      glow(ctx, x, y, 9 + stars * 2, spell.color, 0.7);
    }
    ctx.restore();
    sigil(ctx, 170, 105, 23 + stars * 3, spell.color, time, 0.9);
  }
  function solar(ctx, spell, age, stars, time) {
    const width = 14 + stars * 7;
    const gradient = ctx.createLinearGradient(0, 0, 0, 133);
    gradient.addColorStop(0, "#fff8d2aa");
    gradient.addColorStop(1, spell.color + "aa");
    ctx.fillStyle = gradient;
    ctx.fillRect(435 - width, 0, width * 2, 133);
    ctx.fillStyle = "#fff8dd";
    ctx.fillRect(431 - stars, 0, 8 + stars * 2, 130);
    sigil(ctx, 435, 132, 40 + stars * 10, spell.color, -time * 0.4);
    ring(ctx, 435, 35, 28 + stars * 5, spell.color, 0.9);
    sparks(ctx, 435, 112, 9 + stars * 4, spell.color, 65 + stars * 10, age);
  }
  const painters = {
    orb: projectile,
    lance: projectile,
    firebolt: projectile,
    ice_shard: projectile,
    frost,
    blizzard: frost,
    blast: explosion,
    mine: explosion,
    shield: aura,
    haste: aura,
    heal: aura,
    thorns: aura,
    curse,
    chain: lightning,
    thunderstorm: lightning,
    whirl: vortex,
    blackhole: vortex,
    meteor: falling,
    comet: falling,
    stone,
    familiar,
    beam,
    dragon,
    solar,
  };
  const notes = {
    orb: "마력탄의 중심광과 궤적, 명중 충격파가 강화됩니다.",
    lance: "빛의 창과 관통 잔상이 굵어지고 명중 문양이 더해집니다.",
    firebolt: "화염 꼬리와 불티, 명중 시 불꽃 고리가 강화됩니다.",
    ice_shard: "얼음창 주변 결정 파편과 발사 궤적이 늘어납니다.",
    frost: "얼음 고리의 겹수와 결정 파편, 지면 문양이 늘어납니다.",
    blizzard: "얼음 파편의 밀도와 고리, 눈보라 궤적이 강화됩니다.",
    blast: "폭발의 중심광과 파편, 여러 겹의 충격파가 강화됩니다.",
    mine: "설치 룬과 지연 폭발의 파편, 마법진이 강화됩니다.",
    shield: "보호막의 겹수와 회전 입자, 바닥 문양이 강화됩니다.",
    haste: "속도 잔상과 몸 주변의 마력 궤도가 늘어납니다.",
    heal: "치유 문양과 상승하는 회복 입자가 늘어납니다.",
    thorns: "가시 장벽의 밀도와 빛의 테두리가 강화됩니다.",
    curse: "낙인의 크기와 둘레 고리, 마력 파편이 강화됩니다.",
    chain: "번개의 두께와 갈라지는 가지, 적중 고리가 강화됩니다.",
    thunderstorm: "낙뢰 줄기와 빛의 가지, 지면 섬광이 늘어납니다.",
    whirl: "바람 궤적의 겹수와 회전 입자가 늘어납니다.",
    blackhole: "흡인 고리와 마법진, 주변으로 흐르는 입자가 강화됩니다.",
    meteor: "운석의 불꽃 꼬리와 낙하 파편, 충돌 고리가 강화됩니다.",
    comet: "혜성의 결정 궤적과 연속 충돌 파편이 늘어납니다.",
    stone: "솟아오르는 바위 가시와 파편, 지면 충격파가 강화됩니다.",
    familiar: "정령 주변의 빛과 발사 잔상이 늘어납니다.",
    beam: "광선의 중심과 동심 고리, 타격 잔광이 강화됩니다.",
    dragon: "화염의 폭과 내부 불꽃, 발사 문양이 강화됩니다.",
    solar: "빛기둥의 폭과 태양 문양, 빛의 입자가 강화됩니다.",
  };

  function paint(canvas, time) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const stars =
      canvas.dataset.previewStars === undefined
        ? selected.stars
        : Number(canvas.dataset.previewStars);
    const spell = { ...selected, stars };
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(canvas.width / 640, canvas.height / 180);
    ctx.fillStyle = "#213a41";
    ctx.fillRect(0, 0, 640, 180);
    if (assets.ground.complete && assets.ground.naturalWidth)
      ctx.drawImage(assets.ground, 0, 135, 768, 240, 0, 0, 640, 180);
    ctx.fillStyle = "#12313d48";
    ctx.fillRect(0, 0, 640, 180);
    const p = (time % 2.4) / 2.4,
      strike = p > 0.45 && p < 0.78;
    ctx.imageSmoothingEnabled = false;
    for (let i = 0; i < 3; i++) {
      let x = [350, 458, 535][i] + Math.sin(time * 2 + i) * 6;
      const y = 130 + (i % 2) * 12;
      if (spell.preview === "blackhole" && p > 0.24 && p < 0.83)
        x +=
          (435 - x) *
          Math.sin(((p - 0.24) / 0.59) * Math.PI) *
          (0.6 + stars * 0.045);
      ctx.fillStyle = "#08211966";
      ctx.beginPath();
      ctx.ellipse(x, y + 1, 14, 4, 0, 0, tau);
      ctx.fill();
      if (assets.monsters.complete && assets.monsters.naturalWidth)
        ctx.drawImage(
          assets.monsters,
          (Math.floor(time * 5 + i) % 4) * 48,
          0,
          48,
          48,
          x - 23 + (strike ? 3 + stars * 0.3 : 0),
          y - 46,
          46,
          46,
        );
      ctx.fillStyle = "#1b3528";
      ctx.fillRect(x - 16, y - 48, 32, 3);
      ctx.fillStyle = strike ? "#dc9c71" : "#a4c47b";
      ctx.fillRect(x - 16, y - 48, strike ? 15 : 32, 3);
    }
    const casting = p > 0.07 && p < 0.3;
    const frame = casting
      ? Math.min(9, Math.floor(((p - 0.07) / 0.23) * 10))
      : Math.floor(time * 7) % 8;
    const heroY = 140 + Math.sin(time * 3) * 1.5;
    ctx.fillStyle = "#08211977";
    ctx.beginPath();
    ctx.ellipse(143, heroY, 17, 5, 0, 0, tau);
    ctx.fill();
    if (assets.mage.complete && assets.mage.naturalWidth)
      ctx.drawImage(
        assets.mage,
        frame * 56,
        (casting ? 3 : 0) * 48,
        56,
        48,
        108,
        heroY - 67,
        77,
        66,
      );
    if (p > 0.13)
      painters[spell.preview](ctx, spell, (p - 0.13) / 0.87, stars, time);
    if (p > 0.47 && p < 0.9) {
      ctx.font = "bold 16px system-ui";
      ctx.textAlign = "center";
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#1d2238";
      ctx.fillStyle = "#ffe9ab";
      const amount = Number((spell.value * (1 + stars * 0.2)).toFixed(1));
      const text = spell.support
        ? spell.stat + " " + amount + spell.unit
        : amount + "%";
      const x = spell.support ? 145 : 430,
        y = 88 - (p - 0.47) * 40;
      ctx.strokeText(text, x, y);
      ctx.fillText(text, x, y);
    }
    ctx.restore();
  }
  function frame(now) {
    const time = paused ? 1.5 : (now - start) / 1000;
    for (const canvas of document.querySelectorAll(
      "canvas.spell-preview, #preview",
    ))
      if (canvas.getClientRects().length) paint(canvas, time);
    requestAnimationFrame(frame);
  }
  window.SpellPreview = {
    select(spell, stars) {
      selected = { ...spell, stars };
      start = performance.now();
    },
    toggle() {
      paused = !paused;
      return paused;
    },
    paused() {
      return paused;
    },
    note(type) {
      return notes[type];
    },
  };
  requestAnimationFrame(frame);
})();
