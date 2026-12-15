(() => {
  'use strict';
  globalThis.ExactMagicGames ||= {};
  const names=['포자 폭탄','머쉬룸 모자','포자 콤보','거석 충돌','가시나무','버섯 우선','덩굴 속박','버섯 채찍','거미줄','파인애플 레인','명주조개 발사','크리퍼','박쥐 화신','대지의 회춘','마스크 머쉬룸','두리안 폭탄','디멘션 강타','잠깐의 찰나','골드 폭탄','슬라임탄','유성탄','무장 해제','혼미한 정신','연막탄','저승사자','히어로소울 강림','광풍 돌파','번개의 습격','칼날 돌파','분신 공격'];
  const grades=['일반','매직','정교','레어','탁월','에픽','레전드','이터널'];
  const icons=['blast','shield','firebolt','meteor','thorns','haste','frost','windstep','poison','comet','orb','blackhole','familiar','heal','mana_barrier','mine','lance','timewarp','solar','blood_orb','comet_shards','ice_shard','ice_spikes','whirl','moonlight','phoenix','beam','lightning','dragon','judgment'];
  const grade=i=>i<15?Math.floor(i/3):i<21?5:i<27?6:7;
  const colors=['#aeab9d','#57aa7c','#5686c4','#8c63ac','#d3ac59','#e29447','#e26556','#e99abc'];
  const costs={1:2,2:3,3:4,5:7,6:9,7:11,8:13};
  const recordedDraw=[1,1,1,0,1,2,2,0,2,2,0,1,0,0,1];
  const sourceUrl='https://allthegames.tistory.com/1?category=1235990';
  const sources=[
    {id:'list',label:'한국 스킬 목록',image:'refs/mushroom-list.png',url:sourceUrl,note:'2024-01-19 한국 실플레이. 일반3종 Lv1 8/2,9/2,10/2. 장착5칸 중1칸 열림, 일괄 장착과 일괄 강화.'},
    {id:'detail',label:'한국 포자 폭탄 상세',image:'refs/mushroom-detail.png',url:sourceUrl,note:'다른 촬영 시점. 포자 폭탄 Lv3 3/4, 매회71% 2회, 쿨타임7초, 보유 효과3%. 별도 기록 장면을 불러온다.'},
    {id:'summon',label:'한국 스킬 소환',image:'refs/mushroom-summon.png',url:sourceUrl,note:'Lv1 0/50. 광고15회, 보석300으로15회,600으로35회. 기록된 결과를 고정 재생하며 실제 확률이 아니다.'},
    {id:'result',label:'한국 15회 결과',image:'refs/mushroom-result.png',url:sourceUrl,note:'5열3행. 포자 폭탄5장, 머쉬룸 모자6장, 포자 콤보4장. 잘린 하단의 X 닫기는 일본 실제 영상04:02로 보강.'},
    {id:'result-close',label:'일본 결과 X 닫기',image:'refs/mushroom-result-close.jpg',crop:{x:75,y:145,width:580,height:1035},url:'https://www.youtube.com/watch?v=6b0Fr9R1wnU&t=242s',note:'04:02. 지갑부터 결과15장, 재소환과 X 닫기까지 표시합니다. 방송 캐릭터가 오른쪽 재소환 버튼과 아래 오른쪽을 가리며 가운데 X에는 튜토리얼 손이 겹칩니다. 재소환 클릭 전후는 미확인입니다.'},
    {id:'batch-before',label:'일본 일괄 강화 직전',image:'refs/mushroom-batch-before.jpg',crop:{x:75,y:326,width:580,height:850},url:'https://www.youtube.com/watch?v=6b0Fr9R1wnU&t=731s',note:'12:11.5. 전투 영역을 제외한 스킬 패널. 보유 효과23%, 같은 계정의 강화 전후입니다. 방송 캐릭터가 아래 오른쪽 목록과 일괄 강화 버튼 일부, 스킬 탭을 가립니다.'},
    {id:'batch-result',label:'일본 일괄 강화 결과',image:'refs/mushroom-batch-result.jpg',crop:{x:75,y:265,width:580,height:620},url:'https://www.youtube.com/watch?v=6b0Fr9R1wnU&t=733s',note:'12:13. 강화 성공 제목부터6개 성장 결과와 터치 닫기 문구까지 표시합니다. 사전 확인창 없이 적용됩니다. 방송 캐릭터가 하단 오른쪽 배경을 가리지만6개 결과와 닫기 문구는 확인됩니다.'},
    {id:'batch-after',label:'일본 일괄 강화 직후',image:'refs/mushroom-batch-after.jpg',crop:{x:75,y:326,width:580,height:850},url:'https://www.youtube.com/watch?v=6b0Fr9R1wnU&t=734s',note:'12:14.5. 같은 스킬 패널 범위. 보유 효과34%, 포자5→7, 모자6→7, 콤보6→8, 거석2→3, 가시1→2, 버섯우선1→3. 방송 캐릭터가 아래 오른쪽 목록과 일괄 강화 버튼 일부, 스킬 탭을 가립니다.'},
  ];
  const fresh=()=>({version:1,scene:'list',sample:'kr',selected:0,entries:names.map((_,i)=>({level:i<3?1:0,copies:i<3?[8,9,10][i]:0})),equipped:[2,null,null,null,null],openSlots:1,gems:620,tickets:0,ads:3,summonLevel:1,progress:0,result:[],upgrades:[],bonus:3});
  const clone=x=>JSON.parse(JSON.stringify(x));
  globalThis.ExactMagicGames.mushroom={name:'버섯커 키우기',width:536,height:832,sources,mount(root,saved,api){
    let state=saved&&saved.version===1&&Array.isArray(saved.entries)&&saved.entries.length===30?clone(saved):fresh();
    root.dataset.game='mushroom';
    const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const image=i=>`<img src="${esc(api.icon(icons[i]))}" alt="">`;
    const need=i=>state.entries[i].level?costs[state.entries[i].level]??null:1;
    const ready=i=>state.entries[i].level>0&&need(i)!==null&&state.entries[i].copies>=need(i);
    const count=i=>need(i)===null?String(state.entries[i].copies):`${state.entries[i].copies}/${need(i)}`;
    const note=()=>api.note('한국 목록, 한국 Lv3 상세, 일본 연속 강화는 서로 다른 기록 장면입니다. 비용은 관찰한 Lv1=2, Lv2=3, Lv3=4, Lv5=7, Lv6=9, Lv7=11, Lv8=13만 사용합니다. Lv4 요구량, 포자 폭탄 외의 상세 설명, 미확인 피해 계수는 생성하지 않습니다. 그림은 우리 에셋입니다. 세팅 변경, 개별 강화 직후 연출, 빈칸이 없는 수동 교체, 다음 소환 레벨의 확률표는 추가 확인이 필요합니다.');
    const emit=()=>api.changed(clone(state));
    function art(i){return `<span class="m-art" style="--m-grade:${colors[grade(i)]}">${image(i)}<span>Lv.${state.entries[i].level}</span></span>`;}
    function slots(){return `<div class="m-setting"><div class="m-setting-line"><span>세팅1</span><button data-action="preset">⇄ 세팅 변경</button></div><div class="m-slots">${state.equipped.map((id,i)=>`<button class="m-equipped-slot" data-slot="${i}" ${i>=state.openSlots?'disabled':''} aria-label="${i+1}번 장착 칸${i>=state.openSlots?' 잠김':''}">${i>=state.openSlots?'<span class="m-lock">▣</span>':id===null?'<b>＋</b>':art(id)}</button>`).join('')}</div></div>`;}
    function card(i){const e=state.entries[i],q=need(i),eq=state.equipped.includes(i);return `<button class="m-skill ${e.level?'':'m-unowned'}" data-skill="${i}" aria-label="${names[i]}, ${e.level?'레벨'+e.level+', '+count(i):'미획득'}"><span class="m-card-icon" style="--m-grade:${colors[grade(i)]}">${image(i)}<span class="m-badge">${e.level?(eq?'장착중':'＋'):'▣'}</span>${e.level?`<b>Lv.${e.level}</b>`:''}${ready(i)?'<i>⬆</i>':''}</span><span class="m-card-progress"><span style="width:${e.level&&q?Math.min(100,e.copies/q*100):0}%"></span><b>${count(i)}</b></span></button>`;}
    function list(){return `<header class="m-title"><span>스킬</span><button data-action="info" aria-label="스킬 정보">i</button></header>${slots()}<div class="m-owned">총 보유 효과: <b>기본 HP&공격력&방어력 +${state.bonus}%</b></div><div class="m-scroll"><div class="m-grid">${names.map((_,i)=>card(i)).join('')}</div></div><div class="m-list-actions"><button class="m-blue" data-action="auto-equip">일괄 장착</button><button class="m-green" data-action="batch" ${state.entries.some((_,i)=>ready(i))?'':'disabled'}>일괄 강화${state.entries.some((_,i)=>ready(i))?'<i class="m-red-dot"></i>':''}</button></div><div class="m-bottom"><button disabled>직업</button><button class="m-active" data-action="list">스킬</button></div>`;}
    function description(i){const e=state.entries[i];return i===0?`목표를 2회 폭발시켜 매회${e.level===3?' 피해 71%를':' 피해를'} 부여`:'';}
    function detail(){const i=state.selected,e=state.entries[i],eq=state.equipped.includes(i);return `<div class="m-overlay" data-back="true"><section class="m-detail" role="dialog" aria-label="스킬정보"><h3>스킬정보</h3><div class="m-detail-identity">${art(i)}<div><b>ϟ ${names[i]}</b><div class="m-detail-level"><b>Lv.${e.level||1}</b><span class="m-detail-meter"><span style="width:${need(i)?Math.min(100,e.copies/need(i)*100):0}%"></span><strong>${count(i)}</strong></span></div></div><small>${grades[grade(i)]}</small></div><div class="m-description"><p>${description(i)}</p>${i===0?'<div class="m-cooldown">⌛ 7</div>':''}<div class="m-detail-owned">기본 HP & 공격력 & 방어력 ${i===0&&e.level===3?'+3%':''}</div></div><div class="m-detail-actions">${e.level?`<button class="m-blue" data-action="equip">${eq?'해제':'장착'}</button><button class="m-green" data-action="upgrade" ${ready(i)?'':'disabled'}>강화</button>`:'<button class="m-green m-get" data-action="summon">획득하기</button>'}</div></section></div>`;}
    function payment(n){const total=n===15?15:30,tickets=Math.min(total,state.tickets);return {tickets,gems:(total-tickets)*20};}
    function price(n){const p=payment(n);return `${p.tickets?`🎟 ${p.tickets} `:''}${p.gems?`💎 ${p.gems}`:''}`;}
    function summon(){return `<section class="m-summon"><div class="m-wallet"><span>💎 ${state.gems}</span><span>🎟 ${state.tickets}</span><span>✿ 0</span></div><div class="m-summon-tabs"><button class="m-selected">스킬</button><button disabled>동료</button></div><div class="m-machine"><div class="m-canopy"></div><div class="m-claw">♧</div><div class="m-capsules">${[3,4,8,5,6,7].map((i,j)=>`<div class="m-capsule m-capsule-${j}">${image(i)}</div>`).join('')}</div></div><div class="m-summon-level"><b>Lv.${state.summonLevel}</b><div><i style="width:${Math.min(100,state.progress/50*100)}%"></i><span>${state.progress}/50</span></div><button data-action="rates">i</button></div><div class="m-summon-actions"><button data-draw="ad" ${state.ads?'':'disabled'}>소환 15회<small>▣ (${state.ads}/3)</small></button><button data-draw="15" ${payment(15).gems<=state.gems?'':'disabled'}>15회 뽑기<small>${price(15)}</small></button><button data-draw="35" ${payment(35).gems<=state.gems?'':'disabled'}>35회 뽑기<small>${price(35)}</small></button></div></section>`;}
    function results(){return `<section class="m-results"><div class="m-wallet"><span>💎 ${state.gems}</span><span>🎟 ${state.tickets}</span></div><h2>축하합니다</h2><div class="m-result-grid">${state.result.map(i=>`<span class="m-result-card" style="--m-grade:${colors[grade(i)]}">${image(i)}</span>`).join('')}</div><div class="m-result-repeat"><button class="m-green" data-action="repeat-result">15회 뽑기<small>💎 300</small></button><button class="m-green" data-action="repeat-result">35회 뽑기<small>💎 600</small></button></div><button class="m-result-close" data-action="close-result" aria-label="소환 결과 닫기">×</button></section>`;}
    function upgradeResult(){return `<div class="m-upgrade-overlay" data-action="close-upgrade"><div class="m-upgrade-result"><h2>강화 성공</h2>${state.sample==='jp'?'<strong class="m-power">⚔ +1100</strong>':''}<div class="m-upgrade-grid">${state.upgrades.map(x=>`<div>${art(x.id)}<b>${x.before} <span>› ${x.after}</span></b></div>`).join('')}</div><p>터치하여 닫기</p></div></div>`;}
    function render(){root.innerHTML=`<div class="m-frame">${state.scene==='summon'?summon():state.scene==='result'?results():list()}${state.scene==='detail'?detail():''}${state.scene==='upgrade-result'?upgradeResult():''}</div>`;note();}
    function improve(i){const e=state.entries[i],n=need(i);if(!e.level||n===null||e.copies<n)return false;e.copies-=n;e.level++;return true;}
    function bonus(){state.bonus=state.entries.reduce((n,e,i)=>n+e.level*(grade(i)===0?1:grade(i)===1?1.5:0),0);}
    function batch(){const rows=[];state.entries.forEach((e,id)=>{const before=e.level;while(improve(id)){}if(before!==e.level)rows.push({id,before,after:e.level});});if(!rows.length){api.note('지금 강화 가능한 스킬이 없거나 다음 요구량을 확인하지 못했습니다. 미확인 가격은 생성하지 않습니다.');return;}bonus();state.upgrades=rows;state.scene='upgrade-result';emit();render();api.scene(state.sample==='jp'?'batch-result':'list');}
    function draw(n,ad=false){if(n!==15){api.note('35회 버튼과 600보석 가격은 원본입니다. 35장 결과 화면과 복귀 동작은 미확인으로 소환하지 않았으며 재화도 사용하지 않았습니다.');return;}if(state.progress+n>=50){api.note('소환 레벨1의 50회 도달 이후 동작은 미확인입니다. 50회 경계에 도달하는 추가 소환은 중지했으며 보석, 소환권, 광고 횟수는 사용하지 않았습니다.');return;}const p=payment(n);if(ad){if(!state.ads)return;state.ads--;}else{if(p.gems>state.gems)return;state.tickets-=p.tickets;state.gems-=p.gems;}state.result=[...recordedDraw];state.result.forEach(i=>{const e=state.entries[i];if(!e.level)e.level=1;else e.copies++;});state.progress+=n;state.scene='result';emit();render();api.scene('result');}
    function setScene(id){state=fresh();if(id==='detail'){state.entries[0]={level:3,copies:3};state.entries[2]={level:4,copies:0};state.scene='detail';}else if(id==='summon')state.scene='summon';else if(id==='result'||id==='result-close'){state.scene='result';state.gems=320;state.result=[...recordedDraw];}else if(id.startsWith('batch-')){state.sample='jp';state.openSlots=2;state.equipped=[3,5,null,null,null];state.bonus=23;[[5,16],[6,9],[6,25],[2,6],[1,4],[1,6]].forEach(([level,copies],i)=>state.entries[i]={level,copies});if(id!=='batch-before'){batch();if(id==='batch-after')state.scene='list';}}emit();render();api.scene(id);}
    root.onclick=event=>{
      const b=event.target.closest('button');if(b?.disabled)return;
      if(b?.dataset.skill!==undefined){state.selected=Number(b.dataset.skill);state.scene='detail';emit();render();api.scene('detail');return;}
      const action=b?.dataset.action||event.target.closest('[data-action]')?.dataset.action;
      if(event.target.dataset.back){state.scene='list';emit();render();api.scene(state.sample==='jp'?'batch-after':'list');return;}
      if(b?.dataset.draw){draw(b.dataset.draw==='ad'?15:Number(b.dataset.draw),b.dataset.draw==='ad');return;}
      if(action==='batch'){batch();return;}
      if(action==='upgrade'){if(improve(state.selected)){bonus();emit();render();}return;}
      if(action==='equip'){const i=state.selected,at=state.equipped.indexOf(i);if(at>=0)state.equipped[at]=null;else{const empty=state.equipped.slice(0,state.openSlots).indexOf(null);if(empty<0){api.note('빈 장착 칸이 없을 때의 교체 선택 화면은 미확인입니다. 첫 칸을 임의로 덮어쓰지 않고 현재 장착을 유지했습니다.');return;}state.equipped[empty]=i;}state.scene='list';emit();render();api.scene('list');return;}
      if(action==='auto-equip'){const order=state.entries.map((e,id)=>({e,id})).filter(x=>x.e.level).sort((a,b)=>grade(b.id)-grade(a.id));if(order.length>state.openSlots&&grade(order[state.openSlots-1].id)===grade(order[state.openSlots].id)){api.note('일괄 장착의 높은 품질 우선은 공식 자료로 확인했습니다. 같은 등급에서 슬롯 수를 초과할 때의 우선순위는 미확인으로 현재 장착을 유지했습니다. 레벨순 선택을 임의로 추가하지 않았습니다.');return;}for(let i=0;i<state.openSlots;i++)state.equipped[i]=order[i]?.id??null;emit();render();return;}
      if(action==='summon'){state.scene='summon';emit();render();api.scene('summon');return;}
      if(action==='close-result'){state.scene='summon';emit();render();api.scene('summon');return;}
      if(action==='repeat-result'){api.note('원본 결과 하단의 재소환 버튼 외형은 확인했습니다. 해당 버튼을 직접 누른 전후는 미확인으로 재소환과 재화 소비는 실행하지 않았습니다. 가운데 X로 소환 화면에 복귀할 수 있습니다.');return;}
      if(action==='close-upgrade'){state.scene='list';emit();render();api.scene(state.sample==='jp'?'batch-after':'list');return;}
      if(action==='preset')api.note('세팅 변경은 한국 원본 버튼입니다. 이 초기 장면의 편집과 잠금 동작은 확인하지 못해 새 프리셋 화면을 창작하지 않습니다.');
      if(action==='info')api.note('일괄 장착은 높은 품질을 우선 등록합니다. 중복은 같은 스킬 레벨 강화에 사용됩니다. 별 각성, 추가 강화석과 등급 합성은 넣지 않았습니다.');
      if(action==='rates')api.note('원본 소환Lv1 0/50을 확인했습니다. 다음 단계 확률표와 천장은 미확인으로 생성하지 않았습니다.');
    };
    render();emit();api.scene(state.scene==='detail'?'detail':state.scene==='summon'?'summon':state.scene==='result'?'result':'list');
    return {snapshot:()=>clone(state),setScene,reset(){state=fresh();emit();render();api.scene('list');},destroy(){root.onclick=null;root.onchange=null;root.innerHTML='';}};
  }};
})();
