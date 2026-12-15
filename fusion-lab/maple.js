(() => {
  'use strict';

  // All three stills come from the same playthrough, with the same five eligible weapons.
  const video = 'https://www.youtube.com/watch?v=J1tfhuOEJF0&t=';
  const stages = {
    inventory: {
      label: '각성 전',
      image: 'maple-before',
      source: video + '485s',
      description: '무기 다섯 개에 빨간 점이 켜져 있습니다. 무기 목록 오른쪽 아래의 일괄 각성을 눌러 보세요.',
    },
    confirm: {
      label: '일괄 각성 확인',
      image: 'maple-bulk',
      source: video + '487s',
      description: '가운데 확인창에 다섯 무기의 각성 전후 단계가 표시됩니다. 일괄 각성으로 적용하거나 취소로 목록에 돌아갈 수 있습니다.',
    },
    complete: {
      label: '각성 완료',
      image: 'maple-after',
      source: video + '489s',
      description: '각성한 무기에 별이 붙었습니다. 첫 줄 재료는 왼쪽부터 2/3, 0/5, 0/4, 0/3이며 일괄 각성 버튼은 비활성입니다.',
    },
  };
  // The five stacks follow the positions in the source inventory. Spell names and art are ours.
  const inventoryOrder = ['orb', 'frost', 'blast', 'shield', 'lightning'];
  const previewOrder = ['blast', 'orb', 'frost', 'lightning', 'shield'];
  const gradeIndex = kind => kind === 'lightning' ? 1 : 0;
  let books;
  let selected;
  let completed;

  function reset() {
    const initialCopies = [5, 10, 6, 3, 1];
    books = Object.fromEntries(inventoryOrder.map((kind, index) =>
      [kind, {copies: initialCopies[index], stars: 0}]));
    selected = 'orb';
    completed = false;
  }

  function preview(book) {
    let {copies, stars} = book;
    while (stars < 5 && copies >= stars + 1) {
      copies -= stars + 1;
      stars += 1;
    }
    return {copies, stars, cost: book.copies - copies};
  }

  function starsLabel(stars) {
    return '<span class="stars" aria-label="' + stars + '성">' +
      '★'.repeat(stars) + '☆'.repeat(5 - stars) + '</span>';
  }

  function bookCard(kind) {
    const {slot, names} = window.BookUI;
    const {copies, stars} = books[kind];
    const progress = copies + '/' + (stars + 1);
    return '<button type="button" class="book-cell" data-maple-book="' + kind +
      '" data-copies="' + copies + '" data-stars="' + stars + '" aria-pressed="' + (selected === kind) +
      '" aria-label="' + names[kind] + ', ' + stars + '성, 중복 ' + copies + '권">' +
      slot(kind, gradeIndex(kind)) + '<b>' + names[kind] + '</b>' + starsLabel(stars) +
      '<small>재료 ' + progress + '</small></button>';
  }

  function renderInventory(root, onChange) {
    const {names, grades} = window.BookUI;
    const book = books[selected];
    const result = preview(book);
    const totalReady = inventoryOrder.filter(kind => preview(books[kind]).cost > 0).length;
    root.innerHTML = '<div class="book-title"><h3>마법 가방</h3></div>' +
      '<p class="book-sub">' + (completed ? '각성한 마법' : '같은 마법의 중복을 모아 각성하세요.') + '</p>' +
      '<div class="book-grid" role="group" aria-label="마법 선택">' + inventoryOrder.map(bookCard).join('') + '</div>' +
      '<div class="book-detail" aria-live="polite" data-maple-detail="' + selected + '"><strong>' + grades[gradeIndex(selected)] + ' ' + names[selected] + '</strong>' +
      '<span class="book-metric"> 현재 ' + book.stars + '성 / 중복 ' + book.copies + '권</span>' +
      '<div class="book-sub">' + (result.cost
        ? '일괄 각성 시 ' + result.stars + '성 / ' + result.cost + '권 소모 / ' + result.copies + '권 남음'
        : '다음 각성까지 중복 ' + (book.stars + 1 - book.copies) + '권 필요') + '</div></div>' +
      '<div class="book-actions"><button type="button" data-maple-action="open" class="book-btn ' +
      (totalReady ? 'gold' : 'muted') + '"' + (totalReady ? '' : ' disabled') + '>일괄 각성' +
      (totalReady ? ' (' + totalReady + '종)' : '') + '</button></div>';

    for (const button of root.querySelectorAll('[data-maple-book]')) {
      button.onclick = () => {
        selected = button.dataset.mapleBook;
        renderInventory(root, onChange);
        root.querySelector('[data-maple-book="' + selected + '"]').focus({preventScroll: true});
      };
    }
    root.querySelector('[data-maple-action="open"]').onclick = () => {
      if (totalReady) onChange('confirm');
    };
  }

  function renderConfirm(root, onChange) {
    const {slot, names} = window.BookUI;
    const changes = previewOrder.map(kind => ({kind, ...preview(books[kind])})).filter(item => item.cost);
    const totalCost = changes.reduce((sum, item) => sum + item.cost, 0);
    const rows = changes.map(({kind, stars, cost, copies}) => {
      return '<div class="book-row" data-maple-preview="' + kind + '">' + slot(kind, gradeIndex(kind)) +
        '<div><b>' + names[kind] + '</b><div class="book-sub">' + cost + '권 소모 / ' + copies +
        '권 남음</div></div><strong class="book-metric">' + books[kind].stars + ' → ' + stars + '성</strong></div>';
    }).join('');
    root.innerHTML = '<div class="book-dialog" role="group" aria-label="일괄 각성 확인">' +
      '<div class="book-title"><h3>일괄 각성</h3></div><p class="book-sub">마법 ' + changes.length +
      '종에 중복 ' + totalCost + '권을 사용합니다.</p><div class="book-list">' + rows + '</div>' +
      '<div class="book-actions"><button class="book-btn muted" type="button" data-maple-action="cancel">취소</button>' +
      '<button class="book-btn gold" type="button" data-maple-action="commit">각성 확정</button></div></div>';
    root.querySelector('[data-maple-action="cancel"]').onclick = () => {
      const retained = inventoryOrder.reduce((sum, kind) => sum + books[kind].copies, 0);
      onChange('inventory', '각성을 취소했습니다. 가방에 중복 ' + retained + '권이 있습니다.');
    };
    root.querySelector('[data-maple-action="commit"]').onclick = () => {
      if (completed || !changes.length) return;
      for (const {kind, stars, copies} of changes) books[kind] = {stars, copies};
      completed = true;
      onChange('complete', '마법 ' + changes.length + '종을 각성했습니다. 중복 ' + totalCost +
        '권을 사용하고 ' + inventoryOrder.reduce((sum, kind) => sum + books[kind].copies, 0) + '권이 남았습니다.');
    };
  }

  function render(root, stage, onChange) {
    if (stage === 'confirm' && !completed) renderConfirm(root, onChange);
    else renderInventory(root, onChange);
  }

  reset();
  window.FusionScenes ??= {};
  window.FusionScenes.maple = {title: '메이플 키우기', stages, start: 'inventory', reset, render};
})();
