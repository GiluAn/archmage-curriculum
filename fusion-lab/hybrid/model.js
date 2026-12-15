(() => {
  'use strict';
  const C=globalThis.FiveCore;
  const fail=reason=>({ok:false,reason});
  function createState(){const state=C.createState();state.equipped.push('haste');return state;}
  function validState(state){
    if(!state||state.version!==1||!['gold','essence','gems','tickets','draws','revision'].every(key=>Number.isSafeInteger(state[key])&&state[key]>=0)||!state.inventory)return false;
    if(!C.spells.every(d=>{const e=state.inventory[d.id];return e&&typeof e.owned==='boolean'&&Number.isInteger(e.level)&&Number.isInteger(e.awaken)&&e.awaken>=0&&e.awaken<=5&&Number.isSafeInteger(e.copies)&&e.copies>=0&&(e.owned?e.level>=1&&e.level<=20+e.awaken*5:e.level===0&&e.awaken===0&&e.copies===0)}))return false;
    if(!Array.isArray(state.equipped)||state.equipped.length!==4)return false;
    const slots=state.equipped.filter(id=>id!==null);
    return new Set(slots).size===slots.length&&slots.every(id=>C.byId[id]&&state.inventory[id].owned);
  }
  function equip(state,id,slot){
    if(!Number.isInteger(slot)||slot<0||slot>=4)return fail('열린 장착 칸을 선택해 주세요.');
    return C.equip(state,id,slot);
  }
  function equipFirstFree(state,id){
    if(!C.byId[id]||!state.inventory[id]?.owned)return fail('획득한 마법만 장착할 수 있습니다.');
    if(state.equipped.includes(id))return fail('이미 장착한 마법입니다.');
    const slot=state.equipped.indexOf(null);
    return slot<0?{ok:false,needsSlot:true,reason:'교체할 장착 칸을 선택해 주세요.'}:equip(state,id,slot);
  }
  function unequip(state,id){
    const slot=state.equipped.indexOf(id);
    if(slot<0)return fail('장착 중인 마법만 해제할 수 있습니다.');
    state.equipped[slot]=null;state.revision++;
    return {ok:true,id,slot,reason:'마법 장착을 해제했습니다.'};
  }
  function batchAwaken(state){return C.applyBatch(state,C.batchPlan(state,C.spells.map(d=>d.id)));}
  function battleState(state){return {...state,equipped:state.equipped.filter(Boolean)};}
  globalThis.HybridModel={createState,validState,equip,equipFirstFree,unequip,batchAwaken,battleState};
})();
