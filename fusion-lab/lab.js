'use strict';

const assets = {};
const art = name => assets[name] || 'img/' + name + '.webp';
const byId = id => document.getElementById(id);
const games = window.FusionScenes;
const order = ['blade', 'maple', 'hero'];
const positions = Object.fromEntries(order.map(id => [id, games[id].start]));
const guides = {
  blade: {inventory:'가방에서 합성할 책을 고르고 합성을 누르세요.', confirm:'제작 수량을 바꾸면 두 등급의 재고가 어떻게 달라지는지 확인할 수 있습니다.'},
  maple: {inventory:'일괄 각성을 눌러 마법별로 오르는 별과 드는 재료를 확인하세요.',confirm:'각성할 마법을 확인한 뒤 확정하거나 취소하세요.',complete:'마법 가방에서 별과 남은 재료를 확인하세요.'},
  hero: {ready:'마력탄 상세에서 중복 수량을 확인하고 승급을 누르세요.', success:'첫 별과 피해 변화를 확인한 뒤 결과를 터치하세요.',upgraded:'다음 승급까지 필요한 수량이 표시됩니다.'},
};
let current = 'blade';
let generation = 0;

window.BookUI = {
  names: {orb:'마력탄', frost:'서리고리', blast:'폭발', shield:'수호막', lightning:'연쇄번개', whirl:'회오리', star:'별빛', fireball:'화염구'},
  grades: ['기본', '중급', '상급'],
  slot(kind, gradeIndex, count = null) {
    return '<span class="rune-slot rank-'+gradeIndex+'" aria-hidden="true"><img src="'+art('spell-'+kind)+'" alt=""><small>'+['기','중','상'][gradeIndex]+'</small>' +
      (count===null ? '' : '<b>×'+count+'</b>')+'</span>';
  },
};
for (const name of ['slot','gold','blue','gray']) {
  document.documentElement.style.setProperty('--ui-'+name,'url("'+art('ui-'+name)+'")');
}
byId('book-icon').src=art('mage-book');

function render(message){
  const game = games[current], stage = positions[current], scene = game.stages[stage];
  const root=byId('operation'), epoch=++generation;
  for(const button of byId('games').children) button.setAttribute('aria-pressed',String(button.dataset.game===current));
  byId('scene-title').textContent = game.title;
  byId('scene-name').textContent = {blade:'개별 합성', maple:'일괄 각성', hero:'개별 승급'}[current];
  const original = byId('original');
  original.src=art(scene.image);
  original.alt=game.title+' / '+scene.label;
  byId('source').href=scene.source;
  byId('source-note').textContent=scene.label;
  byId('message').textContent=message || guides[current][stage];
  const onChange = (next,notice) => {
    if(epoch!==generation || !Object.hasOwn(game.stages,next))return;
    positions[current]=next;
    render(notice);
    if (next==='inventory' && (stage==='confirm' || current==='blade')) {
      const selector = current==='maple' ? '[data-maple-action="open"]:enabled' :
        stage==='confirm' ? '[data-blade="single"]:enabled, .book-cell[aria-pressed="true"]' : '.book-cell[aria-pressed="true"]';
      root.querySelector(selector)?.focus({preventScroll:true});
    }
  };
  root.replaceChildren();
  const surface=document.createElement('div');
  const overlay=stage==='confirm' || stage==='success';
  root.classList.toggle('has-overlay',overlay);
  if(overlay){
    const behind=document.createElement('div');
    behind.inert=true;
    behind.setAttribute('aria-hidden','true');
    game.render(behind,current==='hero'?'upgraded':'inventory',()=>{});
    root.append(behind);
    surface.className='screen-overlay';
    const content=document.createElement('div');
    content.className='popup-sheet';
    content.setAttribute('role','dialog');
    content.setAttribute('aria-label',current==='blade'?'마법서 합성':current==='maple'?'일괄 각성':'승급 결과');
    surface.append(content);
    root.append(surface);
    game.render(content,stage,onChange);
    const returnToList=content.querySelector('[data-blade="cancel"],[data-maple-action="cancel"],[data-hero-action="dismiss"]');
    content.onkeydown=event=>{
      if(event.key==='Escape'){event.stopPropagation();returnToList?.click();}
    };
    content.tabIndex=-1;
    content.focus({preventScroll:true});
  } else {
    root.append(surface);
    game.render(surface,stage,onChange);
  }
}
for(const id of order){
  const b=document.createElement('button');
  b.type='button';b.dataset.game=id;b.textContent=games[id].title;
  b.onclick=()=>{current=id;render();};
  byId('games').append(b);
}
byId('reset').onclick=()=>{
  const game=games[current];
  game.reset();positions[current]=game.start;render();
};
for(const b of document.querySelectorAll('.mobile button')){
  b.onclick=()=>{
    document.querySelector('.columns').dataset.pane=b.dataset.pane;
    for(const sibling of b.parentElement.children)sibling.setAttribute('aria-pressed',String(sibling===b));
  };
}
byId('enlarge').onclick=()=>{
  const original=byId('original');
  byId('light-image').src=original.src;
  byId('light-image').alt=original.alt;
  byId('light-title').textContent=original.alt;
  byId('light').showModal();
};
byId('light-close').onclick=()=>byId('light').close();
render();
