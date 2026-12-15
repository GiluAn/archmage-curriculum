(() => {
  'use strict';

  const video = 'https://www.youtube.com/watch?v=7RV1iV45xRU';
  const stages = {
    ready: {
      label: '카론 승급 전',
      image: 'hero-karon-ready',
      source: video + '&t=441s',
      description: '에픽 카론의 영웅 상세입니다. 하단의 노란 승급 버튼에 필요한 영웅 카드가 3/3으로 표시됩니다.',
    },
    success: {
      label: '승급 성공',
      image: 'hero-karon-success',
      source: video + '&t=443s',
      description: '카론이 첫 별을 얻습니다. 생명력이 310에서 341로, 공격력이 82에서 90으로 오릅니다. 결과를 터치하면 닫힙니다.',
    },
    upgraded: {
      label: '승급 후 카론',
      image: 'hero-karon-upgraded',
      source: video + '&t=444s',
      description: '영웅 상세로 돌아오면 카론에게 별 하나가 생깁니다. 카드 수는 0/5이고 다음 승급 버튼은 비활성입니다.',
    },
  };


  const spell = 'orb';
  const copiesNeeded = [3, 5];
  let grade;
  let copies;

  function reset() {
    grade = 0;
    copies = 3;
    return 'ready';
  }

  function power(rank) {
    return Math.round(150 * (1 + 0.3 * rank)) + '%';
  }

  function starLine(rank) {
    return '<span class="stars" aria-label="별 ' + rank + '개">' +
      '★'.repeat(rank) + '☆'.repeat(5 - rank) + '</span>';
  }

  function render(root, stage, onChange) {
    const {slot, names, grades} = window.BookUI;
    const name = names[spell];
    const needed = copiesNeeded[grade];
    const result = stage === 'success';
    const panel = document.createElement('section');
    panel.className = 'book-detail hero-book-detail';
    panel.setAttribute('aria-label', name + (result ? ' 승급 결과' : ' 상세'));
    const header = '<div class="book-title"><h3>' + (result ? '승급 성공' : '마법 상세') + '</h3></div>';
    const portrait = '<div class="book-cell hero-book-card">' + slot(spell, grade) +
      '<strong>' + grades[grade] + ' ' + name + '</strong>' + starLine(grade) + '</div>';
    if (result) {
      panel.innerHTML = header + '<div class="book-dialog">' + portrait +
        '<div class="book-metric"><span>등급</span><strong>' + grades[grade-1] + ' → ' + grades[grade] + '</strong></div>' +
        '<div class="book-metric"><span>1회 타격 피해</span><strong>' + power(grade-1) + ' → ' + power(grade) + '</strong></div>' +
        '<p class="book-sub">마력 대비 피해량</p>' +
        '<div class="book-actions"><button type="button" class="book-btn blue" data-hero-action="dismiss">터치하여 닫기</button></div></div>';
      panel.querySelector('[data-hero-action="dismiss"]').onclick = () =>
        onChange('upgraded', '마력탄은 별 1개입니다. 다음 승급에 필요한 마력탄 카드가 0/5장으로 표시됩니다.');
      // The reference closes its result on a tap anywhere on the result view.
      panel.onclick = event => {
        if (!event.target.closest('button')) panel.querySelector('[data-hero-action="dismiss"]').click();
      };
    } else {
      const ready = copies >= needed;
      panel.innerHTML = header + portrait +
        '<div class="book-list"><div class="book-metric"><span>1회 타격 피해</span><strong>마력의 ' + power(grade) + '</strong></div>' +
        '<div class="book-metric"><span>재사용 시간</span><strong>2초</strong></div>' +
        '<div class="book-metric"><span>공격 대상</span><strong>적 1마리</strong></div></div>' +
        '<div class="book-actions"><button type="button" class="book-btn ' + (ready ? 'gold' : 'muted') +
        '" data-hero-action="promote"' + (ready ? '' : ' disabled') +
        ' aria-label="' + name + ' 승급, 마력탄 카드 ' + copies + '/' + needed + '장">승급 <span>마력탄 카드 ' +
        copies + '/' + needed + '</span></button></div>';
      panel.querySelector('[data-hero-action="promote"]').onclick = () => {
        if (grade !== 0 || copies < needed) return;
        copies -= needed;
        grade++;
        onChange('success', '마력탄 카드 3장을 사용해 첫 별을 얻었습니다.');
      };
    }
    root.replaceChildren(panel);
  }

  reset();
  window.FusionScenes = window.FusionScenes || {};
  window.FusionScenes.hero = {
    title: '세븐나이츠 키우기',
    stages, start: 'ready', reset, render,
  };
})();
