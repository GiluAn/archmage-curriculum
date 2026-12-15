(() => {
  'use strict';
  const C=globalThis.FiveCore,B=globalThis.FiveBattle;
  const $=s=>document.querySelector(s),fmt=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:1}),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const roles={single:'단일 집중',area:'광역 공격',control:'제어',sustain:'생존',support:'지원',mobility:'이동 공격'};
  const variants=[
    {id:1,name:'전체 목록',sub:'탐색하고 바로 성장',intro:'보유와 미획득을 한눈에 보고 선택한 마법을 키웁니다.',question:'원하는 마법을 쉽게 찾는가',tab:'library'},
    {id:2,name:'간편 강화',sub:'가능한 성장부터',intro:'지금 강화할 수 있는 마법을 모아 반복 동작을 줄입니다.',question:'다시 접속했을 때 빠르게 성장하는가',tab:'grow'},
    {id:3,name:'소환 연결',sub:'얻은 자리에서 성장',intro:'새 마법과 중복을 확인한 자리에서 장착과 성장으로 이어갑니다.',question:'소환 후 다음 행동이 자연스러운가',tab:'summon'},
    {id:4,name:'전투 조합',sub:'바꿔 쓰는 재미',intro:'장착한 세 마법의 역할을 보고 자동사냥 조합을 바꿉니다.',question:'마법을 교체한 차이가 보이는가',tab:'library'},
    {id:5,name:'성장 단계',sub:'다음 변화 미리 보기',intro:'현재와 다음 각성의 공격과 기능을 나란히 확인합니다.',question:'중복을 더 모을 이유가 보이는가',tab:'grow'},
  ];
  const storage=id=>'daemaebeopsa-five-v1-'+id;
  let variant=1,S,U,frames=[],opener=null,openerSelector='',toastTimer,filterNotice='';
  const defaultUI=v=>({tab:variants[v-1].tab,selected:'orb',filter:'all',rarity:'all',role:'all',mode:'field',preview:1,recent:null});
  function validModel(s){
    return s&&s.version===1&&['gold','essence','gems','tickets','revision','draws'].every(k=>Number.isFinite(s[k])&&s[k]>=0)&&s.inventory&&C.spells.every(d=>{const e=s.inventory[d.id];return e&&typeof e.owned==='boolean'&&Number.isInteger(e.level)&&e.level>=0&&e.level<=45&&Number.isInteger(e.awaken)&&e.awaken>=0&&e.awaken<=5&&Number.isInteger(e.copies)&&e.copies>=0;})&&Array.isArray(s.equipped)&&s.equipped.length===3&&new Set(s.equipped).size===3&&s.equipped.every(id=>C.byId[id]&&s.inventory[id].owned);
  }
  function save(){try{localStorage.setItem(storage(variant),JSON.stringify({model:S,ui:U}));}catch{}}
  function load(v){
    clearTimeout(toastTimer);$('#toast').classList.remove('show');$('#toast').textContent='';variant=v;let stored;
    try{stored=JSON.parse(localStorage.getItem(storage(v)));}catch{}
    S=validModel(stored?.model)?stored.model:C.createState();
    U={...defaultUI(v),...(stored?.ui||{})};if(!C.byId[U.selected])U.selected='orb';
    if(!['library','summon','grow'].includes(U.tab))U.tab=variants[v-1].tab;
    if(!['field','boss'].includes(U.mode))U.mode='field';
    filterNotice='';B.reset();B.setContext({state:S,mode:U.mode});save();render();
    try{history.replaceState(null,'','#v='+v);}catch{}
  }
  function toast(text){clearTimeout(toastTimer);$('#toast').textContent=text;$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3200);}
  function rarityStyle(d){const r=C.rarities[d.rarity];return `--rarity:${r.color};--shade:${r.shade}77`;}
  function art(d,extra=''){return `<span class="spell-art" style="${rarityStyle(d)}"><img src="${esc(d.art)}" alt=""><span class="corner">${esc(C.rarities[d.rarity].name)}</span>${extra}</span>`;}
  function cap(e){return 20+e.awaken*5;}
  function owned(){return C.spells.filter(d=>S.inventory[d.id].owned);}
  function ready(){return C.spells.filter(d=>C.canAwaken(S,d.id));}
  function canDraw(){return S.tickets>=10||S.gems>=1000;}
  function copyText(id){const e=S.inventory[id],cost=C.awakeningCost(S,id);return !e.owned?'미획득':cost===null?`최대 각성 / 중복 ${e.copies}권 보관`:`중복 재료 ${e.copies}/${cost}권`;}
  function nextText(id){const e=S.inventory[id],st=C.stats(S,id),next=C.stats(S,id,Math.min(5,e.awaken+1));if(e.awaken===5)return '모든 각성 효과를 해금했습니다.';const changes=[];if(next.damage!==st.damage)changes.push(`1타 피해 ${fmt(st.damage)}→${fmt(next.damage)}%`);if(next.hits!==st.hits)changes.push(`타격 ${st.hits}→${next.hits}회`);if(next.targets!==st.targets)changes.push(`대상 ${st.targets}→${next.targets}마리`);if(next.duration!==st.duration)changes.push(`지속 ${st.duration}→${next.duration}초`);if(next.cooldown!==st.cooldown)changes.push(`주기 ${st.cooldown}→${next.cooldown}초`);if(next.shield!==st.shield)changes.push(`보호막 ${fmt(st.shield)}→${fmt(next.shield)}%`);if(next.heal!==st.heal)changes.push(`회복 ${fmt(st.heal)}→${fmt(next.heal)}%`);if(next.buff!==st.buff)changes.push(`지원 ${fmt(st.buff)}→${fmt(next.buff)}%`);return changes.join(' / ');}
  function card(d){const e=S.inventory[d.id],cost=C.awakeningCost(S,d.id),isReady=C.canAwaken(S,d.id),equipped=S.equipped.indexOf(d.id);return `<button class="spell-card ${e.owned?'':'unowned'} ${isReady?'ready':''}" data-spell="${d.id}" aria-pressed="${U.selected===d.id}" aria-label="${esc(d.name)}, ${C.rarities[d.rarity].name}, ${e.owned?'레벨'+e.level+', 각성'+e.awaken+'회, '+copyText(d.id):'미획득'}" style="${rarityStyle(d)}">${art(d,equipped>=0?`<span class="equipped-mark">${equipped+1}</span>`:'')}${isReady?'<span class="ready-badge">각성 가능</span>':''}<b class="spell-name">${esc(d.name)}</b><small>${e.owned?`Lv.${e.level} / 각성 ${e.awaken}회`:'미획득'}</small><small>${e.owned?(cost===null?'최대 각성':`${e.copies}/${cost}권`):roles[d.role]}</small><span class="copy-meter" style="--progress:${e.owned&&cost?Math.min(100,e.copies/cost*100):0}%"><i></i></span></button>`;}
  function preview(id,a,cls='mini-canvas'){return `<canvas class="${cls}" width="800" height="240" data-preview="${id}"${a===undefined?'':` data-awaken="${a}"`} aria-label="${esc(C.byId[id].name)} 각성${a??S.inventory[id].awaken}회 자동시전"></canvas>`;}
  function detail(id,{inModal=false}={}){
    const d=C.byId[id],e=S.inventory[id],st=C.stats(S,id),cost=C.awakeningCost(S,id),lc=C.levelCost(S,id),equipped=S.equipped.indexOf(id);
    const statItems=[];
    if(st.damage)statItems.push(['1타 피해',`${fmt(st.damage)}%`],['대상과 타격',`${st.targets}마리 × ${st.hits}타`]);
    if(st.shield)statItems.push(['최대 체력 대비 보호막',`${fmt(st.shield)}%`]);
    if(st.heal)statItems.push(['최대 체력 대비 회복',`${fmt(st.heal)}%`]);
    if(st.buff)statItems.push([id==='curse'?'받는 피해 증가':'시전 가속',`${fmt(st.buff)}%`]);
    statItems.push(['시전 주기',`${st.cooldown}초`]);if(st.duration)statItems.push(['지속시간',`${st.duration}초`]);
    return `<section class="detail-card" data-detail="${id}"><div class="detail-head" style="${rarityStyle(d)}">${art(d)}<div><span class="rarity-label">${C.rarities[d.rarity].name}</span><span class="role-label">${roles[d.role]}</span><h4>${esc(d.name)}</h4><p class="level-label">${e.owned?`Lv.${e.level}/${cap(e)} / 각성 ${e.awaken}회`:'아직 획득하지 않은 마법'}</p></div></div><p class="description">${esc(d.description)}</p>${inModal?preview(id):''}<div class="stats">${statItems.map(([l,v])=>`<div class="stat-box"><small>${l}</small><b>${v}</b></div>`).join('')}</div><p class="milestone-note">${esc(st.nextMilestone)}</p>${e.owned?`<div class="cost-info"><strong>${copyText(id)}</strong><p class="hint">첫1권으로 해금한 마법은 남고 중복 재료만 사용합니다.</p></div><div class="detail-actions"><button class="secondary" data-action="level" data-id="${id}" ${C.canLevel(S,id)?'':'disabled'}>${e.level>=cap(e)?e.awaken===5?'최대 레벨':'각성 후 레벨 상한 확대':`레벨 강화 Lv.${e.level}→${e.level+1}`}<span class="resource-line">${e.level>=cap(e)?'':`골드 ${fmt(lc.gold)} / 마력 정수 ${fmt(lc.essence)}`}</span></button><button class="primary" data-action="awaken" data-id="${id}" ${C.canAwaken(S,id)?'':'disabled'}>${cost===null?'최대 각성':`각성 ${e.awaken}→${e.awaken+1}회`}<span class="resource-line">${cost===null?`초과 중복 ${e.copies}권 보관`:`같은 마법 ${cost}권 / 보유 ${e.copies}권`}</span></button><div class="upgrade-pair"><button class="quiet" data-action="equip" data-id="${id}" ${equipped>=0?'disabled':''}>${equipped>=0?`${equipped+1}번 칸 장착 중`:'장착하기'}</button><button class="quiet" data-action="compare" data-id="${id}">각성 전후</button></div></div>${!C.canAwaken(S,id)&&cost!==null?`<p class="hint">다음 각성까지 중복 ${Math.max(0,cost-e.copies)}권 더 필요합니다. <button class="text-button" data-action="go-summon">소환으로 모으기</button></p>`:''}`:`<div class="locked-note">소환에서 첫1권을 얻으면 해금됩니다. 같은 마법을 추가로 얻으면 각성 재료가 됩니다.</div><div class="detail-actions"><button class="primary" data-action="go-summon">소환하러 가기</button><button class="quiet" data-action="compare" data-id="${id}">성장 후 모습 보기</button></div>`}</section>`;
  }
  function filters(){return `<div class="toolbar"><div class="filter-group" aria-label="마법 보기">${[['all','전체'],['owned','보유'],['ready','각성 가능']].map(([v,l])=>`<button class="chip" data-filter="${v}" aria-pressed="${U.filter===v}">${l}</button>`).join('')}</div><select class="mini-select" id="rarity-filter" aria-label="태생 등급 필터"><option value="all">전체 등급</option>${C.rarities.map((r,i)=>`<option value="${i}" ${U.rarity===String(i)?'selected':''}>${r.name}</option>`).join('')}</select></div>`;}
  function filtered(){return C.spells.filter(d=>(U.filter==='all'||U.filter==='owned'&&S.inventory[d.id].owned||U.filter==='ready'&&C.canAwaken(S,d.id))&&(U.rarity==='all'||d.rarity===Number(U.rarity))&&(U.role==='all'||d.role===U.role));}
  function catalog({deck=false}={}){
    const list=filtered();
    const deckIntro=deck?`<div class="deck-intro"><h4>${U.mode==='boss'?'보스 한 명에게 집중할 조합':'밀려오는 적을 정리할 조합'}</h4><p>${U.mode==='boss'?'단일 타격과 약화, 생존 마법을 비교해 보세요.':'광역 공격과 제어를 함께 쓰면 몬스터 누적을 줄일 수 있습니다.'} 마법을 골라 교체하면 위 자동사냥에 바로 반영됩니다.</p><div class="deck-tags">${S.equipped.map(id=>`<span>${esc(C.byId[id].name)} / ${roles[C.byId[id].role]}</span>`).join('')}</div></div><div class="toolbar"><select class="mini-select" id="role-filter" aria-label="전투 역할 필터"><option value="all">모든 역할</option>${Object.entries(roles).map(([v,l])=>`<option value="${v}" ${U.role===v?'selected':''}>${l}</option>`).join('')}</select><span class="hint">장착 칸을 누르면 바로 교체</span></div>`:'';
    return `${deckIntro}${filters()}${filterNotice?`<p class="inline-note">${esc(filterNotice)}</p>`:''}<div class="game-summary"><span>보유 ${owned().length}/36종</span><span>각성 가능 ${ready().length}종 / 표시 ${list.length}종</span></div><div class="${variant===1?'catalog-layout':''}"><div class="catalog-main">${list.length?`<div class="spell-grid">${list.map(card).join('')}</div>`:`<div class="empty"><h4>조건에 맞는 마법이 없습니다</h4><p>필터를 바꾸거나 소환으로 새로운 마법을 모아보세요.</p><button class="secondary" data-action="clear-filters">전체 마법 보기</button><button class="text-button" data-action="go-summon">소환하러 가기</button></div>`}<div class="catalog-footer"><p>각성 가능한 전체 ${ready().length}종<br>필터와 관계없이 각1회 진행</p><button class="primary" data-action="batch" ${ready().length?'':'disabled'}>전체 일괄 각성</button></div></div>${variant===1?detail(U.selected):''}</div>`;
  }
  function growList(){
    const aw=ready(),lv=owned().filter(d=>C.canLevel(S,d.id));
    const row=(d,type)=>{const e=S.inventory[d.id],lc=C.levelCost(S,d.id);return `<div class="growth-row"><button class="growth-identity" data-open-detail="${d.id}">${art(d)}<div><b>${esc(d.name)} <span class="rarity-label" style="${rarityStyle(d)}">${C.rarities[d.rarity].name}</span></b><small>${type==='awaken'?copyText(d.id):`Lv.${e.level}→${e.level+1} / 골드 ${fmt(lc.gold)} / 정수 ${lc.essence}`}</small></div></button><button class="${type==='awaken'?'primary':'secondary'}" data-action="${type}" data-id="${d.id}">${type==='awaken'?`각성 ${e.awaken+1}회`:'레벨 강화'}</button></div>`;};
    return `<div class="ready-overview"><div class="overview-box"><b>${aw.length}</b><span>각성 가능한 마법</span></div><div class="overview-box"><b>${lv.length}</b><span>레벨 강화 가능한 마법</span></div><div class="overview-box"><b>${owned().length}/36</b><span>획득한 마법</span></div></div>${filterNotice?`<p class="inline-note">${esc(filterNotice)}</p>`:''}<div class="section-line"><h4>중복을 모은 마법</h4><button class="text-button" data-action="batch" ${aw.length?'':'disabled'}>전체 각1회 각성</button></div>${aw.length?`<div class="growth-list">${aw.map(d=>row(d,'awaken')).join('')}</div>`:'<div class="empty"><h4>준비된 각성을 모두 마쳤습니다</h4><p>소환으로 중복을 모으는 동안 레벨을 강화할 수 있습니다.</p><button class="secondary" data-action="go-summon">소환하러 가기</button></div>'}<h4 class="growth-section">사냥 재화로 레벨 강화</h4><div class="growth-list">${lv.map(d=>row(d,'level')).join('')}</div>${lv.length?'':'<p class="hint">골드와 마력 정수가 필요합니다. 방치 보상에서 준비된 재화를 받아보세요.</p>'}`;
  }
  function summonBottom(){return `<div class="summon-bottom"><div class="summon-wallet"><span>소환권 <b>${fmt(S.tickets)}장</b></span><span>보석 <b>${fmt(S.gems)}</b></span></div><button class="primary summon-button" data-action="draw" ${canDraw()?'':'disabled'}>마법서 10회 소환<span class="resource-line">${S.tickets>=10?'소환권 10장 사용':'보석 1,000개 사용'}</span></button><p class="summon-foot">소환권이10장 이상이면 먼저 사용합니다.</p>${canDraw()?'':`<p class="hint warning">소환권10장 또는 보석1,000개가 필요합니다.</p>${!S.idleClaimed?'<button class="text-button" data-action="idle">방치 보상 받기</button>':''}`}<button class="text-button" data-action="pool">마법36종 살펴보기</button></div>`;}
  function summon(){
    if(variant===3&&U.recent){
      const result=U.recent,ids=[...new Set(result.cards.map(r=>r.id))].filter(id=>C.canAwaken(S,id));
      return `<section class="draw-session"><div class="section-line"><h4>방금 얻은 마법에서 이어가기</h4><button class="text-button" data-action="recent">결과 크게 보기</button></div><p>새 마법은 장착하고, 모인 중복은 이 자리에서 각성할 수 있습니다.</p>${resultCards(result)}<h4 class="growth-section">이번 소환으로 각성 가능한 ${ids.length}종</h4>${ids.length?`<div class="growth-list">${ids.map(id=>{const d=C.byId[id],e=S.inventory[id];return `<div class="growth-row"><button class="growth-identity" data-open-detail="${id}">${art(d)}<div><b>${esc(d.name)}</b><small>${copyText(id)}</small></div></button><button class="primary" data-action="awaken" data-id="${id}">각성 ${e.awaken+1}회</button></div>`;}).join('')}</div>`:'<p class="hint">이번에 모은 중복은 다음 소환과 함께 누적됩니다.</p>'}</section>${summonBottom()}`;
    }
    return `<div class="summon-banner"><img src="../compare/draw.webp" alt="빛나는 마법서"><h4>새로운 마법과 다시 만나는 성장</h4><p>첫1권은 해금, 같은 마법의 중복은 각성 재료</p></div>${summonBottom()}${U.recent?`<div class="recent-result"><h4>최근 소환 결과 <button class="text-button" data-action="recent">다시 보기</button></h4><div class="result-mini">${U.recent.cards.map(r=>{const d=C.byId[r.id];return `<button style="${rarityStyle(d)}" data-open-detail="${r.id}" aria-label="${esc(d.name)} 상세"><img src="${d.art}" alt=""></button>`;}).join('')}</div></div>`:''}`;
  }

  function progress(){
    const id=U.selected,d=C.byId[id],e=S.inventory[id],a=Math.max(0,Math.min(5,U.preview??Math.min(5,e.awaken+1))),after=C.stats(S,id,a);
    return `<div class="progress-select"><label for="progress-spell">마법 선택</label><select id="progress-spell" class="mini-select">${C.spells.map(d=>`<option value="${d.id}" ${d.id===id?'selected':''}>${d.name}${S.inventory[d.id].owned?'':' (미획득)'}</option>`).join('')}</select></div><div class="progress-layout"><div><div class="detail-head" style="${rarityStyle(d)}">${art(d)}<div><span class="rarity-label">${C.rarities[d.rarity].name}</span><span class="role-label">${roles[d.role]}</span><h4>${esc(d.name)}</h4><p class="level-label">${e.owned?`현재 Lv.${e.level} / 각성 ${e.awaken}회`:'미획득, 성장 모습 미리 보기'}</p></div></div><div class="timeline" aria-label="각성 단계 미리보기">${[0,1,2,3,4,5].map(n=>`<button data-stage="${n}" class="${n===e.awaken?'current':n<e.awaken?'reached':''} ${n===a?'previewing':''}" aria-pressed="${n===a}"><b>${n}회</b>${n===e.awaken?'현재':n===3||n===5?'기능 변화':'효과 강화'}</button>`).join('')}</div><div class="compare-pair"><figure><figcaption>현재 각성 ${e.awaken}회</figcaption>${preview(id,e.awaken)}</figure><figure><figcaption>미리보기 각성 ${a}회</figcaption>${preview(id,a)}</figure></div><div class="effect-result"><b>각성 ${a}회 효과</b><p>${esc(after.summary)}</p></div><p class="milestone-note">${esc(d.milestone3)}<br>${esc(d.milestone5)}</p><p class="hint">미리보기는 실제 성장과 재료를 바꾸지 않습니다.</p>${e.owned?`<div class="catalog-footer"><p>${copyText(id)}<br>실제 다음 각성은 ${Math.min(5,e.awaken+1)}회</p><button class="primary" data-action="awaken" data-id="${id}" ${C.canAwaken(S,id)?'':'disabled'}>${e.awaken===5?'최대 각성':'실제 다음 각성'}</button></div><button class="text-button" data-open-detail="${id}">레벨 강화와 장착 보기</button>`:'<button class="primary" data-action="go-summon">소환으로 획득하기</button>'}</div>${detail(id)}</div>`;
  }
  function render(){
    $('#variants').innerHTML=variants.map(v=>`<button class="variant-button" data-variant="${v.id}" aria-pressed="${variant===v.id}"><span class="variant-number">0${v.id}</span><span><b>${v.name}</b><small>${v.sub}</small></span></button>`).join('');
    const v=variants[variant-1];$('#variant-note').innerHTML=`<b>${esc(v.question)}</b><p>${esc(v.intro)}</p>`;$('#variant-caption').textContent=`${variant}안 / ${v.name}`;
    $('#gold').textContent=fmt(S.gold);$('#essence').textContent=fmt(S.essence);$('#idle-dot').hidden=S.idleClaimed;
    $('#ready-dot').hidden=!ready().length;$('#battle-pause').textContent=B.paused()?'▶':'Ⅱ';
    document.querySelectorAll('[data-tab]').forEach(b=>{if(b.dataset.tab===U.tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
    document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===U.mode));
    $('#loadout').innerHTML=S.equipped.map((id,i)=>{const d=C.byId[id],e=S.inventory[id];return `<button class="loadout-slot" data-slot="${i}" style="${rarityStyle(d)}" aria-label="${i+1}번 ${esc(d.name)} 교체"><img src="${d.art}" alt=""><div><b>${esc(d.name)}</b><small>Lv.${e.level} / 각성 ${e.awaken}회</small></div><span class="swap">⇄</span></button>`;}).join('');
    const labels={library:variant===4?['장착과 역할','자동사냥 조합']:['마법 도감','마법서'],summon:['새로운 마법과 중복 성장','마법서 소환'],grow:variant===5?['현재와 다음 단계','각성의 변화']:['가능한 성장부터','마법 성장']};
    $('#screen-kicker').textContent=labels[U.tab][0];$('#screen-title').textContent=labels[U.tab][1];
    $('#content').innerHTML=U.tab==='summon'?summon():U.tab==='grow'?(variant===5?progress():growList()):catalog({deck:variant===4});
    B.setContext({state:S,mode:U.mode});
  }
  function showFrame(frame,{replace=false}={}){
    if(!$('#modal').open){opener=document.activeElement;frames=[];openerSelector=opener?.dataset?.spell?`[data-spell="${opener.dataset.spell}"]`:opener?.dataset?.openDetail?`[data-open-detail="${opener.dataset.openDetail}"]`:opener?.dataset?.action?`[data-action="${opener.dataset.action}"]${opener.dataset.id?`[data-id="${opener.dataset.id}"]`:''}`:opener?.id?'#'+opener.id:'';}
    if(replace&&frames.length)frames[frames.length-1]=frame;else frames.push(frame);
    paintFrame();if(!$('#modal').open)$('#modal').showModal();document.body.classList.add('modal-open');
    $('#modal').scrollTop=0;
  }
  function closeModal(){frames=[];$('#modal').close();document.body.classList.remove('modal-open');const replacement=openerSelector?$(openerSelector):null;if(opener?.isConnected)opener.focus({preventScroll:true});else if(replacement)replacement.focus({preventScroll:true});else $('#help').focus({preventScroll:true});}
  function backFrame(){if(frames.length>1){frames.pop();paintFrame();$('#modal').scrollTop=0;$('#modal [data-action="close-modal"]')?.focus({preventScroll:true});}else closeModal();}
  function modalHead(title){return `<header class="modal-head">${frames.length>1?'<button class="quiet" data-action="back-frame" aria-label="이전 화면으로">‹</button>':''}<h3 id="modal-title">${esc(title)}</h3><button class="close" data-action="close-modal" aria-label="창 닫기">×</button></header>`;}
  function modalActions(buttons){return `<div class="modal-actions">${buttons}</div>`;}
  function resultCards(result){return `<div class="result-grid">${result.cards.map(r=>{const d=C.byId[r.id],e=S.inventory[r.id];return `<button class="result-card" style="${rarityStyle(d)}" data-open-detail="${r.id}" aria-label="${esc(d.name)}, ${r.isNew?'새 마법 해금':'중복1권'}, 상세 보기"><span class="result-tag">${r.isNew?'새 마법 해금':'중복 +1권'}</span>${art(d)}<b>${esc(d.name)}</b><small>${r.isNew?'첫1권으로 해금':copyText(d.id)}</small><small>${C.canAwaken(S,r.id)?'각성 가능':'상세 보기'}</small></button>`;}).join('')}</div>`;}
  function paintFrame(){
    const f=frames[frames.length-1];if(!f)return;let title='',body='';
    if(f.type==='detail'){
      const d=C.byId[f.id];title=d.name;body=detail(f.id,{inModal:true})+modalActions(`<button class="quiet" data-action="back-frame">${frames.length>1?'이전 화면으로':'목록으로'}</button>`);
    }else if(f.type==='awaken'){
      const d=C.byId[f.id],e=S.inventory[f.id],cost=C.awakeningCost(S,f.id);title='각성 확인';
      body=`<div class="detail-head" style="${rarityStyle(d)}">${art(d)}<div><span class="rarity-label">${C.rarities[d.rarity].name}, 태생 등급 유지</span><h4>${esc(d.name)}</h4></div></div><div class="change-box"><div><small>현재</small><b>각성 ${e.awaken}회</b><span>레벨 상한 ${cap(e)}</span></div><span>→</span><div><small>각성 후</small><b>각성 ${Math.min(5,e.awaken+1)}회</b><span>레벨 상한 ${20+Math.min(5,e.awaken+1)*5}</span></div></div><p class="effect-result">${esc(nextText(f.id))}</p><div class="cost-info"><strong>${esc(d.name)} 중복 ${cost??0}권 사용</strong><p>보유 ${e.copies}권 → 남는 중복 ${Math.max(0,e.copies-(cost||0))}권</p><p class="hint">해금한 마법과 장착 위치는 유지됩니다.</p></div>${modalActions('<button class="quiet" data-action="back-frame">취소</button>'+`<button class="primary" data-action="confirm-awaken" data-id="${f.id}" ${C.canAwaken(S,f.id)?'':'disabled'}>각성 확정</button>`)}`;
    }else if(f.type==='success'){
      const d=C.byId[f.id];title='각성 완료';body=`<div class="detail-head" style="${rarityStyle(d)}">${art(d)}<div><span class="rarity-label">${C.rarities[d.rarity].name}</span><h4>${esc(d.name)}</h4><p class="level-label">각성 ${f.before}회 → ${f.after}회</p></div></div><div class="compare-pair"><figure><figcaption>각성 전 ${f.before}회</figcaption>${preview(f.id,f.before)}</figure><figure><figcaption>각성 후 ${f.after}회</figcaption>${preview(f.id,f.after)}</figure></div><p class="effect-result">${esc(C.stats(S,f.id).summary)}</p><p class="hint">같은 마법 중복 ${f.cost}권 사용 / 남은 중복 ${S.inventory[f.id].copies}권</p>${modalActions(`<button class="secondary" data-action="success-detail" data-id="${f.id}">마법 상세</button><button class="primary" data-action="back-frame">계속하기</button>`)}`;
    }else if(f.type==='batch'){
      title='전체 일괄 각성';const plan=f.plan;body=`<p>필터와 관계없이 각성 가능한 전체 <strong>${plan.items.length}종을 각각1회</strong> 각성합니다. 다른 마법의 재료를 서로 섞지 않습니다.</p><div class="batch-list">${plan.items.map(x=>`<div class="batch-item"><div><b>${esc(C.byId[x.id].name)}</b><small>각성 ${x.before}회 → ${x.after}회</small></div><div><b>같은 마법 ${x.cost}권</b><small>${S.inventory[x.id].copies}권 → ${S.inventory[x.id].copies-x.cost}권</small></div></div>`).join('')}</div><div class="cost-info">총 중복 <strong>${plan.totalCopies}권</strong> 사용, 해금한 마법과 장착 상태는 유지됩니다.</div>${modalActions('<button class="quiet" data-action="back-frame">취소</button><button class="primary" data-action="confirm-batch">각1회 각성 확정</button>')}`;
    }else if(f.type==='result'){
      const fresh=f.result.cards.filter(c=>c.isNew).length;title='소환 결과';body=`<p>새 마법 ${fresh}권 해금 / 중복 ${10-fresh}권 누적. 마법을 누르면 상세에서 바로 성장하거나 장착할 수 있습니다.</p>${resultCards(f.result)}<p class="hint">사용 ${f.result.payment.currency==='tickets'?'소환권':'보석'} ${fmt(f.result.payment.amount)} / ${f.result.payment.currency==='tickets'?`남은 소환권 ${S.tickets}장`:`남은 보석 ${fmt(S.gems)}`}</p>${modalActions(`<button class="secondary" data-action="result-grow">성장 가능한 마법 ${ready().length}종</button><button class="primary" data-action="close-modal">확인</button>`)}`;
    }else if(f.type==='equip'){
      const d=C.byId[f.id];title='교체할 장착 칸';body=`<p><strong>${esc(d.name)}</strong>을 넣을 칸을 고르세요. 교체한 마법은 마법서에 남습니다.</p><div class="slot-choices">${S.equipped.map((id,i)=>{const old=C.byId[id],same=id===f.id;return `<button class="slot-choice" data-equip-slot="${i}" ${same?'disabled':''}><img src="${old.art}" alt=""><div><b>${i+1}번 ${esc(old.name)} ${same?'유지':`→ ${esc(d.name)}`}</b><small>${same?'이미 장착 중':`${roles[old.role]} → ${roles[d.role]}`}</small></div><span>${same?'장착 중':'교체'}</span></button>`;}).join('')}</div>${modalActions('<button class="quiet" data-action="back-frame">취소</button>')}`;
    }else if(f.type==='slot'){
      const current=S.equipped[f.slot];title=`${f.slot+1}번 장착 마법 교체`;body=`<p>현재 <strong>${esc(C.byId[current].name)}</strong>입니다. 아래에서 새 마법을 고르면 바로 교체됩니다.</p><div class="slot-choices">${owned().map(d=>{const oldSlot=S.equipped.indexOf(d.id);return `<button class="slot-choice" data-equip-choice="${d.id}" ${oldSlot>=0?'disabled':''}><img src="${d.art}" alt=""><div><b>${esc(d.name)}</b><small>${roles[d.role]} / Lv.${S.inventory[d.id].level} / 각성 ${S.inventory[d.id].awaken}회</small></div><span>${oldSlot>=0?`${oldSlot+1}번 장착 중`:'교체'}</span></button>`;}).join('')}</div>${modalActions('<button class="quiet" data-action="back-frame">취소</button>')}`;
    }else if(f.type==='compare'){
      const d=C.byId[f.id],e=S.inventory[f.id];title='각성 전후 비교';body=`<div class="detail-head" style="${rarityStyle(d)}">${art(d)}<div><span class="rarity-label">${C.rarities[d.rarity].name}</span><h4>${esc(d.name)}</h4><p class="level-label">같은 레벨, 같은 적 배치로 비교</p></div></div><div class="timeline">${[0,1,2,3,4,5].map(a=>`<button data-compare-stage="${a}" class="${a===f.stage?'current':''}" aria-pressed="${a===f.stage}"><b>${a}회</b>${a===3||a===5?'기능 변화':'효과 강화'}</button>`).join('')}</div><div class="compare-pair"><figure><figcaption>현재 각성 ${e.awaken}회</figcaption>${preview(f.id,e.awaken)}</figure><figure><figcaption>미리보기 각성 ${f.stage}회</figcaption>${preview(f.id,f.stage)}</figure></div><p class="effect-result">${esc(C.stats(S,f.id,f.stage).summary)}</p><p class="milestone-note">${esc(d.milestone3)}<br>${esc(d.milestone5)}</p><p class="hint">미리보기는 실제 각성과 재료를 바꾸지 않습니다.</p>${modalActions('<button class="primary" data-action="back-frame">돌아가기</button>')}`;
    }else if(f.type==='idle'){
      title='방치 보상';body=S.idleClaimed?'<div class="empty"><h4>준비된 보상을 받았습니다</h4><p>받은 재화로 마법을 강화하거나 소환할 수 있습니다.</p></div>'+modalActions('<button class="primary" data-action="back-frame">확인</button>'):`<p>마법사가 <strong>2시간</strong> 동안 모아둔 보상입니다. 골드와 마력 정수로 레벨을, 소환으로 중복을 모아보세요.</p><div class="idle-rewards">${[['골드','3,500'],['마력 정수','300'],['보석','500'],['소환권','10장']].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>${modalActions('<button class="quiet" data-action="back-frame">나중에</button><button class="primary" data-action="claim-idle">모두 받기</button>')}`;
    }else if(f.type==='help'){
      title='마법 성장 안내';body='<div class="resource-explanation"><div><b>태생 등급</b><p>레어, 유니크, 에픽, 전설은 처음 정해진 희귀도입니다. 레벨 강화나 각성 후에도 같은 등급을 유지합니다.</p></div><div><b>레벨 강화</b><p>골드와 마력 정수를 사용해 현재 효과를 올립니다. 중복 재료는 사용하지 않습니다.</p></div><div><b>각성</b><p>같은 이름 마법의 중복 재료를 모아 각성합니다. 효과와 레벨 상한이 늘고3회와5회에는 추가 기능이 열립니다. 각성 횟수는 별 대신 글자로 표시합니다.</p></div><div><b>처음과 중복</b><p>첫1권은 마법 해금에 사용됩니다. 그 뒤 얻는 같은 마법은 중복 재료입니다. 중복3/5권은 재료3권을 모았고 다음 각성에5권이 필요하다는 뜻입니다.</p></div></div>'+modalActions('<button class="primary" data-action="close-modal">알겠어요</button>');
    }else if(f.type==='resources'){
      title='성장 재화';body='<div class="resource-explanation"><div><b>골드와 마력 정수</b><p>마법 레벨 강화에 사용합니다. 방치 보상에서 받을 수 있습니다.</p></div><div><b>소환권과 보석</b><p>10회 소환에는 소환권10장 또는 보석1,000개를 사용합니다. 소환권이10장 이상이면 소환권을 먼저 사용합니다.</p></div><div><b>중복 마법서</b><p>같은 이름 마법의 각성에만 사용합니다. 다른 이름이나 같은 등급의 마법을 대신 소모하지 않습니다.</p></div></div>'+modalActions('<button class="primary" data-action="close-modal">확인</button>');
    }else if(f.type==='lab'){
      title='5개 안 비교 방법';body='<p>각 안에서 같은 동작을 해보세요. 마법과 초기 재료, 소환 결과는 같고 진행은 각각 따로 저장됩니다.</p><div class="resource-explanation"><div><b>추천 체험 순서</b><p>마력탄 각성 →10회 소환 → 새 마법 상세 → 장착 교체 → 자동사냥 관찰 → 각성3회 미리보기.</p></div><div><b>비교할 차이</b><p>1안은 전체 탐색,2안은 반복 강화,3안은 소환 후 성장,4안은 조합,5안은 다음 성장의 기대에 초점을 둡니다.</p></div><div><b>체험용 수치</b><p>36종은 출시 종수나 상한이 아닙니다. 각성 비용과 효과, 초기 재화, 고정 소환과 준비된2시간 보상은 UX 비교용이며 출시 확률과 보장이 아닙니다.</p></div></div>'+modalActions('<button class="primary" data-action="close-modal">비교 시작</button>');
    }else if(f.type==='pool'){
      title='마법36종';body='<p>여러 역할의 마법을 수집할 수 있습니다. 태생 등급과 전투 역할은 서로 다른 분류입니다.</p>'+C.rarities.map((r,i)=>`<h4 class="growth-section" style="color:${r.color}">${r.name} ${C.spells.filter(d=>d.rarity===i).length}종</h4><div class="spell-grid">${C.spells.filter(d=>d.rarity===i).map(card).join('')}</div>`).join('')+modalActions('<button class="primary" data-action="back-frame">돌아가기</button>');
    }else if(f.type==='reset'){
      title='이 안을 처음부터';body=`<p>${variant}안의 소환과 성장, 장착 상태만 처음으로 되돌립니다. 다른4개 안의 진행은 유지됩니다.</p>${modalActions('<button class="quiet" data-action="back-frame">취소</button><button class="primary" data-action="confirm-reset">처음부터 시작</button>')}`;
    }
    $('#modal-content').innerHTML=modalHead(title)+`<div class="modal-body">${body}</div>`;
  }
  function mutate(action,{keepDialog=true}={}){
    const result=action();if(!result.ok){toast(result.reason);return result;}
    save();render();if(keepDialog&&frames.length)paintFrame();toast(result.reason);return result;
  }
  function openDetail(id){U.selected=id;save();document.querySelectorAll('.spell-card[data-spell]').forEach(card=>card.setAttribute('aria-pressed',card.dataset.spell===id));if($('#modal').open||innerWidth<=640||variant!==1||U.tab!=='library')showFrame({type:'detail',id});else render();}
  function navigate(tab){closeModal();U.tab=tab;filterNotice='';save();render();}
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button||button.disabled)return;
    if(button.dataset.variant){save();if($('#modal').open)closeModal();load(Number(button.dataset.variant));return;}
    if(button.dataset.tab){U.tab=button.dataset.tab;filterNotice='';save();render();return;}
    if(button.dataset.mode){U.mode=button.dataset.mode;save();render();return;}
    if(button.dataset.filter){U.filter=button.dataset.filter;filterNotice='';save();render();return;}
    if(button.dataset.spell){openDetail(button.dataset.spell);return;}
    if(button.dataset.openDetail){openDetail(button.dataset.openDetail);return;}
    if(button.dataset.slot!==undefined){showFrame({type:'slot',slot:Number(button.dataset.slot)});return;}
    if(button.dataset.equipSlot!==undefined){const f=frames.at(-1),slot=Number(button.dataset.equipSlot);if(f?.type==='equip'){const r=mutate(()=>C.equip(S,f.id,slot),{keepDialog:false});if(r.ok){closeModal();B.reset();}}return;}
    if(button.dataset.equipChoice){const f=frames.at(-1);if(f?.type==='slot'){const r=mutate(()=>C.equip(S,button.dataset.equipChoice,f.slot),{keepDialog:false});if(r.ok){closeModal();B.reset();}}return;}
    if(button.dataset.stage!==undefined){U.preview=Number(button.dataset.stage);save();render();return;}
    if(button.dataset.compareStage!==undefined){const f=frames.at(-1);if(f?.type==='compare'){f.stage=Number(button.dataset.compareStage);paintFrame();}return;}
    const action=button.dataset.action,id=button.dataset.id;
    if(action==='close-modal'){closeModal();return;}
    if(action==='back-frame'){backFrame();return;}
    if(action==='go-summon'){navigate('summon');return;}
    if(action==='clear-filters'){U.filter='all';U.rarity='all';U.role='all';filterNotice='';save();render();return;}
    if(action==='level'){
      const before=C.stats(S,id),r=mutate(()=>C.levelUp(S,id));if(r.ok){const after=C.stats(S,id);toast(`${C.byId[id].name} Lv.${r.before}→${r.after}${after.damage?` / 1타 피해 ${fmt(before.damage)}→${fmt(after.damage)}%`:''}`);}return;
    }
    if(action==='awaken'){if(C.canAwaken(S,id))showFrame({type:'awaken',id});else toast('같은 마법 중복을 더 모아주세요.');return;}
    if(action==='confirm-awaken'){
      const oldFilter=U.filter,r=mutate(()=>C.awaken(S,id),{keepDialog:false});if(r.ok){U.selected=id;U.preview=Math.min(5,r.after+1);filterNotice=oldFilter==='ready'&&!C.canAwaken(S,id)?`${C.byId[id].name} 각성 완료. 다음 각성 재료가 부족해 가능 목록에서 제외됐습니다.`:'';save();render();showFrame({type:'success',id,before:r.before,after:r.after,cost:r.cost},{replace:true});}return;
    }
    if(action==='success-detail'){const parent=frames.at(-2);if(parent?.type==='detail'&&parent.id===id){frames.pop();paintFrame();$('#modal').scrollTop=0;}else showFrame({type:'detail',id},{replace:true});return;}
    if(action==='batch'){
      const plan=C.batchPlan(S,C.spells.map(d=>d.id));if(plan.items.length)showFrame({type:'batch',plan});else toast('지금 각성 가능한 마법이 없습니다.');return;
    }
    if(action==='confirm-batch'){
      const f=frames.at(-1);if(f?.type!=='batch')return;const r=mutate(()=>C.applyBatch(S,f.plan),{keepDialog:false});if(r.ok){filterNotice=`${r.items.length}종을 각각1회 각성했습니다. 다음 각성은 남은 재료로 다시 확인할 수 있습니다.`;save();render();closeModal();}return;
    }
    if(action==='equip'){showFrame({type:'equip',id});return;}
    if(action==='compare'){showFrame({type:'compare',id,stage:Math.min(5,S.inventory[id].awaken+1)});return;}
    if(action==='draw'){
      const r=mutate(()=>C.draw(S),{keepDialog:false});if(r.ok){U.recent=r;save();render();showFrame({type:'result',result:r});}return;
    }
    if(action==='recent'){if(U.recent)showFrame({type:'result',result:U.recent});return;}
    if(action==='result-grow'){navigate('grow');return;}
    if(action==='pool'){showFrame({type:'pool'});return;}
    if(action==='idle'){showFrame({type:'idle'});return;}
    if(action==='claim-idle'){const r=mutate(()=>C.claimIdle(S),{keepDialog:false});if(r.ok)closeModal();return;}
    if(action==='confirm-reset'){closeModal();try{localStorage.removeItem(storage(variant));}catch{}load(variant);toast('이 안을 처음 상태로 되돌렸습니다.');return;}
  });
  document.addEventListener('change',event=>{
    if(event.target.id==='rarity-filter'){U.rarity=event.target.value;filterNotice='';save();render();}
    if(event.target.id==='role-filter'){U.role=event.target.value;filterNotice='';save();render();}
    if(event.target.id==='progress-spell'){U.selected=event.target.value;U.preview=Math.min(5,S.inventory[U.selected].awaken+1);save();render();}
  });
  $('#modal').addEventListener('cancel',event=>{event.preventDefault();backFrame();});
  $('#modal').addEventListener('click',event=>{if(event.target===$('#modal')){const r=$('#modal').getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeModal();}});
  $('#help').onclick=()=>showFrame({type:'help'});$('#resources').onclick=()=>showFrame({type:'resources'});$('#lab-info').onclick=()=>showFrame({type:'lab'});$('#idle').onclick=()=>showFrame({type:'idle'});$('#reset').onclick=()=>showFrame({type:'reset'});
  $('#battle-pause').onclick=()=>{$('#battle-pause').textContent=B.toggle()?'▶':'Ⅱ';$('#battle-pause').setAttribute('aria-label',B.paused()?'자동사냥 재생':'자동사냥 일시정지');};
  window.addEventListener('hashchange',()=>{const v=Number(new URLSearchParams(location.hash.slice(1)).get('v'));if(v>=1&&v<=5&&v!==variant){save();if($('#modal').open)closeModal();load(v);}});
  const first=Number(new URLSearchParams(location.hash.slice(1)).get('v'))||1;load(first>=1&&first<=5?first:1);
})();
