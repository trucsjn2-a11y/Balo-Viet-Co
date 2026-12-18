const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),mem=new Map();
 globalThis.localStorage={getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 let modal;showModal=(title,body,actions)=>{modal={title,body,actions}};
 const start=hero=>{newRun(true,hero);state.setupPending=false;return current()};
 const a=(id,x,y)=>({...makeItem(id),x,y});
 function setup(sid,path,ids,g=[]){const r=start(sid);r.items=ids.map(([id,x,y])=>a(id,x,y));r.heroPath=path;r.gifts=g;return r;}
 function skill(r,i=0){return linkedSkill(r.items[i],r.items,r);}
 function check(sid,path,items,k,inc){const r=setup(sid,path,items);const q=skill(r);delete r.heroPath;const old=skill(r);assert(Math.abs((q[k]||0)-(old[k]||0)-inc)<1e-9,path+' '+k);}
 assert.equal(Object.values(HERO_PATHS).flat().length,12);assert.equal(Object.keys(gifts).length,22);
 for(const h of SECTS){let r=start(h.id);openHeroPath();assert.equal(modal.actions.length,3);assert(modal.body.includes(HERO_PATHS[h.id][0].name));for(const p of HERO_PATHS[h.id]){assert(p.items.every(id=>itemDef(id)&&fs.existsSync(itemImage(id))));assert(p.relics.every(k=>gifts[k]));}assert(!chooseHeroPath('invalid'));assert(chooseHeroPath(HERO_PATHS[h.id][0].id));assert(!chooseHeroPath(HERO_PATHS[h.id][1].id));save();assert(load());assert.equal(heroPath(current()).id,HERO_PATHS[h.id][0].id);r=start(h.id);assert.equal(heroPath(r),null);}
 for(const [k,id] of Object.entries(RELIC_ART))assert(fs.existsSync(itemImage(id)),k);
 check('sword','iron_rod',[['blood_blade',0,0],['qi_pill',1,0]],'damage',4);
 check('sword','village_food',[['qi_pill',1,0],['blood_blade',0,0]],'heal',6);
 check('fire','wildfire',[['fire_talisman',0,0],['qi_manual',1,0]],'burn',1);
 check('fire','wildfire',[['fire_talisman',0,0],['qi_manual',1,0]],'burnDamage',6);
 check('fire','dragon_heart',[['fire_talisman',0,0],['gather_jade',1,0]],'damage',4);
 check('guard','stone_wall',[['earth_seal',0,0],['wood_armor',1,0]],'shield',5);
 check('guard','mountain_strike',[['shield_hammer',0,0],['wood_armor',1,0]],'shieldScale',.2);
 check('alchemy','lotus_healer',[['bronze_cauldron',0,0],['qi_manual',2,0]],'heal',5);
 check('alchemy','temple_blessing',[['feng_sword',0,0],['fire_talisman',1,0]],'liefHeal',3);
 check('ice','river_wave',[['ice_manual',0,0],['frost_gem',1,0]],'damage',4);
 check('ice','frost_lock',[['frost_gem',0,0],['cold_pendant',1,0]],'shield',4);
 let r=setup('talisman','blessed_craft',[['feng_sword',0,0],['gather_jade',1,0]]);r.items[0].blessed=true;let q=skill(r);delete r.heroPath;assert.equal(q.damage-skill(r).damage,5);
 r=setup('talisman','river_trade',[['fire_talisman',0,0],['gather_jade',1,0]],['merchant_coin']);let gold=r.gold;applyPostBattleHeroTraits(r);assert.equal(r.gold-gold,7);assert.equal(r.report.loot,7);r.items[1].x=4;gold=r.gold;applyPostBattleHeroTraits(r);assert.equal(r.gold,gold);
 function gift(k,ids,key,delta,sid='sword'){let r=setup(sid,null,ids,[k]);let q=skill(r);r.gifts=[];assert(Math.abs((q[key]||0)-(skill(r)[key]||0)-delta)<1e-9,k);}
 gift('village_basket',[['qi_pill',1,0],['blood_blade',0,0]],'heal',5);
 gift('fire_brazier',[['fire_talisman',0,0],['gather_jade',1,0]],'burnDamage',6,'fire');
 gift('mountain_stamp',[['earth_seal',0,0],['blood_blade',1,0]],'shield',4,'guard');
 gift('lotus_pin',[['qi_pill',0,0],['gather_jade',1,0]],'heal',5);
 gift('river_net',[['ice_manual',0,0],['fire_talisman',1,0]],'cost',-1,'ice');
 gift('thuan_thien',[['blood_blade',0,0],['qi_pill',1,0],['gather_jade',1,1]],'pierce',.15);
 // stable personalized reward choices, elite keeps gear; no duplicate
 r=start('fire');assert(chooseHeroPath('dragon_heart'));r.phase='reward';r.region=2;r.eliteRelicDrop=true;r.rewardOptions=rollRewards();assert(r.rewardOptions.includes(heroExclusive(r).id));const offers=offerGifts(r);assert.equal(offers.length,3);assert(heroPath(r).relics.includes(offers[0]));pickReward(r.rewardOptions[0]);assert(!state.pending);takeGift(offers[0]);assert.equal(r.gifts.length,1);assert(r.eliteRelicClaimed);assert.equal(offerGifts(r).length,0);takeGift(offers[1]);assert.equal(r.gifts.length,1);pickReward(r.rewardOptions[0]);assert(state.pending);state.pending=null;state.pendingSource=null;save();assert(load());assert(current().eliteRelicClaimed);assert.equal(current().gifts.length,1);relicBook();assert(modal.body.includes(gifts[offers[0]][0]));
 // old save and invalid path
 r=start('ice');r.heroPath='iron_rod';r.gifts=['shell','not_valid'];save();assert(load());assert(!heroPath(current()));assert.deepEqual(current().gifts,['shell']);
 console.log('OK 12 champion paths, 7 new relics, valid art, lock, save/reload, elite rewards, older saves');
}
