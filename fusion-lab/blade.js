(() => {
  'use strict';

  const source = 'https://jjinbang2.tistory.com/2291';
  const stages = {
    inventory: {
      label: '장비 목록', image: 'blade-inventory', source,
      description: '원본은 장비를 고른 뒤 합성합니다. 오른쪽 가방에서는 합성할 마법서를 고르세요.',
    },
    confirm: {
      label: '합성 확인', image: 'blade-confirm', source,
      description: '원본에서 수량 2는 스틸 소드 10개를 써서 다음 등급 2개를 만드는 예시입니다. 오른쪽에서 수량을 바꿔 보세요.',
    },
  };

  const recipeCost = 5;
  const initial = {orb: [10, 6, 0], frost: [7, 4, 0], blast: [3, 0, 0]};
  let stock, selected, quantity, receipt;

  function reset() {
    stock = Object.fromEntries(Object.entries(initial).map(([kind, counts]) => [kind, [...counts]]));
    selected = {kind: 'orb', grade: 0};
    quantity = 1;
    receipt = '';
  }
  reset();

  function render(root, stage, onChange) {
    const ui = window.BookUI;
    const {kind, grade} = selected;
    const gradeName = ui.grades[grade];
    const name = ui.names[kind];
    const hasNext = grade + 1 < ui.grades.length;
    const max = hasNext ? Math.floor(stock[kind][grade] / recipeCost) : 0;

    // Wire each newly rendered control to its own screen instance.
    const bind = (action, apply) => {
      const control = root.querySelector('[data-blade="' + action + '"]');
      control.addEventListener('click', () => {
        if (control.isConnected && !control.disabled) apply();
      });
    };
    const button = (action, text, style, disabled = false) =>
      '<button type="button" class="book-btn ' + style + '" data-blade="' + action + '"' +
      (disabled ? ' disabled' : '') + '>' + text + '</button>';

    if (stage === 'confirm' && max > 0) {
      const next = ui.grades[grade + 1];
      const cost = quantity * recipeCost;
      function balance(index, change) {
        const count = stock[kind][index];
        const delta = change > 0 ? '+' + change : String(change).replace('-', '−');
        return '<div class="book-row">' + ui.slot(kind, index) +
          '<div><strong>' + ui.grades[index] + ' ' + name + '</strong><div class="book-sub">' +
          count + '권 → ' + (count + change) + '권 (' + delta + ')</div></div></div>';
      }
      root.innerHTML = '<div class="book-title"><h3>마법서 합성</h3></div>' +
        '<section class="book-dialog" aria-label="단일 합성 미리보기">' +
        '<p class="book-sub">' + gradeName + ' ' + name + ' 5권으로 ' + next + ' ' + name + ' 1권을 만듭니다.</p>' +
        '<div class="book-balance">' + balance(grade, -cost) + '<span class="between" aria-hidden="true">→</span>' + balance(grade + 1, quantity) + '</div>' +
        '<div class="book-stepper" aria-label="제작 수량">' +
        '<button type="button" class="book-btn muted" data-blade="minus" aria-label="제작 수량 줄이기"' +
        (quantity <= 1 ? ' disabled' : '') + '>−</button><strong>' + quantity + '권 제작</strong>' +
        '<button type="button" class="book-btn muted" data-blade="plus" aria-label="제작 수량 늘리기"' +
        (quantity >= max ? ' disabled' : '') + '>+</button></div>' +
        '<div class="book-actions">' + button('cancel', '취소', 'muted') +
        button('apply', next + ' ' + name + ' ' + quantity + '권 합성', 'gold') + '</div></section>';
      function step(value, key) {
        quantity = Math.min(max, Math.max(1, quantity + value));
        onChange('confirm', next + ' ' + name + ' ' + quantity + '권 제작');
        root.querySelector('[data-blade="' + key + '"]:enabled')?.focus({preventScroll:true});
      }
      bind('minus', () => step(-1, 'minus'));
      bind('plus', () => step(1, 'plus'));
      bind('cancel', () => onChange('inventory', '합성을 취소했습니다.'));
      bind('apply', () => {
        if (quantity < 1 || quantity > Math.floor(stock[kind][grade] / recipeCost)) return;
        stock[kind][grade] -= cost;
        stock[kind][grade + 1] += quantity;
        receipt = gradeName + ' ' + name + ' ' + cost + '권 소모 / ' + next + ' ' + name + ' ' + quantity + '권 획득';
        onChange('inventory', receipt);
      });
      return;
    }

    const cells = [];
    const batches = [];
    for (const [spell, counts] of Object.entries(stock)) {
      counts.forEach((count, rank) => {
        const active = kind === spell && grade === rank;
        if (count <= 0 && !active) return;
        const label = ui.grades[rank] + ' ' + ui.names[spell];
        cells.push('<button type="button" class="book-cell" aria-pressed="' + active +
          '" data-kind="' + spell + '" data-grade="' + rank + '" aria-label="' + label + ' ' + count + '권 선택">' +
          ui.slot(spell, rank, count) + '<span>' + ui.names[spell] + '</span><small>' + ui.grades[rank] + '</small></button>');
        if (rank + 1 < counts.length && count >= recipeCost) {
          batches.push({spell, rank, amount: Math.floor(count / recipeCost)});
        }
      });
    }
    const nextLabel = hasNext ? ui.grades[grade + 1] + ' ' + name : '';
    const detail = hasNext ? gradeName + ' ' + name + ' 5권 → ' + nextLabel + ' 1권' : '이 시안의 최고 등급입니다.';
    const availability = hasNext ? (max ? '최대 ' + max + '권 제작 가능' : '합성까지 ' + (recipeCost - stock[kind][grade]) + '권 더 필요') : '';
    root.innerHTML = '<div class="book-title"><h3>마법서 가방</h3></div>' +
      '<div class="book-grid" aria-label="보유 마법서">' + cells.join('') + '</div>' +
      '<section class="book-detail" aria-label="선택한 마법서"><strong>' + gradeName + ' ' + name + '</strong> ' +
      '<span class="book-sub">보유 ' + stock[kind][grade] + '권</span><p>' + detail + '</p>' +
      (availability ? '<div class="book-sub">' + availability + '</div>' : '') + '</section>' +
      '<div class="book-actions">' + button('single', '합성', 'gold', !max) +
      button('batch', '일괄 합성', 'blue', !batches.length) + '</div>' +
      '<p class="book-sub">일괄 합성은 지금 가방에 5권 이상 모인 묶음을 한 번씩 합칩니다.</p>' +
      (receipt ? '<div class="book-detail" role="status"><strong>합성 결과</strong><p>' + receipt + '</p></div>' : '');

    for (const cell of root.querySelectorAll('button[data-kind]')) {
      cell.addEventListener('click', () => {
        if (!cell.isConnected) return;
        selected = {kind: cell.dataset.kind, grade: Number(cell.dataset.grade)};
        onChange('inventory');
      });
    }
    bind('single', () => {
      quantity = max;
      onChange('confirm');
    });
    bind('batch', () => {
      const made = [];
      for (const {spell, rank, amount} of batches) {
        stock[spell][rank] -= amount * recipeCost;
        stock[spell][rank + 1] += amount;
        made.push(ui.grades[rank + 1] + ' ' + ui.names[spell] + ' ' + amount + '권');
      }
      receipt = made.join(', ') + ' 제작';
      onChange('inventory', receipt);
    });
  }

  window.FusionScenes ??= {};
  window.FusionScenes.blade = {title: '블레이드 키우기', stages, start: 'inventory', reset, render};
})();
