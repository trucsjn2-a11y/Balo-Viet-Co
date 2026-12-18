const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};
 const base=clone(state.meta);
 function start(){state.meta=clone(base);newRun(true,'sword');let r=current();r.blessingPending=false;return r;}
 for(const npc of FRIENDLY_NPCS){
  for(let choice=0;choice<2;choice++){
   const r=start();const n=r.nodes[1];n.type='event';r.activeNode=1;r.npcSeen=FRIENDLY_NPCS.filter(x=>x.id!==npc.id).map(x=>x.id);
   r.phase='event';r.event=friendlyEvent(r);assert.equal(r.event.npcId,npc.id);assert(fs.existsSync(rivalImage(npc)));
   const c=r.event.choices[choice],gold=r.gold;chooseEvent(choice);assert(heroOpen(SECTS.findIndex(h=>h.id===npc.hero)));assert(r.npcSeen.includes(npc.id));
   if(c.kind==='item'){assert.equal(state.pending.id,npc.gift);save();assert(load());assert.equal(state.pending.id,npc.gift);cancelPending();}
   else {assert.equal(r.phase,'map');assert.equal(r.gold,gold+(c.gold||0));}
   assert.equal(current().phase,'map');assert.equal(current().completed.filter(x=>x===1).length,1);
   chooseEvent(choice);assert.equal(current().completed.filter(x=>x===1).length,1);
  }
 }
 let r=start();r.region=1;r.npcFloor=undefined;assert(rollEvent().npcId!==undefined);r.region=2;assert(rollEvent().npcId!==undefined);
 r=start();r.activeNode=1;r.phase='rest';restChoice('heal');assert(heroOpen(2));
 r=start();r.activeNode=1;r.nodes[1].type='battle';r.phase='rival';r.npcRules=0;save();assert(load());assert.equal(current().phase,'prepare');assert.equal(current().enemy.rivalId,undefined);
 r=start();r.activeNode=10;r.nodes[10].type='boss';r.phase='rival';r.npcRules=0;save();assert(load());assert.equal(current().phase,'finalboss');
 r=start();const legacy=JSON.parse(db.get(STORE_KEY));delete legacy.meta.heroRules;legacy.meta.battlesWon=15;assert(readRun(JSON.stringify(legacy)));assert.equal(SECTS.filter((h,i)=>heroOpen(i)).length,6);
 console.log('OK all 12 NPC reward choices, save/reload, no duplicate reward, unlocks, first event guarantee, old duel migration');
}
