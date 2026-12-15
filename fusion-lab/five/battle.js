(() => {
  'use strict';
  const C=globalThis.FiveCore, tau=Math.PI*2, windup=.17;
  const freezing=new Set(['blizzard','absolute_zero','ice_spikes']);
  const assets={};
  for(const [key,path] of Object.entries({ground:'../compare/grove.webp',mage:'../compare/battlemage.webp',monsters:'../compare/monsters.webp'})){
    const img=new Image();img.src=path;assets[key]=img;
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let state=C.createState(),mode='field',paused=reduced,clock=0,last=0,spawn=0,basic=0,serial=0;
  let enemies=[],effects=[],numbers=[],scheduled=[],cooldowns={},kills=0,totalDamage=0,shield=0,shieldUntil=0,haste=0,hasteUntil=0,rest=0;
  let hero={x:315,y:166,hp:100,cast:0,dash:0,dashDir:1};
  const lerp=(a,b,t)=>a+(b-a)*t;
  const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
  function hitInterval(stats){return stats.hits>1?(stats.duration>0?stats.duration/(stats.hits-1):.12):0;}
  function effectLife(stats){return Math.max(.7,windup+Math.max(stats.duration,(stats.hits-1)*hitInterval(stats))+(stats.damage?.12:0));}
  function hitState(stats,age){
    let count=0,active=false;
    for(let hit=0;hit<stats.hits;hit++){
      const elapsed=age-windup-hit*hitInterval(stats);
      if(elapsed>=0){count++;if(elapsed<.12)active=true;}
    }
    return {count,active};
  }
  function dot(ctx,x,y,r,c,alpha=1){ctx.save();ctx.globalAlpha=clamp(alpha);const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff4dd');g.addColorStop(.2,c);g.addColorStop(1,c+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();ctx.restore();}
  function ring(ctx,x,y,r,c,a=1){ctx.save();ctx.globalAlpha=clamp(a);ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,r,r*.45,0,0,tau);ctx.stroke();ctx.restore();}
  function shards(ctx,x,y,n,c,age,r){ctx.save();ctx.fillStyle=c;ctx.globalAlpha=clamp(1-age);for(let i=0;i<n;i++){const a=i*2.39996;const d=(.35+(i%5)/6)*r*age;ctx.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d*.7,2+i%3,2+i%2);}ctx.restore();}
  function background(ctx,t){
    ctx.fillStyle='#345247';ctx.fillRect(0,0,800,240);
    if(assets.ground.complete&&assets.ground.naturalWidth){ctx.globalAlpha=.82;ctx.drawImage(assets.ground,0,0,800,240);ctx.globalAlpha=1;}
    const g=ctx.createLinearGradient(0,0,0,240);g.addColorStop(0,'#091b2a66');g.addColorStop(1,'#0b242d22');ctx.fillStyle=g;ctx.fillRect(0,0,800,240);
    ctx.strokeStyle='#b9d4a512';ctx.lineWidth=1;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo((i*170-t*3)%950,55);ctx.lineTo((i*170-t*3)%950-80,230);ctx.stroke();}
  }
  function drawHero(ctx,x,y,t,casting,health=100,protect=0){
    ctx.fillStyle='#091c225e';ctx.beginPath();ctx.ellipse(x,y+3,19,6,0,0,tau);ctx.fill();
    const cast=casting>0,frame=cast?Math.min(9,Math.floor((.6-casting)/.06)):Math.floor(t*7)%8;
    ctx.imageSmoothingEnabled=false;
    if(assets.mage.complete&&assets.mage.naturalWidth)ctx.drawImage(assets.mage,clamp(frame,0,9)*56,(cast?3:0)*48,56,48,x-34,y-58,68,58);
    else{ctx.fillStyle='#aec5ed';ctx.fillRect(x-10,y-35,20,35);}
    if(protect>0){ctx.strokeStyle='#cbe7ffa0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y-25,29,38,0,0,tau);ctx.stroke();ring(ctx,x,y,30,'#cce8ff',.6);}
    ctx.fillStyle='#0e2130';ctx.fillRect(x-23,y-66,46,5);ctx.fillStyle='#92d7a2';ctx.fillRect(x-22,y-65,44*clamp(health/100),3);
    if(protect>0){ctx.fillStyle='#9fccec';ctx.fillRect(x-22,y-60,44*clamp(protect/50),2);}
  }
  function drawEnemy(ctx,e,t){
    const size=e.boss?85:43,x=e.x,y=e.y;
    ctx.fillStyle='#0b202166';ctx.beginPath();ctx.ellipse(x,y+1,size*.28,size*.09,0,0,tau);ctx.fill();
    ctx.save();if(e.hit>0){ctx.globalAlpha=.65;ctx.filter='brightness(2)';}
    if(assets.monsters.complete&&assets.monsters.naturalWidth)ctx.drawImage(assets.monsters,(Math.floor(t*5+e.id)%4)*48,0,48,48,x-size/2+(e.hit>0?3:0),y-size,size,size);
    else{ctx.fillStyle='#a2bd70';ctx.fillRect(x-12,y-25,24,25);}
    ctx.restore();ctx.fillStyle='#132b2d';ctx.fillRect(x-size*.32,y-size-7,size*.64,4);ctx.fillStyle=e.boss?'#e5a18a':'#c1d58e';ctx.fillRect(x-size*.32,y-size-7,size*.64*clamp(e.hp/e.max),3);
    if(e.slow>clock||e.freeze>clock)ring(ctx,x,y,size*.35,'#8ee6fb',.9);
    if(e.freeze>clock){ctx.strokeStyle='#cef6ff';ctx.lineWidth=2;ctx.strokeRect(x-size*.35,y-size,size*.7,size);}
    if(e.mark>clock){ctx.fillStyle='#e9b2ff';ctx.font='15px system-ui';ctx.textAlign='center';ctx.fillText('⌖',x,y-size-13);}
  }
  function bolt(ctx,points,color,width=2){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();}
  function paintEffect(ctx,fx,age){
    const d=C.byId[fx.id],a=clamp(age/fx.life),color=d.color,x=fx.x,y=fx.y,s=fx.awaken||0;
    ctx.save();ctx.globalAlpha=Math.max(clamp((1-a)*1.5),fx.stats.damage&&hitState(fx.stats,age).active?.9:0);
    const radius=(25+fx.stats.targets*5)*(1+s*.025);
    if(['orb','firebolt','ice_shard','lance','familiar'].includes(d.preview)){
      const n=fx.stats.hits;for(let i=0;i<n;i++){
        const launchAge=age-i*hitInterval(fx.stats);if(launchAge<0||launchAge>.5)continue;
        const p=clamp(launchAge/windup),px=lerp(fx.hx,x,p),py=lerp(fx.hy-25,y-22,p)+(i-(n-1)/2)*7;
        ctx.strokeStyle=color+'88';ctx.lineWidth=4+s;ctx.beginPath();ctx.moveTo(px-30,py);ctx.lineTo(px,py);ctx.stroke();
        if(d.preview==='lance'||d.preview==='ice_shard'){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(px+17,py);ctx.lineTo(px-10,py-5);ctx.lineTo(px-17,py);ctx.lineTo(px-10,py+5);ctx.fill();}else dot(ctx,px,py,12+s*2,color,.9);
      }
    }else if(['chain','thunderstorm'].includes(d.preview)){
      const targets=fx.points||[[x,y]];for(let i=0;i<targets.length;i++){
        const [tx,ty]=targets[i],sx=d.preview==='chain'?(i?targets[i-1][0]:fx.hx):tx-25,sy=d.preview==='chain'?(i?targets[i-1][1]-20:fx.hy-25):20;
        bolt(ctx,[[sx,sy],[(sx+tx)/2+Math.sin(age*50+i)*18,(sy+ty)/2-12],[tx,ty-20]],'#e8f5ff',2+s*.5);dot(ctx,tx,ty-20,22,color,.75);
      }
    }else if(d.preview==='beam'){
      ctx.strokeStyle=color+'55';ctx.lineWidth=17+s*2;ctx.beginPath();ctx.moveTo(fx.hx,fx.hy-26);ctx.lineTo(x+60,y-26);ctx.stroke();ctx.strokeStyle='#e4f7ff';ctx.lineWidth=4;ctx.stroke();
    }else if(['shield','heal','haste','curse'].includes(d.preview)&&d.role!=='mobility'){
      const tx=d.preview==='curse'?x:fx.hx,ty=d.preview==='curse'?y:fx.hy;
      ring(ctx,tx,ty,24+a*30,color,1-a*.6);dot(ctx,tx,ty-30,22,color,.4);for(let i=0;i<5+s;i++)dot(ctx,tx+Math.sin(i*2+age*3)*26,ty-10-a*40-(i%3)*9,3,color,.6);
    }else if(['blackhole','whirl'].includes(d.preview)){
      const spin=age*9;for(let i=0;i<3+s;i++){ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y-15,(radius+i*3)*(1-a*.4),14+i*6,spin+i,0,Math.PI*1.5);ctx.stroke();}dot(ctx,x,y-14,17,color,.6);
    }else if(['frost','blizzard'].includes(d.preview)){
      ring(ctx,x,y,radius*(.6+a*.5),color,.8);for(let i=0;i<7+s;i++){const angle=i*tau/(7+s),px=x+Math.cos(angle)*radius*.7,py=y-20+Math.sin(angle)*radius*.4;bolt(ctx,[[px-4,py+14],[px,py-12],[px+4,py+14]],'#d1f7ff',2);}
    }else if(['meteor','comet','solar','dragon'].includes(d.preview)){
      if(a<.48){const px=x-110+a*220,py=y-160+a*300;ctx.strokeStyle=color+'88';ctx.lineWidth=12+s*2;ctx.beginPath();ctx.moveTo(px-40,py-60);ctx.lineTo(px,py);ctx.stroke();dot(ctx,px,py,22+s*3,color,.8);}
      dot(ctx,x,y-20,radius*(.5+a),color,.7);ring(ctx,x,y,radius*(.6+a),color,1-a);shards(ctx,x,y-15,12+s*5,color,a,radius*1.6);
      if(d.preview==='dragon'){ctx.strokeStyle=color;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(fx.hx,fx.hy-30);ctx.quadraticCurveTo((fx.hx+x)/2,fx.hy-60,x,y-20);ctx.stroke();}
    }else if(['stone','thorns'].includes(d.preview)){
      for(let i=0;i<Math.max(3,fx.stats.targets);i++){const px=x+(i-(fx.stats.targets-1)/2)*18;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(px-7,y);ctx.lineTo(px,y-25-Math.sin(a*Math.PI)*16);ctx.lineTo(px+7,y);ctx.fill();}
    }else if(d.preview==='mine'){
      ring(ctx,x,y,radius,color,.9);dot(ctx,x,y-12,radius*(a<.4?.2:1),color,.8);shards(ctx,x,y,10+s*4,color,a,radius);
    }else{ring(ctx,x,y,radius,color,.9);dot(ctx,x,y-15,radius*.6,color,.6);}
    if(fx.stats.damage&&hitState(fx.stats,age).active)for(const [tx,ty] of fx.points||[[x,y]]){ring(ctx,tx,ty,18,color,.9);dot(ctx,tx,ty-18,16,color,.65);}
    if(s>=3)ring(ctx,x,y,radius*1.1,'#ffedd0',.5*(1-a));
    shards(ctx,x,y-10,3+s*3,color,a,35+s*9);ctx.restore();
  }
  function addEnemy(){
    const boss=mode==='boss'&&enemies.every(e=>!e.boss);
    const n=serial++,angle=(n*2.39996)%tau;
    const initial=[[530,175],[660,130],[90,185]][n];
    const x=boss?625:initial?initial[0]:n%4===0?-30:n%4===1?830:400+Math.cos(angle)*380;
    const y=boss?181:initial?initial[1]:110+((n*37)%104);
    const max=boss?2400:75+(n%4)*15;
    enemies.push({id:n,x,y,max,hp:max,boss,speed:boss?0:17+n%7,attack:0,slow:0,freeze:0,mark:0,hit:0});
  }
  function targetList(id,stats){
    const d=C.byId[id];const sorted=[...enemies].sort((a,b)=>['lance','judgment','curse'].includes(id)?b.hp-a.hp:Math.hypot(a.x-hero.x,a.y-hero.y)-Math.hypot(b.x-hero.x,b.y-hero.y));
    return sorted.slice(0,stats.targets);
  }
  function applyHit(id,stats,targets,hit){
    for(const e of targets){
      if(!enemies.includes(e))continue;
      const amount=Math.round(stats.damage*.18*(e.mark>clock?1+(e.markValue||10)/100:1));
      e.hp-=amount;e.hit=.12;totalDamage+=amount;
      numbers.push({x:e.x+(hit%3-1)*8,y:e.y-36,text:String(amount),age:0,color:C.byId[id].color});
      if(e.hp<=0){kills++;enemies=enemies.filter(x=>x!==e);shardsEffect(e,id);}
    }
  }
  function shardsEffect(e,id){effects.push({id,x:e.x,y:e.y,hx:hero.x,hy:hero.y,awaken:state.inventory[id].awaken,stats:C.stats(state,id),age:.45,life:.7,points:[[e.x,e.y]]});}
  function cast(id){
    const d=C.byId[id],stats=C.stats(state,id),targets=targetList(id,stats),target=targets[0]||{x:hero.x+120,y:hero.y};
    const item=state.inventory[id];hero.cast=.6;
    effects.push({id,x:target.x,y:target.y,hx:hero.x,hy:hero.y,awaken:item.awaken,stats,points:targets.map(e=>[e.x,e.y]),age:0,life:effectLife(stats)});
    if(stats.shield){shield+=stats.shield;shieldUntil=clock+stats.duration;}
    if(stats.heal){hero.hp=Math.min(100,hero.hp+stats.heal);numbers.push({x:hero.x,y:hero.y-44,text:'+'+Math.round(stats.heal),age:0,color:'#a9edbb'});}
    if(d.role==='support'){
      if(id==='curse'){if(targets[0]){targets[0].mark=clock+stats.duration;targets[0].markValue=stats.buff;}}
      else{haste=stats.buff;hasteUntil=clock+stats.duration;}
    }
    if(d.role==='control')for(const e of targets){if(freezing.has(id))e.freeze=clock+stats.duration;else e.slow=clock+stats.duration;if(id==='blackhole'){e.x=lerp(e.x,target.x,.55);e.y=lerp(e.y,target.y,.4);}}
    if(d.role==='mobility'){hero.dash=.65;hero.dashDir=target.x>hero.x?1:-1;}
    if(stats.damage)for(let hit=0;hit<stats.hits;hit++){
      scheduled.push({at:clock+windup+hit*hitInterval(stats),id,stats,targets,hit});
    }
  }
  function step(dt){
    clock+=dt;if(rest>0){rest-=dt;if(rest<=0){hero.hp=100;enemies=[];spawn=0;}return;}
    spawn-=dt;if(spawn<=0&&enemies.length<(mode==='boss'?4:12)){addEnemy();spawn=mode==='boss'?2.4:.85;}
    if(hasteUntil<clock)haste=0;if(shieldUntil<clock)shield=0;
    hero.cast=Math.max(0,hero.cast-dt);hero.dash=Math.max(0,hero.dash-dt);
    const home=315+Math.sin(clock*.7)*22;
    hero.x=lerp(hero.x,home+(hero.dash>0?Math.sin(hero.dash/.65*Math.PI)*75*hero.dashDir:0),Math.min(1,dt*5));hero.y=166+Math.sin(clock*.9)*12;
    for(const e of enemies){
      e.hit=Math.max(0,e.hit-dt);const dx=hero.x-e.x,dy=hero.y-e.y,d=Math.hypot(dx,dy),slow=e.freeze>clock?0:e.slow>clock?.15:1;
      if(!e.boss&&d>48){e.x+=dx/d*e.speed*dt*slow;e.y+=dy/d*e.speed*dt*slow;}
      e.attack-=dt;if((d<63||e.boss)&&e.attack<=0){e.attack=e.boss?2.7:1.8;let damage=e.boss?12:2.8;const absorbed=Math.min(shield,damage);shield-=absorbed;damage-=absorbed;hero.hp=Math.max(0,hero.hp-damage);if(damage>0)numbers.push({x:hero.x,y:hero.y-38,text:'−'+Math.round(damage),age:0,color:'#f3a295'});}
    }
    if(hero.hp<=0){rest=2.5;shield=0;effects=[];scheduled=[];return;}
    basic-=dt;if(basic<=0&&enemies.length){basic=.85;const target=targetList('orb',{targets:1})[0];target.hp-=12;target.hit=.1;if(target.hp<=0){enemies=enemies.filter(e=>e!==target);kills++;}}
    state.equipped.forEach((id,i)=>{cooldowns[id]=(cooldowns[id]??(.3+i*.7))-dt*(1+haste/100);if(cooldowns[id]<=0){cast(id);cooldowns[id]=C.stats(state,id).cooldown;}});
    for(const event of scheduled.filter(e=>e.at<=clock))applyHit(event.id,event.stats,event.targets,event.hit);scheduled=scheduled.filter(e=>e.at>clock);
    for(const e of effects)e.age+=dt;effects=effects.filter(e=>e.age<e.life);
    for(const n of numbers)n.age+=dt;numbers=numbers.filter(n=>n.age<.85);
  }
  function drawBattle(canvas){
    const ctx=canvas.getContext('2d');ctx.clearRect(0,0,800,240);background(ctx,clock);
    const all=[...enemies,{hero:true,y:hero.y}].sort((a,b)=>a.y-b.y);for(const e of all)e.hero?drawHero(ctx,hero.x,hero.y,clock,hero.cast,hero.hp,shield):drawEnemy(ctx,e,clock);
    for(const fx of effects)paintEffect(ctx,fx,fx.age);
    ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.lineWidth=3;for(const n of numbers){ctx.globalAlpha=clamp(1-n.age/.85);ctx.strokeStyle='#182b36';ctx.fillStyle=n.color;ctx.strokeText(n.text,n.x,n.y-n.age*29);ctx.fillText(n.text,n.x,n.y-n.age*29);}ctx.globalAlpha=1;
    if(rest>0){ctx.fillStyle='#12232e99';ctx.fillRect(0,0,800,240);ctx.font='bold 15px system-ui';ctx.fillStyle='#e8dec4';ctx.fillText('자동 재정비 후 사냥을 이어갑니다',400,125);}
    if(paused){ctx.fillStyle='#0b1e2b66';ctx.fillRect(0,0,800,240);ctx.font='bold 14px system-ui';ctx.fillStyle='#e3e0cd';ctx.fillText('자동사냥 일시정지',400,125);}
  }
  function drawPreview(canvas,t){
    const id=canvas.dataset.preview;if(!C.byId[id])return;
    const a=canvas.dataset.awaken===undefined?state.inventory[id].awaken:Number(canvas.dataset.awaken),stats=C.stats(state,id,a),ctx=canvas.getContext('2d');
    ctx.save();ctx.scale(canvas.width/800,canvas.height/240);background(ctx,t);const phase=t%8,age=phase-.4,timing=hitState(stats,age),control=C.byId[id].role==='control'&&age>=0&&age<stats.duration;
    const enemiesPreview=Array.from({length:8},(_,i)=>{
      const targeted=i<stats.targets;
      return {id:i,x:450+(i%4)*60,y:140+Math.floor(i/4)*44,hp:100-(targeted?Math.min(90,timing.count*Math.min(18,stats.damage*.02)):0),max:100,hit:targeted&&stats.damage&&timing.active?.1:0,slow:targeted&&control&&!freezing.has(id)?clock+1:0,freeze:targeted&&control&&freezing.has(id)?clock+1:0};
    });
    for(const e of enemiesPreview)drawEnemy(ctx,e,t);
    const previewHp=stats.heal?Math.min(100,55+(phase>.5?stats.heal:0)):100;
    drawHero(ctx,155,174,t,phase>.1&&phase<.7?.6-phase+.1:0,previewHp,stats.shield&&phase>.5&&phase<.5+stats.duration?stats.shield:0);
    if(age>=0&&age<effectLife(stats))paintEffect(ctx,{id,x:450,y:140,hx:155,hy:174,awaken:a,stats,points:enemiesPreview.slice(0,stats.targets).map(e=>[e.x,e.y]),life:effectLife(stats)},age);
    ctx.fillStyle='#d5e6e0';ctx.font='12px system-ui';ctx.textAlign='left';ctx.fillText(stats.damage?`${stats.targets}대상 × ${stats.hits}타 / 주기${stats.cooldown}초`:`지속${stats.duration}초 / 주기${stats.cooldown}초`,14,228);ctx.restore();
  }
  let metricTimer=0;
  function frame(now){
    const dt=Math.min(.04,(now-(last||now))/1000);last=now;if(!paused)step(dt);
    const canvas=document.querySelector('#battle');if(canvas)drawBattle(canvas);
    const t=paused?1.3:clock;
    document.querySelectorAll('canvas[data-preview]').forEach(c=>{if(c.getClientRects().length)drawPreview(c,t)});
    metricTimer+=dt;if(metricTimer>.4){metricTimer=0;const el=document.querySelector('#combat-metric');if(el)el.textContent=`처치 ${kills} / 최근 전투 피해 ${Math.round(totalDamage).toLocaleString()} / 체력 ${Math.round(hero.hp)}%`;const status=document.querySelector('#combat-status');if(status)status.textContent=rest>0?'자동 재정비 중':paused?'일시정지':mode==='boss'?'보스 자동 돌파':'자동사냥 중';}
    requestAnimationFrame(frame);
  }
  globalThis.FiveBattle={setContext(next){if(next.state)state=next.state;if(next.mode&&next.mode!==mode){mode=next.mode;this.reset();}},reset(){clock=0;last=0;spawn=.85;basic=0;serial=0;metricTimer=0;enemies=[];effects=[];numbers=[];scheduled=[];cooldowns={};kills=0;totalDamage=0;shield=0;shieldUntil=0;haste=0;hasteUntil=0;rest=0;hero={x:315,y:166,hp:100,cast:0,dash:0,dashDir:1};for(let i=0;i<3;i++)addEnemy();},toggle(){paused=!paused;return paused;},paused(){return paused;},getMetrics(){return {kills,totalDamage,hp:hero.hp,mode,paused,activeSpells:[...state.equipped]};}};
  globalThis.FiveBattle.reset();
  requestAnimationFrame(frame);
})();
