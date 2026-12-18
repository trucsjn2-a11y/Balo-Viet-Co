const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};
 const base=clone(state.meta);
 function start(id='sword'){state.meta=clone(base);newRun(true,id);let r=current();r.blessingPending=false;return r;}
 for(const npc of FRIENDLY_NPCS){
   let r=start();r.nodes[1].type='event';r.activeNode=1;r.currentNode=1;r.visited=[0,1];r.hp-=20;
   r.npcSeen=FRIENDLY_NPCS.filter(x=>x.id!==npc.id).map(x=>x.id);
   r.phase='event';r.event=friendlyEvent(r);assert.equal(r.event.npcId,npc.id);assert.equal(r.event.choices.length,3);
   const c=r.event.choices[2],gold=r.gold;
   r.gold=0;chooseEvent(2);assert.equal(r.phase,'event');assert(!heroOpen(SECTS.findIndex(h=>h.id===npc.hero)));assert.equal(r.npcHistory?.length||0,0);
   r.gold=gold;assert.equal(eventChoiceBlocked(r,c),'');chooseEvent(2);assert.equal(r.gold,gold-c.cost);
   if(c.npcUpgrade)assert(r.items.find(i=>i.uid===c.npcUpgrade).upgraded);
   if(c.npcPotion)assert(r.potions.includes(c.npcPotion));
   if(c.foresight)assert(r.mapForesight);
   if(c.npcFullHeal)assert.equal(r.hp,stats().hpMax);
   if(c.kind==='item'){assert.equal(state.pending.id,c.itemId);save();assert(load());assert.equal(state.pending.id,c.itemId);cancelPending();r=current();}
   assert.equal(r.phase,'map');assert.equal(r.npcHistory.length,1);assert(heroOpen(SECTS.findIndex(h=>h.id===npc.hero)));
   save();assert(load());assert.equal(current().npcHistory.length,1);chooseEvent(2);assert.equal(current().npcHistory.length,1);
 }
 for(const s of SECTS){let r=start(s.id);assert.equal(r.items.length,3);assert(layoutIsValid(r.items));assert(heroBuildHint(r));assert(heroBuildCard(r).includes('hero-build-card'));}
 // Route knowledge is per act, not permanent.
 let r=start();r.mapForesight=true;r.phase='victory';advanceInner();assert.equal(r.mapForesight,false);
 for(let floor=1;floor<=4;floor++){r=start();r.region=floor;r.nodes=makeMap(floor);const e=createEnemy(r.nodes[10]);assert(bossPhaseDetail(e));assert(fs.existsSync(landScene(r)));assert(enemyTraitBox(e).includes(bossPhaseDetail(e).title));}
 // Real combat: choose an enemy in second phase and force a scheduled special action
 r=start();r.phase='battle';r.enemy=createEnemy(r.nodes[10]);r.enemy.hp=r.enemy.maxHp;initCombat(r);r.combat.bossPhase=2;r.combat.enemyActions=2;r.combat.nextEnemy=1;
 r.combat.skills.forEach(k=>k.next=99);r.combat.heroStun=1;combatTick();let strongest=r.combat.skills.slice().sort((a,b)=>(ACTIVE[b.id].damage||0)-(ACTIVE[a.id].damage||0))[0];assert.equal(strongest.disabledUntil,r.combat.t+2);assert.equal(r.combat.enemyActions,3);
 r=start();r.region=2;r.nodes=makeMap(2);r.enemy=createEnemy(r.nodes[10]);r.phase='battle';initCombat(r);
 r.combat.bossPhase=2;r.combat.enemyActions=2;r.combat.nextEnemy=1;r.combat.shield=40;r.combat.heroStun=1;r.combat.skills.forEach(k=>k.next=99);assert(enemyNextIntent(r.enemy,r.combat,2).desc.includes('45%'));
 combatTick();assert(r.log.some(x=>x.msg.includes('phá 18 khiên')));assert.equal(r.combat.enemyActions,3);
 for(const id of ['banh_chung','trong_dong','no_go','ao_to']){assert(itemDef(id));assert(priceOf(id)>0);assert(fs.existsSync(itemImage(id)));}
 console.log('OK 6 new NPC actions, invalid choices, save/reload, all 6 builds, 4 location scenes, 4 boss phase descriptions, 2 phase combat mechanics, 4 items');
}
