const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};
 newRun(true,'sword');let r=current();r.blessingPending=false;assert.equal(r.reserve.length,0);
 const armor=r.items.find(i=>i.id==='wood_armor'),uid=armor.uid,hp=stats().hpMax,def=stats().def;
 assert(storeGear(uid));assert.equal(r.reserve.length,1);const clipped=r.hp;assert(equipReserve(uid,armor.x,armor.y));assert.equal(r.hp,hp);assert(storeGear(uid));assert.equal(r.hp,clipped);assert.equal(r.reserve.length,1);assert(!r.items.some(i=>i.uid===uid));assert(stats().hpMax<hp||stats().def<def); // active list exclusive check next
 r.phase='battle';r.enemy=createEnemy(r.nodes[1]);initCombat(r);assert(!r.combat.skills.some(k=>k.uid===uid));assert(!storeGear(r.items[0].uid));assert(!equipReserve(uid,0,0));r.phase='map';
 save();assert(load());r=current();assert.equal(r.reserve[0].uid,uid);assert(validateSave(JSON.parse(db.get(STORE_KEY))));assert(equipReserve(uid,armor.x,armor.y));assert.equal(r.reserve.length,0);assert.equal(stats().hpMax,hp);assert.equal(stats().def,def);
 // Reserve has no craft or adjacency; x/y cannot create a phantom pair.
 const jade=r.items.find(i=>i.id==='gather_jade');assert(storeGear(jade.uid));assert(!fusionLinks(r.items).some(l=>l.a.uid===jade.uid||l.b.uid===jade.uid));assert(equipReserveAuto(jade.uid));
 // Pending bought item, then stash directly; no duplicate cost/refund.
 r.phase='merchant';r.activeNode=1;r.shop=[{id:'qi_pill',price:7}];const gold=r.gold;buyShop(0);assert.equal(r.gold,gold-7);assert(storePending());assert.equal(r.gold,gold-7);assert.equal(r.reserve.length,1);assert(!state.pending);cancelPending();assert.equal(r.gold,gold-7);
 state.selected=r.reserve[0].uid;const price=salePrice(r.reserve[0].id);discardSelected();assert.equal(r.reserve.length,0);assert.equal(r.gold,gold-7+price);
 r.phase='reward';r.rewardOptions=['qi_pill'];r.activeNode=1;r.rewardResume=false;r.nodes[1].visited=true;r.visited=[0,1];r.currentNode=1;pickReward('qi_pill');assert(storePending());assert.equal(r.phase,'map');assert.equal(r.reserve.length,1);assert.equal(r.completed.filter(i=>i===1).length,1);
 // Save validator rejects duplicate UID and cursed reserve items.
 save();let d=JSON.parse(db.get(STORE_KEY));d.run.reserve.push({...d.run.items[0]});assert(!validateSave(d));d=JSON.parse(db.get(STORE_KEY));d.run.reserve.push({...makeItem('curse_tam_ma'),x:0,y:0});assert(!validateSave(d));
 // Old save without reserve migrates empty; new run never inherits it.
 d=JSON.parse(db.get(STORE_KEY));delete d.run.reserve;delete d.run.reserveHealthCredit;assert(readRun(JSON.stringify(d)));assert.equal(current().reserve.length,0);
 assert(storeGear(current().items[0].uid));newRun(true,'sword');assert.equal(current().reserve.length,0);
 // All six NPC returns persist and resolve once, no repeated reward.
 for(const npc of FRIENDLY_NPCS){newRun(true,'sword');r=current();r.region=2;r.activeNode=1;r.phase='event';r.currentNode=1;r.visited=[0,1];r.nodes[1].visited=true;r.npcPromises[npc.id]={region:1,done:false};r.event=npcReturnEvent(r,npc);const before=r.event.choices.length;assert(before>=2);save();assert(load());r=current();assert(r.event.returnVisit);chooseEvent(r.event.choices.length-1);assert(r.npcPromises[npc.id].done);assert.equal(r.phase,'map');assert.equal(r.completed.filter(i=>i===1).length,1);}
 // Non-power mastery record survives history trimming and load.
 r=current();r.region=4;r.difficulty='hard';r.recorded=false;endRecord(true,12);assert.equal(heroRecord('sword').best,4);assert(heroRecord('sword').hard);state.meta.history=[];save();assert(load());assert(heroRecord('sword').hard);
 console.log('OK reserve moves, no combat, craft isolation, paid goods, rewards, sales, old/new saves, six NPC returns and mastery');
}
