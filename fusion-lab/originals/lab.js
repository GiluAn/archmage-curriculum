(() => {
  'use strict';
  const ids=['rabbit','soul','slime','demigod','mushroom'],$=s=>document.querySelector(s),escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const asset=path=>globalThis.ExactMagicAssets?.[path]||path;
  const iconMap={orb:'../img/spell-orb.webp',frost:'../img/spell-frost.webp',blast:'../img/spell-blast.webp',shield:'../img/spell-shield.webp',haste:'../compare/haste.webp',curse:'../img/spell-star.webp',lightning:'../img/spell-lightning.webp',chain:'../img/spell-lightning.webp',whirl:'../img/spell-whirl.webp',blackhole:'../img/spell-whirl.webp',meteor:'../img/spell-fireball.webp',fireball:'../img/spell-fireball.webp',lance:'../img/spell-star.webp',firebolt:'../compare/firebolt.webp',ice_shard:'../compare/ice-shard.webp',stone:'../compare/stone.webp',heal:'../compare/heal.webp',thorns:'../compare/thorns.webp',familiar:'../compare/familiar.webp',beam:'../compare/beam.webp',mine:'../compare/mine.webp',thunderstorm:'../compare/thunderstorm.webp',dragon:'../compare/dragon.webp',solar:'../compare/solar.webp',comet:'../compare/comet.webp'};
  Object.assign(iconMap,{windstep:iconMap.haste,poison:iconMap.whirl,mana_barrier:iconMap.shield,timewarp:iconMap.haste,blood_orb:iconMap.orb,comet_shards:iconMap.comet,ice_spikes:iconMap.stone,blizzard:iconMap.frost,moonlight:iconMap.solar,phoenix:iconMap.dragon,judgment:iconMap.thunderstorm});
  let current='rabbit',instance=null,game=null,sourceId='',activeSceneId='',sourceRecord=null,view=innerWidth<900?'play':'both',token=0,resizeFrame=0;
  const key=id=>'original-magic-20261205-'+id;
  function write(model){try{localStorage.setItem(key(current),JSON.stringify({model,sourceId}));}catch{}}
  function read(id){try{return JSON.parse(localStorage.getItem(key(id)))}catch{return null}}
  function fit(){
    if(!game)return;const native=$('#game-root'),vp=$('#stage-viewport');const w=vp.clientWidth;
    if(w){let scale=w/game.width;
      if(document.fullscreenElement)scale=Math.min(scale,(innerHeight-110)/game.height);
      scale=Math.max(.1,scale);native.style.width=game.width+'px';native.style.height=game.height+'px';native.style.transform=`scale(${scale})`;native.style.left=Math.max(0,(w-game.width*scale)/2)+'px';vp.style.height=Math.ceil(game.height*scale)+'px';}
    const sourceStage=$('#source-stage'),image=$('#source-image'),crop=sourceRecord?.crop,sw=sourceStage.clientWidth;
    if(sw&&crop&&crop.width>0&&crop.height>0){const ss=sw/crop.width;sourceStage.style.height=Math.ceil(crop.height*ss)+'px';Object.assign(image.style,{position:'absolute',width:image.naturalWidth*ss+'px',height:image.naturalHeight*ss+'px',left:-crop.x*ss+'px',top:-crop.y*ss+'px',objectFit:'fill'});sourceStage.dataset.crop='true';}
    else if(sw){sourceStage.style.height=Math.ceil(sw*game.height/game.width)+'px';Object.assign(image.style,{position:'static',width:'100%',height:'100%',left:'',top:'',objectFit:'contain'});delete sourceStage.dataset.crop;}
    $('#ratio').textContent=`원본 비율 ${game.width}×${game.height}`;
  }
  function changeView(next){view=next;$('.comparison').dataset.view=view;document.querySelectorAll('[data-view]').forEach(b=>{if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',b.dataset.view===view)});fit();requestAnimationFrame(fit);}
  function source(id){
    const records=game?.sources||[],s=records.find(s=>s.id===id)||records[0];if(!s)return;sourceId=s.id;sourceRecord=s;
    $('#source-image').src=asset(s.image);$('#source-image').alt=game.name+' '+s.label+' 실제 화면';$('#source-title').textContent=game.name+' / '+s.label;$('#source-link').href=s.url||'#';$('#source-note').textContent=s.note||'';
    $('#source-scenes').innerHTML=records.map(r=>`<button data-source-choice="${escape(r.id)}" aria-pressed="${r.id===sourceId}">${escape(r.label)}</button>`).join('');
    if(instance)write(instance.snapshot());fit();
  }
  function mount(id,{fresh=false}={}){
    if(!ids.includes(id))id='rabbit';if(instance){write(instance.snapshot());instance.destroy?.();instance=null;}token++;const active=token;current=id;game=globalThis.ExactMagicGames?.[id];
    const root=$('#game-root');root.innerHTML='';root.onclick=null;root.onchange=null;root.dataset.game=id;$('#result-note').textContent='';
    document.querySelectorAll('[data-game-choice]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.gameChoice===id));
    if(!game){root.innerHTML='<p class="pending">원작 재현 화면을 준비하고 있습니다.</p>';return;}
    const saved=fresh?null:read(id),savedSourceId=saved?.sourceId;sourceId=savedSourceId||game.sources?.[0]?.id||'';
    $('#experience-title').textContent=game.name;
    $('#evidence-list').innerHTML='<ul>'+game.sources.map(s=>`<li><a href="${escape(s.url||'#')}" target="_blank" rel="noopener">${escape(s.label)}</a> / ${escape(s.note||'')}</li>`).join('')+'</ul>';
    const api={changed(model){if(active===token)write(model)},scene(id){if(active===token){activeSceneId=id;source(id);if([...$('#scene-loader').options].some(option=>option.value===id))$('#scene-loader').value=id}},icon(name){return asset(iconMap[name]||iconMap.orb)},note(text){if(active===token)$('#result-note').textContent=text},format(n){return Number(n).toLocaleString('ko-KR')}};
    instance=game.mount(root,saved?.model??null,api);source(savedSourceId||sourceId);write(instance.snapshot());changeView(view);const playableScenes=game.sources.filter(s=>!s.referenceOnly);$('#scene-loader-label').hidden=typeof instance.setScene!=='function'||!playableScenes.length;$('#scene-loader').innerHTML=playableScenes.map(s=>`<option value="${escape(s.id)}">${escape(s.label)}</option>`).join('');$('#scene-loader').value=playableScenes.some(s=>s.id===activeSceneId)?activeSceneId:playableScenes[0]?.id||'';
    try{history.replaceState(null,'','#game='+id)}catch{}
  }
  document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.gameChoice){if(b.dataset.gameChoice!==current)mount(b.dataset.gameChoice);return}if(b.dataset.view){changeView(b.dataset.view);return}if(b.dataset.sourceChoice){source(b.dataset.sourceChoice);return}});
  $('#guide').onclick=()=>{$('#help-title').textContent='원본과 비교하는 방법';$('#help-content').innerHTML='<p>원본에서 보이는 마법 목록, 상세, 성장과 장착 동작을 오른쪽에서 직접 눌러봅니다. 게임을 바꾸면 해당 원작의 규칙과 화면이 함께 바뀝니다.</p><p>원본 장면 버튼은 참고 이미지만 바꿉니다. 동작 화면에서 행동할 때에는 그에 대응하는 참고 장면이 표시됩니다.</p><p>가로 화면 원작은 휴대폰을 가로로 돌리거나 체험 크게 보기를 사용하면 원래 배치로 볼 수 있습니다. 확대 보기와 원본 비율 유지는 비교 도구이며 원작 버튼에 포함되지 않습니다.</p><p>복제하지 않은 그림과 아직 확인하지 못한 규칙은 화면 아래에 표시합니다. 재현 범위의 촬영 버전과 출처도 확인할 수 있습니다.</p>';$('#help-modal').showModal()};
  $('#help-close').onclick=()=>$('#help-modal').close();
  $('#source-image').onload=fit;
  $('#scene-loader').onchange=e=>{if(instance?.setScene){instance.setScene(e.target.value);source(e.target.value);write(instance.snapshot())}};
  $('#reset').onclick=()=>{try{localStorage.removeItem(key(current))}catch{}mount(current,{fresh:true})};
  $('#fullscreen').onclick=async()=>{changeView('play');try{await $('#experience-panel').requestFullscreen();if(screen.orientation?.lock)try{await screen.orientation.lock(game.width>game.height?'landscape':'portrait')}catch{}}catch{changeView('play')}fit()};
  $('#exit-fullscreen').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen()};
  new ResizeObserver(()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(fit)}).observe($('.comparison'));
  window.addEventListener('resize',fit);document.addEventListener('fullscreenchange',fit);
  window.addEventListener('hashchange',()=>{const id=new URLSearchParams(location.hash.slice(1)).get('game');if(ids.includes(id)&&id!==current)mount(id)});
  window.addEventListener('pagehide',()=>{if(instance)write(instance.snapshot())});
  const initial=new URLSearchParams(location.hash.slice(1)).get('game');mount(ids.includes(initial)?initial:'rabbit');
})();
