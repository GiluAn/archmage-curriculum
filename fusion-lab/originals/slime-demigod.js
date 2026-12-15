(() => {
  'use strict';
  globalThis.ExactMagicGames ||= {};
  const clone=x=>JSON.parse(JSON.stringify(x));
  const escape=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const slimeNames=['마법의 구체','동전 미사일','슬라임 프레스','분노','달걀 던지기','번개','사신','히드라 소환','고블린 돌격대','메테오','폭탄 박쥐','폭탄 슬라임','염화','악령 소환','겁주기','버드 스트라이크','눈보라','먹구름','빛나는 혜성','마왕 강림','용사 파괴자'];
  const slimeIcons=['orb','lance','blast','haste','firebolt','lightning','lance','familiar','familiar','meteor','familiar','blast','dragon','curse','curse','familiar','blizzard','thunderstorm','comet','blackhole','heal'];
  const slimeGrades=['커먼','언커먼','레어','에픽','레전더리','신화','초월'];
  const slimeColors=['#eeeddb','#b7df71','#3bb4db','#d128dd','#ee942c','#46c7a6','#d95061'];
  const slimeCosts={1:2,2:3,3:4,5:7,6:9,7:11,8:13,9:15,10:15,11:15};
  const study='https://gamedesignernawe.tistory.com/214';
  const slimeSources=[
    {id:'slime-early',crop:{x:0,y:315,width:720,height:1070},label:'초반 강화 가능한 목록',image:'refs/slime-early.jpg',url:'https://www.malavida.com/en/soft/legend-of-slime/android/',note:'초기3종 Lv1,14/2,9/2,12/2. 1칸 장착과5칸 잠금. 원본 전체 이미지이며 아래 스킬 패널을 대조합니다.'},
    {id:'slime-list',crop:{x:0,y:595,width:1080,height:1600},label:'한국어 중반 목록',image:'refs/slime-list.jpg',url:study,note:'2023-03-16 실제 플레이, 스킬5열과 장착6칸. 마지막1칸 잠금.'},
    {id:'slime-detail',crop:{x:0,y:595,width:1080,height:1600},label:'선택 스킬 상세',image:'refs/slime-detail.jpg',url:study,note:'고블린 돌격대 Lv6,3/9,7명 각각450%,12초,보유 공격력448%. 장착 해제와 강화 버튼.'},
    {id:'slime-equip',crop:{x:0,y:595,width:1080,height:1600},label:'장착 교체 상태',image:'refs/slime-equip.jpg',url:study,note:'목록 대신 선택 카드 하나를 놓고 상단 장착 칸을 눌러 교체하는 원본 화면.'},
    {id:'slime-summon',crop:{x:0,y:220,width:1080,height:1510},label:'스킬 소환 위치',image:'refs/slime-summon.jpg',url:study,note:'스킬11회500보석,35회1500보석,광고13회3/3. 스킬 소환 Lv5,131/420.'},
    {id:'slime-enhance-result',referenceOnly:true,crop:{x:0,y:335,width:1080,height:1850},label:'일괄 강화 결과 양식',image:'refs/slime-enhance-result.jpg',url:study,note:'같은 게임의 장비 일괄 강화 결과. 스킬 결과 화면은 별도 확보되지 않아 양식 참고 근거로 구분합니다.'},
  ];
  function slimeInitial(){return {version:2,view:'list',selected:0,equipped:[2,null,null,null,null,null],unlocked:1,items:slimeNames.map((name,i)=>({id:i,name,grade:Math.floor(i/3),icon:slimeIcons[i],level:i<3?1:0,copies:i===0?14:i===1?9:i===2?12:0})),gems:700,stage:'early'};}
  globalThis.ExactMagicGames.slime={name:'레전드 오브 슬라임',width:480,height:720,sources:slimeSources,
    mount(root,saved,api){
      let s=saved?.version===2&&saved.items?.length===21?clone(saved):slimeInitial(),modal=null;
      const image=(i,extra='')=>`<span class="s-art" style="--scolor:${slimeColors[s.items[i].grade]}"><img src="${api.icon(s.items[i].icon)}" alt="">${extra}</span>`;
      const need=i=>s.items[i].level===0?2:slimeCosts[s.items[i].level]||null;
      const isEquipped=i=>s.equipped.includes(i);
      function note(text){api.note(text);}
      function changed(){api.changed(clone(s));}
      function scene(){api.scene(modal==='detail'?'slime-detail':s.view==='equip'?'slime-equip':s.view==='summon'?'slime-summon':s.stage==='early'?'slime-early':'slime-list');}
      function skillCard(i,{slot=false,plus=true}={}){const d=s.items[i],n=need(i);return `<div class="s-skill ${d.level?'':'s-locked'} ${isEquipped(i)?'s-equipped':''}" style="--scolor:${slimeColors[d.grade]}"><button class="s-card-main" data-s-detail="${i}" aria-label="${escape(d.name)} 상세">${image(i)}${d.level?`<b class="s-level">LV${d.level}</b>`:'<span class="s-lock">▣</span>'}${d.level&&d.copies>=n?'<span class="s-ready">⬆</span>':''}${isEquipped(i)&&!slot?`<span class="s-equipped-label">${s.stage==='early'?'Equipped':'장착중'}</span>`:''}${!slot?`<span class="s-meter"><i style="width:${n?Math.min(100,d.copies/n*100):0}%"></i><b>${d.copies}/${n||'—'}</b></span>`:''}</button>${d.level&&plus?`<button class="s-plus" data-s-equip="${i}" aria-label="${escape(d.name)} ${isEquipped(i)?'해제':'장착'}">${isEquipped(i)?'−':'+'}</button>`:''}</div>`;}
      function doEnhance(){
        note('스킬의 동일 카드 강화 규칙과 버튼 위치는 확인했습니다. 실제 스킬 강화 결과 화면은 5개 플레이 영상에서도 확보하지 못해 재료를 소비하지 않습니다. 장비 강화 결과를 스킬 결과로 대신 표시하지 않았습니다.');
      }
      function setScene(id){
        if(id==='slime-early'){s=slimeInitial();modal=null;}
        if(['slime-list','slime-detail','slime-equip'].includes(id)){
          s=slimeInitial();s.stage='mid';s.unlocked=5;s.equipped=[11,10,8,9,6,null];
          const pairs=[[10,7],[9,1],[11,0],[10,4],[9,13],[10,5],[8,8],[6,2],[6,3],[3,0],[3,2],[3,0]];
          pairs.forEach(([level,copies],i)=>Object.assign(s.items[i],{level,copies}));s.selected=id==='slime-equip'?3:8;modal=id==='slime-detail'?'detail':null;s.view=id==='slime-equip'?'equip':'list';
        }
        if(id==='slime-summon'){s.view='summon';modal=null;}
        changed();render();
      }
      function detail(){const i=s.selected,d=s.items[i],known=i===8&&d.level===6;return `<div class="s-shade"><section class="s-popup"><div class="s-popup-head">${image(i)}<div><b>${escape(d.name)}</b><small style="color:${slimeColors[d.grade]}">${slimeGrades[d.grade]}</small><div class="s-detail-meter"><b>LV.${d.level||1}</b><i style="width:${Math.min(100,d.copies/(need(i)||1)*100)}%"></i><span>${d.copies}/${need(i)||'—'}</span></div></div></div><div class="s-description">${known?'<p><em>7</em>명의 고블린 군단을 돌격시켜 각각 공격력의 <em>450%</em> 피해</p><p class="s-cooldown">⌛ 12초</p><div class="s-owned-line">보유 효과 <strong>공격력 +448%</strong></div>':'<p>—</p><p class="s-cooldown">⌛ —</p><div class="s-owned-line">보유 효과 <strong>—</strong></div>'}</div><div class="s-popup-buttons"><button class="s-button s-blue" data-s-popup-equip ${d.level?'':'disabled'}>${isEquipped(i)?'해제':'장착'}</button><button class="s-button s-green" data-s-enhance ${d.level&&d.level<11&&d.copies>=need(i)?'':'disabled'}>강화</button></div><button class="s-close" data-s-close aria-label="스킬 상세 닫기">×</button></section><button class="s-arrow s-prev" data-s-step="-1">◀</button><button class="s-arrow s-next" data-s-step="1">▶</button></div>`;}
      function render(){
        const slots=`<div class="s-slots">${s.equipped.map((id,i)=>i>=s.unlocked?'<div class="s-slot-lock">▣</div>':s.view==='equip'?`<button class="s-slot-choice" data-s-slot="${i}">${id===null?'':image(id)}${id===null?'':`<b class="s-level">LV${s.items[id].level}</b>`}<span>☝</span></button>`:id===null?'<div class="s-slot-lock s-slot-open"></div>':`<div>${skillCard(id,{slot:true})}</div>`).join('')}</div>`;
        const list=`<div class="s-divider"></div><div class="s-grid">${s.items.map((d,i)=>skillCard(i)).join('')}</div>`;
        const equip=`<div class="s-equip-space">${skillCard(s.selected,{plus:false})}</div>`;
        const summon=`<div class="s-summon"><header>Summon <button data-s-list>×</button></header>${[['Equipment','장비'],['Skill','스킬'],['Companion','동료']].map(([en,ko],i)=>`<section class="s-summon-row ${i===1?'':'s-muted-row'}"><h3>${s.stage==='early'?en:ko}</h3><div class="s-summon-level">LV ${i===0?4:5}<span>${i===0?'67/210':'131/420'}</span></div><div class="s-summon-art">${image(i===1?5:i)}</div><div class="s-summon-buttons"><button class="s-button s-orange" data-s-draw="ad" ${i===1?'':'disabled'}>13회 소환<br>▶ (3/3)</button><div><button class="s-button s-green" data-s-draw="11" ${i===1?'':'disabled'}>11회 소환<br>◆500</button><button class="s-button s-green" data-s-draw="35" ${i===1?'':'disabled'}>35회 소환<br>◆1500</button></div></div></section>`).join('')}</div>`;
        root.innerHTML=`<div class="s-frame"><header class="s-title">${s.stage==='early'?'Skill':'스킬'}</header>${slots}${s.view==='summon'?summon:s.view==='equip'?equip:list}${s.stage==='mid'?'<p class="s-owned">보유 효과: <b>공격력 +6027.41%</b></p>':''}<div class="s-main-actions"><button class="s-button s-orange" data-s-summon>${s.stage==='early'?'Summon<br>skill':'스킬 소환'}</button><button class="s-button s-green" data-s-all>${s.stage==='early'?'Enhance All':'일괄 강화'}</button></div><nav class="s-nav"><span>${s.stage==='early'?'Slime':'슬라임'}</span><b>${s.stage==='early'?'Skill':'스킬'}</b><span>${s.stage==='early'?'Relic':'유물'}</span><span>▣${s.stage==='early'?'Mastery':'마스터리'}</span><span>▣${s.stage==='early'?'Trait':'특성'}</span></nav>${modal==='detail'?detail():''}</div>`;
        scene();
      }
      root.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
        if(b.dataset.sDetail!==undefined){s.selected=+b.dataset.sDetail;modal='detail';note(s.selected===8&&s.items[8].level===6?'고블린 돌격대 상세의 레벨, 중복, 효과와 배치를 원본 그대로 대조합니다.':'선택 카드의 현재 레벨과 중복은 재현했습니다. 개별 효과 수치가 확보되지 않은 카드는 추측 대신 비워 두었습니다.');}
        else if(b.dataset.sEquip!==undefined||b.hasAttribute('data-s-popup-equip')){const i=b.dataset.sEquip!==undefined?+b.dataset.sEquip:s.selected;const eq=s.equipped.indexOf(i);if(eq>=0)s.equipped[eq]=null;else{s.selected=i;s.view='equip';}modal=null;}
        else if(b.dataset.sSlot!==undefined){s.equipped[+b.dataset.sSlot]=s.selected;s.view='list';modal=null;}
        else if(b.hasAttribute('data-s-close'))modal=null;
        else if(b.dataset.sStep!==undefined){s.selected=(s.selected+(+b.dataset.sStep)+s.items.length)%s.items.length;}
        else if(b.hasAttribute('data-s-all')){doEnhance(s.items.map(x=>x.id));return;}
        else if(b.hasAttribute('data-s-enhance')){doEnhance([s.selected]);return;}
        else if(b.hasAttribute('data-s-result-close'))modal=null;
        else if(b.hasAttribute('data-s-summon')){s.view='summon';modal=null;}
        else if(b.hasAttribute('data-s-list'))s.view='list';
        else if(b.dataset.sDraw){note('원본의11회500보석,35회1500보석,광고13회 화면은 확인했습니다. 결과 연출과 실제 획득 표본은 확보하지 않아 임의 소환 결과를 만들지 않았습니다.');return;}
        changed();render();};
      render();note('2022 초반 장면의 실제3종과 중복14/2,9/2,12/2로 시작합니다. 강화 결과는 직접 확인하지 못해 버튼을 눌러도 재료를 소비하지 않습니다. 장비 결과를 대신 표시하지 않았습니다. 원작에 없는 별 각성이나 재화를 추가하지 않았습니다.');
      return {snapshot:()=>clone(s),reset(){s=slimeInitial();modal=null;changed();render();},setScene,destroy(){root.onclick=null;root.onchange=null;}};
    }};
  const video='https://www.youtube.com/watch?v=TAUzTB5pfvg';
  const demigodSources=[
    {id:'demigod-strike-before',label:'Strike 강화 전',image:'refs/demigod-strike-before.png',url:video+'&t=325s',note:'Normal Strike Lv1,2/2,피해150%,마나40,쿨10초. 실제 준비 상태.'},
    {id:'demigod-strike-after',label:'Strike 강화 후',image:'refs/demigod-strike-after.png',url:video+'&t=330s',note:'같은 영상에서 Lv2,0/4,피해165%,마나40을 직접 확인. 전체 단계 비용표는 외삽하지 않습니다.'},
    {id:'demigod-cursed',label:'Cursed Slash 상세',image:'refs/demigod-cursed-slash.png',url:video+'&t=331s',note:'Normal Darkness,1/2,120%×3,8초,마나30,저주3초.'},
    {id:'demigod-equip',label:'장착 프리셋 창',image:'refs/demigod-equip.png',url:video+'&t=329s',note:'Equip Skill이 여는 실제2열 프리셋 창. Dark/Divine 각각4칸과 잠금4칸.'},
    {id:'demigod-restricted',label:'속성이 맞지 않는 칸',image:'refs/demigod-restricted.png',url:video+'&t=333s',note:'Darkness 스킬을 선택했을 때 Divine 칸에 Cannot be equipped를 표시.'},
    {id:'demigod-mana',label:'Mana Eruption 상세',image:'refs/demigod-mana.png',url:video+'&t=364s',note:'Rare Non-attribute,Lv1,1/2,150%×3,쿨10초,마나60.'},
    {id:'demigod-divine',crop:{x:75,y:0,width:550,height:315},label:'Divine Strike 상세',image:'refs/demigod-detail.jpg',url:'https://www.pocketgamer.com/demigod-idle/guide/',note:'2023-10-04 실제 화면,Normal Divine,Lv1,0/2,150%,일반몬스터30%추가,쿨15초,마나50.'},
    {id:'demigod-collection',label:'스킬 컬렉션',image:'refs/demigod-collection.webp',url:'https://lsoljk.tistory.com/1008',note:'2023-06-14 한국어 실제 컬렉션 화면. 개별 스킬 강화와 컬렉션 강화는 다른 버튼.'},
    {id:'demigod-summon',label:'스킬 소환',image:'refs/demigod-summon.webp',url:'https://www.ldplayer.net/blog/demigod-idle-rise-of-a-legend-tips-and-tricks.html',note:'실제 이미지 우선. 광고x1(5/5),소환권x1 비용1,보석x20 비용4000,소환권전부5.'},
  ];
  const demiKnown={
    0:{name:'Strike',rarity:'Normal',attribute:'Non-attribute',icon:'orb',cooldown:10,mana:40,description:'Inflicts damage equal to 150% of ATK to targets in the front with a powerful attack, pushing them backward.'},
    3:{name:'Cursed Slash',rarity:'Normal',attribute:'Darkness',icon:'lance',cooldown:8,mana:30,description:'Deals damage equal to 120% of ATK 3 times and applies curse mark x1 to 1 target. Additionally, if the target is a boss, deals increased damage by 50%.',extra:'The curse lasts for 3 seconds, and the cursed targets receive additional damage equal to the amount of dark power received per 1 curse.'},
    4:{name:'Divine Strike',rarity:'Normal',attribute:'Divine',icon:'solar',cooldown:15,mana:50,description:'Deals damage equal to 150% of ATK to targets within range, and deals 30% increased damage if the target is a normal monster.'},
    15:{name:'Mana Eruption',rarity:'Rare',attribute:'Non-attribute',icon:'mine',cooldown:10,mana:60,description:'Releases mana, dealing damage equal to 150% of ATK to targets within range 3 times.'},
  };
  function demiInitial(){return {version:1,selected:0,filter:'All',tab:'Enhance',preset:0,view:'skill',level:1,copies:2,tickets:5,rubies:1700,presets:[{dark:[0,1,null,null],divine:[4,0,null,null]},...Array.from({length:4},()=>({dark:[null,null,null,null],divine:[null,null,null,null]}))]};}
  globalThis.ExactMagicGames.demigod={name:'데미갓 키우기',width:960,height:540,sources:demigodSources,
    mount(root,saved,api){
      let s=saved?.version===1&&saved.presets?.length===5?clone(saved):demiInitial(),equipOpen=false;
      const allIcons=['orb','blast','curse','lance','solar','ice_shard','thorns','dragon','beam','heal','curse','haste','frost','shield','meteor','mine','whirl','stone','meteor','ice_shard'];
      const item=i=>demiKnown[i]||{name:'',rarity:i<10?'Normal':'Rare',attribute:['Non-attribute','Non-attribute','Darkness','Darkness','Divine'][i%5],icon:allIcons[i]};
      const level=i=>i===0?s.level:1;
      const copies=i=>i===0?s.copies:i===3||i===15?1:0;
      const cost=i=>i===0&&s.level===2?4:2;
      const picture=i=>`<img src="${api.icon(item(i).icon)}" alt="">`;
      const active=()=>s.presets[s.preset];
      const eq=i=>active().dark.includes(i)||active().divine.includes(i);
      function changed(){api.changed(clone(s));}
      function scene(){api.scene(s.view==='summon'?'demigod-summon':s.tab==='Collection'?'demigod-collection':equipOpen?(item(s.selected).attribute==='Darkness'?'demigod-restricted':'demigod-equip'):s.selected===3?'demigod-cursed':s.selected===15?'demigod-mana':s.selected===4?'demigod-divine':s.selected===0&&s.level===2?'demigod-strike-after':'demigod-strike-before');}
      function cells(ids){return ids.map(i=>`<button class="d-cell ${s.selected===i?'d-selected':''} ${demiKnown[i]?'':'d-unverified'}" data-d-select="${i}">${picture(i)}<span class="d-grade">${item(i).rarity}</span>${eq(i)?'<b class="d-equipped">E</b>':''}<b class="d-lv">LV.${level(i)}</b><span class="d-meter"><i style="width:${Math.min(100,copies(i)/cost(i)*100)}%"></i><b>${copies(i)}/${cost(i)}</b></span></button>`).join('');}
      function miniSlots(kind,editable=false){return [...active()[kind],...Array(4).fill('locked')].map((id,i)=>id==='locked'?`<span class="d-mini d-lock">▣${editable?`<small>Awakening<br>Stage ${i-2}</small>`:''}</span>`:`<button class="d-mini ${editable&&item(s.selected).attribute!=='Non-attribute'&&((kind==='dark'&&item(s.selected).attribute!=='Darkness')||(kind==='divine'&&item(s.selected).attribute!=='Divine'))?'d-denied':''}" ${editable?`data-d-slot="${kind}:${i}"`:'data-d-equip'}>${id===null?'+':picture(id)}${editable&&item(s.selected).attribute!=='Non-attribute'&&((kind==='dark'&&item(s.selected).attribute!=='Darkness')||(kind==='divine'&&item(s.selected).attribute!=='Divine'))?'<small>Cannot be<br>equipped</small>':''}</button>`).join('');}
      function equipDialog(){return `<div class="d-shade"><section class="d-equip-dialog"><h3>Currently Applied Preset: Preset ${s.preset+1}</h3><p>You can tap the slot to equip or change the skill.</p><div class="d-equip-columns">${[['dark','Dark Skill','Dark-Attribute','Darkness'],['divine','Divine Skill','Divine-Attribute','Divine']].map(([kind,title,attr])=>`<section><div class="d-emblem">◈</div><h4 class="${kind}">${title}</h4><p><b>${attr}</b> and Non-attribute skills can be equipped.</p><div class="d-dialog-slots">${miniSlots(kind,true)}</div></section>`).join('')}</div><button class="d-brown" data-d-confirm>Confirm</button></section></div>`;}
      function collection(){return `<div class="d-collections">${[11,12].map((n,row)=>`<section><div class="d-collection-cards">${Array.from({length:5},(_,i)=>`<div>${picture(10+row*5+i)}<small>LV.${[[4,3,4,4,4],[1,1,2,2,2]][row][i]}/5</small></div>`).join('')}<button disabled>Enhance<br>Collection</button></div><div class="d-collection-title">Skill Collection ${n} LV.1 <b>${row?'Max HP':'ATK'} ×60% ▶ ×120%</b></div></section>`).join('')}<section><div class="d-collection-cards">${[['blast',2],['beam',2],['solar',2],['lance',1],['meteor',2]].map(([icon,lv])=>`<div><img src="${api.icon(icon)}" alt=""><small>LV.${lv}/5</small></div>`).join('')}<button disabled>Enhance<br>Collection</button></div></section></div>`;}
      function render(){
        const d=item(s.selected),ids=Array.from({length:20},(_,i)=>i).filter(i=>s.filter==='All'||item(i).attribute===s.filter);
        const description=s.selected===0&&s.level===2?d.description.replace('150%','165%'):d.description;
        const top=`<header class="d-header"><b>⛤ Skill</b><span>⟐ 0</span><button data-d-close aria-label="스킬 창 닫기">×</button></header><div class="d-top"><span>Skill</span><div class="d-presets">${[0,1,2,3,4].map(p=>`<button data-d-preset="${p}" class="${s.preset===p?'active':''}">${String(p+1).padStart(2,'0')}</button>`).join('')}</div><div class="d-filters">${['All','Non-attribute','Divine','Darkness'].map(f=>`<button data-d-filter="${f}" class="${s.filter===f?'active':''}">${f}</button>`).join('')}</div><button class="d-gold" data-d-enhance-all>Enhance all</button></div>`;
        const detail=`<section class="d-detail"><div class="d-detail-tabs"><button data-d-tab="Enhance" class="${s.tab==='Enhance'?'active':''}">Enhance</button><button data-d-tab="Dismantle" class="${s.tab==='Dismantle'?'active':''}">Dismantle</button><button class="d-gold" data-d-tab="Collection">Skill Collection</button></div>${s.tab==='Collection'?collection():`<div class="d-skill-detail"><div class="d-selected-card">${picture(s.selected)}<small>${d.rarity}</small><b>${d.attribute}</b><em>LV.${level(s.selected)}</em><span>${copies(s.selected)}/${cost(s.selected)}</span></div><div class="d-skill-text"><h3>${escape(d.name)}</h3><p>Skill Attribute: <b>${d.attribute}</b><br>Cooldown Time: <strong>${d.cooldown||'—'} sec</strong><br>Mana Cost: ${s.selected===0&&s.level===2?40:d.mana||'—'}</p><p>${escape(description||'')}</p>${d.extra?`<p class="d-extra">(${escape(d.extra)})</p>`:''}</div><div class="d-detail-actions"><button data-d-enhance ${s.selected===0&&s.level===1&&s.copies>=2&&s.tab==='Enhance'?'':'disabled'}>${s.tab==='Dismantle'?'Dismantle':'Enhance Skill'}<small>◆ ${cost(s.selected)}</small></button><button class="d-gold" data-d-equip>Equip Skill</button></div></div><div class="d-loadouts"><div><b class="dark">◉ Equip Dark Skill</b>${miniSlots('dark')}</div><div><b class="divine">◉ Equip Divine Skill</b>${miniSlots('divine')}</div></div>`}</section>`;
        const summon=`<div class="d-summon"><header><b>⛤ Summon</b><span>♦ ${s.rubies} <i>▣ ${s.tickets}</i></span><button data-d-skill>×</button></header><div class="d-summon-tabs"><button disabled>Equipment<br>Summon</button><button class="active">Summon<br>Skill</button></div><p>Through skill summon you can get various skills. ◇</p><div class="d-summon-book">${picture(4)}</div><div class="d-summon-actions"><button data-d-summon-disabled>Summon x1<br><small>▶ 5/5</small></button><button data-d-summon-disabled>Summon x1<br><small>▣ 1</small></button><button disabled>Summon x20<br><small>♦ 4000</small></button><button data-d-summon-disabled>Summon All<br><small>▣ ${s.tickets}</small></button></div></div>`;
        root.innerHTML=`<div class="d-frame ${s.tab==='Collection'||s.selected===4&&s.view!=='summon'?'d-photo':''}"><div class="d-window">${s.view==='summon'?summon:top+`<div class="d-body">${detail}<section class="d-list"><div class="d-grid">${cells(ids)}</div><footer>When a skill is fully enhanced, individual<br>dismantling or collective dismantling is possible.<button class="d-gold" data-d-dismantle-all>Dismantle all</button></footer></section></div>`}${equipOpen?equipDialog():''}</div></div>`;
        scene();
      }
      function enhance(all=false){if((all||s.selected===0)&&s.level===1&&s.copies>=2){s.copies-=2;s.level=2;api.note('영상에서 확인한 Strike Lv1→2,중복2권 소비,0/4,150%→165%,마나40 유지를 그대로 반영했습니다. 이후 계수와 단계별 비용은 외삽하지 않았습니다.');changed();render();}}
      function setScene(id){
        if(id==='demigod-strike-before'){s=demiInitial();equipOpen=false;}
        if(id==='demigod-strike-after'){s=demiInitial();s.level=2;s.copies=0;equipOpen=false;}
        if(['demigod-cursed','demigod-mana','demigod-divine'].includes(id)){s=demiInitial();s.level=2;s.copies=0;s.filter=id==='demigod-divine'?'Divine':'All';s.selected=id==='demigod-cursed'?3:id==='demigod-mana'?15:4;s.view='skill';s.tab='Enhance';equipOpen=false;}
        if(id==='demigod-equip'||id==='demigod-restricted'){s=demiInitial();s.level=2;s.copies=0;s.selected=id==='demigod-restricted'?3:0;s.view='skill';equipOpen=true;}
        if(id==='demigod-collection'){s.view='skill';s.tab='Collection';equipOpen=false;}
        if(id==='demigod-summon'){s.view='summon';equipOpen=false;}
        changed();render();
      }
      root.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
        if(b.dataset.dSelect!==undefined){const id=+b.dataset.dSelect;if(!demiKnown[id]){api.note('이 카드의 원본 이름과 상세를 식별하지 못해 임의 이름이나 계수를 넣지 않았습니다. 확인한 Strike,Cursed Slash,Divine Strike,Mana Eruption을 선택할 수 있습니다.');return;}s.selected=id;}
        else if(b.dataset.dFilter){s.filter=b.dataset.dFilter;}
        else if(b.dataset.dPreset!==undefined){api.note('프리셋5개 버튼 위치는 확인했습니다. 다른 프리셋을 누른 뒤 적용되는 시점과 확인창 여부를 직접 확보하지 못해 촬영된 프리셋1을 유지합니다.');return;}
        else if(b.dataset.dTab){s.tab=b.dataset.dTab;}
        else if(b.hasAttribute('data-d-enhance')||b.hasAttribute('data-d-enhance-all')){enhance(b.hasAttribute('data-d-enhance-all'));return;}
        else if(b.hasAttribute('data-d-equip'))equipOpen=true;
        else if(b.dataset.dSlot){const [kind,pos]=b.dataset.dSlot.split(':'),attr=item(s.selected).attribute;if(attr!=='Non-attribute'&&((kind==='dark'&&attr!=='Darkness')||(kind==='divine'&&attr!=='Divine')))return;const row=active()[kind],existing=row.indexOf(s.selected);if(existing>=0)row[existing]=null;row[+pos]=s.selected;equipOpen=false;}
        else if(b.hasAttribute('data-d-confirm'))equipOpen=false;
        else if(b.hasAttribute('data-d-skill'))s.view='skill';
        else if(b.hasAttribute('data-d-close')){api.note('마법 부분만 재현하므로 스킬 창 바깥 게임 화면은 이번 체험에 포함하지 않았습니다.');return;}
        else if(b.hasAttribute('data-d-dismantle-all')){api.note('원본은 만렙 스킬만 분해합니다. 현재 스냅샷에는 만렙 스킬이 없어 소비하지 않습니다. 분해 교환 비율은 미확인입니다.');return;}
        else if(b.hasAttribute('data-d-summon-disabled')){api.note('실제 소환 버튼 분량과 가격은 화면과 일치합니다. 소환 결과 화면은 확보하지 못해 임의 결과 연출과 아이템 지급을 추가하지 않았습니다.');return;}
        changed();render();};
      render();api.note('2023 iJavi 실제 영상의 강화 가능한 Strike2/2 장면을 재현했습니다.4개 식별 스킬만 상세를 검증했으며 다른 타일의 임의 이름과 효과는 만들지 않았습니다. 소환 결과와 전체 단계 비용은 확인 범위 밖입니다.');
      return {snapshot:()=>clone(s),reset(){s=demiInitial();equipOpen=false;changed();render();},setScene,destroy(){root.onclick=null;root.onchange=null;}};
    }};
})();
