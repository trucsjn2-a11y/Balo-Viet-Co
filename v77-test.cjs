const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};
 let seed=70;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const fresh=()=>{newRun(true,'sword');return current()};
 let r=fresh(),hist={};for(let floor=1;floor<=4;floor++){r.region=floor;for(let k=0;k<100;k++){r.nodes=makeMap(floor);for(const n of r.nodes){const a=threatStars(n);if(!isCombatNode(n)){assert.equal(a,0);continue;}assert(a>=1&&a<=5);assert.equal(a,threatStars(n));if(n.type==='boss')assert.equal(a,5);else assert(a<=4);hist[a]=(hist[a]||0)+1;const e=createEnemy(n);if(e.affix)assert(ENEMY_AFFIXES[e.affix]);}}}
 assert(Object.keys(hist).length>=4);console.log('Threat distribution',hist);
 // Saved old map receives no affixes or new boss reactions.
 delete r.nodes[0].dangerVersion;assert(r.nodes.filter(isCombatNode).every(n=>!createEnemy(n).affix&&!createEnemy(n).lastStand));
 // A real enemy action triggers once; non-action ticks do not repeat. Save and reload.
 for(const affix of Object.keys(ENEMY_AFFIXES)){
  r=fresh();r.items=[];r.hp=120;r.floorMod='quiet';r.phase='battle';r.activeNode=1;r.enemy={...createEnemy({...r.nodes[1],type:'battle'}),affix,atk:10,maxHp:999,hp:999,def:0,tactic:null,pattern:null,art:'none'};initCombat(r);r.combat.enemyActions=2;r.combat.nextEnemy=1;r.combat.energy=1;
  combatTick();const c=r.combat;assert.equal(c.lastAffixAction,3,affix);if(affix==='plated')assert.equal(c.enemyShield,8);if(affix==='venom')assert.equal(c.poison,2);if(affix==='swift')assert.equal(c.nextEnemy,2);
  assert(save()!==false);assert(load());r=current();assert.equal(r.combat.lastAffixAction,3);
 }
 for(const tactic of Object.keys(BOSS_LAST_STAND)){
  r=fresh();r.items=[];r.phase='battle';r.activeNode=10;r.floorMod='quiet';r.enemy={...createEnemy(r.nodes[10]),lastStand:true,tactic,maxHp:1000,hp:200,atk:1,def:0};initCombat(r);r.combat.bossPhase=2;r.combat.nextEnemy=20;r.combat.shield=20;combatTick();assert(r.combat.lastStandUsed,tactic);const before=r.combat.lastStandUsed;combatTick();assert.equal(r.combat.lastStandUsed,before);
 }
 assert.equal(RECIPES.length,40);
 for(let i=34;i<40;i++){
  r=fresh();const [a,b,out]=RECIPES[i];r.items=[];for(const id of [a,b]){const it=makeItem(id);let pos;for(let rot=0;rot<4&&!pos;rot++){it.rot=rot;pos=firstFit(it,r.items,it.uid);}assert(pos);Object.assign(it,pos);r.items.push(it);}
  // Find a legal placement for B adjacent to A (rotation included).
  const it=r.items[1];let placed=false;for(let rot=0;rot<4&&!placed;rot++){it.rot=rot;for(let y=0;y<r.bagH&&!placed;y++)for(let x=0;x<r.bagW&&!placed;x++){Object.assign(it,{x,y});if(canPlace(it,x,y,r.items,it.uid,r.bagW,r.bagH)&&adjacent(r.items[0],it))placed=true;}}
  assert(placed,i);assert(fusionLinks(r.items).some(l=>l.recipeIndex===i),i);autoFuseAfterBattle(r);assert(r.items.some(x=>x.id===out),i);assert(state.meta.knownRecipes.includes(i));
 }
 const relicCases=[['woven_belt',[['earth_seal',0,0],['qi_manual',1,0]],'cost',-1],['bamboo_quiver',[['feng_sword',0,0],['gather_jade',1,0],['amber_gem',1,1]],'pierce',.2],['herb_pouch',[['venom_gem',0,0],['qi_manual',1,0]],'enemyPoison',2],['ferry_lantern',[['ice_manual',0,0],['earth_seal',1,0]],'damage',5]];
 for(const [g,ids,key,delta] of relicCases){r=fresh();r.items=ids.map(([id,x,y])=>({...makeItem(id),x,y}));r.gifts=[];const a=linkedSkill(r.items[0])[key]||0;r.gifts=[g];const b=linkedSkill(r.items[0])[key]||0;assert(Math.abs(b-a-delta)<1e-8,g+' '+a+' '+b);}
 // Three-part NPC chapter gated by prior completed task and return; each finale only once.
 for(const npc of FRIENDLY_NPCS){r=fresh();r.region=3;r.nodes=makeMap(3);const q=NPC_TASKS[npc.id];r.npcPromises[npc.id]={region:1,done:true,returnRegion:2};r.npcTasks={[npc.id]:{region:1,node:1,progress:q.need,done:true}};assert(npcChapterReady(r,npc));r.phase='event';r.activeNode=1;r.currentNode=1;r.nodes[1].visited=true;r.visited=[0,1];r.event=friendlyEvent(r);assert(r.event.chapterVisit);save();assert(load());r=current();assert(r.event.chapterVisit);r.hp=Math.min(60,r.hp);const before=[r.gold,r.exp,r.hp];chooseEvent(1);assert([r.gold,r.exp,r.hp].some((v,i)=>v>before[i]));assert(r.npcPromises[npc.id].epilogueDone);assert(!npcChapterReady(r,npc));assert.equal(r.phase,'map');}
 r=fresh();const seen=new Set();for(let i=0;i<6;i++){const e=rareRoadEvent(r);assert(e&&!seen.has(e.id));seen.add(e.id);}assert.equal(rareRoadEvent(r),null);save();assert(load());assert.equal(rareRoadEvent(current()),null);
 console.log('OK 400 maps, danger stars, all affixes, four boss reactions, six true fusions, four relic effects, six NPC endings and six unique rare events');
}
